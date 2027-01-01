## 6.1 Who decides what happens next?

You have a language model, a handful of tools and an agent loop from Chapters 1 and 4. You now have to make decisions that no framework makes for you. Should the program or the model choose the next step? Should the model think aloud before it acts? When it fails, should it be told why and try again? And when the conversation has grown to 80,000 tokens, which 80,000 tokens do you keep? Every agent you will meet, from a customer-support bot to a coding assistant, answers these four questions in some way, and the answers are mostly not new. They are *design patterns*: named, reusable solutions that other engineers have already found to work.

Lecture 6 of CS329Z (Diyi Yang, Michael Ryan and John Yang) opens with a warning from Martin Fowler, the author of a well-known book on software architecture. Patterns, he says, are "half-baked": you always have to finish them yourself and adapt them to your own environment. That is the right attitude for this chapter. A pattern is not a recipe that guarantees a result. It is a starting design together with a known list of costs and failure modes, and the skill is knowing which costs your application can afford.

The lecture has three learning objectives: define the common design patterns for workflows and agents; compare and contrast the patterns for managing an agent's context; and analyse the design decisions of a production agent harness, for which the lecture chooses Pi. This chapter follows that order and ends with Homework 1, Problem 11 (context compaction), where you must turn the context patterns into a working policy under a hard token budget.

### Where the control flow lives

Chapter 1 drew the line between a workflow and an agent. We restate it in the form the lecture uses, because every pattern below sits on one side of it. Take any system built around a language model and ask: *who decides what happens next?*

- A **model** on its own decides nothing beyond the next token. It is a small part of a larger system.
- In a **workflow** (also called a compound AI system) the control flow lives in the *program*. The code fixes the branches, routes and loops, and the model fills in the content of each step. An email categoriser and a news-feed summariser are workflows.
- In an **agent** the control flow lives in the *model*. The model looks at what it has observed and chooses the next action. A customer-service agent and a coding agent are agents.

The lecture draws the consequences. Workflows are more predictable than agents, because the path through the system is written in code. Agents are more adaptable, because the path is chosen at run time from the observations. Workflows suit tasks with a clear, repeatable structure, for example "classify a support ticket, retrieve the policy, draft an automatic reply". Agents suit tasks that need exploration and flexible decisions, for example "resolve this support ticket using tools to investigate". The lecture adds that workflows are simpler to reproduce and debug than agents, and that real systems often combine both.

> **Key idea: patterns live on both sides of the line**
>
> Section 6.2 covers five patterns in which the *program* controls the flow (workflow patterns). Sections 6.3 to 6.7 cover patterns that shape how an *agent* reasons and acts. Sections 6.8 to 6.11 cover patterns for managing the one resource that both kinds of system run out of: the context window.

## 6.2 Five workflow patterns

The lecture takes its workflow taxonomy from Anthropic's essay "Building Effective Agents" (Schluntz and Zhang, 2024). The five patterns are:

- **Prompt chaining**: decompose the problem into smaller steps.
- **Routing**: send the task to the appropriate model or prompt.
- **Parallelisation**: divide the work among several calls that run at the same time.
- **Orchestrator-workers**: one model identifies subtasks and dispatches workers to complete them.
- **Evaluator-optimizer**: generate an output, critique it, and iterate.

<!-- visual:f6-1 -->

Figure 6.1 draws the five patterns as small graphs. Read each as a picture of *who calls whom*: boxes are model calls or code, arrows are the order of execution, and the one arrow that goes backwards in the last panel is the loop. Notice that only two of the five have a loop or a data-dependent number of calls (orchestrator-workers and evaluator-optimizer). The other three have a shape you can read off the code before running anything.

For each pattern we ask the questions of the brief: what problem does it solve, what does it cost, and what must be true for it to help? Where the lecture gives only a sentence, the arithmetic below is our own model, marked as such.

### Prompt chaining

**Problem.** A task is complicated, and one prompt asking for everything gives mediocre results. **Pattern.** Break the task into a fixed sequence of smaller steps. The output of step $i$ becomes part of the input of step $i+1$. A program may check the intermediate result (a "gate") before continuing. The lecture's summary: chaining *trades latency for accuracy*, and it is useful when a task is complicated and benefits from decomposition.

*A model of the trade (our own, beyond the course).* Suppose one call that does the whole task succeeds with probability $q$, and suppose a chain of $m$ calls succeeds if every call succeeds, each with probability $p$, independently. Then the chain succeeds with probability $p^m$. The chain wins exactly when $p^m > q$, that is, when $p > q^{1/m}$. Its latency is $m$ times the latency of one call, if the calls take equal time.

> **Worked example 6.1: when is a chain worth its latency?**
>
> One prompt that writes a product description from raw specifications gets the whole thing right 60% of the time ($q = 0.60$). We split it into three calls: extract the facts, draft, polish. Each call is easier, and succeeds with $p = 0.90$. Each call takes 4 seconds.
>
> The chain succeeds with probability $0.90^3 = 0.729$, against 0.60 for the single call: a gain of 12.9 percentage points. Its latency is $3 \times 4 = 12$ seconds against 4.
>
> How good must each step be for the chain to be worth it? We need $p^3 > 0.60$, so $p > 0.60^{1/3} \approx 0.8434$. A per-step accuracy of 0.84 gives $0.84^3 = 0.5927$, which is worse than the single call, and 0.85 gives $0.85^3 = 0.6141$, which is better. So decomposition only pays when it makes each step *noticeably* easier than the whole.
>
> Where the model fails: real steps are not independent (an error in the extraction poisons the draft), and a gate that rejects bad intermediate results can raise the chain's success above $p^m$. The formula is a way to see the trade, not a prediction.

### Routing

**Problem.** The inputs fall into categories that deserve different handling: easy questions and hard ones, refunds and technical faults. **Pattern.** Classify the input first, then send it to a specialised prompt or model. The lecture notes that the route can vary the model or the prompt, and that routing can save money and time by sending easy cases to a weaker model.

*Cost model (our own).* Let the router cost $c_r$ per query, a fraction $f$ of queries be easy, the small model cost $c_s$ and the large model $c_\ell$. Suppose the router never sends an easy query to the large model but sends a hard query to the small model with probability $\varepsilon$. The expected cost per query is

$$
c_r + f\,c_s + (1-f)\big(\varepsilon\, c_s + (1-\varepsilon)\, c_\ell\big).
$$

The first term is paid on every query, because every query is classified. The second term covers the easy fraction, which always goes to the small model. The third covers the hard fraction, split by the router's mistake rate $\varepsilon$.

> **Worked example 6.2: routing arithmetic**
>
> Let $c_r = 0.2$, $f = 0.7$, $c_s = 1$, $c_\ell = 10$ (cost units per query) and $\varepsilon = 0.1$. Then the expected cost is $0.2 + 0.7 \cdot 1 + 0.3\,(0.1 \cdot 1 + 0.9 \cdot 10) = 0.2 + 0.7 + 0.3 \cdot 9.1 = 3.63$. Sending everything to the large model costs 10, so routing saves $1 - 3.63/10 = 63.7\%$.
>
> The price is quality: a fraction $(1-f)\,\varepsilon = 0.3 \cdot 0.1 = 3\%$ of all queries are hard ones handled by the small model. With a perfect router ($\varepsilon = 0$) the cost would be $0.2 + 0.7 + 3 = 3.9$. Notice that the perfect router costs *more*: the saving came partly from the mistakes. A router must be judged on both numbers, cost and the fraction of hard queries it under-serves.

### Parallelisation

**Problem.** Some work is independent, so doing it in sequence wastes time, or one call is asked to attend to too many things at once. **Pattern.** Run several calls at the same time and combine their outputs. The lecture names two variants.

- **Sectioning**: split independent work into parallel parts. Its example is flagging a query as safe or unsafe while the same query is being processed. Each call can focus on one aspect.
- **Voting**: process the *same* input several times and let an aggregator make the final decision. The lecture describes this as inference-time scaling.

Sectioning saves latency, not tokens: three independent 2-second checks take $2 + 2 + 2 = 6$ seconds in sequence and $\max(2, 2, 2) = 2$ seconds in parallel, but the same number of tokens are processed.

Voting buys accuracy with tokens. *Model (our own).* Take $n$ independent calls, $n$ odd, each correct with probability $p$, and let the aggregator pick the majority answer on a yes/no question. The majority is right when at least $(n+1)/2$ calls are right, so

$$
P_n(p) = \sum_{k=(n+1)/2}^{n} \binom{n}{k}\, p^k (1-p)^{n-k}.
$$

Here $\binom{n}{k}$ ("$n$ choose $k$") counts the ways to pick which $k$ of the $n$ calls are the correct ones; each such pattern has probability $p^k(1-p)^{n-k}$.

> **Worked example 6.3: three votes and five votes**
>
> Let $p = 0.7$. For $n = 3$ the majority needs 2 or 3 correct calls: $\binom{3}{2}(0.7)^2(0.3) + (0.7)^3 = 3(0.49)(0.3) + 0.343 = 0.441 + 0.343 = 0.784$.
>
> For $n = 5$ it needs 3, 4 or 5: $\binom{5}{3}(0.7)^3(0.3)^2 = 10(0.343)(0.09) = 0.3087$; $\binom{5}{4}(0.7)^4(0.3) = 5(0.2401)(0.3) = 0.36015$; $(0.7)^5 = 0.16807$. The sum is $0.83692$.
>
> So three calls lift accuracy from 0.70 to 0.784 and five calls to 0.837, at three and five times the tokens. For $n = 7$ the value is about 0.874: each extra pair of calls buys less than the previous pair. Try your own numbers in the interactive below.

<!-- visual:i6-2 -->

The interactive shows two things to look for. First, when $p < 0.5$ the curve falls as $n$ grows: voting amplifies whatever the individual call tends to do, so a call that is usually wrong becomes *more* often wrong. For $p = 0.4$ and $n = 5$ the majority is right only 31.7% of the time. Second, the independence assumption is doing the work. If all $n$ calls were copies of the same deterministic answer, $P_n = p$ for every $n$. Sampling at a high temperature gives some independence; asking the same model the same question does not give much.

### Orchestrator-workers

**Problem.** You cannot know in advance how many subtasks there will be or what they are. A research question may need three searches or thirty. **Pattern.** One model call (the orchestrator) breaks the task into subtasks *at run time* and delegates each to a worker call; the orchestrator then combines the results. The lecture contrasts it with parallelisation: the structure is similar, but here the subtasks are created dynamically. The decisive property is that the *number and nature of the subtasks come from a model's output*. This pattern sits at the edge of the workflow/agent line, because part of the control flow has moved into the model, while the surrounding program still fixes the shape: plan, then workers, then combine.

> **Worked example 6.4: latency of an orchestrator-workers run**
>
> The orchestrator takes 3 seconds to plan and produces three subtasks. The workers need 4, 7 and 5 seconds. Combining takes 2 seconds. With one worker per subtask running in parallel, latency is $3 + \max(4, 7, 5) + 2 = 12$ seconds. In sequence it would be $3 + (4 + 7 + 5) + 2 = 21$ seconds. If only two workers can run at once, we assign the jobs greedily in the order given: 4 and 7 start first; the 4-second worker is free at time 4 and takes the 5-second job, finishing at 9. The workers' phase lasts $\max(7, 9) = 9$ seconds and the run takes $3 + 9 + 2 = 14$ seconds.
>
> The saving over sequential execution (21 to 12 seconds) comes from overlap, so it shrinks to 21 to 14 when concurrency is limited, and vanishes at one worker. The cost in tokens is the same or higher, since the orchestrator must read every worker's report.

### Evaluator-optimizer

**Problem.** A first draft is rarely the best draft, and you can tell what is wrong with it. **Pattern.** One call generates a response; another evaluates it and gives feedback; the generator revises, and the loop repeats until the evaluator accepts or a round limit is reached. The lecture states two necessary conditions: the feedback must be *clear and articulable*, and the LLM must be *capable of providing it*. It adds that the generator must also be able to improve on the feedback.

*Cost model (our own).* Suppose each round is accepted with probability $q$, independently, and we allow at most $R$ rounds. The loop ends with an accepted output with probability $1 - (1-q)^R$, and the expected number of rounds actually run is $\sum_{k=0}^{R-1}(1-q)^k$ (round $k+1$ happens only if the previous $k$ rounds failed). Each round costs two model calls, one to generate and one to evaluate.

> **Worked example 6.5: how many rounds?**
>
> With $q = 0.5$ and $R = 3$: success probability $1 - 0.5^3 = 0.875$. Expected rounds: $1 + 0.5 + 0.25 = 1.75$, so $2 \times 1.75 = 3.5$ model calls on average, with a worst case of 6. The model is pessimistic where revision helps (later rounds are usually *more* likely to pass because the feedback accumulates) and optimistic in a more serious way: it counts *acceptance*, which is the same as *quality* only if the evaluator is reliable. The lecture's second condition is the important one: if the evaluator cannot tell good from bad, an accepted output may still be poor, and extra rounds cost money and change the text without improving it. Section 6.4 returns to this point with evidence.

### Composition: real workflows are graphs of patterns

The lecture's recap says that real workflows are often larger compositions of these components. It illustrates this with STORM (Shao et al., 2024), a system from the Stanford group that writes Wikipedia-style articles from scratch, and with Archon (Saad-Falcon et al., 2024), a framework that searches over architectures built from inference-time components.

For STORM, the lecture annotates the system's own pipeline diagram with pattern names: prompt chaining, parallelisation, orchestrator-workers (with a footnote that in this instance it is close to parallelisation), and approximately evaluator-optimizer. The extracted slide text gives us those labels but not which stage of the diagram carries each one, because the diagram itself is an image. So we give our own reading of STORM's published pipeline, and ask you to treat the mapping as an interpretation. STORM first discovers different perspectives on a topic, then simulates conversations between a writer asking questions and an expert answering from retrieved sources (several such conversations run independently, which is the parallel part), then curates an outline, and finally writes and refines the article section by section. The stage order is a chain, the independent conversations are sectioning, and the repeated question-answering is a loop with feedback.

The lesson of composition is practical. When you design a workflow, you do not choose *a* pattern; you decide which sub-problems need decomposition, which are independent, which need a quality loop, and then you compose. Archon makes that explicit by treating the components as a search space for finding the best combination under a compute budget, which anticipates the optimisation tools of Chapter 9.

## 6.3 Reasoning and acting: ReAct

A workflow has its tools wired into a fixed sequence. An agent has the tools *and* has to decide when to use them, and with what. The lecture's observation is that in addition to the tools, we must design *how* the model reasons and interacts with the environment. The next four patterns are four answers.

### The idea

**Problem.** If a model is only asked for an action, it commits to the first thing that comes to mind, and nothing in its context explains why. If it is only asked to reason (chain of thought), it cannot check its reasoning against the world, and its facts may be hallucinated. **ReAct** (Yao et al., 2023) interleaves the two. The lecture's key insight is to *reason before taking actions*.

**Definition.** A ReAct agent produces, at each step $i$, a *thought* $\tau_i$ (free text, no effect on the world), then an *action* $a_i$ (a tool call or a final answer), and the harness returns an *observation* $o_i$. The history is the sequence

$$
h_i = \big(x,\ \tau_1, a_1, o_1,\ \tau_2, a_2, o_2,\ \ldots,\ \tau_i, a_i, o_i\big),
$$

where $x$ is the user's question, and the next thought is generated from the whole history. This is the agent loop of Chapter 1, $a_{i+1} = \pi(h_i)$, with one change: the policy is asked to write down a thought before the action, and the thought becomes part of the history. (Notation warning: in this section $a_i$ is an action, a piece of text. From Section 6.8 on, $a$ and $a_i$ are *token counts* of an action; the context tells you which.)

The question from the original paper, quoted in the lecture of Chapter 1, makes the loop concrete: "Aside from the Apple Remote, what other device can control the program Apple Remote was originally designed to interact with?" The trace goes in four moves.

```
Thought 1: I need to search Apple Remote and find the program it was originally designed to control.
Action 1:  search("Apple Remote")
Obs 1:     Apple Remote ... originally designed to control the Front Row media center program ...
Thought 2: The program is Front Row. Next I need other devices that can control Front Row.
Action 2:  search("Front Row (software)")
Obs 2:     ... controlled by an Apple Remote or the keyboard function keys.
Thought 3: Besides the Apple Remote, the keyboard function keys can control it.
Action 3:  finish("keyboard function keys")
```

Each thought does a specific job. Thought 1 sets a subgoal, thought 2 extracts the entity from the observation and chooses the next query, thought 3 combines the evidence into an answer. This is the sense of "reasoning helps the agent": the thoughts are a scratchpad whose contents condition every later step.

### What the lecture reports

The lecture reports three findings about ReAct. First, the original paper found that you need to *fine-tune* for best performance, and fine-tuning models to act as agents is now common practice in post-training (Chapter 2). Second, reasoning is important: the paper's ablation, shown as a table on the slide, compares variants with and without thoughts, and the lecture's conclusion is that including thoughts before actions is still very common today. Third, in Chapter 1's comparison, ReAct consistently outperforms acting alone, and it reduces the hallucination problem of chain-of-thought alone, because the facts come from observations rather than from the model's memory. We do not reproduce the table's numbers, which the extracted slide text does not contain.

### The price of the loop

ReAct has a cost that is easy to miss. Every model call re-reads the whole history. If the system prompt plus question takes $P$ tokens and each step (thought, action and observation) adds $t$ tokens, call number $j$ (counting from 0 here; Section 6.8 counts from 1) reads $P + j\,t$ input tokens. A run with $k$ tool steps makes $k+1$ calls (the last one produces the answer), so the total input is

$$
\sum_{j=0}^{k} (P + j\,t) = (k+1)\,P + t\,\frac{k(k+1)}{2}.
$$

The first term grows linearly in $k$, the second quadratically. The sum uses $\sum_{j=0}^{k} j = k(k+1)/2$. Check with $k = 2$, $P = 1000$, $t = 300$: the three calls read 1000, 1300 and 1600 tokens, total 3900, and the formula gives $3 \cdot 1000 + 300 \cdot 3 = 3900$. Prefix caching (Chapter 2) lowers the *price* of re-reading but not the context length, which is why context management in Sections 6.8 to 6.11 matters so much.

## 6.4 Reflexion and the limits of self-reflection

**Problem.** An agent fails a task. In an ordinary loop the failure is simply a bad ending; the next attempt starts from scratch and makes the same mistake. **Reflexion** (Shinn et al., 2023) lets the agent learn *between* attempts, without any weight update. The lecture's key insight: self-reflection is useful, and the algorithm turns evaluations and reflections into "memory" (context) for the actor model.

### The algorithm

Reflexion has three roles, which may all be played by one model prompted three ways.

1. The **actor** attempts the task (for example with ReAct) and produces a trajectory.
2. The **evaluator** scores the trajectory. The score comes from the environment where possible: unit tests passing, a game's reward, an exact-match check.
3. The **self-reflection** model reads the trajectory and the score and writes a short piece of natural-language advice ("I searched for the wrong entity in step 2; next time check the first search result's title before continuing").

The advice is appended to a *memory* of reflections that is included in the actor's context on the next trial. The loop repeats for a fixed number of trials or until the evaluator reports success. Nothing is trained: the "learning" is text in the prompt. That is why Shinn et al. call it *verbal* reinforcement learning, and why the lecture frames reflections as memory.

Two findings from the lecture slides show what it does and does not do. Reflexion improves accuracy over trials. And, the slide stresses, *it is the reflection that helps, not just the past trajectories*: putting the failed trajectory in the context without a distilled lesson helps less. A long failed trajectory is mostly noise, and the reflection distils it into a few useful sentences.

> **Worked example 6.6: why trials with feedback beat repeated trials**
>
> (Our own toy model.) A task is solved on one independent attempt with probability 0.3. Three attempts with no learning succeed at least once with probability $1 - 0.7^3 = 0.657$.
>
> With Reflexion, suppose each failure's reflection raises the next attempt's success probability, to 0.3, then 0.45, then 0.6. The probability that all three fail is $0.7 \times 0.55 \times 0.4 = 0.154$, so at least one succeeds with probability $0.846$. The extra 18.9 points come only from the feedback loop. The numbers 0.45 and 0.6 are assumptions chosen to show the mechanism; the course reports an improvement over trials but we do not claim these values.

### The limit: who does the evaluating?

The lecture then flags an important limitation. When you ask a language model to evaluate *its own* response with no outside information, performance often decreases; the slide shows a table from a 2023 study of self-correction for this. Reflexion avoids the trap because its evaluation is grounded in *external environment feedback*. The lecture adds that this finding pre-dates reasoning models, which show an impressive ability to self-correct during their reasoning, and that today self-reflection is typically built into the model's own reasoning rather than explicitly enforced by the harness.

The next slide, on CRITIC (Gou et al., 2024), gives the practical lesson: adding external tools to the verifier is useful. Make an *agentic verifier*: let the critic run code, search, or check a calculation, so its judgement is anchored in something other than its own opinion.

> **Worked example 6.7: why a grounded check is worth more than a confident one**
>
> (Our own Bayes calculation.) A generator produces correct answers 60% of the time. We add a check that decides whether to accept.
>
> *Self-check.* It accepts 90% of correct answers and 50% of wrong ones (it tends to agree with the model that wrote the answer). Of all answers, $0.6 \times 0.9 = 0.54$ are correct and accepted, and $0.4 \times 0.5 = 0.20$ are wrong and accepted. The precision of an accepted answer is $0.54 / (0.54 + 0.20) = 27/37 \approx 0.730$.
>
> *External check* (unit tests, say). It accepts 95% of correct answers and 5% of wrong ones. Now $0.6 \times 0.95 = 0.57$ and $0.4 \times 0.05 = 0.02$, so the precision is $0.57 / 0.59 = 57/59 \approx 0.966$.
>
> What changed is not the intelligence of the checker but how often it lets wrong answers through. A check that shares the generator's blind spots cannot filter them. The numbers are invented, but the structure of the argument, "false-accept rate matters most", does not depend on them.

## 6.5 CodeAct: code as the action space

**Problem.** In ReAct as introduced above, each action is one tool call written in a structured format, usually JSON. A task like "find the cheapest of four countries to buy a phone, converting currencies" then takes one model call per lookup and per conversion, with no loops, no variables, and no way to compose the results except by the model reading each observation and copying numbers into the next call. **CodeAct** (Wang et al., 2024) replaces the JSON action with an executable program. The lecture's key insight: *code is the right form factor for actions*.

The lecture illustrates this with a side-by-side example from the paper: the same instruction, determining the most cost-effective country among the USA, Japan, Germany and India for buying a smartphone model, solved with JSON actions and with code actions. Its claim, from the paper's results chart, is that code as action has a higher success rate and takes fewer turns. The slides do not give the percentage figures in the extracted text, so we do not quote them.

Why does code help? There are three structural reasons, which you can check in any example.

- **Control flow in one action.** A `for` loop over four countries is one action; in JSON it is four.
- **Variables and composition.** The output of one call can be passed to the next inside the program without re-typing it through the model.
- **Library reuse.** Existing libraries and the model's large amount of code training data supply a rich action vocabulary.

> **Worked example 6.8: turns and tokens, JSON actions versus code actions**
>
> (Our own counting model; the numbers are illustrative.) The task: price $n = 4$ phones, each needing a lookup followed by a currency conversion. With JSON actions and one call per model turn, the agent makes $2n = 8$ tool calls and then answers, so $9$ model calls. With $P = 700$ and $t = 200$ tokens per step, input tokens total $\sum_{j=0}^{8}(700 + 200j) = 9 \cdot 700 + 200 \cdot 36 = 13{,}500$.
>
> With code actions, the model writes one program with a loop containing the lookups and conversions and prints the final table. That is one code step and one answering call. Let the step (code plus output) take $250$ tokens: the two calls read $700 + (700 + 250) = 1650$ tokens. The ratio is $13{,}500 / 1650 \approx 8.2$.
>
> The comparison is deliberately favourable. If the lookups depend on what earlier lookups found, or if the first program has a bug, the code agent also needs several turns. Parallel tool calls in modern function-calling APIs also narrow the gap for independent calls. And executing model-written code needs a sandbox, which is why the terminal tool of Homework 1 (Chapter 5) runs every command through a restricted runner.

A **coding agent** is the clearest case. The coding-agents lecture (Chapter 16 of this book) defines it as an instance of a ReAct set-up where the environment is a terminal and the action space is bash code. Pi's four tools (Section 6.12) are a minimal version: everything other than reading and writing files is a subset of bash.

## 6.6 ReWOO and LLMCompiler: plan first, then execute

**Problem.** ReAct pays the quadratic cost of Section 6.3 because the model re-reads every observation before it chooses the next step. Often the *sequence of tool calls* does not depend on the content of the observations: to answer "compare the populations of the three largest cities in a country", you know before the first search that you need to find the cities, look up three populations, and compare. The lecture's key insight: **planning enables turning agent action execution back into workflows.**

**ReWOO** ("Reasoning WithOut Observation", Xu et al., 2023) separates the work into three modules.

1. The **planner** reads the task and writes the *whole* plan at once, as a list of steps with placeholders for the unknown results ("#E2 = search(population of #E1)").
2. The **workers** execute the plan step by step, substituting results into the placeholders. The control flow here is plain program code: the planner has already fixed which tools run, and no model decides what to do next after seeing an observation.
3. The **solver** reads the task, the plan and the collected evidence, and writes the answer.

The lecture's result: planning and then executing enables higher accuracy with fewer tokens.

The token saving follows from the same arithmetic as before. The planner reads $P$ tokens once. The solver reads $P$ plus the plan (about $p_s$ tokens per step) plus the evidence (about $e$ tokens per step). So the total input is

$$
P + \big(P + k\,p_s + k\,e\big) = 2P + k\,(p_s + e),
$$

which is *linear* in the number of steps $k$, against the quadratic ReAct total.

> **Worked example 6.9: ReAct against ReWOO on a four-step task**
>
> Let $P = 1000$ tokens for system prompt plus question, $k = 4$ tool steps. For ReAct take $t = 300$ per step: the input total is $5 \cdot 1000 + 300 \cdot (4 \cdot 5/2) = 5000 + 3000 = 8000$ tokens over five calls.
>
> For ReWOO take $p_s = 50$ tokens of plan per step and $e = 100$ tokens of evidence per step: the planner reads 1000, the solver reads $1000 + 4 \cdot 50 + 4 \cdot 100 = 1600$, and the total is $2600$ tokens over two calls. ReAct reads $8000/2600 \approx 3.08$ times as many input tokens.
>
> Figure 6.2 plots both totals for $k = 0$ to 8. At $k = 0$ ReWOO is *worse* (2000 against 1000) because it always pays for a planner and a solver; from $k = 1$ on it is cheaper, and the gap widens, since one curve is a line and the other a parabola.

<!-- visual:f6-2 -->

Look for the crossing at the very left of Figure 6.2, and for the fact that ReAct's curve bends upward. That bend is the cost of letting every observation influence every later step.

The saving has a price. A plan written before any observation cannot react to surprises: if step 2 returns "no results found", the fixed plan carries on to step 3 with an empty placeholder. ReWOO is therefore best when the dependency structure is predictable.

**LLMCompiler** (Kim et al., 2024), which the lecture covers next, differs from ReWOO in two ways: *parallel execution* and *dynamic replanning*. The planner outputs a graph of tasks with their dependencies, a scheduler runs every task whose inputs are ready at the same time, and if a result requires a different plan, the planner is called again. The time saved is the difference between the sum of task durations and the length of the longest dependency chain (the *critical path*). For tasks A (2 s), B (3 s), C (1 s, needs A and B), D (4 s, needs A), E (1 s, needs C and D), the sequential time is $2+3+1+4+1 = 11$ seconds. In parallel, A and B start together; C is ready at time 3 and finishes at 4; D starts at 2 and finishes at 6; E starts when both are done, at 6, and finishes at 7. The critical path is A, D, E: $2 + 4 + 1 = 7$ seconds.

## 6.7 Choosing a reasoning pattern

The lecture's recap for the reasoning patterns is short, and its most useful lines are about what survived to today.

- **ReAct**: reasoning before acting is useful, and still the default loop shape.
- **Reflexion**: the idea of self-reflection is now incorporated into the model's own reasoning.
- **CodeAct**: code is a good form factor for actions.
- **ReWOO and LLMCompiler**: compiling workflows is today mostly done with parallel tool calls, and planning is still important. Sometimes workflows are still used for sub-agent orchestration.

| Pattern | What it changes | What it buys | What it costs or risks |
|---|---|---|---|
| ReAct | Thought written before each action | Grounded, inspectable steps | Quadratic input growth; thoughts can be wrong |
| Reflexion | Lessons carried between trials | Learning without weight updates | Needs trustworthy external feedback |
| CodeAct | Action is a program | Loops, variables, fewer turns | Needs a sandbox; bugs in generated code |
| ReWOO / LLMCompiler | Plan written first, run as a workflow | Fewer tokens, parallel execution | Rigid when observations change the plan |

A practical way to choose: start with ReAct. If the cost of re-reading is the problem and the dependency structure is stable, consider planning first. If actions need loops or computation, use code. If a task is repeated and verifiable, add a grounded evaluator and retry. The patterns compose, and the harness you build in Homework 1 already implements the first, with a terminal for the third.

## 6.8 Why context must be managed

The reasoning patterns above all make the context longer. A ReAct trace, a Reflexion memory, a CodeAct program with its printed output: each is text that every later call must read. The lecture turns to the resource that all agents share and all agents exhaust.

Look at what the harness sends to the model on each call. In Chapter 1's notation the history is $h_t$, but what you actually send is a *view* of it, built by a function you control. Let

- $S$ be the tokens of the system prompt and tool descriptions,
- $U$ the tokens of the current user message,
- $a_i$ and $r_i$ the tokens of the $i$-th action and its tool result,
- $M$ the tokens of a summary, if there is one.

The context sent at call $j$, after $j-1$ completed tool steps with nothing removed, has size

$$
C_j = S + U + \sum_{i=1}^{j-1}(a_i + r_i).
$$

Tool results are usually the bulk of the sum. If every step adds about $w = a + r$ tokens, then $C_j = S + U + (j-1)\,w$ grows linearly with the number of calls and passes any fixed limit $B$ at the first $j$ with $S + U + (j-1)w > B$.

The lecture gives two reasons not to simply buy a longer window. The first is reliability. It shows a "needle in a haystack" chart, in which a model is asked to retrieve one fact planted in a long text. The chart itself is an image that the extracted slide text does not reproduce, so we only state its purpose: it is the lecture's evidence that more tokens in the window do not mean the model uses them all equally well (compare Chapter 2's discussion of context length). The second is cost: every call re-reads the whole prefix (Section 6.3), and a longer prefix is a bigger bill and slower prefill.

The lecture states two principles of context engineering, a term it takes from Anthropic's essay on the subject.

> **Key idea: two principles of context engineering**
>
> **Focus the context.** Keep only what you need for the task at hand. The entire history does not need to be in the window, and excess information is *context bloat*.
>
> **Preserve continuity.** Manipulate the context so that requirements, goals, constraints and progress survive. In practice this also means preserving the KV cache.

The principles pull in opposite directions. Focusing removes tokens; continuity forbids removing the wrong ones, and every edit near the *front* of the context destroys cached computation, as Chapter 2 showed in its example of inserting a sentence at the top of a 50,000-token prompt. Every pattern below is a different compromise between these two principles.

## 6.9 Five context-management patterns

The lecture's overview lists five patterns. We take them in order and, for each, say what is stored, what is removed and what the model sees.

### Persistent event log

**Problem.** You want to change what the model sees without destroying what happened. **Pattern.** Record every event (user message, model reply, tool call, tool result) in an append-only log, and *rebuild* the model's input from the log for each call. The lecture's example is OpenHands. Its points: everything is preserved exactly as it happened even if the LLM input has to be changed; the log can be immutable; for every call the input is reconstructed from the log; and an event log also gives hooks for external observers to monitor the system.

The distinction to hold on to is *log versus context*. The log is a database of what happened. The context is a view, computed from the log by a function $\text{build}(\text{log}, \text{policy})$. Homework 1 makes the same split in its transcript type: an append-only list of event dictionaries, described in the handout as "a log, not the model's context", with the rule that compaction changes what is sent and never removes events from the transcript.

Why does the split matter? Three reasons: you can replay and audit a session; you can change the policy and re-render; and an observer (a UI, a logger, an evaluator) can subscribe without touching the model's input.

### Memory offloading

**Problem.** Some information must outlive the context that produced it. **Pattern.** Write knowledge to memory or to files, so that the context can be pruned without losing it. The lecture's example is MemGPT (Packer et al., 2023): storing things to memory or files frees up parts of the context to prune. The next lecture (Chapter 7 of this book) is devoted to memory, so we only note the interface: a *write* when pruning, a *read* (a search or file read) when the information is needed again.

### Compaction

**Problem.** The context is too long, and the old part cannot simply be discarded. **Pattern.** Have a model summarise the prior reasoning, actions and observations, and continue with the summary in place of the originals. The lecture says: compress the history into fewer tokens, and note that it can help for the compaction itself to be agentic (the summariser may use tools, for example to look up an item it is unsure about).

In the lecture on LLMs for builders (Chapter 2 of this book), compaction is summed up as one decision: *what to keep in the new context*. Keep too much and you will have to compact again soon; drop too much and you lose what you needed. A summary is lossy, and the loss is invisible: the agent does not know what it forgot.

### Observation masking

**Problem.** Tool results are the bulk of the context, they are often useless after one or two turns, and summarising costs a model call. **Pattern.** Instead of asking a model to compact, replace old observations by a short placeholder, or truncate them. The lecture points out that this is especially useful for coding agents, where observations can be very long, and cites a study that compares it with summarisation (arXiv 2508.21433).

The agent's own actions and thoughts stay; only their bulky results go. The model can see that it ran a command and can see a stub such as "output omitted, 12,000 characters", and can run the command again if it needs the output. Masking is cheap (no model call), predictable (a pure function of the log), and does not hallucinate. It cannot condense reasoning and it throws away information that exists nowhere else, unless that information is also saved in a file.

### Context isolation

**Problem.** A subtask would flood the main context with material that only the subtask needs. **Pattern.** Use sub-agents for specific tasks, and put into the main context only what you actually need from them. The lecture presents a second form, **progressive disclosure**: you do not need all tools and context in the initial prompt, and you can disclose things later as needed. Its example is the *skill file* (Anthropic's agent skills): the prompt carries only a short description of each skill, and the model reads the full file when the task calls for it.

Both forms keep irrelevant tokens out of the main window; the first by running the messy work in a separate context and returning a summary, the second by deferring the material until it is wanted. Isolation also appears in the multi-agent lecture of Chapter 8, where it is one reason to choose several agents over one.

### The patterns compose

The lecture's note on this slide is the most important sentence in the section: these strategies are all compatible. You can first offload knowledge to memory and then compact the context. You can use an event log to build the context and also truncate the observations. Real systems are combinations of many or all of the strategies. The lecture's taxonomy, taken from LangChain's essay on context engineering, groups the ideas as writing context out (memory and scratchpads), selecting it in (retrieval), compressing it (compaction, masking) and isolating it (sub-agents); the slide marks memory as the topic of the next class.

| Pattern | Changes the model's input? | Costs a model call? | Loses information? | Typical example |
|---|---|---|---|---|
| Event log | Rebuilds it every call | No | No (the log keeps everything) | OpenHands, Homework 1 transcript |
| Memory offloading | Removes what was stored | No extra summariser; the write is an ordinary tool call | Only if retrieval fails | MemGPT |
| Compaction | Replaces old text with a summary | Yes | Yes, silently | Summarising 50 old turns |
| Observation masking | Replaces old results with stubs | No | Yes, unless saved elsewhere | Truncating old command output |
| Context isolation | Keeps material out of the main context | Sub-agent calls | Only what the sub-agent leaves out | Sub-agent report, skill files |

## 6.10 A session under three policies

Abstract descriptions hide the dynamics, so we simulate a toy session. The numbers are our own and are chosen to be easy to check by hand; they are not measurements of any product.

**The toy session.** The system prompt and tool descriptions take $S = 1000$ tokens, the user's request $U = 120$. Each step is an action of $a = 60$ tokens and a tool result of $r = 400$ tokens, so $w = 460$ tokens per step. The budget is $B = 4000$. Before every model call the harness measures the context and, if it exceeds $B$, compacts.

The first call sees $S + U = 1120$ tokens. In general, call $j$ sees $1120 + 460\,(j-1)$ tokens if nothing is removed:

| Call $j$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Tokens, no compaction | 1120 | 1580 | 2040 | 2500 | 2960 | 3420 | 3880 | 4340 | 4800 | 5260 |

Calls 8, 9 and 10 exceed 4000. Without any policy all three of these calls would be rejected by a model whose limit is 4000 (or silently truncated by an API, which is worse), and every later call would be too.

**Policy A: summarise only.** When $C_j > B$, replace all steps except the most recent $k = 2$ by a summary of at most $M = 250$ tokens. At call 8 the context is 4340, which exceeds 4000, so we fold the first five of the seven completed steps. The new size is $S + U + M + 2w = 1000 + 120 + 250 + 920 = 2290$.

**Policy B: mask first, summarise if still too long.** At call 8, keep the last $k = 2$ steps verbatim and replace the results of the older five steps by a stub of 20 tokens. Each masked step shrinks from 460 to $60 + 20 = 80$ tokens. The new size is $1000 + 120 + 5 \cdot 80 + 2 \cdot 460 = 2440$, which is under budget, so no summary is needed.

The two sequences of sizes, for calls 1 to 10, are

| Call $j$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| A: summarise | 1120 | 1580 | 2040 | 2500 | 2960 | 3420 | 3880 | 2290 | 2750 | 3210 |
| B: mask first | 1120 | 1580 | 2040 | 2500 | 2960 | 3420 | 3880 | 2440 | 2900 | 3360 |

<!-- visual:f6-3 -->

Figure 6.3 shows the three sequences. Look at the grey curve (no compaction) rising through the budget line at call 8, and at the two drops where compaction fires. Notice that policy B's drop is smaller, because masked steps keep their action text; it buys the model a more detailed history for a little more space.

> **Worked example 6.10: what each policy costs in recomputation**
>
> Chapter 2 explained prefix caching: a new call only needs to *prefill* the tokens after the longest prefix it shares with an earlier call. In this toy session each call normally adds one step of 460 tokens to the previous context, so only 460 tokens are new. We count the tokens that must be processed again, calling them *uncached tokens*.
>
> Without compaction: call 1 processes 1120, and each of calls 2 to 10 processes 460, total $1120 + 9 \cdot 460 = 5260$ (the same as the largest context, as it must be).
>
> Policy A at call 8: the first 1120 tokens (system prompt and user message) are unchanged, but the next item is now the summary instead of step 1, so everything after position 1120 is new: $2290 - 1120 = 1170$ uncached tokens. Calls 9 and 10 add 460 each. Total: $1120 + 6 \cdot 460 + 1170 + 2 \cdot 460 = 5970$.
>
> Policy B at call 8: the first changed token is inside step 1, which is just after the first 1120 tokens, so again everything after 1120 is new: $2440 - 1120 = 1320$. Total: $1120 + 2760 + 1320 + 920 = 6120$.
>
> Every compaction event invalidates the cache from the *oldest changed item* onwards, and compaction touches the oldest items by design. An event that changes step 1 therefore costs the whole context after the first 1120 tokens. A later masking event, which leaves the oldest stubs alone and changes only newer steps, costs less: it is the new context minus the unchanged prefix (Solution 6.12 shows two such events at 1080 tokens instead of 1320). This is the "preserve the KV cache" principle of Section 6.8 in numbers.

Now run the toy session for 60 calls. The totals (computed by the verification script of this chapter) are:

| Policy | Peak context | Mask events | Summaries | Uncached tokens, 60 calls |
|---|---|---|---|---|
| No compaction | 28,260 | 0 | 0 | not applicable (53 calls exceed 4000) |
| Summarise only | 3,880 | 0 | 14 | 38,200 |
| Mask first | 3,990 | 25 | 2 | 44,500 |

Two things stand out. Both policies hold the budget for ever, which is the point. And masking first is *not* cheaper in this toy: it fires 25 times, each time invalidating the cache, whereas summarising happens only 14 times. In a real harness the trade-off depends on whether a summary call costs more than the recomputation it avoids, and on what the model needs to see. The right reading is that the cheap step is cheap in *model calls*, not necessarily in cache hits. A better design masks in batches: when the budget is hit, mask enough steps to get well below it (a low-water mark), so the next event is several calls away. The next interactive lets you test this.

<!-- visual:i6-1 -->

Use the interactive to answer three questions. How does the number of compaction events change as you raise the budget, and why is it roughly proportional to the number of calls divided by the number of calls that fit between events? What happens when you set the number of kept steps $k$ so high that the post-compaction context is nearly full? And, for what result size $r$ does masking stop being sufficient, so that the summariser must run?

## 6.11 Homework 1, Problem 11: context compaction

Homework 1 asks you to put these ideas into the harness you are building. We read Problem 11 (8 points) closely, because every clause has a design consequence.

### The specification

Your agent must hold the setting `config.context_budget` over sessions of any length: for every model call the agent makes, `count_message_tokens(messages)` must be at most `config.context_budget`. When the next call would exceed the budget the agent *compacts*, meaning it sends the model a shorter version of the conversation. The handout lists the rules:

- Compaction changes only what is sent to the model. The transcript keeps every event. (This is the event-log pattern, as a requirement.)
- The current user message must be in every model call made for it.
- A summary written by a model must come from `config.aux_lm`, the auxiliary model, and not from the main agent model.
- As Problem 7 requires, a tool result appears verbatim in the model call that follows it, so it can be shortened only from the call after that.
- Tool results are the bulk of the context, and your observation policy from Problem 10 affects what compaction can drop: output that was also saved to a file can be read again, and output that exists only in the context cannot.

Two requirements are fixed, and everything else is your design decision: *the budget always holds*, and *constraints the user stated stay usable after the messages that carried them have left the context*. You choose when to trigger, what to drop first, what a summary must preserve, and what must never be compacted away. The handout notes that some harnesses try cheap steps first (drop old tool results) and pay for a model-written summary only when those are not enough, which is policy B of Section 6.10.

The tests, as the handout describes them: a deterministic test uses a budget of 4,000 tokens with the seven fixture tools and replays a session of 60 model calls, checking the budget on every call. For that to be possible, the system prompt must be well below 4,000 tokens (the reference solution's is about 1,000). A live test uses the same budget: the first user message states two constraints, eleven scripted requests follow, and a final question asks for the constraints. The final evaluation of Homework 1 (Problem 15) uses a budget of 16,000 tokens.

### A design that satisfies it

Here is one design, in the shape of Policy B with pinned constraints. It is *our* illustration of how a solution might be organised, not the course's reference solution.

```
state: transcript (append-only), masked = {}, folded_upto = 0,
       summary = "", pinned = []   # user constraints, verbatim

on each user message m:
    append m to transcript
    pinned += constraints stated in m   # copy the words, do not paraphrase

before each model call:
    context = render(transcript, masked, folded_upto, summary, pinned)
    if tokens(context) > budget:                     # stage 1: cheap
        mask results of all steps except the last k
        context = render(...)
    if tokens(context) > budget:                     # stage 2: costly
        text = aux_lm(summarise(steps before the last k, old summary))
        summary = text (at most M tokens)
        folded_upto = index of the first of the last k steps
        context = render(...)
    assert tokens(context) <= budget
    call the model with context
```

The verification script for this chapter contains a runnable miniature of this design (a word-count tokeniser and a stand-in summariser). It replays 60 model calls under a budget of 400 "tokens", with two pinned constraints, and checks on every call that the budget holds, that the current user message is present, that the constraints are present, and that the previous tool result is verbatim; and at the end that the transcript still holds all $1 + 2 \cdot 60$ events.

Four decisions in the sketch deserve explanation.

**Why pin constraints instead of trusting the summary?** A summary is written by a model, and a model compressing 50 messages may drop a constraint that seemed minor ("never email the legal team"). Copying the user's own words into a small, never-compacted block costs a few tokens and removes the risk. The handout's live test checks exactly this.

**Why keep the last $k$ steps verbatim?** The rule that a tool result appears verbatim in the next call forces $k \ge 1$. Beyond that, recent steps are the ones the model is working with. But $k$ costs room, as the next subsection shows.

**Why order the stages cheap-first?** Masking costs no model call and is deterministic. Summarising costs a call and can lose a constraint. The cheap stage is also *incomplete*: if the budget is still exceeded after all old results are stubbed, only a summary can help.

**What about information that exists only in the context?** The handout warns about it. If the terminal tool returned the first 2,000 lines of output and saved the rest to a file, a stub can say "full output in file X", and nothing is lost. If the output was only in the context, a stub destroys it; then the masking stage should either skip it, or the harness should first write the result to a file. This is memory offloading used as a safety net for masking.

### When does the budget hold? A proposition

We now prove the property that the tests check, under assumptions that your design must guarantee.

> **Proposition 6.1 (the budget holds)**
>
> Let $S$ be the tokens of the system prompt, $U$ the current user message, $D$ the pinned constraints (a block of directives; we avoid the letter $P$, which Sections 6.3 and 6.6 use for the prompt), and suppose the summary never exceeds $M$ tokens. Suppose every step (an action plus its possibly truncated result) has at most $w$ tokens, $w > 0$, and that whenever the harness runs stage 2 it keeps the last $k \ge 1$ steps verbatim and drops every other step from the context. If $S + U + D + M + k\,w \le B$, then every call the harness sends has at most $B$ tokens, whatever the length of the session.

**Proof.** Take any call. If the context built for it does not exceed $B$, the call is within budget and nothing needs proving. Otherwise the harness runs stage 2 (stage 1 can only shorten the context further, so we ignore it). We show that stage 2 yields at most $B$ tokens.

Case 1: at least $k$ steps have been completed. After stage 2 the context contains exactly: the system prompt ($S$ tokens), the current user message ($U$), the pinned constraints ($D$), the summary (at most $M$ by assumption), and the $k$ most recent steps (at most $w$ each, so at most $k\,w$ together). Their sum is at most $S + U + D + M + k\,w \le B$.

Case 2: fewer than $k$ steps have been completed. Then stage 2 has never run before (it would have left $k$ steps behind, and steps are never removed from the count), so there is no summary and the context holds at most $S + U + D + (k-1)\,w$ tokens. By hypothesis this is at most $B - M - w < B$, so the context did not exceed $B$ and stage 2 was not triggered, contradicting our assumption. So Case 2 cannot occur at a call that needs compaction.

In both situations the call is within budget. ∎

*Reading the proof.* The two ingredients are a *cap* on every piece that survives compaction ($M$ on the summary, $w$ on each step) and a *fixed number* of surviving pieces ($k$ steps). Nothing that grows with the session length is left in the context after stage 2, which is why the bound does not depend on the length of the session.

The assumption "every step has at most $w$ tokens" is *not* automatic: a command that prints 600,000 characters creates a single step far larger than any budget. That is why Problem 10's observation policy comes first. The terminal tool must itself truncate (and ideally save the full output to a file) so that $w$ is bounded. Chapter 5 discussed that policy.

### How often does compaction fire?

The proposition tells you the policy is *safe*; it says nothing about how *efficient* it is. After compaction the context has size $S + U + D + M + k\,w$ at most. Each new step adds up to $w$, so the number of further calls that fit before the next compaction is

$$
g = \left\lfloor \frac{B - (S + U + D + M + k\,w)}{w} \right\rfloor ,
$$

and compaction fires about once every $g + 1$ calls. The floor $\lfloor x \rfloor$ means "round down to a whole number".

> **Worked example 6.11: choosing $k$**
>
> Use the toy session ($S + U + M = 1370$, $w = 460$, $B = 4000$, no pinned block). For each $k$ the post-compaction size is $1370 + 460k$ and $g = \lfloor (4000 - 1370 - 460k)/460 \rfloor$:
>
> | $k$ | 1 | 2 | 3 | 4 | 5 | 6 |
> |---|---|---|---|---|---|---|
> | Size after compaction | 1830 | 2290 | 2750 | 3210 | 3670 | 4130 |
> | Calls that fit before the next event $g$ | 4 | 3 | 2 | 1 | 0 | n/a (over budget) |
>
> With $k = 5$ the context after compaction is 3670, so the *very next* step (460 tokens) makes it 4130 and compaction fires again: the harness compacts on every call, which means a summariser call every turn. With $k = 6$ the proposition's condition fails, since $1370 + 6 \cdot 460 = 4130 > 4000$. The case $k = 2$ gives $g = 3$ and so one event per 4 calls, which matches the 14 summaries in 60 calls of Section 6.10 ($60/4 = 15$ is the upper bound; the first event occurs only at call 8).
>
> The trade-off is now explicit. A smaller $k$ makes compaction rarer but leaves the model with less recent detail. A larger $k$ keeps more detail but pays for it in frequent compaction, and at the extreme it breaks the budget.

### What a summary must preserve

The handout leaves this to you, so here is a checklist grounded in the lecture's second principle (preserve continuity): the user's goal and constraints; decisions already made and why; what has been tried and failed (so the agent does not repeat it); the current state of the task (files changed, items completed); and pointers, such as file paths, where raw material can be re-read. Anything the agent cannot recover by a tool call must be in the summary or in the pinned block.

## 6.12 Case study: the Pi harness

The lecture's case study applies the whole chapter to one harness, **Pi**, a minimalist coding agent harness. We report what the slides say, and take the details from the official documentation links they credit only where the slides state them.

**Design philosophy.** The slide quotes Pi's own tagline: Pi is a minimal agent harness, and you adapt it to your workflows, not the other way round. It is extremely basic, and the community builds extensions on top that add the features of mainstream harnesses. The things Pi lacks are listed: no sub-agents, no permission checks, no plan mode, no agent to-do lists, and no bash in the background.

**Tools.** Only four tools are enabled by default: read, bash, edit and write. The lecture's comment is "minimal tool bloat": all other tools are subsets of bash. Chapter 5 compared Pi's four tools with the larger toolsets of other open-source harnesses, and Chapter 2 cited it as the example of avoiding tool bloat, since every tool description costs tokens on every call.

**Agent loop.** Pi has a ReAct-style loop: the model reasons before acting on JSON tool calls (Section 6.3). Its context is built as a *tree*: you can return to an earlier branch and continue a different thread of the conversation. A tree of events is natural when the history is an append-only log (Section 6.9): a branch is just a different path through the log, so nothing needs to be copied or destroyed to try another direction.

**Context management.** The slide names three mechanisms:

1. *Event log to LLM input conversion.* The session is stored as events and converted to the model's input for each call (the persistent event log pattern).
2. *Progressive disclosure through skill files.* Detailed instructions sit in files that the model loads when needed (the context isolation pattern, second form).
3. *Compaction.* When the context grows, earlier material is summarised (the compaction pattern). The slide credits the Pi documentation page on compaction for its diagram; we do not describe Pi's trigger or summary format beyond what the slide states, and recommend that you read that page when you compare it with your own Problem 11 policy.

Of the five patterns, Pi's slide therefore shows three (event log, the progressive-disclosure form of isolation, compaction). It lists no memory offloading and no observation masking, and Pi has no sub-agents, so the first form of isolation is absent too.

<!-- visual:f6-4 -->

**Safety.** The slide says: Pi runs at the same permissions as the process and has no pop-ups to ask for permission, so you should consider it *always in auto-mode with no protections*. The lecture's recap is blunt: Pi has no safeguards built in. This is a design choice with a consequence: whatever isolation you need (a container, restricted credentials, no outbound network) must be supplied by whoever deploys it. Compare Homework 1's terminal, which gives the model a sandbox that rejects programs not on an allowlist, runs with a timeout and with your environment variables scrubbed (Chapter 5, Section 5.8), and the later lecture on safety (Chapter 15).

**What to take from Pi.** It is a worked example of the chapter's central claim that a handful of well-chosen patterns carry a very large part of a useful agent: a ReAct loop over a tiny toolset, an event log, skill files and compaction. It is also a reminder that "minimal" moves work from the harness to the deployer, and that each feature Pi lacks is a pattern you may have to supply.

## 6.13 Exercises

1. **(Concept)** For each system say whether the control flow lives in the program or in the model, and name the patterns involved. (a) A nightly job classifies each of 10,000 invoices into one of five categories with a model call, then adds up the amounts per category in code. (b) An assistant is given a repository with a failing test suite and a terminal, and must make the tests pass. (c) A pipeline classifies a support ticket, retrieves the matching policy, and drafts a reply. (d) A system writes a long report: one call plans sections, one call per section drafts it, and a reviewer call sends weak sections back for revision.
2. **(Computation)** A single call writes a legal summary correctly with probability 0.55. A three-call chain (extract clauses, interpret, write) has per-call success probability 0.88, independent. (a) Compute the chain's success probability. (b) What is the smallest per-call probability for which the chain beats the single call? (c) If each call takes 4 seconds, compare the latencies.
3. **(Computation)** A router costs 0.5 units per query. 60% of queries are easy and go to a small model (2 units); the rest should go to a large model (20 units), but the router sends a hard query to the small model with probability 0.2. (a) Compute the expected cost per query. (b) What percentage is saved against always using the large model? (c) What fraction of all queries are hard queries that are under-served? (d) What would the cost be with a perfect router?
4. **(Computation)** (a) Compute the majority-vote accuracy for $n = 3$ and $n = 5$ when each call is independently correct with probability $p = 0.65$. (b) Repeat for $p = 0.45$ with $n = 3$ and $n = 5$. (c) Explain in one paragraph what the two cases say about voting, and what happens if the calls are perfectly correlated.
5. **(Computation)** An evaluator-optimizer loop accepts an output in each round with probability $q = 0.4$, independently, and runs at most $R = 4$ rounds. Compute (a) the probability that the loop ends with an accepted output, (b) the expected number of rounds, (c) the expected number of model calls, if each round costs two calls, and (d) the worst-case number of calls.
6. **(Computation)** An orchestrator takes 5 seconds to plan four subtasks, whose workers take 8, 3, 12 and 6 seconds, and a combiner takes 4 seconds. Compute the total latency with (a) one worker, (b) two workers that take jobs greedily in the order given, (c) three workers, (d) four workers. What does the comparison of (c) and (d) show?
7. **(Concept)** In the Apple Remote trace of Section 6.3, what two jobs does Thought 2 do? Describe a failure that the thoughts make visible and that an action-only trace would hide. Why did the original ReAct paper find that fine-tuning mattered, and what has changed since, according to the lecture?
8. **(Computation)** A task needs $k = 6$ tool steps, with $P = 800$ tokens of prompt and question. (a) A ReAct agent adds $t = 250$ tokens per step: compute its total input tokens. (b) A ReWOO agent has a plan of 60 tokens per step and 150 tokens of evidence per step: compute its total. (c) Find the ratio. (d) For ReAct, what is the total when $k$ is doubled to 12, and by what factor did it grow?
9. **(Application)** Redo Worked example 6.8 for $n = 4$ phones with $P = 700$, $t = 200$ for JSON steps and 250 tokens for the one code step. (a) Count model calls and input tokens for both designs. (b) Describe one task for which the code agent would *not* have this advantage, and say why.
10. **(Computation)** A generator is right 60% of the time. A self-check accepts 90% of the correct and 50% of the incorrect answers; an external test accepts 95% of the correct and 5% of the incorrect. Compute the fraction of accepted answers that are correct for each checker. Which parameter of the checker matters most here?
11. **(Computation)** In a session with $S = 900$, $U = 100$, actions of 50 tokens and results of 350 tokens, and a budget $B = 8000$: (a) At which call does the context first exceed $B$? (b) Now mask the result of every step except the last two, with a stub of 15 tokens, so an old step costs $50 + 15 = 65$ tokens. What is the last call that fits in the budget with masking only?
12. **(Computation)** Repeat the simulation of Section 6.10 for 10 calls with budget $B = 3000$ (all else equal, $k = 2$, $M = 250$, stub 20). Give the context size at every call and the number of events for (a) summarise-only and (b) mask-first. Compute the total uncached tokens for each. How many calls exceed 3000 without compaction?
13. **(Application)** For Problem 11's setting with $B = 4000$: the system prompt takes 1000 tokens, the current user message 150, the pinned constraints 100 and a summary at most 300. A step (action plus result) takes 60 + 500 tokens. (a) How much space is left for recent steps? (b) How many whole steps fit? (c) Which value of $k$ is the largest for which at least one further step fits before the next compaction?
14. **(Concept)** Name the context pattern in each case, and say what is lost, if anything. (a) A UI subscribes to every tool call as it happens, and the session can be replayed next week. (b) The agent writes its findings to a notes file and then drops the raw web pages. (c) After two turns a 5,000-line test log is replaced by "[output omitted]". (d) A search sub-agent reads 40 pages and returns a 300-token report. (e) A model summarises the first 50 turns. (f) The prompt lists 30 skills by name and one-line description, and the model reads one full file on demand. Finally, why must compaction never delete events from the transcript?
15. **(Proof)** Apply Proposition 6.1 with a pinned block: let $S = 1000$, $U = 120$, $D = 40$, $M = 250$, $w = 460$, $B = 4000$. (a) State the condition on $k$, find the largest $k$ that satisfies it, and re-prove the proposition for these numbers in your own words. (b) For $k = 2$ compute the post-compaction size and the number of calls $g$ before the next compaction. (c) Explain why the condition would fail if tool results were not truncated.
16. **(Application)** Using only what Section 6.12 reports about Pi: (a) which of the five context patterns does Pi use, and which does it leave out? (b) A team wants to run Pi on a shared server against real credentials. List three protections they must add, and say which one Homework 1's terminal sandbox demonstrates.
17. **(Computation)** An LLMCompiler-style plan has tasks A (2 s), B (3 s), C (1 s, needs A and B), D (4 s, needs A), E (1 s, needs C and D). (a) Compute the sequential time and the parallel time with unlimited workers. (b) If D took 6 seconds instead, what would the parallel time be, and which tasks form the critical path?

### Solutions

> **Solution 6.1**
>
> (a) *Program.* The model fills in one category per invoice and the sum is plain code, so the control flow is fixed: this is a workflow, with a routing-like classification step (one call per input, a fixed path) and parallelisation across the 10,000 invoices. (b) *Model.* The path (read the failures, open files, edit, rerun) depends on what each observation shows, so this is an agent, naturally a ReAct loop with bash as the action space. (c) *Program.* Classify, retrieve, draft is a fixed chain, with the classification acting as a route to the right policy: prompt chaining with routing. (d) A *composition* of workflow patterns: one planning call that decides the sections (orchestrator), parallel drafting calls (workers), and a reviewer that sends sections back (evaluator-optimizer). The number of sections is chosen by a model, so part of the control flow lives in the model, but the surrounding program fixes the stages.

> **Solution 6.2**
>
> (a) $0.88^3 = 0.88 \cdot 0.88 \cdot 0.88 = 0.7744 \cdot 0.88 = 0.681472$. (b) We need $p^3 > 0.55$, so $p > 0.55^{1/3} \approx 0.8193$. Check: $0.82^3 = 0.5514 > 0.55$ and $0.81^3 = 0.5314 < 0.55$. (c) The single call takes 4 seconds and the chain $3 \times 4 = 12$ seconds. The chain gains $0.6815 - 0.55 = 0.1315$ in success probability and costs three times the latency: the trade of accuracy for latency that the lecture names.

> **Solution 6.3**
>
> (a) $0.5 + 0.6 \cdot 2 + 0.4\,(0.2 \cdot 2 + 0.8 \cdot 20) = 0.5 + 1.2 + 0.4 \cdot 16.4 = 0.5 + 1.2 + 6.56 = 8.26$. (b) $1 - 8.26/20 = 0.587$, a saving of 58.7%. (c) $0.4 \cdot 0.2 = 0.08$: 8% of all queries. (d) With $\varepsilon = 0$: $0.5 + 1.2 + 0.4 \cdot 20 = 0.5 + 1.2 + 8 = 9.7$. The imperfect router is cheaper by 1.44 units only because it fails to send 8% of queries where they belong.

> **Solution 6.4**
>
> (a) For $p = 0.65$: $n = 3$: $3(0.65)^2(0.35) + (0.65)^3 = 3 \cdot 0.4225 \cdot 0.35 + 0.274625 = 0.443625 + 0.274625 = 0.71825$. For $n = 5$: $10(0.65)^3(0.35)^2 + 5(0.65)^4(0.35) + (0.65)^5 = 10 \cdot 0.274625 \cdot 0.1225 + 5 \cdot 0.17850625 \cdot 0.35 + 0.1160290625 \approx 0.33642 + 0.31239 + 0.11603 \approx 0.7648$ (more precisely 0.764831).
>
> (b) For $p = 0.45$: $n = 3$: $3(0.45)^2(0.55) + (0.45)^3 = 3 \cdot 0.2025 \cdot 0.55 + 0.091125 = 0.334125 + 0.091125 = 0.42525$. For $n = 5$: about $0.4069$.
>
> (c) When each call is right more often than not ($p > 0.5$), voting raises accuracy (0.65 to 0.718 to 0.765). When each call is right less than half the time, voting lowers it (0.45 to 0.425 to 0.407), because it amplifies the call's tendency. If the calls are perfectly correlated, all $n$ give the same answer, the majority equals that answer and accuracy stays at $p$ for every $n$.

> **Solution 6.5**
>
> (a) $1 - 0.6^4 = 1 - 0.1296 = 0.8704$. (b) $1 + 0.6 + 0.36 + 0.216 = 2.176$ rounds (round $k+1$ runs only when the first $k$ failed). (c) $2 \cdot 2.176 = 4.352$ calls. (d) Four rounds at two calls each: 8 calls.

> **Solution 6.6**
>
> (a) One worker: $5 + (8 + 3 + 12 + 6) + 4 = 5 + 29 + 4 = 38$ seconds. (b) Two workers, greedy in the given order: worker A takes 8, worker B takes 3; B is free first (time 3) and takes 12, finishing at 15; A is free at 8 and takes 6, finishing at 14. The worker phase lasts 15 seconds: $5 + 15 + 4 = 24$. (c) Three workers: 8, 3, 12 start; the 3-second worker is free first and takes the 6, finishing at 9; the phase lasts $\max(8, 9, 12) = 12$ seconds, total $5 + 12 + 4 = 21$. (d) Four workers: the phase lasts $\max(8, 3, 12, 6) = 12$ seconds, total 21. Comparing (c) and (d): beyond three workers, the longest single job (12 seconds) is the limit, so more workers do not help. The lower bound on latency is plan plus the longest worker plus combine.

> **Solution 6.7**
>
> Thought 2 (i) *extracts the key entity* from Observation 1 (the program is Front Row) and (ii) *chooses the next query* from it. If the model had acted directly it could have searched for a device list and returned "iPod", a plausible answer that the lecture of Chapter 1 shows from a model without a lookup. A thought makes a wrong inference visible: for example, if Thought 2 said "the program is iTunes", you can see that the error happened before the search, not in the search. The original paper found that fine-tuning was needed for best performance, because a model that has not been trained to produce thoughts and actions in that format does it unreliably. The lecture says that fine-tuning models to act as agents is now common practice in post-training, and that including thoughts before actions is still very common.

> **Solution 6.8**
>
> (a) ReAct: $(k+1)P + t\,k(k+1)/2 = 7 \cdot 800 + 250 \cdot 21 = 5600 + 5250 = 10850$ tokens. (b) ReWOO: the planner reads 800; the solver reads $800 + 6 \cdot 60 + 6 \cdot 150 = 800 + 360 + 900 = 2060$; the total is $2860$. (c) $10850/2860 \approx 3.79$. (d) For $k = 12$: $13 \cdot 800 + 250 \cdot 78 = 10400 + 19500 = 29900$. This is $29900/10850 \approx 2.76$ times the $k=6$ total, although the number of steps only doubled. The surplus over 2 comes from the quadratic term.

> **Solution 6.9**
>
> (a) JSON: 8 tool calls and a final answer, 9 model calls; the input tokens are $\sum_{j=0}^{8}(700 + 200j) = 6300 + 200 \cdot 36 = 13500$. Code: one code step and a final call, 2 calls; the input is $700 + (700 + 250) = 1650$. The ratio is $13500/1650 \approx 8.18$. (b) A task where each next lookup depends on the content of the previous one in a way the model must read, for example "follow the links in each page until you find the one that mentions the founder". The model must see each page before it can decide what to fetch, so the code agent also needs one turn per page, plus it must debug its programs. The advantage comes from steps whose structure is known in advance.

> **Solution 6.10**
>
> Self-check: correct and accepted: $0.6 \cdot 0.9 = 0.54$; wrong and accepted: $0.4 \cdot 0.5 = 0.20$; precision $0.54/0.74 = 27/37 \approx 0.730$. External test: $0.6 \cdot 0.95 = 0.57$ and $0.4 \cdot 0.05 = 0.02$; precision $0.57/0.59 = 57/59 \approx 0.966$. The parameter that matters most is the *false-accept rate* (the chance that a wrong answer is accepted): dropping it from 0.5 to 0.05 turns the result from 0.730 to 0.966, even though the accept rate for correct answers rose by only 0.05. This is the Bayes argument for the lecture's advice to ground the evaluator in external feedback or in a verifier with tools.

> **Solution 6.11**
>
> (a) The context at call $j$ is $1000 + 400(j-1)$. Call 18 has $1000 + 17 \cdot 400 = 7800 \le 8000$; call 19 has $1000 + 18 \cdot 400 = 8200 > 8000$. So the first overflow is at call 19. (b) With masking, call $j$ has $j - 1$ completed steps, of which the last two are full (400 tokens each) and the rest cost 65 each: size $= 1000 + 800 + 65(j - 3)$ for $j \ge 3$. We need $65(j - 3) \le 6200$, so $j - 3 \le 95.38$ and $j \le 98$. Check: call 98 has $1000 + 800 + 65 \cdot 95 = 7975$; call 99 has $1800 + 65 \cdot 96 = 8040 > 8000$. Masking alone stretches the session from 18 to 98 calls, after which a summary (or dropping old stubs) is needed, because the stubs themselves keep growing at 65 tokens per step.

> **Solution 6.12**
>
> No compaction: sizes $1120 + 460(j-1)$ exceed 3000 from call 6 (3420) onwards: calls 6 to 10, five calls.
>
> (a) Summarise only: sizes 1120, 1580, 2040, 2500, 2960 (calls 1 to 5); at call 6 the context would be 3420 > 3000, so we fold the first three of five completed steps: $1370 + 2 \cdot 460 = 2290$. Call 7: 2750. Call 8 would be 3210 > 3000: fold again, 2290. Call 9: 2750. Call 10 would be 3210: fold again, 2290. Sizes: 1120, 1580, 2040, 2500, 2960, 2290, 2750, 2290, 2750, 2290 with 3 summaries. Uncached: 1120, then 460 for calls 2 to 5, then 1170 at each fold (2290 minus the shared 1120) and 460 on the calls between: $1120 + 4 \cdot 460 + 1170 + 460 + 1170 + 460 + 1170 = 7390$.
>
> (b) Mask first: calls 1 to 5 as before. At call 6 the five completed steps are 3420; masking the oldest three saves $3 \cdot 380 = 1140$, giving 2280. Call 7: 2740. Call 8 would be $2740 + 460 = 3200 > 3000$: the harness masks every step except the last two, and two more steps become eligible, saving $2 \cdot 380 = 760$, which gives 2440. Call 9: 2900. Call 10 would be 3360: again two steps become eligible, saving 760, which gives 2600. Sizes: 1120, 1580, 2040, 2500, 2960, 2280, 2740, 2440, 2900, 2600 with 3 mask events and no summary. Uncached: 1120, $4 \cdot 460$, 1160, 460, 1080, 460, 1080, total 7200.
>
> Mask-first is cheaper here (7200 against 7390) because the 10-call horizon contains few events. Over 60 calls with $B = 4000$ the order reverses (Section 6.10). The comparison depends on the horizon and on how often each stage fires.

> **Solution 6.13**
>
> (a) $4000 - 1000 - 150 - 100 - 300 = 2450$ tokens. (b) Each step is $60 + 500 = 560$; $4 \cdot 560 = 2240 \le 2450$ and $5 \cdot 560 = 2800 > 2450$, so 4 whole steps fit (with 210 tokens spare). (c) With $k$ kept steps the next call needs $k + 1$ steps to fit. $k = 3$: $3 \cdot 560 = 1680$, leaving $2450 - 1680 = 770 \ge 560$, so one more step fits ($g = 1$). $k = 4$: $2240$ is used, 210 is left, $g = 0$, so compaction fires on every call. The largest useful value is $k = 3$.

> **Solution 6.14**
>
> (a) *Persistent event log*: nothing is lost; the log holds everything and observers subscribe via hooks. (b) *Memory offloading*: the findings are stored; the raw pages are lost unless saved, and the agent must be able to re-read the notes. (c) *Observation masking*: the content of the output is lost from the context (but not from the log); the model sees only that the command ran. (d) *Context isolation* (sub-agent): the main context keeps 300 tokens; everything the sub-agent read but did not report is lost to the main agent. (e) *Compaction*: the details dropped by the summariser are lost, and the loss is silent. (f) *Context isolation by progressive disclosure*: nothing is lost; the cost is one extra read when a skill is needed.
>
> Compaction must not delete events from the transcript because the transcript is the only complete record: it is needed to replay or audit a session, to compute a different view later (for example, a longer budget in the final evaluation), and for observers and tests, which read the event types. Deleting would also make compaction irreversible, so a summariser's mistake could never be repaired.

> **Solution 6.15**
>
> (a) The condition is $S + U + D + M + k\,w \le B$, that is $1000 + 120 + 40 + 250 + 460k \le 4000$, so $1410 + 460k \le 4000$, $460k \le 2590$, $k \le 5.63$. The largest whole $k$ is 5 (check: $1410 + 2300 = 3710 \le 4000$, while $k = 6$ gives $4170 > 4000$). The proof is that of Proposition 6.1: after stage 2 the context holds the system prompt, the user message, the pinned block, a summary of at most $M$ tokens and $k$ steps of at most $w$ tokens, and so at most $1410 + 460k$ tokens; if there are fewer than $k$ steps there is no summary yet, the context holds at most $1160 + 460(k-1)$ tokens, and no compaction runs. The largest $k$ is only a bound: with $k = 5$ the next call after compaction already overflows ($g = 0$), so a sensible design uses a smaller $k$, as part (b) shows. (b) For $k = 2$: $1410 + 920 = 2330$; $g = \lfloor (4000 - 2330)/460 \rfloor = \lfloor 1670/460 \rfloor = \lfloor 3.63 \rfloor = 3$, so compaction fires about every 4 calls. (c) Without truncation, $w$ is not bounded: one step with a 600,000-character output is far larger than $B$, so the sum of the kept steps alone can exceed $B$, and no choice of $k \ge 1$ satisfies the condition. The observation policy of Problem 10 is what makes $w$ finite.

> **Solution 6.16**
>
> (a) By the slides, Pi uses the event log (conversion of the log to LLM input), progressive disclosure through skill files (the second form of context isolation) and compaction. It has no sub-agents, so it lacks the first form of isolation; the slides do not list observation masking or a memory store among its mechanisms. (b) Pi runs with the permissions of its process and has no permission prompts, so the deployer must add: (1) operating-system isolation, such as a container or a user with no access to anything the agent should not touch; (2) narrow credentials, so a compromised or confused agent can only do limited harm; (3) network restrictions, so it cannot send data out. Homework 1's terminal demonstrates the first and third in miniature: an allowlist of programs, an operating-system sandbox that blocks network access and writes outside the workspace where available, a timeout, and a scrubbed environment so the model's commands do not see your API key (the credentials protection).

> **Solution 6.17**
>
> (a) Sequential: $2 + 3 + 1 + 4 + 1 = 11$ seconds. Parallel with enough workers: A and B start at 0 and finish at 2 and 3; D starts at 2 and finishes at 6; C starts at 3 (when both A and B are done) and finishes at 4; E needs C (4) and D (6), starts at 6 and finishes at 7. The parallel time is 7 seconds, along the critical path A, D, E ($2 + 4 + 1$). (b) If D takes 6 seconds, it finishes at 8, so E starts at 8 and finishes at 9. The critical path is still A, D, E: $2 + 6 + 1 = 9$ seconds; the other path, B, C, E, takes $3 + 1 + 1 = 5$.

## 6.14 Summary

A language-model system is a workflow when its control flow lives in the program and an agent when it lives in the model; most real systems mix the two, and patterns give names to the recurring designs on each side.

- The **five workflow patterns** are prompt chaining (accuracy for latency), routing (cost savings if the router is good), parallelisation (sectioning for speed, voting for accuracy), orchestrator-workers (dynamic subtasks) and evaluator-optimizer (a loop that needs a capable, grounded evaluator). Real workflows such as STORM are compositions.
- The **reasoning and acting patterns** are ReAct (thought before action; quadratic input growth), Reflexion (lessons carried between trials, helpful only with trustworthy feedback), CodeAct (programs as actions, fewer turns, needs a sandbox) and ReWOO and LLMCompiler (plan first, execute as a workflow, parallelise by the critical path).
- **Context management** follows two principles, *focus* and *preserve continuity*, through five patterns: persistent event log, memory offloading, compaction, observation masking and context isolation. They compose. Every edit near the front of the context costs cached computation.
- **Homework 1, Problem 11** requires that every call fits the budget. The cheap-first design with pinned constraints is safe when $S + U + D + M + kw \le B$, and fires about once every $g + 1$ calls.
- **Pi** shows how far a small ReAct harness with an event log, skill files and compaction goes, and what it leaves to you: sub-agents, permissions and safety.

Remember that the arithmetic in this chapter is a *model* of the trade-offs, with numbers we chose. Real systems must be measured, which is the subject of the evaluation chapters.

## Sources

- Stanford CS329Z, Engineering AI Agents (https://cs329z.stanford.edu/), Lecture 6: Agent Design Patterns and Scaffolds, Diyi Yang, Michael Ryan and John Yang (slides).
- Stanford CS329Z, Assignment 1: Building an Agent Harness (handout), Problem 11 (compaction), with the description of the transcript and configuration and of Problems 7 and 10.
- CS329Z course schedule and readings (https://cs329z.stanford.edu/): the readings of the Agent Design Patterns lecture are Yao et al., "ReAct: Synergizing Reasoning and Acting in Language Models" (ICLR 2023); Schluntz and Zhang, "Building Effective AI Agents" (Anthropic, 2024); and LangChain, "Context Engineering" (2025). Additional readings: Shinn et al., "Reflexion" (NeurIPS 2023); Wang et al., "Executable Code Actions Elicit Better LLM Agents" (ICML 2024).
- Papers named on the lecture slides, cited from the slides only (supplementary): STORM (Shao et al., 2024); Archon (Saad-Falcon et al., 2024); CRITIC (Gou et al., 2024); ReWOO (Xu et al., 2023); LLMCompiler (Kim et al., 2024); OpenHands; MemGPT (Packer et al., 2023); and a 2025 study of observation masking.
- Lecture 1 (the Apple Remote example and the comparison of ReAct with reasoning alone) and Lecture 2 (context length and prefix caching) of the same course, used for cross-references.
- All numerical models in the worked examples (chain success, routing cost, voting, evaluator-optimizer rounds, token accounting for ReAct against ReWOO and CodeAct, and the toy compaction session) are the author's own illustrations, not results from the course or the papers. The Python verification that recomputes them accompanies this chapter.
- Exercises 1 to 17 are original. Exercise 13 and Section 6.11 are based on the specification of Problem 11 but do not reproduce its reference solution.
