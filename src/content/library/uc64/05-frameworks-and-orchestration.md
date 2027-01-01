## 5.1 Building an agent is not engineering an agent

You have a working agent. On the six examples you tried by hand it behaves well, so you ship it. A week later someone changes the model, someone else edits the system prompt, a tool starts timing out on Tuesdays, and a customer reports a wrong answer that you cannot reproduce. Nobody can say whether the system got better or worse, because nobody measured it, and nobody can say where the wrong answer came from, because nothing was recorded. The agent was *built*; it was never *engineered*.

Lecture 5 of CS 329Z (Yang, Ryan and Yang) is about the difference. Its closing recap says that setting up evals, monitoring and durable execution "is what separates building agents from engineering agents". This chapter follows the lecture's five parts: what engineering an agent means (Section 5.1 to 5.3), frameworks for workflows and programs, namely DSPy and LangGraph (Sections 5.4 to 5.6), open-source agent harnesses (Sections 5.7 and 5.8), orchestration and telemetry with Temporal (Sections 5.9 and 5.10), and best practices and challenges (Section 5.11). The lecture ships with a small hands-on repository, and we use it for worked examples.

### The three pillars

The lecture's first slide of substance lists three pillars of any AI system. Every improvement you will ever make to an agent is a change to one of them.

| Pillar | What it contains | Examples named in the lecture |
|---|---|---|
| Data | what the system is shown, trained on or tested on | training data, rollouts, demonstrations, human feedback |
| System (or model) | the thing that computes the answer | a language model, a compound AI system or workflow, an agentic system |
| Evaluation plus metric | how we decide whether an output was good | pass rate, exact match, LLM judge, cost and latency |

The lecture then labels the whole triple an *AI system* and the practice of working on all three together *AI system engineering*. Course Lecture 1 used the same three layers for agents: the system (architecture), the data (training examples, demonstrations, context) and the evals together with the metric.

The pillars are not independent. A metric without data is a number you cannot compute. Data without a metric cannot tell you which of two systems is better. A system without both is a guess. This will matter in Section 5.4, where an *optimizer* turns the triple into an algorithm: give it a program (system), examples (data) and a scoring function (metric), and it searches for a better program.

### The agency spectrum

The second picture of the lecture, the *framework landscape*, arranges AI systems along a line called the *spectrum of control flow (agency)*. At the left, a **model** is a small part of a larger system: your own code calls a model API and decides everything else. In the middle, a **workflow** or compound AI system keeps the logic and orchestration in the *program*: you wrote the steps, and a model fills in some of them. At the right, an **agent** moves control flow into the *model*: the model decides which step comes next. This is the workflow-versus-agent distinction of Chapter 1 (Section 1.8), now drawn as a continuum, and the lecture attaches a family of tools to each region.

Two tool families sit outside the line because they apply to every point on it. *Reliability* tools keep a long computation alive through failures (Temporal is the lecture's example). *Observability* tools record what happened so you can debug it (the lecture names MLflow, LangSmith and Langfuse). The lecture's part 1 covers the middle of the line (DSPy and LangGraph), part 2 covers agents and harnesses, part 3 covers reliability and observability.

<!-- visual:f5-1 -->

In the figure, read left to right. Moving right gives the model more freedom and the programmer less control, which raises both the ceiling on what the system can handle and the difficulty of predicting what it will do. Notice that the reliability and observability bars span the full width: nothing in this chapter's second half depends on where on the line your system sits.

> **Key idea: engineering an agent**
>
> An agent is engineered when three things exist and are connected: a **system** you can run reproducibly, **data** that represents the work, and an **evaluation** whose metric you chose on purpose. Frameworks, harnesses, orchestration and telemetry are the tools for making each of the three explicit, and the engineering cycle is build, run, evaluate, improve, repeated.

## 5.2 What a framework is for

The lecture opens its framework discussion with an analogy: writing backpropagation by hand versus writing it with PyTorch. Nobody who uses PyTorch computes gradients on paper, yet to use it well you must know what a gradient is. The same holds here. The lecture's slide says it directly: frameworks abstract away some of the underlying system details, in the rest of the course you must implement and understand those details, and "the goal for today is to learn the abstractions".

**The analogy and where it breaks.** PyTorch's abstraction is *exact*: autograd gives the same gradient you would have derived, up to floating-point rounding. A language-model framework's abstraction is *leaky*: the framework builds a prompt, calls a stochastic model and parses the text that comes back, so what you wrote and what ran can differ in ways you can only see by reading the actual prompt and trace. Section 5.11 returns to this.

The lecture's learning objectives give three reasons to learn frameworks: to identify the ones in common use, to relate their abstractions back to the system designs of the course, and to assess how useful different tools are for orchestration and reliability. We follow the third objective throughout by asking of each framework the same four questions.

1. What does it make *explicit* that you would otherwise leave implicit in a string?
2. Where does the *control flow* live, in your code or in the model?
3. What does it record when something goes wrong?
4. What does it cost you in dependencies and in distance from the real model call?

## 5.3 Evals first: why a pass rate is a noisy number

Every framework in this chapter assumes you can score a system. Before looking at them, we should know how much to trust a score. The lecture says "the best way to make design decisions is to ground them in evals", and warns that building a proper eval "is one of the most important steps" in making an AI system. A pass rate is an estimate, and estimates have error.

### The standard error of a pass rate

Suppose a system is run once on each of $n$ independent tasks, and each task is passed with the same probability $p$. The number of passes is binomial. The measured pass rate is $\hat p = k/n$, where $k$ is the number of passes. Its variance is $p(1-p)/n$, so its standard deviation, the **standard error**, is

$$
\mathrm{SE}(\hat p) = \sqrt{\frac{p(1-p)}{n}} ,
$$

and in practice we plug in $\hat p$ for the unknown $p$. Why this formula: $k$ is a sum of $n$ independent 0/1 variables, each with variance $p(1-p)$; variances of independent variables add, giving $np(1-p)$ for $k$; dividing $k$ by $n$ divides the variance by $n^2$, giving $p(1-p)/n$.

To compare two systems evaluated on different task samples, the two errors combine the same way:

$$
\mathrm{SE}(\hat p_B - \hat p_A) = \sqrt{\mathrm{SE}(\hat p_A)^2 + \mathrm{SE}(\hat p_B)^2}, \qquad z = \frac{\hat p_B - \hat p_A}{\mathrm{SE}(\hat p_B - \hat p_A)} .
$$

Here $z$ says how many standard errors apart the two measured rates are. A common convention treats $|z| \ge 1.96$ as evidence at the 5 percent level (two-sided, normal approximation). This is a rough tool: it assumes independent tasks and a reasonably large $n$, and it ignores that the same tasks are usually given to both systems (a paired comparison is sharper).

> **Worked example 5.1: is 92 percent really better than 82 percent?**
>
> The lecture's companion repository ships a labelled set of 50 emails for measuring a small model. Suppose system A extracts the right event from 41 of the 50 and system B from 46 of the 50. (These numbers are ours, for illustration; the course does not report them.) Both systems run on the same 50 emails, so a paired comparison would be sharper; we use the unpaired formula as a simple, usually conservative, approximation.
>
> $\hat p_A = 41/50 = 0.82$ and $\hat p_B = 46/50 = 0.92$.
>
> $\mathrm{SE}_A = \sqrt{0.82 \cdot 0.18 / 50} = \sqrt{0.002952} \approx 0.0543$ and $\mathrm{SE}_B = \sqrt{0.92 \cdot 0.08 / 50} = \sqrt{0.001472} \approx 0.0384$.
>
> The difference is $0.10$, with $\mathrm{SE} = \sqrt{0.002952 + 0.001472} = \sqrt{0.004424} \approx 0.0665$. So $z = 0.10 / 0.0665 \approx 1.50$.
>
> Since $1.50 < 1.96$, a ten-point gap on 50 examples is not convincing evidence that B is better; the two-sided p-value is about 0.13. The approximate 95 percent interval for the true gap is $0.10 \pm 1.96 \cdot 0.0665$, that is, from about $-0.03$ to $+0.23$. It includes zero.

The practical lesson is that a small eval set can rank two systems wrongly. The lecture asks you to test "representative tasks, edge cases and failure scenarios" and to choose metrics wisely (accuracy, cost, latency); sample size is the first thing to check about any of those choices.

### Choosing the best of many: the winner's curse

An optimizer (Section 5.4) tries many candidate programs and keeps the one with the best score on its dataset. That selection step has a bias you can compute.

> **Worked example 5.2: ten identical candidates**
>
> Suppose $K = 10$ candidate prompts all have the same true accuracy $p = 0.7$, and each is scored on the same size dev set of $n = 50$ examples (treat the scores as independent, a simplification). Each score is a binomial count. The expected value of the *largest* of the ten counts, computed exactly from the binomial distribution function $F$ as $E[\max] = \sum_{j} j \,\big(F(j)^K - F(j-1)^K\big)$, divided by 50, is about $0.797$.
>
> So the winner scores near 0.80 on the dev set, although every candidate is truly 0.70. For $K = 1$ the expected score is 0.70, for $K = 3$ it is about 0.754, and for $K = 30$ about 0.827.

Selection on a noisy score inflates it. That is why the lecture insists that improvement "requires data and evaluation", and why a trustworthy workflow holds out data the optimizer never saw. A dev score used to *choose* cannot also serve as the test score that *reports*.

## 5.4 DSPy: programming the model instead of prompting it

### The problem DSPy solves

Here is a task: read an email and produce an event for the calendar. The first draft is a prompt string. Then you add examples, a formatting instruction, a second step that checks the date, a retry when the output is malformed. Soon the "program" is a tangle of string templates that you cannot test or compare. Worse, when you switch to a different model, the prompts that worked stop working, and the only repair is rewriting by hand.

DSPy's idea is to separate *what* the language-model step must do from *how* it is prompted, and then let an algorithm search for the how. The lecture summarises it with three terms.

- **Signatures (what)** strictly define the inputs and outputs of a language-model call.
- **Modules (how)** compose signatures and program logic into callable functions.
- **Optimizers** improve the prompts or the weights of the program to maximize a metric.

### Signatures

A *signature* is an input/output contract: named, typed input fields and named, typed output fields, plus a short instruction. It is the analogue of a function type. The lecture's backup slides show prompts for different tasks that do not follow one format, with the remark that this is "not good", which is exactly what signatures repair: the contract is declared once and the framework renders it into whatever prompt the model needs.

```python
import dspy

class ExtractEvent(dspy.Signature):
    """Read an email and extract the calendar event it asks for."""
    email: str = dspy.InputField()
    title: str = dspy.OutputField()
    date: str = dspy.OutputField(desc="YYYY-MM-DD")
    start: str = dspy.OutputField(desc="24-hour HH:MM")
    duration_minutes: int = dspy.OutputField()
```

The code is an illustration of the style in the lecture, not a copy of the notebook; check the DSPy documentation for the exact current API. The signature says nothing about prompt wording, examples or reasoning style. That is the point.

### Modules

A *module* says how the signature contract is to be fulfilled. The lecture names three.

- `dspy.Predict(Signature)` makes one model call that fills the output fields.
- `dspy.ChainOfThought(Signature)` makes one call that first produces reasoning text and then the outputs, trading extra tokens for (often) better answers.
- `dspy.BestOfN(...)` runs a module up to $N$ times and keeps the best result under a reward function.

Modules compose like ordinary functions. A program is a Python class whose `forward` method calls modules, plain code and tools in any order; the control flow is yours. For agents, the lecture lists two built-in modules that let the model itself act to fulfil a signature: `dspy.ReAct`, the reasoning-and-acting loop of Chapter 1, and `dspy.RLM`, which appears in the slides next to ReAct. The lecture gives no details of RLM beyond its name, so we do not describe it further.

### A calculation: Best-of-N

Why would you repeat a call and keep the best? Suppose each independent attempt produces an output that passes your reward check with probability $p$. Let $q = 1 - p$. The attempts all fail with probability $q^N$, so

$$
P(\text{at least one of } N \text{ attempts passes}) = 1 - q^N .
$$

If the loop stops at the first attempt that meets the reward threshold, the expected number of model calls is

$$
E[\text{calls}] = \sum_{k=0}^{N-1} q^k = \frac{1 - q^N}{1 - q} .
$$

To see why: the $(k+1)$-th call happens exactly when the first $k$ calls all failed, an event of probability $q^k$; the expected count is the sum of those probabilities.

> **Worked example 5.3: Best-of-4 on a date field**
>
> A call returns a well-formed date with probability $p = 0.7$ (so $q = 0.3$) and a reward function can check the format. With $N = 4$ attempts:
>
> $P(\text{success}) = 1 - 0.3^4 = 1 - 0.0081 = 0.9919$.
>
> With early stopping, $E[\text{calls}] = (1 - 0.0081)/0.7 = 1.417$.
>
> So the success rate goes from 0.70 to 0.992 while the average cost rises only from 1 call to about 1.42 calls. The worst case is still 4 calls, which matters for latency budgets.

Two limits. The calculation assumes the attempts are independent and the reward function recognizes a good output; sampling several times at temperature zero returns the same answer four times, and a reward function that cannot detect the error cannot help. Chapter 2 (Section 2.4) discusses why sampling settings matter.

### Optimizers

An *optimizer* takes a program, a dataset and a metric and returns an improved program. Concretely, the dataset supplies example inputs (and often labels), the metric is a function that scores a predicted output, and the optimizer changes the prompts or weights of the modules to maximize the average score. The lecture's backup slides on optimizers show the same three-pillar picture as Section 5.1, with "The Data" and "The Metric" as separate slides: the optimizer is where the pillars meet.

Written as a formula, if $P_\theta$ is the program with tunable parts $\theta$ (instructions, few-shot examples, or weights), $D = \{(x_i, y_i)\}_{i=1}^{n}$ is the data and $m$ is the metric, the optimizer approximately solves

$$
\theta^{\ast} = \arg\max_{\theta} \; \frac{1}{n}\sum_{i=1}^{n} m\big(P_\theta(x_i),\, y_i\big) .
$$

You will recognize this as a training objective, with one difference: $\theta$ is usually text, so there is no gradient and the search is over candidates (propose, evaluate, keep the best). Worked example 5.2 therefore applies directly: the more candidates tried, the more the best dev score overstates the truth.

The lecture's notebook ran an optimizer called GEPA on a small model for the email task (about three minutes of run time according to the repository README), and measured the model before and after on the 50 labelled emails. The course's later lecture on optimization covers GEPA and the other optimizers (MIPROv2, OPRO, TextGrad), so we only use the idea here: *when you have data and an eval, prompt wording is a parameter to be searched, not typed by hand*. The lecture is also clear about the opposite case: with a lot of data one can sometimes optimize a model end to end, and with little data and no metric there is nothing for an optimizer to optimize.

### What DSPy answers to our four questions

1. It makes the input/output contract explicit.
2. Control flow lives in your Python program, except inside `ReAct`-style modules.
3. It records the prompts and completions it sent, and the on-disk cache (Section 5.6) makes runs repeatable.
4. It adds a dependency and a layer between you and the prompt, which is why you should look at the rendered prompt at least once.

> **Key idea: DSPy**
>
> Signatures define what each model call must do, modules define how it is done and how calls compose, and optimizers search over the free parts using data and a metric. DSPy is the pillars of Section 5.1 turned into an API.

## 5.5 LangGraph: state, nodes and edges

### The problem LangGraph solves

Some workflows are not a straight line. Read an email; if it mentions a meeting, extract the event; otherwise stop; if the extracted date is in the past, ask for a correction and try again. You can write this with `if` statements and `while` loops, and for small cases you should. But as the number of branches grows, you want the control flow to be a *visible object*: something you can draw, inspect, pause in the middle, resume and test node by node.

LangGraph represents a workflow as a graph. The lecture's "outline of a LangGraph workflow" builds it up in five steps; we follow them.

### The five pieces

1. **State.** A shared workspace that the graph modifies, "an object that the graph will modify". In code it is a typed dictionary or a data class. For an agent, the state can simply be the message history.
2. **Nodes.** Functions that read from the state and write to it. A node takes the current state and returns the *updates* to apply. One node may call a model; another may call a tool; another may be plain Python.
3. **Edges.** Edges define the control flow: after this node, run that node.
4. **Conditional edges.** Some edges are conditional: a routing function reads the state and returns the name of the next node, which gives you branching workflows.
5. **Start and end.** Every graph needs a Start and an End node.

Formally, a graph workflow is a transition system on states (deterministic once each node function is fixed; when a node calls a model its output is random, and the equations below then describe one particular run). Let $s_t$ be the state after $t$ node executions and $v_t$ the node about to run. Then

$$
s_{t+1} = s_t \oplus f_{v_t}(s_t), \qquad v_{t+1} = \begin{cases} u & \text{if the edge from } v_t \text{ is unconditional to } u,\\ r_{v_t}(s_{t+1}) & \text{if the edge is conditional with routing function } r_{v_t}. \end{cases}
$$

Here $f_v$ is the function of node $v$, which returns an update; $\oplus$ means "merge the update into the state" (for example, replace a field or append to a list); and $r_v$ is a routing function that returns the next node's name. The run ends when $v_t$ is the End node. If nothing in the graph can reach End on some state, the run does not end, which is why practical agent graphs carry a step limit (Exercise 5.7).

```python
from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class S(TypedDict):
    email: str
    event: dict | None
    attempts: int

g = StateGraph(S)
g.add_node("extract", extract_event)   # reads email, writes event
g.add_node("check", check_date)        # writes event or an error note
g.add_edge(START, "extract")
g.add_edge("extract", "check")
g.add_conditional_edges("check", route, {"retry": "extract", "done": END})
app = g.compile()
```

Again the code illustrates the shape the lecture describes (state, nodes, edges, conditional edge, compile); consult the LangGraph documentation for exact signatures.

<!-- visual:f5-2 -->

The left panel of the figure is a workflow: a conditional edge after `check` loops back to `extract` when the date is wrong. The right panel is the same machinery used as an agent. The state is the message history, a model node and a tools node alternate, and the conditional edge after the model asks one question: did the model request a tool? If yes, go to the tools node; if no, go to End. The lecture notes that LangGraph has built-in tooling to create such agents (`create_agent`), and its outline of "a LangGraph agent" is exactly this loop: state (message history), LLM, tools. Compare with the loop of Chapter 1 (Section 1.6): the graph is that loop with the control flow written down as data.

> **Worked example 5.4: counting calls in the agent graph**
>
> A user asks the calendar agent to add three events. The agent graph starts at the model node. Case 1: the model requests one tool per turn. Then the model node runs 4 times (3 tool requests and a final answer) and the tools node 3 times: 7 node executions between Start and End. Case 2: the model requests all three tools in one turn. Then the model node runs twice and the tools node once.
>
> Take a system prompt and user message of 600 tokens, and a model reply and tool result that together add 90 tokens per tool round (the model's request and the tool's answer). Because the state is the message history and the whole history is sent on each model call, the input tokens of Case 1 are $600 + 690 + 780 + 870 = 2940$. In Case 2 the second call carries all three requests and results, $600 + 3 \cdot 90 = 870$, so the total is $600 + 870 = 1470$, half as many.
>
> Parallel tool calls halve the model calls here because each model call re-reads everything; Chapter 1 (Section 1.7) shows that this re-reading is why cost grows with the square of the number of steps.

### Why graphs help, and what they cost

A graph gives you named places to attach tests, breakpoints and traces: "run only the `check` node on this state". It also lets a long computation be saved at node boundaries. The cost is another vocabulary, another dependency, and graphs that grow edges nobody remembers adding. The lecture's own advice on this, in Section 5.11, is to start simple.

Answering the four questions: LangGraph makes the *control flow* explicit; control flow lives in your graph (conditional edges) or, in an agent graph, in the model's decision to call a tool; it exposes state at every step, which is what a trace records; its cost is a dependency and an extra layer.

> **Key idea: LangGraph**
>
> LangGraph operates on shared state over a graph. Nodes read and write the state, edges define the control flow, and some edges are conditional, which makes branching workflows. An agent is the special case whose state is the message history and whose graph is a model node and a tools node joined by a conditional edge.

## 5.6 The hands-on example: tinycal, tools with recoverable errors, and cached calls

The lecture's companion repository, `lecture5-frameworks`, supplies the environment for the live demos: a calendar application called *tinycal* that the agents control, 50 synthetic labelled emails, and a notebook that runs DSPy, LangGraph and Temporal on them. It is a good miniature of what an agent's world looks like, so we read it closely.

### tinycal: tools that double as an SDK

`tinycal` is a dependency-free calendar (standard library only) with a live web page and a Python SDK. Its functions are the agent's tools: `today`, `list_events`, `add_event`, `update_event`, `delete_event`, `find_free_slots` and `clear_calendar`, collected in a list named `TOOLS`. The web page polls every second, so a tool call made by an agent appears immediately; events are stored in a local JSON file.

Two design choices deserve notice because they are general. First, every function has a docstring that lists its arguments, formats ("YYYY-MM-DD", 24-hour "HH:MM") and return value. A framework turns the function signature and docstring into the tool description the model sees (Chapter 4), so a good docstring is part of the prompt. Second, bad inputs raise a `CalendarError` with a message "the agent can read and recover from", for example when the end time is before the start time. That is the lecture's rule "you can raise the error to the agent to try again", implemented in a tool: the error text is an observation, and the loop continues.

### A tool you can verify by hand: find_free_slots

The tool's algorithm is short enough to simulate. Given a date, a duration, and a day window (default 09:00 to 18:00), it walks the day's events in time order with a cursor starting at the window start. Before each event, if the gap between the cursor and the event's start is at least the duration, that gap is a free window. Then the cursor moves to the later of itself and the event's end. After the last event, the gap from the cursor to the window end is checked the same way.

> **Worked example 5.5: free slots on 7 October**
>
> The README's examples add a one-hour Dentist at 09:00 and a 15-minute Standup at 14:00 on 2026-10-07. Ask for 60-minute slots between 09:00 and 18:00.
>
> Cursor 09:00. Dentist starts 09:00: gap 0 minutes, less than 60, so no window; cursor moves to $\max(09{:}00, 10{:}00) = 10{:}00$. Standup starts 14:00: gap 240 minutes, at least 60, so window "10:00-14:00"; cursor moves to $\max(10{:}00, 14{:}15) = 14{:}15$. After the last event: gap from 14:15 to 18:00 is 225 minutes, so window "14:15-18:00".
>
> Result: `["10:00-14:00", "14:15-18:00"]`. For a 240-minute request, the first gap (exactly 240) still counts, and the second (225) does not, giving `["10:00-14:00"]`.

The `max` in the cursor update is what makes overlapping events safe. The code also relies on the day's events arriving sorted by start time, which the server's listing guarantees; a tool built on unsorted input would silently return wrong windows, the kind of bug a trace helps find.

### Caching model calls: free, repeatable re-runs

The README makes a point that every agent engineer should copy. Model calls in the notebook are cached on disk, "so re-running cells is free and deterministic". DSPy does this by default; for LangGraph, the repository adds a 30-line helper that stores each response in a SQLite table keyed by the pair (prompt, model settings), installed once as LangChain's global cache. Identical calls are replayed from disk instead of sent to the provider.

Why does a cache matter for engineering? Three reasons. A re-run costs nothing: the README puts one full run of the notebook at about one cent of credit, and the lecture slide at about \$1 or less for following along. A re-run is deterministic: a cache hit returns the very same completion, so a failing test fails the same way each time, until you change the prompt, which changes the key. And an eval over 50 examples can be repeated while you edit only the scoring code. The limits: the key must contain every setting that changes the output (the helper keys on prompt and model settings string, so changing temperature changes the key), and a cached answer hides provider-side drift, so a cache is for development, not for measuring production behaviour.

> **Worked example 5.6: what a cache saves**
>
> Suppose an eval makes 50 model calls per run and each call costs \$0.002. A cold run costs \$0.10. You edit the scoring function eight times, re-running each time. Without a cache, those eight re-runs cost 8 times \$0.10, which is \$0.80. With a cache keyed on the unchanged prompts, all eight are hits and cost nothing. If you instead edit the prompt before the third re-run, the 50 prompts change, the keys miss, and that one run is cold again at \$0.10; the remaining five re-runs hit the refreshed cache, so the eight re-runs cost \$0.10 in total.

## 5.7 Open-source agent harnesses

### The problem: the loop is the easy part

Chapter 1 gave you the agent loop in a dozen lines. A real agent needs much more around it: which tools exist, how the history is stored, how output is shown to the model, what happens when the model gets stuck, who may approve a dangerous command. The lecture's term for the whole software package around the model is an **agent harness**. It builds on the anatomy of Lecture 1 (the model core plus tools, memory, context management and execution), and the lecture's list of what differentiates harnesses is short: building an agent involves design choices about tools, memory, context management and execution; different harnesses make different trade-offs for their tasks and operating environments; and a good harness balances task success, cost, latency and user control, in proportions that depend on the use case.

The lecture then tours four open-source harnesses. Read them as four answers to the same design questions. Everything below about them is from the lecture's slides; the slides are summaries, so where a detail matters for your own work, read the source code.

| Design question | mini-SWE-agent | OpenHands | Pi | OpenClaw |
|---|---|---|---|---|
| Tools | bash only | (not listed on the slide) | four: read, write, edit, bash | (not listed on the slide) |
| History | completely linear: every step appends to the messages | one JSON file per event on disk; messages rebuilt from events each step | a tree: go back to an earlier message and branch | identity files injected into the system prompt |
| Execution | each action runs with `subprocess.run`, independent of the last | persistent terminal in a tmux session: `cd`, environment variables and virtualenvs carry over | runs with whatever permissions you launched it with; no permission system | one long-lived Gateway process owns all chat channels |
| Safety nets and extras | none beyond the loop | stuck detector ends the run after 4 repeats of the same action and result | deliberately simple: no plan mode, no sub-agent tool; system prompt under 1,000 tokens | heartbeat turn every 30 minutes (reply NO_REPLY to stay silent); a 3 AM background job moves worthwhile notes into MEMORY.md |

For OpenClaw the identity files are AGENTS.md, SOUL.md, IDENTITY.md, USER.md and MEMORY.md.

### Reading the table as trade-offs

Each cell is a choice with a cost on the other side.

**Stateless commands versus a persistent shell.** mini-SWE-agent's `subprocess.run` for each action means no state leaks between actions: a command that changes directory affects nothing later, and a crash in one action cannot corrupt a shell. The price is that the model must repeat setup, such as `cd project && source venv/bin/activate && pytest`, in every command. OpenHands' tmux session carries state, which saves tokens and matches how humans work, at the cost of invisible state: the model must remember that it changed directory.

**Linear history versus an event log versus a tree.** A linear list is the simplest and, because the prompt prefix never changes, the friendliest to prompt caching (Chapter 2, Section 2.7). An event log, one file per event with the model's input rebuilt from it each step, makes the history a database you can replay, filter or send to monitors; the lecture will come back to this in context management. A tree lets you rewind and try another branch without losing the first attempt, which is attractive for exploration and for a human steering the agent.

**Few tools versus many.** mini-SWE-agent has bash alone, Pi has four tools. Fewer tools means a shorter tool description in every prompt and less ambiguity about which tool to pick; more tools means the common operations are one reliable call instead of a fragile shell pipeline.

**Safety nets.** A stuck detector spends engineering effort to save model calls. We quantify it next. Pi's absence of a permission system is a deliberate choice that moves safety to the environment you launch it in.

### What a stuck detector saves

Sending the whole history on each step has a cost we can write exactly. Let $S_0$ be the tokens of the system prompt plus task, and suppose each completed step adds $c$ tokens (the model's action plus the observation). The input to the model at step $t$ (counting from $t = 0$) is $S_0 + ct$ tokens. After $T$ steps the total input is

$$
\text{Input}(T) = \sum_{t=0}^{T-1} (S_0 + ct) = T S_0 + c\,\frac{T(T-1)}{2}.
$$

The sum of $0 + 1 + \cdots + (T-1)$ is $T(T-1)/2$; that is the only step you need to see. The cost grows with the square of $T$, which is the result of Chapter 1 (Section 1.7) in closed form. Sanity check with $T = 3$, $S_0 = 1000$, $c = 700$: the three inputs are 1000, 1700, 2400, summing to 5100; the formula gives $3000 + 700 \cdot 3 = 5100$. ✓

> **Worked example 5.7: the price of a loop**
>
> An agent has $S_0 = 1000$ and $c = 700$. A healthy run finishes in $T = 20$ steps: $\text{Input}(20) = 20\,000 + 700 \cdot 190 = 153\,000$ tokens.
>
> Now suppose the agent starts repeating the same action with the same result from step 12 on. Without protection, the run ends only at a cap of 50 steps: $\text{Input}(50) = 50\,000 + 700 \cdot 1225 = 907\,500$ tokens. A detector that stops the run on the fourth occurrence of the same action and result ends it at step 15 (occurrences at steps 12, 13, 14 and 15): $\text{Input}(15) = 15\,000 + 700 \cdot 105 = 88\,500$ tokens.
>
> The detector saves $907\,500 - 88\,500 = 819\,000$ tokens, a factor of about 10.3. We assumed the repeated steps still add 700 tokens each; if a repeated observation were shorter, the saving would be smaller but the ratio of step counts, 50 to 15, would still push in the same direction.

<!-- visual:f5-3 -->

The figure plots the two cumulative curves. Watch where the detector's curve ends, and how far the unprotected curve climbs after it.

### The harness can make a big difference

The lecture states that the harness itself changes results, citing a blog post on a "harness tax" in coding agents. We have only the slide title and the link to the post, so we cannot quote any numbers; the lesson to keep is methodological. When you compare two *models*, hold the harness fixed; when you compare two *harnesses*, hold the model fixed; when a result mentions neither, treat it with caution.

The lecture also shows a "Meta-Harness" paper (a harness that is itself improved by search) as a pointer to how far the idea extends, again as images only.

The data pillar meets the harness at training time. A later lecture on agent data warns that a model fine-tuned only on traces from one harness (the slides name mini-SWE-agent, SWE-agent and Terminus 2 as examples of different harnesses for the same task) will imitate the harness conventions as well as the skill, "without being able to tell which part is which", and the suggested fix is to vary the harness during training.

The lecture's conclusion is modest: there is no one way to build an agent, and the course will have you experiment with all of these design decisions in Homework 1.

## 5.8 Giving the agent a terminal: Homework 1, Problem 10

Homework 1 asks you to build a harness from scratch with only a chat-completion call and your own code. Problem 10 adds the capability that makes coding agents what they are: running shell commands. It is worth a close reading, because it contains in miniature three of the design choices above.

### The task and the contract

You implement a tool named `run_terminal`. The course supplies a sandbox module, and the rule is strict: every command the model writes runs on your machine, so every command must go through the supplied `sandbox.run_terminal`; you may not write your own `subprocess` calls anywhere in your agent. You pass the workspace directory and the configured terminal timeout. The result the model sees must contain the output (stdout and stderr) and the exit code. The contract for status is precise:

| What happened | Tool status | What the model sees |
|---|---|---|
| command ran, exit code 0 | ok | stdout, stderr, exit code |
| command ran, non-zero exit code | tool_error | stdout, stderr, exit code |
| command exceeded the timeout | tool_error | a message saying it timed out |
| command rejected by the sandbox | tool_error | the sandbox's reason |

A rejection and a timeout are tool results, not exceptions that end the run: the loop continues, the model reads the message and adapts. This is the same "recoverable error" principle as tinycal's `CalendarError`.

### What the sandbox does, and what it does not

The provided sandbox applies four layers, and its documentation states for each what it stops and what it does *not*. That honesty is the most useful part of the module, so we reproduce the structure in our own words.

1. **Allowlist check.** The command is split into simple commands at unquoted pipes, ampersands, semicolons, parentheses and newlines. Each simple command must start with an allowed program name or shell builtin. It rejects a program named by a path, a variable assignment prefix, command substitution, special quoting and here-documents, and a rejected command is never started. *Not covered:* the arguments. An allowed interpreter or tool can start another program, and a redirection to some other file passes the check.
2. **Restricted environment.** The command runs in the workspace with none of your environment variables (so no API keys) and a search path containing only the allowed programs. *Not covered:* a program started by its absolute path.
3. **Timeout and output cap.** The command runs in its own process group; when time runs out, everything in the group is killed. Output beyond a byte cap is dropped. *Not covered:* a process that leaves the group, and memory, CPU or disk use.
4. **Operating-system jail, if available.** On macOS (`sandbox-exec`) and on Linux with bubblewrap installed, the command cannot use the network or write outside the workspace, and reads of your home directory are blocked. Without such a jail, the module's own text says that a command running Python can use the network and read or write any file you can. This is the only layer that constrains an interpreter.

The lesson is the one security engineers call *defence in depth*: no layer is complete, each one narrows the damage of the failure of another, and you must know which layer is actually active on your machine (the module has a function that reports the jail in use). The homework's memo asks exactly this: on your machine, what does the sandbox stop a command from doing, and what not?

> **Worked example 5.8: a toy allowlist**
>
> To see why layer 1 splits at operators, take a toy rule set with the allowed names `ls`, `wc`, `cat`, `grep`, `echo`, `head`, `python3` (our assumption; the course's list is longer). Split at unquoted pipes, ampersands, semicolons, parentheses and newlines, and test the first word of each piece.
>
> - `ls docs | wc -l`: pieces `ls docs` and `wc -l`; both start with allowed names. **Accepted.**
> - `ls ; /bin/rm x`: the second piece starts with a path. **Rejected**; checking only the first word of the whole line would have accepted it.
> - `X=1 ls`: starts with a variable assignment. **Rejected.**
> - `echo $(ls)`: contains command substitution. **Rejected.**
> - `echo hi > ~/notes.txt`: the only piece starts with `echo`, which is allowed; the redirect target is not checked. **Accepted**, which is exactly the "arguments not covered" gap.
> - `python3 -c "import os; os.system('id')"`: the first word is allowed and the string is an argument. **Accepted** by layer 1; only a layer-4 jail would stop what it does.

### The design decision: what the model sees when output is large

The problem statement leaves one design decision to you, the *observation policy*: what the model is shown when a command prints a lot. Tests run a command that prints 600,000 characters and demand that "every model call must stay within" the configured context budget, and that the recorded tool-result event hold exactly what the model was shown. The handout compares what shipped harnesses do:

- **Verbatim:** mini-swe-agent passes everything through.
- **Head and tail:** OpenAI's Codex CLI truncates and keeps the beginning and the end.
- **Truncate and save:** OpenHands, Gemini CLI and Claude Code truncate and write the full output to a file whose path the model is told, so it can search or reread the rest on demand.
- **Summarize:** a separate model call condenses the output (also possible, per the handout).

Any policy that passes the tests is acceptable. The live test then asks nine analysis questions over the email archive with exact answers; one prints a listing of about 218,000 characters and is followed by a question about a single line of it; at least 8 of the 10 answers must be correct.

To compare policies, we need a conversion from characters to tokens. We assume 4 characters per token, a common rough figure for English text and code (an assumption, not a figure from the course; the real ratio depends on the tokenizer, Chapter 2, Section 2.3).

> **Worked example 5.9: three policies on 600,000 characters**
>
> Verbatim: $600\,000 / 4 = 150\,000$ tokens. Against a context budget of, say, 32,000 tokens (a hypothetical value; the real one is in the homework's configuration), this is almost five times the budget ($150\,000/32\,000 \approx 4.7$) and the test fails.
>
> Head 2,000 characters plus tail 2,000: $4000/4 = 1000$ tokens, within budget, but the model has seen $4000/600\,000 = 0.67$ percent of the output. If the answer it needs is in the middle, it cannot find it.
>
> Truncate and save: the same 1,000 tokens plus a short note giving the path of the saved file. The model can then run `grep` or `sed` on the file, so the rest is reachable at the price of extra tool calls.
>
> For the 218,000-character listing, at about 36 characters per line that is about 6,000 lines. A head and tail of 50 lines each shows 100 lines, so a question about one uniformly chosen line is answerable from the truncated view with probability $100/6000 = 1/60 \approx 1.7$ percent. A policy that tells the model it was truncated and hands it a file path can still answer by searching; one that silently drops the middle cannot.

Two general principles follow. First, *never truncate silently*: tell the model that output was cut and how much, otherwise it may treat a prefix as the whole. Second, keep the *record* equal to the *view*: if the log says the model saw something it did not, you cannot debug the run. The homework's requirement that the tool-result event hold what the model was shown is this second principle.

<!-- visual:i5-1 -->

In the explorer, set the output size to 600,000 characters and the budget to 32,000 tokens, then compare the three policies. Notice that verbatim fails the budget at any size above 128,000 characters (the budget times four), while head-and-tail and truncate-and-save cost the same fixed amount of context at every size; they differ in what the model can recover.

### Grading odds: why 8 of 10 is a real bar

Suppose each of the ten live answers is correct independently with probability $p$. The probability of passing is $P(X \ge 8)$ for $X \sim \mathrm{Binomial}(10, p)$:

$$
P(X \ge 8) = \sum_{k=8}^{10} \binom{10}{k} p^k (1-p)^{10-k} .
$$

For $p = 0.9$ this is $0.9298$; for $p = 0.8$, $0.6778$; for $p = 0.7$, $0.3828$. So a harness whose per-question reliability is 80 percent passes the live test only about two times in three. The independence assumption is generous (questions share the same tools and failure modes), so treat these as optimistic.

## 5.9 Durable orchestration: surviving failures with Temporal

### The problem

The lecture points to a chart of how long a task an AI agent can complete, growing over time (a METR "time horizons" figure shown on the slide). As tasks lengthen, the chance that *something* fails before the end approaches certainty: a rate limit, a network drop, a crashed worker, a laptop closing. The lecture's stated reasons for orchestration and telemetry are that agents run for long periods and the infrastructure supporting them must be reliable; that logs and observability tools help debugging; and that these are "hard taught lessons" from good software engineering that transfer to agents.

**Durable execution** means that a program's progress survives a crash: when the process dies and restarts, it continues from where it was instead of from the beginning. The lecture's tool for this is **Temporal**.

### Temporal's execution model

The lecture builds the picture one slide at a time. The names are exact.

- An **activity** is a functional unit that can fail: an API call, a model call, a file write. Activities are where the world is touched.
- A **workflow** links activities together: it is the program that decides which activity to run next and what to do with the result.
- The **client** is your code that starts a workflow.
- The **server** holds a **task queue** (the lecture draws separate workflow and activity queues) and an **execution history and state** in storage.
- **Workers** are processes that poll the queues; there are activity workers and workflow workers.

<!-- visual:f5-4 -->

The central design is that the server stores the *history* of what the workflow has done, and workers are disposable. If a worker dies during an activity, the server notices and gives the task to another worker; the workflow's earlier completed activities are not run again.

Beyond the slides (this is general knowledge of how Temporal works; see its documentation): to rebuild a workflow's state after a crash, Temporal re-runs the workflow function from the start and *replays* the recorded results of completed activities instead of executing them again. For this to work the workflow function must be deterministic: it may not read the clock, random numbers or the network directly. Anything non-deterministic, including every model call, belongs in an activity. This rule is the reason model calls are activities, not workflow code.

The lecture's live demo makes a durable workflow in four steps, shown on backup slides: write the activities, write the workflow, write the worker, run it. In outline, and again as an illustration of the shape rather than the notebook code:

```python
@activity.defn
async def call_model(prompt: str) -> str: ...

@workflow.defn
class CalendarWorkflow:
    @workflow.run
    async def run(self, email: str) -> dict:
        event = await workflow.execute_activity(
            call_model, email,
            start_to_close_timeout=timedelta(seconds=30),
            retry_policy=RetryPolicy(maximum_attempts=3),
        )
        return event
```

The repository README adds a practical note: the notebook starts a local Temporal development server by itself, and if the cell says the server "did not start" an old kernel holds the port, so restart the kernel.

### Retries: what they buy

The lecture devotes four slides to "retrying flaky activities". Let us compute what a retry policy is worth. Suppose a workflow has $m$ activities in sequence, and each *execution* of an activity fails independently with probability $f$ (a transient failure) and succeeds with probability $s = 1 - f$.

**Without durability** (restart everything on any failure): one attempt at the whole run succeeds with probability $s^m$. An attempt runs the activities in order until the first failure or the end. The expected number of activities executed in one attempt is $\sum_{k=0}^{m-1} s^k = (1 - s^m)/(1 - s)$, because activity $k+1$ runs only if the first $k$ succeeded. The number of attempts until a full success is geometric with mean $1/s^m$. Total expected activity executions:

$$
E_{\text{restart}} = \frac{1 - s^m}{1 - s} \cdot \frac{1}{s^m} .
$$

**With per-activity retry**, unlimited: each activity needs a geometric number of executions with mean $1/s$, so $E_{\text{retry}} = m/s$.

**With at most $k$ attempts per activity**: an activity fails permanently only if all $k$ attempts fail, so it ends in success with probability $1 - f^k$, the whole workflow succeeds with probability $(1 - f^k)^m$, and an activity that is reached is executed $1 + f + f^2 + \cdots + f^{k-1} = (1 - f^k)/(1 - f)$ times on average. The workflow's expected total is at most $m$ times that figure, because a permanent failure stops the run before the later activities are reached; the bound is nearly exact when $f^k$ is small. (Exactly, with $a = 1 - f^k$, the total is $\frac{1-f^k}{1-f}\cdot\frac{1 - a^m}{1 - a}$.)

A remark on the restart formula: it multiplies the mean work per attempt by the mean number of attempts. That product is valid (it is Wald's identity for a sum of a random number of independent, identically distributed attempt costs, the number of attempts being decided by the attempts themselves), even though the cost of an attempt and whether it succeeds are not independent.

> **Worked example 5.10: ten steps, one failure in ten**
>
> $m = 10$ activities, $f = 0.1$, so $s = 0.9$. Suppose each activity is a model call costing \$0.02.
>
> Restart on failure: success per attempt $0.9^{10} = 0.3487$; expected activities per attempt $(1 - 0.3487)/0.1 = 6.513$; expected attempts $1/0.3487 = 2.868$; total $6.513 \times 2.868 = 18.68$ executions, about \$0.374.
>
> Retry each activity: $10/0.9 = 11.11$ executions, about \$0.222. The durable version does roughly 40 percent fewer calls (and saves the wall-clock time too).
>
> Cap at 3 attempts per activity: a reached activity runs $1 + 0.1 + 0.01 = 1.11$ times on average, so the total is at most $11.1$ (exactly $1.11 \cdot (1 - 0.999^{10})/0.001 = 11.05$), and the workflow succeeds with probability $0.999^{10} = 0.9900$. The cap costs almost nothing and bounds the damage of a failure that is *not* transient.

<!-- visual:i5-2 -->

Move the failure rate $f$ up in the simulator and watch the gap between the two strategies widen: the restart cost grows roughly like $1/s^m$, which explodes for long workflows, while the retry cost grows like $m/s$. This is the mathematical reason durable execution matters more as agents run longer.

**Assumptions to remember.** The calculation treats failures as independent and transient. A malformed request fails every time, and retrying it $k$ times costs $k$ times as much for nothing. That is why a retry policy has a maximum, and why the lecture's best practice is to "set timeouts, retry limits and execution budgets" (Section 5.11). The model of the table is also ignoring the side effects: a retried activity that already half-completed (an email sent, then the connection dropped) can duplicate its effect unless it is made *idempotent*, that is, safe to run twice.

### Spacing retries: backoff

If a service is overloaded, retrying immediately makes things worse. A standard remedy is *exponential backoff*: wait an initial interval, then multiply the wait by a factor after each failure. Temporal's retry policy has parameters for the initial interval, backoff coefficient, maximum interval and maximum attempts (beyond the slides; see its documentation). With initial wait 1 s, coefficient 2 and at most 5 attempts, the waits before attempts 2, 3, 4, 5 are 1, 2, 4, 8 seconds, a total of 15 seconds of waiting; in general the total wait is $w_0 (r^{a-1} - 1)/(r - 1)$ for initial wait $w_0$, coefficient $r$ and $a$ attempts.

### Server-based timing

The lecture ends the Temporal section with a few slides on "server based timing". Their content is figures only. The idea, from the same documentation, is that timers (sleep for a day, wait for a signal) are tracked by the server rather than by a process, so a workflow can wait for hours or days without a worker holding a thread and a restart cannot lose the timer. We note it and move on, because we cannot claim the lecture's detail.

> **Key idea: durable orchestration**
>
> Put everything that can fail or is non-deterministic in activities; put the logic that connects them in a workflow; let a server keep the history. Failures then cost a retry of one activity, not a restart of the whole run, and the saving grows with the length of the workflow.

## 5.10 Observability: making failures visible

### The problem

An agent produced a wrong calendar event. Which of these was the cause: the email parse, the model's choice of tool, a tool error that was swallowed, a stale cache entry, a timeout and a retry? Without a record you can only guess. The lecture's best-practice slide says what to record: trace model calls, tool calls, state changes and errors; set timeouts, retry limits and execution budgets; log outputs and diagnose failures; monitor the state of the system. It adds, as a recovery tip, that you "can raise the error to the agent to try again".

### Traces, spans and logs

A **trace** is the full record of one run, and a trace is made of **spans**: one span per step with a start time, an end time, a name and attributes (inputs, outputs, token counts, status). Spans nest: a "run" span contains model-call spans and tool-call spans. A **log** is a stream of timestamped messages. A trace is structured by cause and time; a log is a flat stream you search. For agents you want both.

Three numbers fall out of any trace, the same quantities the lecture lists as metrics (accuracy, cost, latency):

- **Latency** of a run: the elapsed time from first span start to last span end (for sequential steps, the sum of span durations).
- **Cost**: for each model call, $\text{input tokens} \times \text{input price} + \text{output tokens} \times \text{output price}$, summed.
- **Where the time went**: each span's share of the total latency.

> **Worked example 5.11: reading a trace**
>
> A run has three model calls and two tool calls, in sequence: model call 1 (1.8 s; 1,200 input tokens, 80 output tokens), tool call (0.4 s), model call 2 (2.2 s; 1,500 in, 60 out), tool call (0.4 s), model call 3 (3.1 s; 1,700 in, 150 out).
>
> Latency: $1.8 + 0.4 + 2.2 + 0.4 + 3.1 = 7.9$ s. Model calls account for $1.8 + 2.2 + 3.1 = 7.1$ s, which is $7.1/7.9 \approx 89.9$ percent; tools take 0.8 s.
>
> Cost with illustrative prices of \$3 per million input tokens and \$15 per million output tokens: input tokens $1200 + 1500 + 1700 = 4400$; output tokens $80 + 60 + 150 = 290$. Cost $= (4400 \cdot 3 + 290 \cdot 15)/10^6 = (13\,200 + 4350)/10^6 = \$0.01755$.
>
> Observation: input tokens grow with every call, 1,200 then 1,500 then 1,700, as the history grows; and the third model call, the slowest, produced the most output tokens (150). Both are visible only because spans carry token counts.

<!-- visual:f5-5 -->

The waterfall shows the same trace on a time axis. Look for the longest bar and for gaps between bars; a gap means time spent outside any instrumented step, which is where silent retries and queueing hide.

### Tools the lecture names

The lecture closes the observability material with a brief tour of three platforms, each shown with a screenshot: **MLflow** (shown with DSPy tracing), **LangSmith** (LangChain's tracing and evaluation product) and **Langfuse** (an open-source LLM observability platform). The slides give no feature comparison, so we do not rank them. What they have in common is the data model above: runs made of nested spans with inputs, outputs, timings and token counts, searchable after the fact. A later lecture on context management describes the same idea at the harness level: an append-only event log from which each model input is rebuilt and to which outside observers can attach.

### An example the lecture shows: Shepherd

Immediately after the best-practice slide on observable and recoverable failures, the lecture shows "Example: Shepherd", credited to a 2026 paper (arXiv 2605.10913). The slide is an image; the extraction contains only its caption, and we have not read the paper, so we cannot say what the system does. We record only where it appears in the lecture's argument: as an example attached to making agent failures observable and recoverable.

## 5.11 Best practices and challenges

The lecture's final part is a short list. Each item has a reason you can now check against the chapter.

**Keep it simple.** You may not need an agent: sometimes a workflow is right for the task (Chapter 1, Section 1.8). When you build an agent, think carefully about which tools to include (Section 5.7: Pi has four). With a lot of data you may even be able to optimize a model end to end. The principle behind each: every degree of freedom you hand to the model is one you must evaluate and monitor.

**Make failures observable and recoverable.** Section 5.9 and Section 5.10: durable workflows, timeouts, retry limits, execution budgets, traces, logs and monitoring.

**Run evaluations.** "The best way to make design decisions is to ground them in evals." Evals enable optimization, so a good eval is among the most important steps in making an AI system. Choose metrics wisely, test representative tasks, edge cases and failure scenarios. One warning of the lecture deserves emphasis: unless you are building a general coding-agent harness or testing a general improvement to agent systems, the standard coding benchmarks are not what you should try to climb; build a custom eval for your own domain. Section 5.3 added the statistical caution: with a few dozen examples, differences of ten points can be noise, and selecting the best of many candidates inflates its score.

**Challenges and limitations.** The lecture lists three.

- Abstractions lift you away from the underlying system details, so make sure you know what happens under the hood. In practice: print the rendered prompt that DSPy sends, and read the messages LangGraph accumulates.
- When a complex system fails it is hard to see where the failure came from; look at the traces.
- Building on frameworks adds dependencies and a reliance on external libraries being maintained. A framework can be swapped out only if its abstractions have not leaked through your code.

**The cycle.** The lecture's last recap: engineer agents by building, running, evaluating and improving, and the process is a cycle. Start simple and justify added complexity; design for failure and recovery; use evidence and evaluation to judge quality, cost and latency; understand fully how your system works.

> **Worked example 5.12: when does optimization pay for itself?**
>
> An optimizer run costs \$12 in model calls and raises a workflow's pass rate from 0.72 to 0.81 (hypothetical numbers). Each successful run is worth \$0.40 to you. The gain per production run is $(0.81 - 0.72) \times 0.40 = \$0.036$. The optimization pays for itself after $12/0.036 = 333.3$, so 334 runs. If the system handles 20 runs a day, that is about 17 days; if it handles 20 a month, optimization is not the best use of the \$12 unless the pass-rate gain is much larger. The calculation ignores the standard error of the 0.09 gain (Section 5.3): on 50 evaluation examples that gain may be indistinguishable from zero.

## 5.12 Exercises

1. **(Concept)** Place each system on the agency spectrum (model, workflow, agent) and justify: (a) a script that sends one email to a model API and prints the reply; (b) a pipeline that always runs classify, then extract, then validate, each step a model call; (c) a loop in which the model chooses among seven calendar tools until it declares the task finished. Then say which pillar (data, system, evals) each change touches: switching to a model with a longer context; adding 200 labelled emails; replacing exact match by an LLM judge.
2. **(Computation)** System A passes 33 of 40 tasks and system B passes 38 of 40. Compute both standard errors, the standard error of the difference, $z$, and an approximate 95 percent interval for the true gap. Is the gap significant at the 5 percent level? If the pass rates stayed the same, how many tasks per system would be needed for $z \ge 1.96$?
3. **(Computation)** A model call returns a valid date with probability $0.6$ and a reward function can check validity. (a) For Best-of-3, find the probability that at least one attempt is valid and the expected number of calls when you stop at the first valid attempt. (b) What is the smallest $N$ for which the success probability is at least $0.99$?
4. **(Computation)** On 2026-10-12 a calendar holds Lab 09:30 to 11:00, Lunch 12:00 to 13:00 and Review 15:00 to 16:30. Using the algorithm of Section 5.6 with the default window 09:00 to 18:00, list the free windows for a 90-minute request and for a 60-minute request.
5. **(Proof)** Using the model of Section 5.7, (a) prove that $\text{Input}(T) = T S_0 + cT(T-1)/2$. (b) For $S_0 = 800$ and $c = 500$ compute $\text{Input}(30)$. (c) Prove that for $c > 0$ and $T \ge 1$, $\text{Input}(2T) - 2\,\text{Input}(T) = cT^2$, and evaluate it for $T = 30$.
6. **(Computation)** The calendar agent of Section 5.5 must add 5 events. The system prompt plus user message is 600 tokens and each tool round adds 90 tokens. Count the model-node and tools-node executions and the total input tokens (a) when the model requests one tool per turn and (b) when it requests all five in one turn.
7. **(Proof and application)** In an agent graph, after every model call the conditional edge goes to the tools node with probability $r = 0.8$ and to End with probability $0.2$, independently. Let $N$ be the number of model calls in a run. (a) Prove $P(N > k) = r^k$ and that $E[N] = 1/(1-r)$. (b) Find $P(N > 10)$. (c) Find the smallest step limit $L$ (a cap on model calls) such that $P(N > L) \le 0.01$.
8. **(Computation)** A workflow has $m = 5$ activities, each execution failing with probability $f = 0.2$. Find the expected number of activity executions (a) when any failure restarts the whole workflow and (b) when each activity is retried until it succeeds. (c) With exponential backoff, initial wait 2 s, coefficient 3 and 4 attempts, what is the total waiting time?
9. **(Derivation)** For $f = 0.3$, a cap of $k = 4$ attempts per activity and $m = 8$ activities: (a) derive the expected number of executions of one reached activity, an upper bound for the whole workflow, and the exact expected total; (b) find the probability that the workflow completes; (c) find the smallest cap $k$ for which the completion probability is at least $0.99$.
10. **(Concept)** In a Temporal-style workflow, decide for each operation whether it belongs in an activity or may appear directly in the deterministic workflow code, and say why: (a) calling the model; (b) adding up the numbers returned by three earlier activities; (c) reading the current time; (d) sleeping for one day; (e) generating a random identifier; (f) choosing, from an earlier result, which activity to run next.
11. **(Computation)** A run has three model calls and two tool calls in sequence. Model calls: 2.5 s (2,000 input tokens, 100 output), 1.5 s (2,300 in, 40 out), 2.0 s (2,500 in, 120 out). Tool calls: 0.5 s and 1.0 s. Compute the latency, the share spent in model calls, and the cost at \$3 per million input tokens and \$15 per million output tokens. What would 1,000 such runs cost?
12. **(Computation)** (Adapted from Homework 1, Problem 10.) A command prints 600,000 characters. A head-and-tail policy shows 3,000 characters from each end. Using 4 characters per token, how many tokens does the model see and what fraction of the output? A second command prints a 218,000-character listing at about 40 characters per line; a head-and-tail policy shows 60 lines from each end. What is the probability that a uniformly chosen line is visible? If the live test needs 8 of 10 correct and each answer is independently correct with probability $0.85$, what is the probability of passing?
13. **(Application)** An optimizer run costs \$30 and raises a workflow's pass rate from 0.60 to 0.70 on a 100-example dev set; each success is worth \$0.50. (a) How many production runs are needed to recover the cost? (b) Compute the $z$ statistic for the gain (treat the two measurements as independent samples of size 100). What should you do before paying for the optimization at scale?
14. **(Concept and application)** Using the toy allowlist of Worked example 5.8 (allowed names `ls`, `wc`, `cat`, `grep`, `echo`, `head`, `python3`; split at unquoted pipes, ampersands, semicolons, parentheses and newlines; reject a first word that is a path, contains an assignment sign, or any command substitution), decide accept or reject for each: (a) `cat a.txt && grep x a.txt`; (b) `ls; ./run.sh`; (c) `echo "a;b"`; (d) `(ls) | wc -l`; (e) `head -n 3 x` followed on a new line by `rm x`; (f) `cat < /etc/passwd`. Explain what (c) and (f) show about the check, and name the layer that would catch (f).
15. **(Concept)** Apply the four questions of Section 5.2 to the following design choice. Your team's task is a fixed three-step extraction pipeline with a labelled dataset of 400 examples, and a choice between DSPy, LangGraph and plain Python. Which would you choose first, and what would make you change your mind?

### Solutions

> **Solution 5.1**
>
> (a) A model: your code makes one call and does everything else. (b) A workflow: the order of the three steps is fixed in the program, and a model fills in each step. (c) An agent: the model chooses the next tool, so control flow lives in the model.
>
> A longer-context model changes the *system* pillar. Adding 200 labelled emails changes the *data* pillar. Replacing exact match by an LLM judge changes the *evals* (metric) pillar. The three are connected, though: with more data you can measure more accurately, and a different metric may reorder which system wins.

> **Solution 5.2**
>
> $\hat p_A = 33/40 = 0.825$, $\hat p_B = 38/40 = 0.95$.
>
> $\mathrm{SE}_A = \sqrt{0.825 \cdot 0.175/40} = \sqrt{0.0036094} \approx 0.0601$. $\mathrm{SE}_B = \sqrt{0.95 \cdot 0.05/40} = \sqrt{0.0011875} \approx 0.0345$.
>
> $\mathrm{SE}_{\text{diff}} = \sqrt{0.0036094 + 0.0011875} = \sqrt{0.0047969} \approx 0.0693$. The gap is $0.125$, so $z = 0.125/0.0693 \approx 1.80$.
>
> The interval is $0.125 \pm 1.96 \cdot 0.0693$, from about $-0.011$ to $0.261$. It contains zero and $1.80 < 1.96$, so the gap is not significant at 5 percent.
>
> The standard error shrinks like $1/\sqrt{n}$ if the rates stay fixed, so $z$ grows like $\sqrt{n}$. We need $z' = 1.80\sqrt{n/40} \ge 1.96$, that is $n \ge 40 \cdot (1.96/1.8048)^2 = 47.17$. Rounded up, 48 tasks per system.

> **Solution 5.3**
>
> (a) $q = 0.4$. $P(\text{success}) = 1 - 0.4^3 = 1 - 0.064 = 0.936$. Expected calls $= (1 - 0.064)/0.6 = 1.56$. Check by hand: $1 + 0.4 + 0.16 = 1.56$.
>
> (b) We need $0.4^N \le 0.01$. $0.4^5 = 0.01024 > 0.01$ and $0.4^6 = 0.004096 \le 0.01$, so $N = 6$. (Equivalently $N \ge \ln 0.01/\ln 0.4 = 5.03$.)

> **Solution 5.4**
>
> Sorted events: Lab 09:30-11:00, Lunch 12:00-13:00, Review 15:00-16:30. Cursor starts at 09:00.
>
> 90 minutes: Lab starts 09:30, gap 30 < 90, no window; cursor 11:00. Lunch starts 12:00, gap 60 < 90, no window; cursor 13:00. Review starts 15:00, gap 120 $\ge$ 90, window 13:00-15:00; cursor 16:30. End: 18:00 minus 16:30 is 90 $\ge$ 90, window 16:30-18:00. Result: `["13:00-15:00", "16:30-18:00"]`.
>
> 60 minutes: gap before Lab is 30, no. Cursor 11:00; Lunch gap 60 $\ge$ 60, window 11:00-12:00; cursor 13:00. Review gap 120, window 13:00-15:00; cursor 16:30. End gap 90, window 16:30-18:00. Result: `["11:00-12:00", "13:00-15:00", "16:30-18:00"]`.

> **Solution 5.5**
>
> (a) The input at step $t$ ($t = 0, \ldots, T-1$) is $S_0 + ct$, because the history holds the original $S_0$ tokens and $t$ completed steps of $c$ tokens each. Summing, $\text{Input}(T) = \sum_{t=0}^{T-1} S_0 + c\sum_{t=0}^{T-1} t = T S_0 + c\,T(T-1)/2$, using the sum of the first $T-1$ integers, $0 + 1 + \cdots + (T-1) = T(T-1)/2$.
>
> (b) $\text{Input}(30) = 30 \cdot 800 + 500 \cdot 30 \cdot 29/2 = 24\,000 + 500 \cdot 435 = 24\,000 + 217\,500 = 241\,500$.
>
> (c) $\text{Input}(2T) = 2T S_0 + c \cdot 2T(2T-1)/2 = 2T S_0 + cT(2T-1)$. Also $2\,\text{Input}(T) = 2T S_0 + cT(T-1)$. The difference is $cT[(2T-1) - (T-1)] = cT \cdot T = cT^2$. For $T = 30$, $c = 500$: $500 \cdot 900 = 450\,000$. Check: $\text{Input}(60) = 48\,000 + 500 \cdot 1770 = 933\,000$ and $2 \cdot 241\,500 = 483\,000$; the difference is $450\,000$ ✓. Doubling the steps more than doubles the cost.

> **Solution 5.6**
>
> (a) One tool per turn: the model node runs 6 times and the tools node 5 times. Inputs: $600, 690, 780, 870, 960, 1050$, total $4950$ (formula: $6 \cdot 600 + 90 \cdot 15 = 3600 + 1350 = 4950$).
>
> (b) All five in one turn: the model node runs twice and the tools node once. Inputs: $600$ and $600 + 5 \cdot 90 = 1050$, total $1650$. Parallel calls cost one third as many input tokens here.

> **Solution 5.7**
>
> (a) $N > k$ exactly when each of the first $k$ model calls routes to the tools node. These are independent events of probability $r$, so $P(N > k) = r^k$. Then $E[N] = \sum_{k=0}^{\infty} P(N > k) = \sum_{k=0}^{\infty} r^k = 1/(1-r)$, valid since $0 < r < 1$. With $r = 0.8$: $E[N] = 5$.
>
> (b) $P(N > 10) = 0.8^{10} = 0.1074$.
>
> (c) We need $0.8^L \le 0.01$, i.e. $L \ge \ln 0.01/\ln 0.8 = 20.64$. Check: $0.8^{20} = 0.0115 > 0.01$ and $0.8^{21} = 0.0092 \le 0.01$. So $L = 21$.

> **Solution 5.8**
>
> $s = 0.8$, $s^5 = 0.32768$.
>
> (a) Executions per attempt: $(1 - 0.32768)/0.2 = 3.3616$. Expected attempts: $1/0.32768 = 3.0518$. Total: $3.3616 \cdot 3.0518 \approx 10.26$.
>
> (b) $m/s = 5/0.8 = 6.25$.
>
> (c) Waits before attempts 2, 3, 4: $2$, $6$, $18$ seconds; total $26$. Formula: $2(3^3 - 1)/(3 - 1) = 26$ ✓.

> **Solution 5.9**
>
> (a) An execution is attempt $j$ only if the previous $j - 1$ attempts failed, which has probability $f^{j-1}$. So the expected executions are $\sum_{j=1}^{k} f^{j-1} = (1 - f^k)/(1 - f)$. With $f = 0.3$, $k = 4$: $(1 - 0.0081)/0.7 = 1.417$ for an activity that is reached. For 8 activities this gives the upper bound $8 \cdot 1.417 = 11.34$; the exact expected total is $1.417 \cdot (1 - 0.9919^8)/0.0081 = 11.02$, slightly smaller because a permanent failure (probability $0.0081$ per activity) stops the run early.
>
> (b) Each activity succeeds unless all 4 attempts fail: $1 - 0.3^4 = 0.9919$. Independent, so the workflow completes with probability $0.9919^8 = 0.9370$.
>
> (c) We need $(1 - 0.3^k)^8 \ge 0.99$, i.e. $1 - 0.3^k \ge 0.99^{1/8} = 0.998745$, so $0.3^k \le 0.001255$. $0.3^5 = 0.00243$ is too large; $0.3^6 = 0.000729$ is small enough. So $k = 6$ (check: $(1 - 0.000729)^8 = 0.99419 \ge 0.99$, while $k = 5$ gives $0.98073$).

> **Solution 5.10**
>
> (a) Activity: it is a call to the outside world, it can fail and it is not repeatable. (b) Workflow code: pure computation on recorded results gives the same answer on every replay. (c) Not directly in workflow code: the clock differs on replay and would change the control flow; use the workflow engine's own deterministic time, or an activity. (d) A durable timer, provided by the engine and tracked by the server; a plain thread sleep in a process is lost on a crash. (e) An activity, or the engine's deterministic random, since a fresh random number on replay would differ from the recorded run. (f) Workflow code: a branch on a recorded result is deterministic, and this is the main job of a workflow.

> **Solution 5.11**
>
> Latency: $2.5 + 0.5 + 1.5 + 1.0 + 2.0 = 7.5$ s. Model calls: $2.5 + 1.5 + 2.0 = 6.0$ s, which is $6.0/7.5 = 80$ percent.
>
> Tokens: input $2000 + 2300 + 2500 = 6800$; output $100 + 40 + 120 = 260$. Cost $= (6800 \cdot 3 + 260 \cdot 15)/10^6 = (20\,400 + 3900)/10^6 = \$0.0243$. For 1,000 runs: \$24.30.

> **Solution 5.12**
>
> Head and tail: $6000$ characters, so $6000/4 = 1500$ tokens, which is $6000/600\,000 = 1$ percent of the output.
>
> The listing has $218\,000/40 = 5450$ lines. Visible: $2 \cdot 60 = 120$ lines, so the probability is $120/5450 = 0.0220$, about 2.2 percent.
>
> Passing: $P(X \ge 8)$ with $X \sim \mathrm{Binomial}(10, 0.85)$: $P(8) + P(9) + P(10) = 0.2759 + 0.3474 + 0.1969 = 0.8202$ (independence assumed).

> **Solution 5.13**
>
> (a) Gain per run $= 0.10 \cdot 0.50 = \$0.05$. Break-even: $30/0.05 = 600$ runs.
>
> (b) $\mathrm{SE} = \sqrt{0.6 \cdot 0.4/100 + 0.7 \cdot 0.3/100} = \sqrt{0.0024 + 0.0021} = \sqrt{0.0045} = 0.0671$. $z = 0.10/0.0671 = 1.49$, below 1.96, so a ten-point gain on 100 examples is not significant.
>
> Before scaling up, evaluate the optimized program on a fresh held-out set (the dev score was used for selection and is inflated, Section 5.3), enlarge the set until the interval excludes zero, and only then compute the payback with the interval's lower end instead of the point estimate.

> **Solution 5.14**
>
> (a) Pieces `cat a.txt` and `grep x a.txt` (split at the ampersands): **accept**. (b) Piece `./run.sh` starts with a path: **reject**. (c) The semicolon is inside quotes, so it does not split; one piece starting with `echo`: **accept**. (d) Pieces `ls` and `wc -l`: **accept**. (e) The newline splits; the second piece starts with `rm`, which is not allowed: **reject**. (f) One piece starting with `cat`: **accept**.
>
> Case (c) shows that the splitter must understand quoting, otherwise it would reject harmless commands (or, worse, mis-split harmful ones). Case (f) shows that arguments and redirections are not checked: `cat` reads a file outside the workspace. Only an operating-system jail (layer 4: a sandbox profile or bubblewrap that blocks reads outside the workspace) would catch it.

> **Solution 5.15**
>
> Applying the questions. What does it make explicit? DSPy makes the contract of each step explicit and, with 400 labelled examples and a metric, gives an optimizer something to work with. LangGraph makes the control flow explicit, which matters if there are branches or loops; a fixed three-step pipeline has none. Where does control flow live? In your code for all three; none of them gives the model control. What does it record? Both frameworks can be traced; plain Python records only what you write. Cost? Each adds a dependency.
>
> A reasonable first choice is plain Python with a held-out eval, which Section 5.11's "keep it simple" supports, then DSPy if the data and metric justify optimization (Worked example 5.12 checks payback). Reasons to change: if the pipeline grows branches, retries with state, or pauses for human review, a graph framework earns its keep; if it must survive crashes over hours, add durable orchestration.

## 5.13 Summary

Engineering an agent means working on three pillars together: the data, the system and the evals with their metric. The agency spectrum runs from a model, through a workflow whose logic is in the program, to an agent whose control flow is in the model, and reliability and observability tools apply across the whole line. A pass rate is an estimate with a standard error of $\sqrt{p(1-p)/n}$, and the best of many candidates is biased upward.

DSPy separates what a model call must do (signatures) from how it is done (modules) and lets optimizers search the free parts using data and a metric. LangGraph represents a workflow as shared state, nodes that read and write it, and edges, some conditional; an agent is the loop of a model node and a tools node. Harnesses such as mini-SWE-agent, OpenHands, Pi and OpenClaw answer the same design questions (tools, history, execution, safety nets) differently, and the harness changes results. The Homework 1 terminal tool shows layered sandboxing and the observation-policy decision, and durable orchestration with Temporal turns failures into retries of single activities, with a saving that grows with workflow length. Observability records runs as traces of spans so that latency, cost and failures can be attributed. The lecture's practices: keep it simple, make failures observable and recoverable, ground design in your own evals, and understand what the abstractions hide.

- Three pillars: data, system, evals. Improve all three, measure before and after.
- Standard error of a pass rate: $\sqrt{\hat p(1-\hat p)/n}$; differences of ten points on 50 examples are often noise.
- Best-of-$N$: success $1 - q^N$, expected calls with early stop $(1 - q^N)/(1-q)$.
- Linear history: $\text{Input}(T) = T S_0 + cT(T-1)/2$; stuck detectors and observation policies bound it.
- Durable retry: restart cost grows like $1/s^m$ while per-activity retry grows like $m/s$; cap retries and make activities idempotent.
- Trace everything that can fail: model calls, tool calls, state changes, errors.

## Sources

Primary sources (the course materials used for this chapter):

- Stanford CS 329Z, Engineering AI Agents (Fall 2026), Lecture 5: "Frameworks and Orchestration", by Diyi Yang, Michael Ryan and John Yang. Course site: https://cs329z.stanford.edu/
- Lecture 5 companion repository, `lecture5-frameworks` (README, the tinycal calendar and its SDK, and the LLM-cache helper): https://github.com/cs329z/lecture5-frameworks
- CS 329Z Assignment 1, "Building an Agent Harness" (handout), Problem 10 (terminal), and the provided sandbox module's documentation: https://github.com/cs329z/assignment1-harness (adapted in Exercise 5.12).
- CS 329Z course schedule, readings and deadlines: https://cs329z.stanford.edu/
- The course's later lectures on data for agents and on context management, used only for the remark on models over-fitting to one harness and for the event-log remark (read through the slides only).

Works the lecture cites or shows (read only through the lecture's slides, not independently): the blog post on the harness tax in coding agents (arena.ai), the Meta-Harness paper (arXiv 2603.28052), the METR time-horizons figure, the paper behind the Shepherd example (arXiv 2605.10913), the ReAct paper (Yao et al., 2022) and the DSPy, LangGraph and Temporal documentation.

Supplementary and author-created material: the standard-error and winner's-curse calculations, the Best-of-N formulas, the linear-history cost formula and stuck-detector example, the retry-cost model, the trace example, the toy allowlist, the break-even calculation and all exercises are the author's. Statements about Temporal replay and determinism, retry-policy parameters and server-held timers are marked in the text as general knowledge beyond the slides.
