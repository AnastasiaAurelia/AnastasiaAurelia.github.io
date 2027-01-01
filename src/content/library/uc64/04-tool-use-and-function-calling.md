## 4.1 What a language model cannot do alone

Ask a language model for 17,423 × 892 and it will answer in a fraction of a second, with complete confidence. The answer may well be wrong. A language model produces its answer one token at a time, and each token is a guess about what text usually follows the text so far. For a product of two five-digit numbers there is no stored table to look up. The model has to carry out a long chain of small, exact steps *inside* its next-token guesses, and any slip in the chain gives a fluent but false number. A pocket calculator never makes this kind of mistake, and the right answer is 15,541,316.

Lecture 4 of CS329Z (Diyi Yang) opens its case for tools with exactly this kind of failure: the lecture shows models struggling as the size of a problem grows (more digits to multiply, more houses and attributes in a logic puzzle, longer sequences in a dynamic-programming task). It then sorts everything a model cannot do alone into three families.

| What the model lacks | Examples | The tool that supplies it |
|---|---|---|
| Exact computation | arithmetic at scale, multi-step logical deduction, exactly verifiable operations | calculator, code interpreter, symbolic solver, verifier |
| Knowledge it never saw in training | long-tail facts, events after the training cutoff, private or proprietary data | web search, live APIs and news feeds, retrieval over internal corpora |
| Reach into the world | APIs and databases, the physical world, live state such as the time, prices or sensors | function calling and MCP, browsers and robots, clocks, sensors, market data |

The first row is about *competence*, the second about *information*, the third about *action*. The same split is useful when you design an agent, because each family fails differently. A missing computation produces a confident wrong answer. Missing information produces an invented fact, often a plausible one. Missing reach produces nothing at all: the model can describe how to send an email, but it cannot send one. The last family is the one that turns a chat model into an agent, because only a tool can change something outside the conversation.

The lecture's own first example is deliberately tiny. The user asks for 17,423 × 892. The model does not compute; it writes a call, `calculate(17423 × 892)`, the calculator runs it and returns 15,541,316, and the model reads that number back into its answer. We will use this picture, *call, execute, return*, throughout the chapter.

<!-- visual:f4-1 -->

The figure shows the round trip as three parties on a timeline: the model, the harness (the ordinary program that runs the loop), and the tool. Notice that the model never executes anything. It only writes text that *describes* a call, and the harness decides whether and how to run it. That separation is the reason every later section, from schemas to permission checks, is possible.

> **Worked example 4.1: checking a tool result without trusting anyone**
>
> A tool is only useful if you can tell when it is right. For 17,423 × 892 we can verify the calculator by splitting 892 = 900 − 8. Then 17,423 × 900 = 15,680,700 and 17,423 × 8 = 139,384, so the product is 15,680,700 − 139,384 = 15,541,316. A second check uses "casting out nines": a number leaves the same remainder as the sum of its digits when divided by 9. The digits of 17,423 add to 17, which leaves remainder 8. The digits of 892 add to 19, which leaves remainder 1. The product must therefore leave remainder 8 × 1 = 8. The digits of 15,541,316 add to 26, which leaves remainder 8. The check passes.
>
> The nines check cannot prove the answer right (it would also pass if two digits were swapped), but it catches most slips, and it costs almost nothing. The point to carry forward: an exact tool gives you something *checkable*, whereas a model's unaided guess gives you only a feeling.

The lecture also reminds us what the alternative to tools looks like. Before it turns to tools, it wraps up retrieval-augmented generation (Chapter 3) and lists what still goes wrong there: the retriever's recall can cap performance, the reader can lose evidence placed in the middle of a long context, and the loop around retrieval can compound early mistakes or leak documents the user may not see. Tools extend the same idea. Retrieval gives the model *text to read*. Tools give it *operations to perform*, and, as Section 4.12 shows, also a longer list of new ways to fail.

## 4.2 What a tool is

### The definition

The lecture borrows a definition from a survey of tool use in language models (Wang et al., 2024). A tool used by a language model is a *function interface to a computer program that runs outside the model*; the model generates the function call and its input arguments in order to use the tool. Two words in that sentence carry the weight. *Function interface* means the model sees a name and a typed list of inputs, not the source code. *Outside the model* means the program runs in the harness, with whatever speed, precision and permissions an ordinary program has.

For the rest of the chapter a **tool** has four parts, and the first assignment of the course (Problem 5) uses exactly this decomposition:

- **name**: a short identifier, such as `search_emails`, which the model writes to select the tool;
- **description**: a sentence or two of natural language that the model reads when it chooses between tools;
- **parameters**: a JSON Schema object that states which arguments exist, what type each has, and which are required;
- **function**: the ordinary program that actually runs, called as `fn(**args)`.

The assignment's `ToolSpec` also carries a fifth field, a `read_only` flag, which the interactive layer of the harness will use later to decide which calls need a human's approval (the safety material later in the course builds on it). The model sees only the first three parts. It never sees the function. In the harness's own words, the schemas are "all the model sees of a tool".

### JSON Schema in one page

A **JSON Schema** is a small description of what a JSON value is allowed to look like. You only need a handful of keywords here. A schema for the arguments of an email search tool might be:

```
{"type": "object",
 "properties": {"query": {"type": "string"},
                "k":     {"type": "integer", "minimum": 1, "default": 5}},
 "required": ["query"],
 "additionalProperties": false}
```

Read it clause by clause. `"type": "object"` says the arguments form a JSON object (a set of named values). `properties` lists the allowed names and the schema each value must satisfy: `query` must be a string, `k` must be an integer and at least 1. `required` lists names that must be present, here only `query`; since `k` has a `default` of 5, the function can fill it in. `additionalProperties: false` forbids any other name, which catches a model that invents an argument called `limit`.

Why this matters for a language model: the schema is a *contract that both sides can check by machine*. The model can read it (as text) to learn how to call the tool. The harness can run a validator on the model's arguments before the function sees them. The lecture's phrase for this is *function calling: tools as JSON schemas*.

### Anatomy of one call

Put the pieces together and one call has four moments, in this order: **select** (the model chooses a tool name), **arguments** (the model writes a value for each parameter), **validate** (the harness checks the arguments against the schema), **execute** (the harness runs the function and sends back what it returned). The lecture's slides on tools and a later slide on failure modes both follow this order, and so will we: the registry of Section 4.8 implements validate and execute, the protocol of Section 4.9 carries select and arguments, and the loop of Section 4.10 repeats all four until the model stops asking for tools.

> **Key idea: a tool is a contract, not a capability**
>
> A tool gives the model *no new ability* by itself. What it adds is a machine-checkable agreement: "if you write this name and arguments that fit this schema, the harness will run this function and show you the result." Everything in tool use, learning to call, scaling to thousands of tools, standard protocols, evaluation, is about making that agreement easy to learn, easy to discover, and easy to verify.

## 4.3 Learning to call tools: Toolformer

### The problem

The simplest way to make a model call tools is to *describe* the tools in the prompt and hope. That works for strong modern models, but it asks the model to decide *when* a call is useful and *how* to write it with no practice. Schick et al. (2023) asked a sharper question: can a language model *teach itself* when a tool helps, using nothing but a handful of demonstrations per tool? Their system, **Toolformer**, learns which APIs to call, when to call them, what arguments to pass, and how to use the returned result. The lecture's candidate tools are a question-answering system, a calculator, a search engine, a translation system and a calendar.

### The idea in one sentence

Toolformer keeps a call only if *seeing the call's result makes the next words of the text easier to predict*. The text itself, not a human label, is the judge.

### The three-step data pipeline

Toolformer builds a new, tool-augmented dataset from plain text and fine-tunes the model (GPT-J, six billion parameters) on it. Let $x = x_1 x_2 \ldots x_n$ be a piece of text.

1. **Sample calls.** Show the model a few examples of how to insert calls into text. At each position $i$ compute $p_i$, the probability that the model would start an API call there. Keep the positions where $p_i > \tau_s$ (the *sampling threshold*), and at each kept position sample up to $m$ candidate calls $c_i^1, \ldots, c_i^m$. In the lecture's example, the sentence "Pittsburgh is known as the Steel City." receives the candidate call `QA("What other name is Pittsburgh known by?")` just before "the Steel City".
2. **Execute calls.** Run every candidate. For the example, the question-answering tool returns "The Steel City". The call together with its result is inserted into the text.
3. **Filter calls.** Keep a call only if it helps. This is the heart of the method and gets its own subsection.

The filtered texts, with the surviving calls and results written inline, form the new dataset. Ordinary fine-tuning on it teaches the model both *what* a call looks like and *when* to emit one, because calls appear only where they paid off. This is why the lecture labels Toolformer as *self-supervised*: no human marks where tools belong.

### The filter, with every symbol defined

Let $z$ stand for whatever text is placed before the continuation. For position $i$ define the **weighted cross-entropy loss**

$$
L_i(z) = -\sum_{j=i}^{n} w_{j-i}\,\log p_M\!\left(x_j \mid z,\; x_{1:j-1}\right).
$$

Here $p_M(x_j \mid \cdot)$ is the probability that the language model $M$ assigns to the true next token $x_j$ given the context, $\log$ is the natural logarithm, and the minus sign makes the loss positive (a probability of 1 costs nothing; a small probability costs a lot). The numbers $w_0, w_1, \ldots \ge 0$ are *weights*. The lecture states only that the loss is weighted; the weights below are my own choice for illustration: positive and decreasing, so that the first tokens after the call count most (in the example below only three tokens are scored, which amounts to taking $w_t = 0$ for $t \ge 3$). The context $z$ takes three forms:

- $L_i^{+} = L_i(\text{call and its result})$: the call *and* the answer were visible;
- $L_i(\text{call without result})$: the call was written but the answer withheld;
- $L_i(\text{nothing})$: no call at all.

The lecture asks you to compare two losses and keep the call if

$$
L_i^{-} - L_i^{+} \;\ge\; \tau_f, \qquad\text{where}\qquad L_i^{-} = \min\!\big(L_i(\text{nothing}),\; L_i(\text{call without result})\big),
$$

and $\tau_f$ is the *filtering threshold*. The reason for the minimum is subtle. A call might look helpful only because *writing a question* focuses the model (even with no answer), so the fair baseline is the *better* of the two ways of not having the result. The call survives only if the result itself, not the mere presence of a call, buys at least $\tau_f$ units of loss.

> **Worked example 4.2: should the Pittsburgh call survive?**
>
> The three tokens after the call position are "the", "Steel", "City". Take the weights $w_0 = 1$, $w_1 = 0.6$, $w_2 = 0.2$ and suppose the model assigns these probabilities to the three true tokens in the three settings:
>
> | Context | P(the) | P(Steel) | P(City) |
> |---|---|---|---|
> | nothing | 0.40 | 0.02 | 0.50 |
> | call without result | 0.35 | 0.02 | 0.45 |
> | call and result "The Steel City" | 0.45 | 0.60 | 0.90 |
>
> The numbers are invented for this example, but they have the right shape: without help, "Steel" is a surprise (2 percent), and once the answer is visible it is almost obvious (60 percent).
>
> *No call.* $L = -(1)\ln 0.40 - 0.6\ln 0.02 - 0.2\ln 0.50 = 0.9163 + 2.3472 + 0.1386 = 3.4021$.
>
> *Call without result.* The three terms are $-\ln 0.35 = 1.0498$, $-0.6 \ln 0.02 = 2.3472$ and $-0.2 \ln 0.45 = 0.1597$, so $L = 3.5567$.
>
> *Call and result.* $L^{+} = 0.7985 + 0.3065 + 0.0211 = 1.1261$ (the three terms are $-\ln 0.45$, $-0.6\ln 0.60$ and $-0.2\ln 0.90$).
>
> The baseline is the smaller of 3.4021 and 3.5567, so $L^{-} = 3.4021$ and the gain is $L^{-} - L^{+} = 3.4021 - 1.1261 = 2.2761$. With any threshold up to $\tau_f = 2.2$ the call is kept, with $\tau_f = 2.3$ it would be dropped.
>
> Now an unhelpful call: a calendar lookup whose result happens to leave the three probabilities at 0.40, 0.03, 0.50 (for simplicity we keep the same baseline $L^- = 3.4021$). Then $L = 0.9163 + 0.6 \times 3.5066 + 0.1386 = 3.1589$ and the gain is $3.4021 - 3.1589 = 0.2433$, far below a threshold of 1.0. This call is discarded, and the text keeps no trace of it.

The interactive below lets you change the nine probabilities and the threshold and see where a call stops surviving.

<!-- visual:i4-1 -->

Start from the defaults (the worked example), then lower the "with result" probability of "Steel" and watch the gain shrink. Notice that raising a probability in the *call without result* row can flip the baseline from "nothing" to "call without result" and hence change which loss is subtracted.

<!-- visual:f4-2 -->

### What Toolformer achieves, and what it does not

The lecture compares GPT-J (6B), Toolformer (6B) and GPT-3 (175B) on five task families: fact completion, question answering, maths, temporal questions and multilingual questions. The extracted slide does not preserve which bar belongs to which model, so I do not quote numbers here; read the original paper's tables for them. What the comparison is meant to show is that a small model that has learned *when to ask for help* can compete with a model far larger on tasks that those tools serve.

Limits are worth stating plainly. Toolformer handles five tools, each with a short, simple call. Its tools are fixed at training time: a new API means generating new data and fine-tuning again. And the filter's judgement is local: a call is kept if it helps predict the next few tokens, which is not the same as helping a user finish a multi-step task. These limits drive the next three sections.

## 4.4 Tools as words: ToolkenGPT

Toolformer teaches the model to *write* a call as text. ToolkenGPT (Hao et al., 2024) takes a different route: make each tool a **word**. A *toolken* is a new vocabulary entry, one per tool, with its own learned embedding vector, and the language model is left frozen. When the model predicts the toolken as its next token, generation pauses, a tool-mode prompt with demonstrations lets the model fill in the arguments from context, the tool runs, and its return value re-enters the text so ordinary generation can continue.

### Why this is a different trade-off

Learning a call-writing habit costs full fine-tuning in Toolformer. Learning a toolken costs *one embedding vector* per tool, so adding the 235th tool means adding one row, not retraining a six-billion-parameter model. The lecture's summary table lists 234 tools for ToolkenGPT against 5 for Toolformer.

### The training loss

Training data are texts in which tool calls are marked, either ground truth or synthetic. In the lecture's example, "the area is 256 square feet", the model should predict a `square` toolken at the position where the first digit of the result would appear. The training sequence replaces the first result token with the toolken and the remaining result tokens with a marker N/A that the loss ignores:

```
tokens:   the   area   is   [square]   N/A   N/A   square   feet
```

Writing $t'_i$ for the $i$-th target token and $\mathbb{1}[\cdot]$ for an indicator that equals 1 when its condition is true and 0 otherwise, the loss in the lecture is

$$
\mathcal{L}(W_\tau) = \sum_{(s, s')\in\mathcal{D}} \;\sum_{i=1}^{N} -\log P\!\left(t'_i \mid t_{<i}\right)\,\mathbb{1}\!\left[t'_i \ne \text{N/A}\right].
$$

$\mathcal{D}$ is the set of (original text, toolken-marked text) pairs, $N$ is the length of the marked sequence, $t_{<i}$ is everything before position $i$, and $W_\tau$ is the matrix of toolken embeddings, the *only trainable parameters*. The indicator removes the result tokens from the loss: the model must not be rewarded or punished for guessing "5" and "6", since the tool will supply them.

### How a toolken is scored

An ordinary language model computes, for a hidden vector $h$ at the current position, one logit per vocabulary word as $z_v = e_v \cdot h$, where $e_v$ is that word's embedding row, and turns the logits into probabilities with the softmax $P(v) = e^{z_v} / \sum_u e^{z_u}$. ToolkenGPT simply appends the toolken rows $e_\tau$ (the rows of $W_\tau$) to the matrix, so the toolken competes with words on equal terms.

> **Worked example 4.3: one toolken, one gradient step**
>
> Use a toy vocabulary of four words plus one toolken, with two-dimensional embeddings. Let the hidden vector be $h = (1, -1)$ and the embeddings be: the = (1, 0), area = (0, 1), is = (0.5, 0.5), feet = (0, 1.5) and toolken square = (1.25, -0.25).
>
> The logits are the dot products: $z = (1,\; -1,\; 0,\; -1.5,\; 1.5)$. For instance the toolken has $1.25 \times 1 + (-0.25)\times(-1) = 1.5$. The exponentials are $2.7183,\; 0.3679,\; 1,\; 0.2231,\; 4.4817$, summing to 8.7910. So $P(\text{toolken}) = 4.4817/8.7910 = 0.5098$ and the loss at this position is $-\ln 0.5098 = 0.6737$. (For comparison $P(\text{the}) = 0.3092$.)
>
> The gradient of the loss with respect to the toolken's own embedding is $(P(\text{toolken}) - 1)\,h = (-0.4902)(1, -1) = (-0.4902,\; 0.4902)$. Why: for a softmax cross-entropy, the derivative of the loss with respect to a logit $z_v$ is $P(v) - \mathbb{1}[v \text{ is correct}]$, and $z_v = e_v \cdot h$ has derivative $h$ with respect to $e_v$. A gradient step with learning rate 0.5 gives the new embedding $(1.25, -0.25) - 0.5\,(-0.4902,\; 0.4902) = (1.4951,\; -0.4951)$. The new logit is $1.4951 + 0.4951 = 1.9902$, up from 1.5, and recomputing the softmax gives $P(\text{toolken}) = 0.6293$ and loss $0.4631$. The loss fell from 0.6737 to 0.4631, and only two numbers changed (the toolken's embedding; the model and every word embedding stayed frozen).

Look at what the example illustrates. The step moved the toolken embedding *toward* the hidden state that should trigger it, which is exactly what "learning when to call the tool" means for ToolkenGPT.

The summary table of the lecture compares the approaches so far; here it is for convenience, with ToolLLM and Gorilla filled in by the next section.

| | Toolformer | ToolkenGPT | ToolLLM | Gorilla |
|---|---|---|---|---|
| How a call is written | text | one new token | ReAct-style trace | text, API call code |
| What is trained | model (GPT-J 6B) | embeddings | model (LLaMA 7B) | model (LLaMA 7B) |
| Labels | self-supervised | ground-truth or synthetic calls | ChatGPT traces | GPT-4 self-instruct |
| Learns when | loss filter | embedding | fine-tuning | fine-tuning |
| Learns what (arguments) | fine-tuning | in-context | fine-tuning | fine-tuning |
| Scale | 5 tools | 234 tools | 16k APIs | 1.6k APIs |

A quick sanity check on the parameter claim: with a hidden size of $d = 4096$ (an illustrative value, typical of a 7-billion-parameter model), 234 toolkens need $234 \times 4096 = 958{,}464$ trained numbers, about 0.00016 of a six-billion-parameter model.

## 4.5 Scaling to thousands of tools

### The new problem

Five tools fit in a prompt. Sixteen thousand do not. Once the number of tools grows, three things break at once: the *descriptions* no longer fit in the model's context, the model must *choose* among many similar candidates, and it will sometimes invent an API that does not exist. The lecture has a slide titled "Arising issue in tool use and hallucination", which is the setup for Gorilla.

### ToolLLM and ToolBench

ToolLLM (Qin et al., 2023) fine-tunes LLaMA into a model called ToolLLaMA and pairs it with a neural **API retriever** that recommends appropriate APIs for each instruction. Its data, ToolBench, come from more than 6,000 real services crawled from RapidAPI (about 16,000 individual APIs), paired with realistic human-style instructions that involve them. The model's calls are ReAct-style traces: alternating reasoning text and actions (Chapter 1 and Chapter 6 discuss that pattern), with the traces themselves produced by ChatGPT.

### Gorilla

Gorilla (Patil et al., 2023) fine-tunes LLaMA 7B to write API calls as code. The lecture gives these ingredients:

- **Data**: API documentation from three model hubs (Hugging Face, PyTorch Hub and TensorFlow Hub), 1,645 API calls stored as JSON records with fields such as domain, framework, functionality, API name, API call, arguments and example code. GPT-4 generates synthetic instructions for them (self-instruct), so that each instruction has a documented target call.
- **Retrieval-aware training (RAT)**: during instruction fine-tuning the model sees both correct and incorrect retrieved documentation, so that it learns to use good context and ignore bad context. At inference you can run it zero-shot, with no retrieved documentation, or with retrieval.
- **A metric that measures hallucination**: *abstract syntax tree (AST) sub-tree matching*.

### AST matching, step by step

A function call written as program text has structure. The call `list_assignments(course_id="CS329Z", status="open")` is a *tree*: a call node whose children are the function name and two keyword arguments, each with a name and a constant value. A parser such as Python's `ast` module builds this tree. Matching trees instead of comparing strings has two advantages: the order of keyword arguments does not matter, and whitespace and quoting style do not matter.

Gorilla's use of the tree also separates two kinds of failure. If the called name appears nowhere in the API database, the model has **hallucinated** an API. If the name exists but the arguments differ from the reference, the model has made an ordinary error. The following rule is my own minimal version of the idea, enough to compute with. Given a candidate call, a reference call and a database that lists each API's required and optional parameters:

1. If the candidate's function name is not in the database: *hallucinated API*.
2. If it is in the database but is not the reference's function: *wrong API*.
3. If the candidate uses a parameter name the API does not have: *unknown argument*.
4. If a required parameter is missing: *missing required argument*.
5. If any parameter shared with the reference has a different value: *wrong value*.
6. Otherwise: *match*. Optional parameters may be omitted.

> **Worked example 4.4: seven candidates for one reference**
>
> Database: `list_assignments(course_id [required], status [optional])`, `get_submissions(assignment_id)` and `post_grade(submission_id, score [required], comment [optional])`. Reference: `list_assignments(course_id="CS329Z", status="open")`.
>
> | Candidate | Verdict | Why |
> |---|---|---|
> | `list_assignments(status="open", course_id="CS329Z")` | match | argument order is irrelevant |
> | `list_assignments(course_id="CS329Z")` | match | the optional parameter may be omitted |
> | `list_assignments(course_id="CS329", status="open")` | wrong value | the course id differs by one character |
> | `list_assignment(course_id="CS329Z")` | hallucinated API | the name is not in the database |
> | `list_assignments(course="CS329Z")` | unknown argument | the API has no parameter called course |
> | `get_submissions(assignment_id=7)` | wrong API | a real API, but not the requested one |
> | `list_assignments(status="open")` | missing required argument | course_id is required |

The lecture's slide titled "Improved accuracy with reduced hallucination" reports the outcome for Gorilla. The extracted slide has no usable numbers, so I report only the qualitative claim, and the point of the metric: with an AST match you can *count* how often a model invents an API, instead of reading outputs by eye.

### Retrieval over tool documentation

The cheapest way to scale beyond what fits in a prompt is the same trick as in Chapter 3: *retrieve*. Treat each tool's name and description as a small document, index them, and at each step show the model only the top $k$ tools for the current request. ToolLLM's API retriever and Gorilla's retrieval mode both do this.

BM25 (Chapter 3) scores a document $d$ against a query $q$ by summing over each distinct query word $w$:

$$
\mathrm{score}(q, d) = \sum_{w} \mathrm{idf}(w)\,\frac{f(w,d)\,(k_1 + 1)}{f(w,d) + k_1\left(1 - b + b\,\frac{|d|}{\overline{|d|}}\right)},\qquad \mathrm{idf}(w) = \ln\!\left(1 + \frac{N - n_w + 0.5}{n_w + 0.5}\right).
$$

Here $f(w,d)$ counts the occurrences of $w$ in $d$, $|d|$ is the number of words of $d$, $\overline{|d|}$ is the average over all documents, $N$ is the number of documents, $n_w$ is the number that contain $w$, and I use the usual constants $k_1 = 1.5$ and $b = 0.75$.

> **Worked example 4.5: scoring five tool descriptions with BM25**
>
> The five tool descriptions are: get_weather ("current weather for a city temperature forecast", 7 words), calculator (8 words), search_emails (8), get_stock_price ("current price of a stock ticker", 6) and send_email (7). The average length is 7.2. The query is "what is the current weather in a city".
>
> One term by hand: "weather" occurs only in get_weather, so $n_w = 1$ and $\mathrm{idf} = \ln(1 + 4.5/1.5) = \ln 4 = 1.3863$. With $f = 1$ and $|d| = 7$ the denominator is $1 + 1.5\,(0.25 + 0.75 \times 7/7.2) = 2.46875$, so the term is $1.3863 \times 2.5 / 2.46875 = 1.4038$. Adding the terms for "current", "city" and the other matching words gives the table:
>
> | Tool | BM25 score |
> |---|---|
> | get_weather | 4.2401 |
> | get_stock_price | 1.5292 |
> | calculator | 0.8338 |
> | search_emails | 0.8338 |
> | send_email | 0.5458 |
>
> The correct tool is first by a wide margin. Calculator and search_emails tie only because each contains the filler word "the" and has 8 words; neither is relevant, and the tie shows why BM25 alone can reorder weak matches arbitrarily.

### Why retrieval matters: context cost and the retrieval ceiling

Suppose 1,000 tools, each described in about 150 tokens. Listing them all costs 150,000 tokens, which exceeds a 128,000-token window (117 percent of it) before the user has said a word. Retrieving the top five costs 750 tokens, 0.6 percent of the window.

Retrieval has its own price. The agent can only call a tool that was retrieved, so success cannot exceed the retriever's recall, the chance that the right tool is among the top $k$. If recall at $k = 5$ is 0.80 and the model picks the right tool 90 percent of the time when it is shown, the best you can hope for is $0.80 \times 0.90 = 0.72$. Raising $k$ to 10 might lift recall to 0.95 but add distractors that lower the model's accuracy to 0.85, giving $0.95 \times 0.85 = 0.8075$, still better. These recall figures are illustrative numbers I chose, not measurements, but the structure is general: **end-to-end success is at most recall times selection accuracy**. This is the same "recall ceiling" the lecture lists as a retrieval-side problem of RAG, now applied to tools.

<!-- visual:f4-3 -->

## 4.6 Standard interfaces: REST, function calling and MCP

### Change the model, or change the description?

Toolformer, ToolkenGPT and Gorilla all *change the model to fit the tools*: every new API means more training data and another round of fine-tuning. The lecture's next move is to flip this around. Keep the model fixed and change how tools are *described*, so that any model can use any tool from a schema supplied at run time. The lecture names three generations of such interfaces, each aimed at a different reader:

| | REST API (human-facing) | Function calling (model-facing) | MCP (ecosystem-facing) |
|---|---|---|---|
| What exists | endpoints plus documentation | one JSON schema per tool | one protocol, any client |
| Who does what | auth per service | the model emits a name and arguments | servers expose tools, resources and prompts |
| Who reads the contract | the LLM must read the docs and hand-write requests | the model reads the schema; the harness validates and dispatches | tools are discovered at run time |
| Weakness | no machine-readable contract | schemas live in your codebase and must be rewritten for the next API | needs agreement across hosts and servers |

### REST

A **REST API** exposes resources over HTTP. The lecture's example is a GET request to a weather service for a city, answered with a status 200 and a small JSON object holding the temperature and conditions. The HTTP verbs map to actions: GET reads, POST creates, PUT updates, DELETE removes. REST was designed for human developers who read documentation, so the contract is prose. For a model, that is the limitation the lecture states: it must *know* the URL, the parameter names and the shape of the response.

### Function calling

**Function calling** replaces the prose by a schema. The harness gives the model a JSON description of each tool (name, description, parameters as a JSON Schema), the model answers with a structured call, and the harness validates, runs and returns the result. The lecture's example uses the name `get_weather` with one required string parameter `city`; the model's output is a call naming `get_weather` with the argument "Stanford". The remaining limitation is portability: a tool written for one provider's API has to be rewritten for the next.

### The Model Context Protocol

The **Model Context Protocol (MCP)** standardises the layer *between* applications and tool providers. The lecture's architecture slide names three roles:

- the **MCP host**, the application the user runs, which contains the model;
- an **MCP client**, a connector inside the host that holds a connection to one server;
- an **MCP server**, a program that exposes capabilities, which the lecture lists as tools, resources and prompts.

Messages are JSON-RPC 2.0. Two requests matter for tool use. In **tool discovery** the client sends a `tools/list` request, which means "what tools do you have?", and the server answers with a list in which each tool has a name, a title, a description and an `inputSchema` (a JSON Schema exactly like the one in Section 4.2). The lecture's example response also carries `ttlMs: 300000`, which is 300,000 ms or five minutes; I read it as a hint about how long the client may cache the list. In **tool execution** the client sends `tools/call` with the tool's `name` and its `arguments`, which must satisfy the listed `inputSchema`, and the response is a `content` array (for example one text item) that the host hands back to the model.

```
-> {"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}
<- {"jsonrpc":"2.0","id":2,"result":{"tools":[{"name":"weather_current",
     "title":"Weather Information","description":"Current weather for a location",
     "inputSchema":{"type":"object","properties":{"location":{"type":"string"},
       "units":{"enum":["metric","imperial"]}},"required":["location"]}}],
     "ttlMs":300000}}
-> {"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"weather_current",
     "arguments":{"location":"Stanford","units":"imperial"}}}
<- {"jsonrpc":"2.0","id":3,"result":{"content":[{"type":"text","text":"68F, partly cloudy"}]}}
```

Each response repeats the `id` of its request, which is how a client with several requests in flight knows which answer belongs to which question. A model's call is valid exactly when its arguments pass the validator on the listed `inputSchema`: `{"location": "Stanford", "units": "imperial"}` passes, `{"units": "imperial"}` fails for the missing required location, and `{"location": "Stanford", "units": "kelvin"}` fails the enumeration.

<!-- visual:f4-4 -->

The figure compares the three generations side by side and then zooms into the MCP roles. What to notice: the model-facing description (schema) is the same in function calling and in MCP; what MCP adds is *discovery at run time* and a *shared protocol*, so a server written once can be reused by many hosts.

> **Beyond the course: why a protocol, not just a schema?** Count integrations. If 4 model hosts each wanted to use 6 tool providers, with every pair wired by hand, you would write $4 \times 6 = 24$ connectors. With a shared protocol each host implements the client side once and each provider the server side once: $4 + 6 = 10$ pieces of work. With 10 hosts and 25 providers the counts are 250 against 35. This product-versus-sum argument is the usual case for any standard interface; it is my own illustration, not a figure from the lecture.

## 4.7 An MCP server in practice: a course LMS

The lecture's worked example turns an existing REST service, a course learning-management system (LMS), into MCP tools. The service has three routes: GET /assignments, GET /submissions and POST /grade. The goal is for a teaching-assistant agent to call them as tools named `list_assignments`, `get_submissions` and `post_grade`. The lecture does it with an MCP library that reads the service's OpenAPI description (a machine-readable catalogue of routes and their parameter types) and generates one tool per route. The schema of each tool comes from the OpenAPI types, and calling the tool sends the matching HTTP request. In outline:

```
spec   = fetch the LMS's OpenAPI document
server = server_from_openapi(spec, http_client, auth=inbound_check)
server.run(transport="http", port=8001)
```

The interesting design point is *two separate authentications*, because two separate trust relationships exist.

- **Inbound** authentication protects the MCP server from the agent's side: the agent must present a token (the lecture calls it the agent token), and the server checks it against the list of tokens it accepts, each mapped to a client identity such as "ta-agent".
- **Outbound** authentication protects the LMS: the server attaches its *own* credential (the LMS token), read from the environment and never shown to the model, to every HTTP request it makes.

The agent therefore never holds the LMS credential, and the LMS never learns about the agent's token. Each hop has its own secret, which can be rotated independently.

<!-- visual:f4-5 -->

The picture shows the two tokens on two different arrows and marks which side can see which secret. When you read it, ask: *what could an attacker who steals the agent token do?* Whatever the server's outbound credential permits, for every route the server exposes.

> **Beyond the course: the generated tool surface is also a permission surface.** Converting every route automatically also exposes `post_grade`, a write that changes records, to any holder of the agent token. In practice you would expose only the routes the agent needs, give the outbound credential the least privilege that works, and mark read operations separately from writes. The harness's `read_only` flag from Section 4.2 exists for the same reason.

## 4.8 Homework 1, Problem 5: the tool registry

The first assignment of the course asks you to build an agent harness from scratch, so the ideas above become code. Its Part 2 covers the tool machinery (Problems 5 to 8, worth 3, 4, 8 and 2 points) and then retrieval, a terminal, compaction, memory, an interactive layer and guardrails, which later chapters take up. The handout stresses an unusual point about grading: the *deterministic* tests do not depend on the text of your prompts, so they can stay green while the live scores, which do, are poor. Tool descriptions are prompt text, and you should expect to iterate on them as much as on the code.

### What the registry must do

Problem 5 (`tool_registry`) has, in the handout's words, no design decision. You build a class that holds the tools and offers three operations.

- **schemas()** returns one dictionary per tool, in registration order, with exactly the keys `name`, `description` and `parameters`. This list is everything the model will ever see of the tools.
- **validate(name, args)** looks the tool up and checks `args` against its parameter schema. It returns a failure result if the tool is unknown or the arguments are invalid, and `None` if the call can run. It never runs the tool and never raises. The handout points to the Draft 2020-12 validator of the Python `jsonschema` library.
- **execute(name, args)** validates, then runs the function as `fn(**args)`. It always returns a result and never raises.

The result of a call is a small record with a **status** and a **content** string. The content is what the model will read next. There are four statuses at this stage:

| Status | Meaning | What `content` holds |
|---|---|---|
| ok | the function ran and returned | the function's return value turned into text |
| unknown_tool | no tool has that name | a description of the error |
| invalid_args | arguments fail the schema; the function is *not* called | a description of the error |
| tool_error | the function raised an exception | a description including the exception's message |

A fifth status, denied, arrives with the interactive layer for calls a human refuses. The agent produces it, not the registry, since a denied call is never executed.

### Why validate is separate from execute

The handout gives the reason in a sentence: both the loop and the interactive layer rely on the property that the registry validates a call *separately* from running it. A call with a made-up tool name or wrong argument types should be bounced back to the model *before* anyone is asked to approve it. If validation were fused with execution, you could ask a user "may I delete this file?" for a call that was never going to run.

The behaviour, in pseudo-code:

```
execute(name, args):
    failure = validate(name, args)
    if failure is not None: return failure
    try:    return Result("ok", str(fn(**args)))
    except Exception as e: return Result("tool_error", describe(e))
```

> **Worked example 4.6: ten calls, four statuses**
>
> Take the schema of Section 4.2 for `search_emails` (a required string `query`, an optional integer `k` of at least 1, no other names) and a tool `read_email(email_id)` that raises a `KeyError` when the id does not exist. The registry returns:
>
> | Call | Status | Reason |
> |---|---|---|
> | search_emails with query "Thistledown" | ok | content is the function's return value as text |
> | search_emails with query "Thistledown", k = 0 | invalid_args | 0 is below the minimum of 1 |
> | search_emails with k = 3 only | invalid_args | required property query is missing |
> | search_emails with query "x", k = "3" | invalid_args | k is a string, not an integer |
> | search_emails with query "x", limit = 3 | invalid_args | additional property limit is forbidden |
> | search_emails with query "x", k = true | invalid_args | a JSON boolean is not an integer |
> | search_emails with query "x", k = 3.0 | ok | 3.0 has no fractional part; Draft 2020-12 accepts it as an integer |
> | search_email (misspelled) with query "x" | unknown_tool | no tool has this name |
> | read_email with id "e1" | ok | the email exists |
> | read_email with id "e9" | tool_error | the function raised KeyError: 'e9', which becomes the content |
>
> The last two rows show the difference between a *bad call* (rejected before running, the function untouched) and a *good call that fails* (the function ran and raised). The next section's loop treats them differently: the first counts toward a streak of malformed replies, the second does not.

The two rows with `true` and `3.0` are easy to get wrong: in Python, `True` is an instance of `int`, so a hand-written check using `isinstance(x, int)` accepts it, while JSON Schema does not. This is a good reason to use a standard validator instead of your own.

## 4.9 Homework 1, Problem 6: designing the tool-call protocol

### The problem

Provider APIs have tool calling built in: you pass the schemas in a separate field and the API returns structured calls. The course's model wrapper does not. It takes a list of messages and returns *a string*, with no role for tool results. So your code must do three jobs in plain text, with no model involved: describe the tools in the system prompt and say how to write a call; parse a call out of the model's reply; and decide how a tool result is written back into a message. Problem 6 (`tool_protocol`, 4 points) asks for three functions:

- **render_tools(schemas)** returns the text that goes into the system prompt;
- **parse_response(text)** returns the reply text with the call removed and stripped of surrounding whitespace, plus the tool call (a name and an argument dictionary) or no call. A reply may contain at most one call; if it holds several calls, or a call you cannot parse, you set an error and return no call. It never raises;
- **format_tool_call(text, call)** writes a reply that holds the given text and call *in your format*. Parsing it must give back the same name and arguments *with their JSON types*. The deterministic tests use this function to write calls without knowing your format.

Two rules make the problem harder than it looks. If a formatted reply is cut off at *any* character, the parser must return either no call or exactly the original call, and a cut inside the arguments must set the error. And an argument value may be *any* string, including one that holds a complete call written in your own format. The first rule is realistic: a model that hits its token limit stops mid-sentence. The second is adversarial: a user can paste text into an email that the model then copies into an argument.

The format itself is your design decision (the handout suggests, for example, a JSON object in a fenced block or XML-style tags). The live test gives the grading model your rendered tools and 20 requests, and at least 18 replies must parse to a call to the right tool with right arguments. So the prompt text matters as much as the parser.

### A format that provably meets the two rules

Use two marker strings, an opening tag and a closing tag, around a JSON object with the keys `name` and `args`:

```
<tool_call>{"name":"search_emails","args":{"query":"Thistledown","k":5}}</tool_call>
```

The naive implementation writes `json.dumps(call)` between the tags. It fails the second rule: if an argument value contains the closing tag, the parser sees the closing tag too early, passes truncated JSON to the JSON parser and reports an error for a perfectly good call. The repair is to make it *impossible* for either tag to appear inside the payload. The less-than character `<` is the first character of both tags. JSON allows any character in a string to be written as a six-character escape: `<` is `\u003c`. So after serialising, replace every `<` by `\u003c`. The JSON parser reads the escape back as `<`, so no information is lost, and the payload now contains no `<` at all.

> **Theorem 4.1 (safe framing).** Let $T$ be a text containing neither tag (any separating newline counts as part of $T$) and let $F = T + \texttt{<tool\_call>} + P + \texttt{</tool\_call>}$ where $P$ is the JSON serialisation of the call object (finite numbers only, as JSON requires) with every `<` escaped (so $P$ has no `<`). Define the parser: (1) if the reply has no opening tag, return no call and no error; (2) if it has more than one opening tag, or no closing tag after the opening tag, or more than one closing tag, return no call and an error; (3) otherwise parse the text between the tags as JSON and return the call, or an error if it is not a JSON object with a string `name` and an object `args`. Then (a) the parser returns exactly the original name and arguments, with their JSON types; and (b) for every proper prefix $F'$ of $F$ the parser returns no call, and if $F'$ contains the complete opening tag it also sets the error.

**Proof.** (a) Both tags contain exactly one `<`, as their first character, so any occurrence of a tag starts at a `<`. The `<` characters of $F$ are: some in $T$ (possibly), the one starting the opening tag, none in $P$, and the one starting the closing tag. A tag that starts at a `<` inside $T$ would have to continue with the characters `tool_call>` or `/tool_call>`; either these lie inside $T$, which would then contain a tag (excluded), or they run past the end of $T$, but the next character after $T$ is the `<` of the opening tag, not `t` or `/`. So the only opening tag in $F$ is the one we wrote, and the only closing tag is the one we wrote, after it. Hence rule (3) applies and the text between them is $P$. $P$ is valid JSON (the escape `\u003c` is a legal JSON escape), and JSON parsing undoes the escape, so the parse gives back the original object, including the distinction between the integer 3, the float 3.0, the string "3" and the boolean true, which JSON writes differently. One detail needs care: could the inserted backslash be swallowed by a backslash that was already there? A JSON serialiser writes a literal backslash as `\\` (two characters) and never writes `\<`. So every `<` in the serialised text is preceded by an even number of backslashes, and the inserted `\u003c` starts a fresh escape sequence.

(b) Let $F'$ be a proper prefix. If $F'$ ends before the opening tag is complete, then there is no opening tag in $F'$ (the text $T$ has none and a partial tag is not a tag), and the parser returns no call, no error: rule (1). If $F'$ contains the complete opening tag but is shorter than $F$, it lacks the complete closing tag, because the closing tag occurs only at the very end of $F$ (the payload $P$ has no `<`). By rule (2) the parser returns no call and an error. Since $F'$ is shorter than $F$ in either case, the parser never returns a call for a proper prefix. $\blacksquare$

The theorem has a price and an assumption, both worth knowing. The price: each `<` inside an argument costs six characters instead of one. The assumption: the model's own prose $T$ contains no tag. If the model writes a tag in its prose, the parser will treat it as a call attempt. A real harness would count that as a malformed reply and let the loop send the error back (Section 4.10).

I verified the theorem on a mechanical test: for three prose strings and three argument dictionaries (empty, a typical one, and a nasty one whose values include a complete nested call, the closing tag, a backslash followed by `<`, a boolean, a null, a float, the string "3" and a non-ASCII letter), the parser was run on *every* prefix of the formatted reply. Each time it returned either nothing or the exact original call, only at full length, and an error for every cut inside the call.

> **Key idea: parsing must be total and cut-safe**
>
> A parser that reads model output must never raise, never guess, and never act on a half-written call. "Either no call or exactly the original call" is the whole safety contract: a truncated reply may lose an action, but it can never invent a different one.

### Writing the tool results back

You also choose how a result is shown to the model: as a user message beginning with a fixed word such as `TOOL_RESULT`, followed by the status and the content, is enough. Putting the *status* in the message matters, because "invalid_args" tells the model its call was malformed, which is a different repair from "tool_error". The loop below requires that this text appear verbatim in the next model call.

## 4.10 Homework 1, Problems 7 and 8: the agent loop and the Cardinal toolset

### The loop

Problem 7 (`agent_loop`, 8 points) is the longest of the four. You implement `session.send`, which runs the loop for one user message. The handout traces the pattern to ReAct (Yao et al., 2023), which showed that a model answers hard questions better when it alternates between emitting text and emitting actions, with each action's result appended before the model continues. The loop is the one of Chapter 1, now concrete:

```
messages = [system_prompt + render_tools(schemas), user_message]
while budgets not exhausted:
    reply  = lm(messages)
    parsed = parse_response(reply)
    if parsed has an error:        send error text back, count a malformed reply
    elif parsed has no call:       return the final answer   (status done)
    else:                          result = registry.execute(call)
                                   if unknown_tool or invalid_args: count a malformed reply
                                   else:                              reset the count
                                   append result in your format
```

`send` must never raise because of anything the model writes or a tool does. It returns the reply text (never empty), a copy of the transcript, and one of four statuses:

| Status | When |
|---|---|
| done | the model gave a final answer |
| max_turns | the send has made `max_turns` model calls |
| token_budget | the tokens used by the send have reached `token_budget` |
| malformed | the model wrote three malformed replies in a row |

Three of the handout's rules are subtle and deserve a derivation.

**Both budgets are checked before each model call.** So a final answer on the call that *crosses* the token budget is still `done`: you only stop when you are *about* to start another call. The token total is the sum, over model calls, of the tokens in the messages sent plus the tokens of the reply.

**A malformed reply** is one for which the parser sets an error, or for which the registry returns `unknown_tool` or `invalid_args`, or where the model call raises a truncation exception. After it you send the error text back so the model can repair the call. Three in a row end the send. A well-formed reply resets the count, and so does a call that was well-formed but whose tool raised (`tool_error`): the model did its part correctly.

**Every tool result and error text must appear verbatim in the next model call.** The model can only correct what it can read.

The handout also leaves one decision to you. In the tests a reply with no call is the final answer, but real models sometimes write "I'll look that up" without calling anything. You choose whether to accept that as the answer or to prompt the model to continue.

### A traced example with a toy token counter

To see the budget rules operate, I use a toy counter that charges $\lceil \text{characters}/4 \rceil$ tokens per message, and a one-tool registry (`add`). The system prompt (84 characters, 21 tokens) names the tool and the call format; the user message "What is 2 plus 3 ?" has 18 characters (5 tokens). The model's script is: reply 1 calls the tool, reply 2 gives the answer.

> **Worked example 4.7: counting tokens through two model calls**
>
> *Model call 1.* Messages sent: system (21) and user (5), so 26 tokens in. The reply is the call `<tool_call>{"name":"add","args":{"a":2,"b":3}}</tool_call>`, 58 characters, 15 tokens. Running total: $26 + 15 = 41$. The registry returns status ok, content 5. The harness appends the result message "TOOL_RESULT ok: 5" (17 characters, 5 tokens).
>
> *Model call 2.* Messages sent: system, user, the first reply and the result: $21 + 5 + 15 + 5 = 46$ tokens in. The reply "2 plus 3 is 5." has 14 characters, 4 tokens. Running total: $41 + 46 + 4 = 91$. The reply has no call, so the status is done.
>
> Now vary the budget. With `token_budget = 91`: before call 2 the total is 41, below 91, so call 2 runs; it ends the total at 91, which reaches the budget, but it was the final answer, so the status is still done. With `token_budget = 42`: also done (41 < 42 before call 2). With `token_budget = 41`: the total after call 1 is already 41, so the check *before* call 2 stops the send with status token_budget after one model call. With `max_turns = 1` the send stops after one call with status max_turns; with `max_turns = 2` it is done.

<!-- visual:f4-6 -->

Notice the growth of the "tokens in" column, 26 and then 46. Each model call re-sends the entire conversation. If the system prompt and user message together take $s$ tokens and each round trip (a reply plus a result) adds $g$ tokens, then the $j$-th call sends $s + (j-1)g$ tokens and $T$ calls send

$$
\sum_{j=1}^{T}\big(s + (j-1)g\big) \;=\; Ts + g\,\frac{T(T-1)}{2}
$$

tokens in total, since $1 + 2 + \cdots + (T-1) = T(T-1)/2$. In our example $s = 26$ and $g = 20$ ($15 + 5$): two calls send $2 \times 26 + 20 \times 1 = 72 = 26 + 46$ tokens. Ten calls would send $10 \times 26 + 20 \times 45 = 1{,}160$. The growth is *quadratic* in the number of calls, which is why the token budget, and later the compaction of Chapter 6, matter more than they first seem to.

> **Worked example 4.8: three streaks of malformed replies**
>
> Write G for a well-formed tool call, E for a call whose tool raised (a well-formed call with status tool_error), A for a final answer, and M for a malformed reply (unparseable JSON, a missing required argument, or an unknown tool). With the default limit of three malformed replies in a row:
>
> | Script | Result |
> |---|---|
> | M, M, M | malformed after 3 calls |
> | M, M, G, M, M, A | done after 6 calls: the good call G reset the count |
> | M, M, G, M, M, M | malformed after 6 calls: the second streak reaches three |
> | M, M, E, M, M, A | done after 6 calls: E is well formed, so it also resets the count |

### The Cardinal toolset

The agent you build serves a fictional company, Cardinal Energy, whose employees ask questions about a handbook and an email archive. Problem 8 (`cardinal`, 2 points) fixes the **toolset**: ten tools whose names, argument schemas and read-only flags are defined by the course, while your code supplies the descriptions and the functions.

| Tools | Role |
|---|---|
| search_emails, read_email, email_qa, daily_digest | your Part 1 pipelines as tools: BM25 search, one email by id, question answering, digest of one day |
| search_docs, read_doc | retrieval over company documents (Problem 9) |
| run_terminal | a sandboxed terminal (Problem 10); the only tool that is not read-only |
| remember, recall, ask_user | memory (Problem 12) and asking the user (Problem 13) |

The problem is about wiring, not features: `run_agent_session(lm, None, config)` must return a working session with all ten tools registered *before every tool is finished*. A tool is a plain Python function that the registry calls with keyword arguments, so `search_emails` is `def search_emails(query: str, k: int = 5) -> str`, and a helper builds its `ToolSpec` from your description and function. Two rules deserve a reason. Creating a session must *not read the email archive*: build the index on first use, because opening a session should be instant and tests create many sessions. And when `tools` is an explicit list, the session has exactly those tools, plus `ask_user` if a user is configured and `remember` and `recall` if a memory directory is set. The system prompt of a full session must name all ten.

Notice how the earlier parts compose: the registry (Problem 5) validates and runs, the protocol (Problem 6) turns text into calls and results into text, the loop (Problem 7) alternates them under limits, and the toolset (Problem 8) fills the registry. A deterministic test replaces the model by a scripted list of replies, so you can build all of it before spending a single token on a live model.

## 4.11 Evaluating tool use

A tool-using agent can fail in several layers, and one benchmark cannot see all of them. The lecture presents three families, ordered by how much of the interaction they test: a single call, a chain of steps, and a conversation with a user.

### BFCL: single calls, checked by structure

The **Berkeley Function-Calling Leaderboard** (BFCL, Patil et al., 2025) evaluates how well a model invokes functions. The lecture lists its design:

- **AST-based offline evaluation**: parse the model's call into a tree and compare it with the accepted answer, as in Worked example 4.4, with no execution needed;
- **execution** of the function for real-world evaluation;
- **state-based evaluation** for multi-step and multi-turn calls: instead of comparing the calls, compare the *state* of the world afterwards;
- datasets drawn from real-world use cases with several taxonomies of function calling, covering Python, C++, Java and SQL, and including **relevance and irrelevance** tests, where none of the offered functions fits the request.

The lecture illustrates three categories with a tiny set of functions, `add(a, b)` and `mult(a, b)`. In *multiple functions*, the user asks "What is 2 + 3?" and the right output is `add(a=2, b=3)`. In *parallel functions*, "What is (2+3) and (4+5)?" needs two calls, `add(a=2, b=3)` and `add(a=4, b=5)`. In *relevance detection*, the user asks "What is 2×3?" but only `add` is on offer; the right behaviour is to *refuse*, saying that the request is multiplication and only addition is available.

> **Worked example 4.9: scoring a call, the BFCL way**
>
> Compare model outputs with the gold answers by matching trees, ignoring the order of parallel calls.
>
> - Multiple functions: the output `add(a=2, b=3)` equals the gold call. Score 1.
> - Parallel functions: the output `add(a=4, b=5)`, `add(a=2, b=3)` has the right two calls in the other order. Order is ignored, so score 1. The output `add(a=2, b=3)` alone is missing one call: score 0.
> - Relevance detection: the gold answer is *no call*. An output with no call scores 1. The output `add(a=2, b=3)`, which forces the wrong function onto a multiplication, scores 0.
> - Wrong function: `mult(a=2, b=3)` where `add(a=2, b=3)` is gold scores 0, and so does a call with swapped values `add(a=3, b=2)`, because the *values* of named arguments differ.
>
> Relevance detection is an instructive test because the cheapest strategy for a model, always call something, fails it.

### ToolBench: many real tools, multiple steps

**ToolBench**, built for ToolLLM (Qin et al., 2023), measures what happens at scale: real RapidAPI services, with instructions that need several calls chained, so selection from a large catalogue, ordering of calls and use of intermediate results are all tested. The lecture does not give ToolBench's scoring rules, so I do not state them here.

### tau-bench: tools, an agent and a user

**τ-bench** (Yao et al., 2024) tests the *conversation*: a customer-service agent that must follow a domain's policies while talking to an LLM-simulated user, graded on the final database state (this description comes from the evaluation lecture later in the course). The failures it can expose, such as following a policy the user wants broken, are invisible to single-call benchmarks.

### Reliability: pass@k and pass^k

An agent that works once is not an agent you can deploy. The lecture presents two ways of summarising several trials of the same task. Suppose you ran $n$ trials and $c$ of them succeeded, and you ask about $k$ trials drawn from those $n$ without replacement.

- **pass@k** is the probability that *at least one* of the $k$ drawn trials succeeded. It measures *capability*: could the agent do it if you let it retry?
- **pass^k** (read "pass hat k", introduced in τ-bench) is the probability that *all* $k$ drawn trials succeeded. It measures *reliability*: would the customer be happy every time?

Counting the ways to pick $k$ of the $n$ trials (the number of ways is the binomial coefficient $\binom{n}{k}$), there are $\binom{c}{k}$ ways to pick $k$ successes, and $\binom{n-c}{k}$ ways to pick $k$ failures, which is the only way to have *no* success. Dividing by the total number of selections:

$$
\text{pass}^{k} = \frac{\binom{c}{k}}{\binom{n}{k}}, \qquad \text{pass@}k = 1 - \frac{\binom{n-c}{k}}{\binom{n}{k}}.
$$

By convention $\binom{m}{k} = 0$ when $k > m$. If the trials were independent with a success probability $p$, the simple approximation is $p^k$ for "all succeed" and $1 - (1-p)^k$ for "at least one succeeds".

> **Worked example 4.10: the same agent, two verdicts**
>
> An agent attempts a task 8 times and succeeds 6 times, so $n = 8$, $c = 6$. Draw $k = 3$ of the trials. There are $\binom{8}{3} = 56$ ways. The ways to draw three successes are $\binom{6}{3} = 20$, so pass^3 = 20/56 = 5/14 = 0.3571. The ways to draw three failures are $\binom{2}{3} = 0$ (only 2 failures exist), so pass@3 = 1 − 0 = 1. The same data say "this agent can do the task" (pass@3 = 1.0) and "you will get a perfect run of three only 36 percent of the time" (pass^3 = 0.3571). With the independent approximation, $p = 6/8 = 0.75$ gives $0.75^3 = 0.4219$, a little higher than the exact value 0.3571, because sampling *without* replacement from a finite set of 8 trials removes a success each time.
>
> For other values of $k$ with the same data: pass^1 = pass@1 = 0.75 (the two measures agree at $k = 1$); pass^2 = 15/28 = 0.5357 and pass@2 = 27/28 = 0.9643; pass^6 = 1/28 = 0.0357; and pass^7 = 0, since there are only six successes to draw from.

<!-- visual:i4-2 -->

Move $k$ up with $n$ and $c$ fixed and watch the two curves fan apart: one climbs to 1, the other falls to 0 (when $0 < c < n$). At $k = 1$ they coincide. Then vary $c$ with $k$ fixed and notice how steeply pass^k punishes an agent that is only 90 percent reliable.

Two properties explain what you see, and the second is the reason τ-bench reports pass^k.

> **Proposition 4.2.** For $0 \le c \le n$ and $1 \le k < n$: (a) $\text{pass}^{k+1} \le \text{pass}^{k}$, and if $k < c$ then $\text{pass}^{k+1} = \text{pass}^{k}\cdot\dfrac{c-k}{n-k}$; (b) $\text{pass}^{k} \le \text{pass@}k$.

**Proof.** (a) Use $\binom{m}{k+1} = \binom{m}{k}\frac{m-k}{k+1}$, which follows by writing both binomials with factorials. Then

$$
\frac{\binom{c}{k+1}}{\binom{n}{k+1}} = \frac{\binom{c}{k}\,\frac{c-k}{k+1}}{\binom{n}{k}\,\frac{n-k}{k+1}} = \frac{\binom{c}{k}}{\binom{n}{k}}\cdot\frac{c-k}{n-k}.
$$

Since $c \le n$ we have $c - k \le n - k$, and $n - k > 0$, so the factor $(c-k)/(n-k)$ is at most 1; for $k \ge c$ the numerator $\binom{c}{k+1}$ of pass^{k+1} is already 0 (there are fewer than $k+1$ successes to draw), so pass^{k+1} = 0 ≤ pass^k. So pass^k never increases with $k$. (b) pass^k is the probability that all $k$ drawn trials succeed, and pass@k the probability that at least one does. The first event is contained in the second, so its probability is no larger. $\blacksquare$

*Numerical check of (a):* with $n = 8$, $c = 6$, $k = 2$: pass^3 = pass^2 × (6 − 2)/(8 − 2) = (15/28) × (4/6) = 60/168 = 5/14, which matches Worked example 4.10.

An agent with a 90 percent per-trial success rate looks excellent at $k = 1$ but has only $0.9^8 = 0.4305$ chance to succeed in all of 8 independent trials, and one with 99 percent has $0.99^8 = 0.9227$. A fair coin flipper (success 0.5) gets at least one success in 8 trials with probability $1 - 0.5^8 = 0.9961$ but all 8 with probability $0.0039$. If you consider reliability the product you are building, pass^k is the honest number.

## 4.12 Failure modes in tool use

The lecture closes with a taxonomy of the ways tool use fails, arranged by the scale of the interaction. I add, in the right-hand column, which defence from this chapter targets it. The mapping is my own synthesis.

| Scale | Failure | What it looks like | Where the defence sits |
|---|---|---|---|
| Single call | Selection | the wrong tool, or a tool when none was needed | description wording, tool retrieval (4.5), relevance tests (4.11) |
| Single call | Arguments | made-up fields, wrong types or units | schema validation: `invalid_args` (4.8) |
| Single call | Hallucinated tool | a call to an API that does not exist | `unknown_tool` and AST matching (4.5, 4.8) |
| Multi-step chain | Sequencing | skips a prerequisite call, wrong order | state-based evaluation (4.11), loop design |
| Multi-step chain | Recovery | retries the same failing call instead of backing off | the malformed-streak limit and `max_turns` (4.10) |
| Conversation | Policy | acts where the rules say not to | deny rules and approval (later chapters) |
| Conversation | Interaction | assumes instead of asking the user | an `ask_user` tool (4.10) |
| Conversation | Non-determinism | passes once, fails on the retry | pass^k (4.11) |

Three observations connect the table to the chapter. First, the cheapest defences are the *mechanical* ones. A validator turns "made-up fields" into a message the model can read and fix at essentially zero cost, and the error text returned by the registry is part of the prompt for the next turn. Second, some failures cannot be caught by any single check. A skipped prerequisite or a policy violation can be perfectly well-formed at the level of every individual call, which is why BFCL adds state-based evaluation and τ-bench grades the final database state. Third, the retry loop is where cost is lost: an agent that repeats a failing call burns tokens quadratically (Section 4.10), so the limits on turns, tokens and malformed streaks are not safety decorations but part of the economics.

Finally, an honest limit of this chapter: tool *quality* matters as much as tool *calling*. The handout says that descriptions are what the model reads when it decides whether and how to call a tool, and that live scores depend on them. A well-validated call to a tool with a vague description is still a wrong call. When your agent misbehaves, read the descriptions as if you were the model before you touch the loop.

## 4.13 Exercises

1. **(Concept)** Classify each request by what the model lacks (exact computation, knowledge it never saw, or reach into the world), name a suitable tool, and say whether the tool should be read-only: (a) "What is 31,415 × 27,182?" (b) "What is ACME's share price right now?" (c) "Summarise our private HR policy PDF." (d) "Put a meeting in my calendar for Friday at 10." (e) "Who won yesterday's match?"
2. **(Computation)** (a) Compute 17,423 × 892 by partial products, splitting 892 = 800 + 90 + 2. (b) A model claims 31,415 × 27,182 = 853,922,350. Run the casting-out-nines check. Does the claim pass? Is it correct? What does this show about the check?
3. **(Computation)** In a Toolformer filter with weights $w = (1, 0.6, 0.2)$, the three next tokens after a candidate call have probabilities (0.10, 0.20, 0.30) with no call, (0.12, 0.18, 0.30) for the call without its result, and (0.50, 0.40, 0.45) with the call and its result. Compute the three losses, the baseline $L^-$, the gain, and decide whether the call survives for $\tau_f = 1.5$ and for $\tau_f = 2.0$.
4. **(Computation)** A ToolkenGPT training sequence reads "the cost conv N/A N/A dollars", where conv is the toolken, which replaces the first result token, and the next two result tokens are N/A. The model assigns probabilities 0.5 to "the", 0.2 to "cost", 0.25 to the toolken and 0.8 to "dollars". (a) Compute the masked loss. (b) Suppose instead the N/A positions were *not* masked and the model gave each of them probability 0.01. What would the loss be? (c) How many trainable numbers do 300 toolkens need if the hidden size is 4096?
5. **(Application)** An agent has 1,200 tools, each described in about 180 tokens, and a 200,000-token window. (a) What fraction of the window do the full descriptions need? (b) What fraction do the top 8 retrieved descriptions need? (c) If recall at 8 is 0.85 and the model picks correctly 92 percent of the time when the right tool is shown, what is the best possible end-to-end success? (d) If raising the retrieval depth to 20 gives recall 0.93 at the same selection accuracy, what is the new bound?
6. **(Application)** Using the database of Section 4.5 and the reference `post_grade(submission_id=12, score=90, comment="good")`, classify each candidate with the six-step rule: (a) `post_grade(score=90, submission_id=12)`; (b) `post_grade(submission_id=12, score="90")`; (c) `post_grade(submission_id=12)`; (d) `submit_grade(submission_id=12, score=90)`; (e) `post_grade(submission_id=12, score=90, points=5)`; (f) `post_grade(submission_id=12, score=90, comment="great")`; (g) `list_assignments(course_id="CS329Z")`.
7. **(Computation)** With the registry of Worked example 4.6 and a tool `add(a, b)` whose schema requires two numbers and forbids other names, give the status of: (a) read_email with email_id 17; (b) search_emails with query ""; (c) search_emails with query "x" and k = 2.5; (d) search_emails with query ["a"]; (e) add with a = 1, b = 2, and give the content; (f) add with a = "1", b = 2; (g) read_email with no arguments; (h) add with a = 1, b = 2, c = 3.
8. **(Computation)** Reproduce the BM25 score of get_weather in Worked example 4.5. Give the four matching query words, the number of documents containing each, the idf of each, the term contribution of each, and their sum. Which tool's score consists only of the term for the word "a"?
9. **(Concept)** Name the failure mode (selection, arguments, hallucinated tool, sequencing, recovery, policy, interaction, non-determinism) for each and the cheapest defence from this chapter: (a) the agent calls `search_emails` with the extra field `max_results`; (b) the agent calls `email_summary`, which no tool defines; (c) the agent issues a refund before looking up the order; (d) after `read_email` fails on id "e9", the agent repeats the same call six times; (e) the agent issues a refund that the policy forbids; (f) the user says "change my flight" and the agent picks a date itself; (g) the same task passes in 3 of 5 runs.
10. **(Computation)** An agent attempts a task 12 times and succeeds 9 times. Compute pass^k and pass@k for $k = 2$ and $k = 4$ as exact fractions and decimals, and compare with the independent approximations $p^k$ and $1 - (1-p)^k$ for $p = 9/12$.
11. **(Application)** A customer-service agent has a per-trial success probability $p$, and trials are independent. (a) What is the chance of 8 successes in 8 for $p = 0.9$, 0.98 and 0.99? (b) What per-trial probability do you need so that pass^8 is at least 0.9?
12. **(Computation)** Use the toy token counter of Section 4.10 (a message costs $\lceil \text{characters}/4\rceil$ tokens), the same system prompt (21 tokens), user message (5 tokens), call reply (15 tokens) and result message (5 tokens), and the final answer "2 plus 3 is 5." (4 tokens). The model script is: call, call, final answer. (a) Make the table of tokens in, tokens out and running total for each call. (b) What status and how many model calls result for `token_budget` equal to 100, 102, 103 and 172? (c) What happens with `max_turns` equal to 2? (d) Check the total input tokens against the formula $Ts + gT(T-1)/2$.
13. **(Computation)** Using the rules of Section 4.10 (three malformed replies in a row end the send; the limit on model calls is 20 here unless stated), give the status and the number of model calls for each script. Letters: M malformed, G a well-formed successful call, E a well-formed call whose tool raises, A a final answer. (i) M, G, M, M, G, M, M, M (ii) M, M, G, A (iii) six replies E, E, E, E, E, E with `max_turns` = 6 (iv) M, M, E, M, M, A. Which failure mode of Section 4.12 does (iii) illustrate?
14. **(Application)** (a) Write the MCP `tools/call` request that asks the course server for the open assignments of the course "CS329Z", using the schema with a required string `course_id` and an optional `status` that must be "open" or "closed". Check it against the schema, then check the same call with status "late". (b) In the LMS example there are two tokens, the agent token and the LMS token. State which authentication each protects, and what an attacker could do with each token if stolen.
15. **(Application)** An agent's system prompt and first user message take $s = 300$ tokens, and every round trip (a call plus its result) adds $g = 250$ tokens. Count only input tokens. (a) How many input tokens do $T = 10$, 11 and 12 calls use in total? (b) With `token_budget` = 15,000 and the rule "check before each model call", how many calls are made, and by how much is the budget exceeded?
16. **(Proof)** (a) Show that the naive format, `<tool_call>` followed by the JSON text of the call followed by `</tool_call>`, fails the round trip for the argument value "</tool_call>". (b) Prove that after replacing every `<` in the serialised call by `\u003c`, the result contains no `<`, and that JSON parsing returns the original string even when the argument holds a backslash directly before a `<`. (c) How many characters does the escaping add for an argument made of 10 characters `<`?
17. **(Proof)** Prove that pass@k is non-decreasing in $k$: for $0 \le c \le n$ and $1 \le k < n$, pass@$(k+1) \ge$ pass@$k$. Then compute pass@3 for $n = 8$, $c = 2$ and compare it with pass@1.

### Solutions

> **Solution 4.1**
>
> (a) 31,415 × 27,182 is an *exact computation*: calculator or code interpreter. The tool is read-only (it changes nothing). The product is 853,922,530.
>
> (b) A current share price is *live state*, which is reach into the world: a market-data API. Read-only.
>
> (c) A private PDF is *knowledge the model never saw*: retrieval over the internal corpus (Chapter 3). Read-only.
>
> (d) Creating a calendar event is *reach with a side effect*: a function-calling tool for a calendar API. It is **not** read-only, so a real harness should ask for approval.
>
> (e) Yesterday's match is a *post-cutoff event*: web search or a news API. Read-only.
>
> The classification matters for design: the read-only tools can run automatically, the one with a side effect needs a gate.

> **Solution 4.2**
>
> (a) 17,423 × 800 = 13,938,400; 17,423 × 90 = 1,568,070; 17,423 × 2 = 34,846. The sum is 13,938,400 + 1,568,070 = 15,506,470, and 15,506,470 + 34,846 = 15,541,316.
>
> (b) Digit sums: 3+1+4+1+5 = 14, remainder 5 on division by 9; 2+7+1+8+2 = 20, remainder 2. The product should have remainder 5 × 2 = 10, which is 1. The claimed answer 853,922,350 has digit sum 8+5+3+9+2+2+3+5+0 = 37, remainder 1. It **passes** the check. But it is wrong: 31,415 × 27,182 = 31,415 × 27,000 + 31,415 × 182 = 848,205,000 + 5,717,530 = 853,922,530. The claim exchanges the last-but-two digit 5 and the last-but-one digit 3, and the error is 853,922,530 − 853,922,350 = 180, a multiple of 9. A transposition of two digits always changes a number by a multiple of 9, so the nines check cannot see it. The check can *refute* an answer, but never *prove* one; a tool whose output you can recompute independently (or run twice by different methods) is stronger evidence.

> **Solution 4.3**
>
> No call: $-\ln 0.10 = 2.3026$; $-0.6\ln 0.20 = 0.6 \times 1.6094 = 0.9657$; $-0.2\ln 0.30 = 0.2 \times 1.2040 = 0.2408$. Sum $L = 3.5090$.
>
> Call without result: $-\ln 0.12 = 2.1203$; $0.6 \times 1.7148 = 1.0289$; $0.2408$. Sum $3.3899$.
>
> Call with result: $-\ln 0.50 = 0.6931$; $0.6 \times 0.9163 = 0.5498$; $0.2 \times 0.7985 = 0.1597$. Sum $L^+ = 1.4026$.
>
> The baseline is the smaller of 3.5090 and 3.3899, so $L^- = 3.3899$ (the version with the call but without its result). Gain: $3.3899 - 1.4026 = 1.9873$. For $\tau_f = 1.5$: 1.9873 ≥ 1.5, the call is kept. For $\tau_f = 2.0$: 1.9873 < 2.0, the call is discarded.
>
> The lesson: the baseline here is the call *without* result, not "nothing", which is why you must take the minimum. Using the no-call loss 3.5090 as the baseline would have given gain 2.1064 and wrongly kept the call at $\tau_f = 2.0$.

> **Solution 4.4**
>
> (a) Only four positions count. The terms are $-\ln 0.5 = 0.6931$, $-\ln 0.2 = 1.6094$, $-\ln 0.25 = 1.3863$ and $-\ln 0.8 = 0.2231$. The total is 3.9120 (the rounded terms add to 3.9119; the exact sum is 3.9120).
>
> (b) Two N/A positions each with probability 0.01 would add $2 \times (-\ln 0.01) = 2 \times 4.6052 = 9.2103$, giving 13.1224. Masking avoids punishing the model for a number it is supposed to leave to the tool.
>
> (c) $300 \times 4096 = 1{,}228{,}800$ trainable numbers.

> **Solution 4.5**
>
> (a) $1{,}200 \times 180 = 216{,}000$ tokens. That is $216{,}000/200{,}000 = 1.08$, so 108 percent of the window: the descriptions alone do not fit.
>
> (b) $8 \times 180 = 1{,}440$ tokens, which is $1{,}440/200{,}000 = 0.0072$, or 0.72 percent.
>
> (c) $0.85 \times 0.92 = 0.782$.
>
> (d) $0.93 \times 0.92 = 0.8556$. Deeper retrieval raises the bound from 0.782 to 0.8556 *if* selection accuracy stays at 0.92. With more candidates shown, it often drops, and the bound can fall: the best depth is an empirical question.

> **Solution 4.6**
>
> (a) Match: order is irrelevant and the optional `comment` may be omitted.
> (b) Wrong value: the string "90" is not the number 90.
> (c) Missing required argument: `score` is required.
> (d) Hallucinated API: `submit_grade` is not in the database.
> (e) Unknown argument: `points` is not a parameter of `post_grade`.
> (f) Wrong value: the reference comment is "good".
> (g) Wrong API: a real function, but not the one the reference calls.
>
> The order of tests matters: (d) is decided first (name not in the database), (g) second (name in the database but different from the reference), then the argument tests.

> **Solution 4.7**
>
> (a) invalid_args: 17 is a number, but `email_id` must be a string. (b) ok: the empty string is a string, the schema has no minimum length; the content is the function's return value as text ("5 hits for " in the toy function). (c) invalid_args: 2.5 is not an integer. (d) invalid_args: a list is not a string. (e) ok, content "3". (f) invalid_args: "1" is a string and the schema asks for a number. (g) invalid_args: the required property `email_id` is missing. (h) invalid_args: `c` is an additional property and the schema forbids them.
>
> Note that (b) is accepted: a schema checks *type*, not *meaning*. An empty query that wastes a call is a design question for the tool's description or an extra `minLength` keyword, not something the registry can guess.

> **Solution 4.8**
>
> The query words are what, is, the, current, weather, in, a, city. get_weather ("current weather for a city temperature forecast", 7 words) contains four of them: current, weather, a, city. With $N = 5$ documents, $k_1 = 1.5$, $b = 0.75$, $\overline{|d|} = 7.2$ and $|d| = 7$, the length factor in the denominator is $1 + 1.5(0.25 + 0.75 \times 7/7.2) = 2.46875$, and every term has numerator $f (k_1+1) = 2.5$, so each term is $\mathrm{idf} \times 2.5/2.46875 = \mathrm{idf} \times 1.0127$.
>
> - weather: $n = 1$, idf = ln 4 = 1.3863, term 1.4038.
> - city: $n = 1$, same, term 1.4038.
> - current: $n = 2$ (get_weather and get_stock_price), idf = ln(1 + 3.5/2.5) = ln 2.4 = 0.8755, term 0.8866.
> - a: $n = 3$ (get_weather, get_stock_price, send_email), idf = ln(1 + 2.5/3.5) = 0.5390, term 0.5458.
>
> The sum, before rounding the terms, is 4.2401. send_email (7 words, same length as get_weather) contains only "a" from the query, so its entire score is 0.5458.

> **Solution 4.9**
>
> (a) Arguments (a made-up field): schema validation with `additionalProperties: false`, which returns invalid_args. (b) Hallucinated tool: the registry returns unknown_tool and lists the real names. (c) Sequencing: a loop-level or state-based check; the cheapest defence is a clear tool description that states the prerequisite, plus state-based evaluation to find it. (d) Recovery: the malformed-streak limit does not trigger because tool_error is well formed, so `max_turns` and the token budget are the backstop; the better fix is a tool_error message that says what to do differently. (e) Policy: deny rules and approval (later chapters). (f) Interaction: an `ask_user` tool and a prompt telling the agent to ask when information is missing. (g) Non-determinism: measure with pass^k instead of a single run.

> **Solution 4.10**
>
> $\binom{12}{2} = 66$, $\binom{9}{2} = 36$, $\binom{3}{2} = 3$. So pass^2 = 36/66 = 6/11 = 0.5455 and pass@2 = 1 − 3/66 = 21/22 = 0.9545. With $k = 4$: $\binom{12}{4} = 495$, $\binom{9}{4} = 126$, $\binom{3}{4} = 0$. So pass^4 = 126/495 = 14/55 = 0.2545 and pass@4 = 1.
>
> With $p = 0.75$: $p^2 = 0.5625$, $1 - 0.25^2 = 0.9375$, $p^4 = 0.3164$, $1 - 0.25^4 = 0.9961$. The exact values are lower for pass^k (0.5455 < 0.5625, 0.2545 < 0.3164) and the exact pass@4 is 1 because only 3 failures exist, so you cannot draw 4 failures. The independent approximation ignores the finiteness of the 12 trials.

> **Solution 4.11**
>
> (a) $0.9^8 = 0.4305$; $0.98^8 = 0.8508$; $0.99^8 = 0.9227$.
>
> (b) We need $p^8 \ge 0.9$, so $p \ge 0.9^{1/8}$. Taking logarithms, $\ln p \ge \ln 0.9 / 8 = -0.10536/8 = -0.013170$, so $p \ge e^{-0.013170} = 0.98692$. A per-trial success of 98.7 percent is needed; 98 percent gives only 0.8508.

> **Solution 4.12**
>
> (a) Call 1: messages system (21) + user (5) = 26 in; reply (call) 15; running total 41. Call 2: system + user + first call + result = 21 + 5 + 15 + 5 = 46 in; reply (call) 15; running total 41 + 46 + 15 = 102. Call 3: 21 + 5 + 15 + 5 + 15 + 5 = 66 in; reply 4; running total 102 + 66 + 4 = 172, final answer, status done.
>
> (b) The check before each call is "used so far ≥ budget?". Budget 100: before call 3 the total is 102 ≥ 100, so the send stops after 2 calls with token_budget. Budget 102: 102 ≥ 102, also token_budget after 2 calls. Budget 103: before call 3, 102 < 103, so call 3 runs and gives the final answer; the total is 172 and the status is done (the crossing call is still allowed). Budget 172: done as well.
>
> (c) `max_turns` = 2: the model has made two calls and the check before a third call stops the send with status max_turns. (With `max_turns` = 3 it is done.)
>
> (d) Input tokens: 26 + 46 + 66 = 138. Formula with $T = 3$, $s = 26$, $g = 20$: $3 \times 26 + 20 \times 3 = 78 + 60 = 138$. ✓.

> **Solution 4.13**
>
> (i) M(1), G resets, M(1), M(2), G resets, M(1), M(2), M(3): **malformed after 8 calls**. (ii) M, M, then G resets, then A: **done after 4 calls**. (iii) E is a well-formed call whose tool raised, so it never counts as malformed; after 6 model calls the check before a seventh finds `max_turns` reached: **max_turns after 6 calls**. (iv) M, M, then E resets, M, M, then A: **done after 6 calls**.
>
> (iii) illustrates the *recovery* failure mode: the same failing call repeated. The malformed-streak rule cannot catch it, which is why the turn and token limits exist.

> **Solution 4.14**
>
> (a) The request is the single JSON object `{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"list_assignments","arguments":{"course_id":"CS329Z","status":"open"}}}`. The arguments are an object, `course_id` is a string (required, present), and `status` is "open", one of the two allowed values: valid. With `"status": "late"` the enumeration check fails, so the server (or the harness before sending) reports an error rather than running the call.
>
> (b) The *agent token* is the inbound check: it proves to the MCP server that the caller is an authorised agent. If stolen, an attacker can call every tool the server exposes, with the server's full outbound power, as "ta-agent". The *LMS token* is the outbound credential: it proves the server to the LMS. If stolen, an attacker can talk to the LMS *directly*, bypassing every filter the MCP server applies (which routes are exposed, argument checks, logs). The LMS token is therefore the more valuable secret, which is why the agent never receives it.

> **Solution 4.15**
>
> (a) $T s + g T(T-1)/2$: for $T = 10$: $3{,}000 + 250 \times 45 = 14{,}250$. For $T = 11$: $3{,}300 + 250 \times 55 = 17{,}050$. For $T = 12$: $3{,}600 + 250 \times 66 = 20{,}100$.
>
> (b) After 10 calls the total is 14,250, which is below 15,000, so the check before call 11 passes and call 11 runs; the total becomes 17,050 ≥ 15,000, so the check before call 12 stops the send. **Eleven calls** are made and the budget is exceeded by $17{,}050 - 15{,}000 = 2{,}050$ tokens. The rule "check before each call" makes the budget a soft limit that can be overshot by one call, and the overshoot grows with the length of the conversation.

> **Solution 4.16**
>
> (a) The naive text for the call with `{"q": "</tool_call>"}` contains the closing tag *inside* the JSON string. The parser looks for the first closing tag, which lies inside the string, hands the JSON parser a truncated payload that ends in the middle of a string, and gets an error. The call that was formatted correctly is not recovered, so the round trip fails.
>
> (b) JSON text contains `<` only inside strings, since no structural character of JSON is `<`. Replacing each `<` by the six characters `\u003c` leaves no `<` in the result, because the replacement text itself has none. For the round trip, `\u003c` is a legal JSON escape for `<`, so parsing the replaced text yields the same string. The only risk is that the inserted backslash joins a backslash already there. A serialiser writes a backslash as two backslashes and never emits the pair backslash-`<`, so before each `<` there is an even number of backslashes (zero or more complete pairs). The new escape therefore starts a fresh sequence. For the string "backslash then <" the serialiser gives `\\<` (two backslashes, then `<`), and after replacement `\\\u003c`, which parses as a backslash followed by `<`: the original.
>
> (c) Each `<` becomes 6 characters: 10 characters become 60, an increase of 50 characters (roughly 13 tokens with the toy counter).

> **Solution 4.17**
>
> Write $u_k = \binom{n-c}{k} / \binom{n}{k}$, the probability that all $k$ drawn trials are failures, so pass@k = $1 - u_k$. Using $\binom{m}{k+1} = \binom{m}{k}\,(m-k)/(k+1)$ for both binomials,
>
> $u_{k+1} = u_k\cdot\dfrac{(n-c-k)/(k+1)}{(n-k)/(k+1)} = u_k\cdot\dfrac{n-c-k}{n-k}$.
>
> Suppose first $k \le n - c$. Then $0 \le n - c - k \le n - k$ (because $c \ge 0$), so the factor is between 0 and 1 and $u_{k+1} \le u_k$ (at $k = n - c$ the factor is 0: there are exactly $k$ failures, so $k+1$ failures cannot be drawn). If instead $k > n - c$, there are fewer than $k$ failures, so $u_k = 0$ and also $u_{k+1} = 0$. In both cases $u_{k+1} \le u_k$, so $1 - u_{k+1} \ge 1 - u_k$.
>
> For $n = 8$, $c = 2$: $u_3 = \binom{6}{3}/\binom{8}{3} = 20/56$, so pass@3 = 36/56 = 9/14 = 0.6429, while pass@1 = 1 − 6/8 = 0.25. Retrying three times lifts the chance from 25 percent to 64 percent: a weak agent looks much better under pass@k.

## 4.14 Summary

Language models cannot compute exactly, cannot know what they never saw, and cannot act. Tools supply all three. A tool is a *contract*: a name, a description, a JSON Schema of parameters and a function that runs outside the model, so both sides can check each call by machine.

Models learn to use tools in several ways. Toolformer keeps a self-generated API call only if the result lowers the loss on the following tokens by at least a threshold, measured against the better of "no call" and "call without result". ToolkenGPT gives each tool a trainable embedding in the vocabulary, so hundreds of tools cost about a million trained numbers instead of billions. ToolLLM and Gorilla scale to thousands of APIs with retrieval and fine-tuning, and Gorilla measures hallucination by comparing the abstract syntax tree of a call with the reference. Retrieving the top few tool descriptions makes scale affordable, at the price of a recall ceiling.

Because every new API means retraining, the field moved the work to the *interface*: REST (written for humans), function calling (a schema per tool) and the Model Context Protocol (discovery and execution through `tools/list` and `tools/call` over JSON-RPC). The LMS example shows two separate authentications, inbound and outbound.

The first homework turns these ideas into a harness. A registry validates before executing and never raises; a protocol turns text into calls and back, and a framing with escaped delimiters is provably cut-safe; a loop alternates model calls and tool calls under turn, token and malformed-reply limits, and its input cost grows quadratically; and the Cardinal toolset wires ten tools into every session.

Tool use is evaluated at three scales: BFCL checks single calls by AST, execution and state; ToolBench tests selection over many real APIs; τ-bench tests whole conversations. pass@k measures capability, pass^k measures reliability, and the two diverge quickly as $k$ grows.

- A tool is a name, a description, a parameter schema and a function; the model sees only the first three.
- Toolformer keeps a call iff $L^- - L^+ \ge \tau_f$ with $L^- = \min(L(\text{nothing}), L(\text{call without result}))$.
- End-to-end success with retrieved tools is at most recall times selection accuracy.
- Function calling gives a schema per tool; MCP adds run-time discovery and one protocol for any host.
- Validate separately from executing, and never act on a half-written call.
- Input tokens grow like $Ts + gT(T-1)/2$.
- pass^k = C(c,k)/C(n,k) never exceeds pass@k and falls with $k$.
- Failures happen at three scales: a call, a chain, a conversation.

## Sources

- Stanford CS329Z, *Engineering AI Agents*, Fall 2026 (Diyi Yang, Michael Ryan, John Yang): Lecture 4, "Tool Use and Function Calling" (slides). Course site: https://cs329z.stanford.edu/
- CS329Z Assignment 1, "Building an Agent Harness" (handout), Problems 5 to 8 (tool registry, tool-call protocol, agent loop, Cardinal toolset). Exercises 7, 12, 13 and 16 are adapted from these problems; all numbers are original.
- CS329Z course schedule, readings and deadlines (https://cs329z.stanford.edu/), week 3: the readings for this lecture are Schick et al., "Toolformer: Language Models Can Teach Themselves to Use Tools" (NeurIPS 2023); Patil et al., "Gorilla: Large Language Model Connected with Massive APIs" (NeurIPS 2024); and the Model Context Protocol specification, revision 2025-06-18 (modelcontextprotocol.io).
- Referenced in the lecture: Wang et al., "What are tools anyway? A survey from the language model perspective" (2024); Hao et al., ToolkenGPT (2024); Qin et al., ToolLLM and ToolBench (2023); Patil et al., Berkeley Function-Calling Leaderboard (2025); Yao et al., τ-bench (2024); Yao et al., ReAct (ICLR 2023). The τ-bench description of graded final database state comes from the course's evaluation lecture.
- Supplementary and author-created: the AST-matching rule, the BM25 tool-retrieval example, the framing theorem and its proof, the toy token counter and the loop traces, the integration-count argument, and the failure-to-defence mapping are the author's own illustrations built on the course material; the numbers in all worked examples are invented for teaching and are not measurements from the cited papers.
