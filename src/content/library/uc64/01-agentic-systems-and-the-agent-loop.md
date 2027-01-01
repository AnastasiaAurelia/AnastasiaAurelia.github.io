## 1.1 A question one model call cannot answer

Suppose you ask a language model: *"Aside from the Apple Remote, what other device can control the program the Apple Remote was originally designed to interact with?"* This is a multi-hop question. You first have to find out which program the remote was built for, and only then ask what else controls that program. A model that answers from memory in a single pass has to guess both hops at once, and Lecture 1 of Stanford CS 329Z (Engineering AI Agents, Fall 2026) uses exactly this question to show what goes wrong. Asked for a bare answer, a model replies "iPod". Asked to reason step by step but not to look anything up, it chains plausible facts (the remote controls Apple TV, and Apple TV can be controlled by an iPhone, iPad or iPod Touch) and answers "iPhone, iPad, iPod Touch". The correct answer, found by a system that searches an encyclopedia, is "the keyboard function keys".

The difference between the wrong answers and the right one is not a bigger model. It is a different *shape of computation*. The successful system does not produce its answer in one go. It writes a thought, issues a search, reads what came back, writes another thought, searches again (this second search fails, so it has to rephrase), searches a third time, reads again, and only then answers. The model is called four times (one per thought; the fourth call produces the answer), not once, and between the calls ordinary software runs a search engine and pastes the result into the model's next input.

That shape is what this whole course is about. A system in which a language model is called repeatedly, decides what to do next, causes things to happen in the world through software, and sees the consequences, is called an **agentic system**. This chapter builds the vocabulary and the mathematics you need to reason about one:

- why the field moved from single models to *compound AI systems* (Section 1.2);
- where the word "agent" comes from and what changed when language models arrived (Section 1.3);
- the five parts of an agent: LLM core, reasoning, memory, tools, environment (Section 1.4);
- why interleaving reasoning with acting helps (Section 1.5);
- the **agent loop**, the observe-think-act cycle that every agent is built around, including the stopping rules a real implementation needs (Section 1.6);
- what the loop costs in tokens and in reliability, with formulas you can check (Section 1.7);
- the difference between a *workflow* and an *agent* (Section 1.8);
- the open challenges the rest of the course returns to (Section 1.9).

Nothing here assumes you have built an agent before. It does assume you know what a language model is: a program that, given text, produces more text one piece at a time. (CS 329Z itself lists this as a prerequisite and does not re-teach it, and this textbook revisits the pieces you need in Chapter 2.)

## 1.2 From monolithic models to compound AI systems

### The real problem: one model has fixed knowledge and no hands

A trained language model is a fixed function from text to text. Its knowledge stops at its training data. It cannot look at today's emails, it cannot run code to check its own arithmetic, and it cannot change a file. Everything it "knows" has to be inside the weights, and everything it "does" is writing text.

The course's welcome page frames the response as a shift. In its words, AI applications are moving "from monolithic language models to compound AI systems", that is, systems with multiple interacting components including LLMs, retrievers, tools and optimizers. This idea is spelled out in the first reading of the course, Zaharia and colleagues' 2024 Berkeley AI Research blog post "The Shift from Models to Compound AI Systems".

### Definitions

> **Definition 1.1 (monolithic model).** A *monolithic model* is an application in which one trained model call maps the user's input directly to the output, with no other component involved at run time.

> **Definition 1.2 (compound AI system).** A *compound AI system* is an application built from several interacting components, at least one of which is a language model. The other components may be retrievers, tools, code execution modules, other models, or optimizers. Ordinary program code connects them.

An optimizer, in the course's usage, is a procedure that improves the system's prompts or weights from data. It is a component in the sense that it is part of the engineered system, even though it runs at development time and not at user time. Chapter 9 returns to it.

**The analogy.** A monolithic model is like a very well-read person locked in a room with no phone, no library and no pencil, who must answer every question from memory. A compound system lets that person use a library (retrieval), a calculator and a computer (tools), and a checklist (a fixed procedure). **Where the analogy breaks:** a human decides for themselves which of those resources to use, but in a compound system the *programmer* decides which components exist and, in some designs, how they are wired. Section 1.8 is about exactly who makes that decision.

### Two compound systems from the lecture

The lecture gives two examples of compound systems that differ sharply in how much control the model has.

AlphaCode 2 targets competitive programming. It uses fine-tuned language models to *sample* programs and to *score* them, plus a code execution module. It generates up to a million candidate solutions for one problem, then filters and scores them. Here the language model never decides what the system does next. The pipeline is fixed: sample, run, filter, score.

SWE-agent targets fixing real software issues. Here the language model chooses at every step what to do next (open a file, edit, run tests). The surrounding code supplies the tools and executes them.

Both are compound AI systems. They differ in who controls the order of steps, which is Section 1.8's topic.

### Why components help: a small calculation

Retrieval is a good example of what one extra component buys. Retrieval-augmented generation (RAG) is introduced in the lecture as three steps: *retrieve* (search your documents for relevant information), *augment* (add that information to the user's question), and *generate* (the model answers using the retrieved facts). The model's weights are unchanged, yet it can now answer questions about documents it never saw in training, because the documents arrive inside its input. The lecture previews RAG, tool use, and the Model Context Protocol (MCP, a standard interface through which a model-driven program discovers and calls tools exposed by other programs) as the building blocks; Chapters 3 and 4 treat them properly.

> **Key idea: a compound system is an architecture, not a bigger model**
>
> Capability can come from the *wiring*: what the model sees (retrieval), what it can do (tools), and who decides the order of steps (code or the model). The rest of the book studies each of these three levers.

## 1.3 A short history of agents

### Where the word comes from

The lecture opens its history with the word itself. "Agent" comes from the Latin *agens*, "one who acts", and entered English in the late fifteenth century. The first indexed use in AI is Hewitt, Bishop and Steiger's 1973 IJCAI paper "A Universal Modular ACTOR Formalism". The lecture then lists a short sequence of milestones, which we follow in order.

| Period | Milestone shown in the lecture | Idea it contributes |
|---|---|---|
| 1973 | Hewitt, Bishop and Steiger, ACTOR formalism | Computation as independent acting entities |
| 1980 | Contract Net Protocol | Agents negotiating who performs which task |
| 1986 | Minsky, *Society of Mind* | Intelligence as many simple interacting agents |
| 1994 | Maes, *Designing Autonomous Agents* | Agents as an engineering topic |
| 1995 | Wooldridge and Jennings | An agent is defined by autonomy, social ability, reactivity and proactivity |
| 1995 | Russell and Norvig's textbook | An agent is anything that perceives through sensors and acts through actuators |
| 1998 | Sutton and Barto | The agent-environment loop of reinforcement learning |
| 2015 | Mnih and colleagues, DQN on Atari | Deep reinforcement learning agents |
| 2020 onward | GPT-3 and in-context learning | A general model that can be steered by its input text |
| 2022 | MRKL (modular reasoning, knowledge and language) | Language models plus tools and knowledge modules |
| Oct 2022 | ReAct | Interleaving reasoning and acting |
| Nov 30, 2022 | ChatGPT | Mass use of conversational LLMs |
| Mar 14, 2023 | GPT-4 | A more capable model |
| Mar 28 and 30, 2023 | BabyAGI, AutoGPT | Open-source loops that let an LLM pursue goals autonomously |

<!-- visual:f1-2 -->

The figure places these milestones on one time axis, coloured by era (before 1990, the 1990s, reinforcement learning, language models). Notice how late the final row is. Almost all of the "language-model agent" entries sit within a single six-month window in 2022 and 2023.

### The two definitions to keep

Two 1990s definitions are worth holding on to because they are precise.

Russell and Norvig's is *structural*: an agent is anything that perceives its environment through **sensors** and acts on it through **actuators**. A thermostat qualifies. A chess program qualifies. So does a language model wrapped in code that reads files and writes files.

Wooldridge and Jennings' is *behavioural*. They say an agent has four properties. **Autonomy**: it operates without constant human direction. **Social ability**: it interacts with other agents (and people). **Reactivity**: it perceives its environment and responds in a timely way to changes. **Proactivity**: it takes initiative toward goals, not merely responding. These are useful questions to ask of any LLM agent (a later chapter on proactive agents takes the fourth property seriously).

The reinforcement-learning view of Sutton and Barto, who draw an agent-environment loop in which the agent acts, the environment returns an observation and a reward, and the cycle repeats, is the direct ancestor of the agent loop in Section 1.6.

### Why LLM-based agents are different

*This subsection is the author's synthesis of the lecture's timeline, not a quotation of the lecturer.* The lecture's eras show a pattern. Earlier agents, whether symbolic or reinforcement-learning, had their *policy* (the rule that chooses actions) designed or trained for one task or one environment. DQN, for example, learned to play Atari games, with a separate trained network per game. In the LLM era the policy is a single general-purpose pretrained model that is told the task in plain text. Two capabilities that the lecture singles out, **reasoning** and **tool use**, are what turned that general model into something that can act: it can write down intermediate thoughts that steer its own next move, and it can emit a structured request that software turns into a real action. The cost of this generality is that the policy is no longer exactly specified or verified. It is a statistical text generator, and the later sections of this chapter are largely about what follows from that.

The lecture also shows two charts on progress, one of model capability and one of agentic capability, both rising. We will not reproduce the numbers; the point is that better models have made loops that were fragile in early 2023 more usable, not that they are now reliable (Section 1.9).

## 1.4 The anatomy of an agent

### The skeleton

Lecture 1 presents one diagram four times, and it is the organising picture of the course. It has five parts.

1. **LLM core.** The language model that produces the agent's text. The lecture's "Anatomy of an Agent" slide labels the model in a ReAct-style trace as the LLM core.
2. **Planning and reasoning.** The "Think" text the model writes before it acts.
3. **Memory.** Everything the agent can look back on. In the simplest case, the trace so far.
4. **Tools.** What the agent can do: retrieval, a calculator, code execution, search, file operations, reading and writing memory.
5. **Environment.** The external world the agent observes and acts on: a desktop operating system, a web browser, mobile apps, games, databases.

Two arrows connect agent to environment: **observe** (information comes in) and **act** (the agent's action goes out). The lecture lists the agent's actions as *tool calls*, *interaction* and *responses to users*.

<!-- visual:f1-1 -->

The figure draws the five parts as boxes. The LLM core is in the centre; reasoning and memory feed it from above; tools are below it; the environment is at the right with the two arrows. As you read the next subsections, find each part in the picture.

### Notation

We now fix symbols that the rest of the book will reuse.

- $t = 1, 2, \ldots$ numbers the steps (turns) of the loop.
- $o_t$ is the **observation** received at step $t$: the text the environment (via a tool) returns.
- $a_t$ is the **action** chosen at step $t$: a tool call or a final answer, together with any thought the model wrote just before it. One step is one model call; in Worked example 1.1, $a_1$ is the pair (Thought 1, Act 1).
- $h_t = (u, a_1, o_1, a_2, o_2, \ldots, a_t, o_t)$ is the **history** after step $t$, where $u$ is the user's request. $h_0 = (u)$.
- $\pi$ is the **policy**: a rule that, given a history, produces an action. For an LLM agent, $\pi$ is "give the model the history as text and read off its reply".

With this notation, one step of an agent is the equation

$$
a_{t+1} = \pi(h_t), \qquad o_{t+1} = \text{Env}(a_{t+1}), \qquad h_{t+1} = h_t \,\Vert\, (a_{t+1}, o_{t+1}),
$$

where $\text{Env}$ is whatever executes an action and returns what it observes (it may have its own state, such as a file system, so the same action can give different observations at different times), and $\Vert$ means "append". Every agent loop in this book is this three-line cycle with details added. Note what the equations leave out: the policy sees *only* $h_t$. If a fact is not in the history (or, later, in memory that gets inserted into the history), the agent cannot use it.

### LLM core

The core is the only component that generates new text. Everything else in the picture either prepares its input or acts on its output. In the ReAct trace shown in the lecture, the model's lines labelled *Thought* and *Act* are produced by the LLM core, while the lines labelled *Obs* are not: they are written by the environment. Keeping straight which text the model wrote and which text came from outside is a recurring engineering concern, because the model must never be allowed to fabricate an observation and treat it as true.

### Planning and reasoning

The lecture distinguishes three meanings of reasoning. For humans, reasoning is mental processes such as deduction, analogy and planning. For LLMs, it is intermediate generations that imitate various (but not all) human mental processes. For agents, it is **internal actions that update the agent's own state**.

That last definition is the useful one for engineering. A thought does not change the world; it changes what the agent will see next time it is called, because the thought becomes part of the history. In the notation above, a thought taken on its own is an action whose observation is empty; in our traces we bundle each thought with the Act that follows it, so that one step is one model call.

The lecture gives a short cooking example for why this helps. The observation is "you are cooking a dish and see that salt is out". With no reasoning, the model must map that observation straight to an action, which is hard. With reasoning, it writes: the dish should be savoury, and since salt is out I should find soy sauce instead, and it is in the cabinet on my right. Then the action "turn right" follows easily. The lecture gives two reasons reasoning helps: *generalization* (the thought connects the situation to something the model knows) and *alignment* (it ties the action back to the goal).

### Memory

The lecture's argument for memory is brief. The context window cannot possibly hold all the event streams an agent generates. And even if it could, the model might find it hard to attend to the relevant events or to digest them. So agents need somewhere to put information and a way to get the relevant part back.

The lecture classifies memory by *content*, inspired by human long-term memory.

| Type | Stores | Write | Read | Example system |
|---|---|---|---|---|
| Episodic | Experience | Append-only event streams | Retrieval ranked by heuristic scores | Generative agents (Park et al.) |
| Semantic | Knowledge | The LLM reasons over events | Retrieval | (as episodic) |
| Procedural | Skills | Code-based skills | Embedding retrieval | Voyager (Wang et al.) |

The lecture stresses that this classification is by content only. Chapter 7 treats memory in depth, including the different *places* memory can live (inside the context window or outside it).

### Tools

A tool is a function the agent can call by name with arguments. The lecture's list of tools is: retrieval, a calculator, code, search, file operations, and read/write memory. Two papers show how models come to use tools. **Toolformer** (Schick et al.) trains a language model to decide which APIs to call, when to call them, what arguments to pass, and how to incorporate the results. Its tools are a calculator, a question-answering system, a search engine, a translation system and a calendar. **Gorilla** (Patil et al.) connects a model to a very large number of APIs. Chapter 4 is devoted to tool use; for now, a tool is a name, a description, and a function.

### Environment

The environment is everything outside the agent that actions affect and observations come from. The lecture lists a desktop OS, a web browser, mobile apps, games and databases. For the coding agents we meet in the course homework it is a project directory and a terminal.

> **Warning: the diagram is a map, not the territory.** The five parts overlap in practice. Memory is usually *implemented* as text put back into the context, so from the LLM's point of view it is indistinguishable from tool output. Reasoning is generated by the same model that makes tool calls. The diagram separates them because the engineering questions are different (what to remember, what to expose, what to observe), not because the program has five separate modules.

The lecture closes the architecture section by saying that, despite the many components, agent engineering divides into three layers: the **system** (architecture design and so on), the **data** (training examples, demonstrations, context), and the **evals** (plus the metric). Keep these three in mind; the course has one block of lectures for each.

## 1.5 Reasoning and acting: why the loop beats a one-shot answer

### The three ways to answer

Return to the Apple Remote question from Section 1.1. The lecture sets three strategies side by side, which we can name.

- **Standard**: the model outputs an answer directly.
- **Reason only** (chain-of-thought): the model writes "let's think step by step" and chains facts from memory before answering.
- **Reason and act** (ReAct, from Yao and colleagues, 2022): the model alternates *Thought*, *Act* and *Obs* lines, where an *Act* is a call to a tool, here a Search, and the *Obs* is what the tool returned.

Here is the ReAct trace, lightly condensed, with the long passages that the lecture omitted still omitted:

```
Thought 1: I need to search Apple Remote and find the program it was designed to interact with.
Act 1:     Search[Apple Remote]
Obs 1:     (the remote was designed to control the Front Row media center program)
Thought 2: I need to search Front Row next and find what other device can control it.
Act 2:     Search[Front Row]
Obs 2:     Could not find Front Row. Similar: Front Row Seat to Earth, Front Row Motorsports, Front Row (software)
Thought 3: Front Row is not found. I need to search Front Row (software).
Act 3:     Search[Front Row (software)]
Obs 3:     (Front Row is a discontinued media center software)
Thought 4: Front Row (software) is controlled by an Apple Remote or the keyboard function keys.
Act 4:     Finish[keyboard function keys]
```

> **Worked example 1.1: reading a ReAct trace as an agent**
>
> Count what happened. The model was called four times (one per Thought and Act pair). Three of the four actions were tool calls (Search) and the last was a *final answer* (Finish). Each tool call produced an observation that was added to the history, so the history grew by one Thought, one Act and one Obs per step.
>
> The failure in step 2 is instructive. The search "Front Row" returned a list of near misses and no article. A system without a loop would have stopped, or hallucinated. Here the *observation* told the model that its query was wrong, and the next thought corrected it ("Front Row is not found. I need to search Front Row (software)"). That is the entire value of acting: **the world answers back**, and the model can use the answer.
>
> In the notation of Section 1.4: $h_0 = (u)$; after step 1, $h_1 = (u, a_1, o_1)$ with $a_1$ the pair (Thought 1, Act 1) and $o_1$ the first observation; and so on to $h_3$. The final action $a_4$ is the Finish, and there is no $o_4$.

### What the course says about why it works

The lecture reports two findings from the ReAct work: ReAct consistently outperforms *acting without reasoning*, and hallucination is a serious problem for chain-of-thought prompting, which ReAct helps to mitigate. The reason is visible in the trace. The reason-only answer ("iPhone, iPad, iPod Touch") is a fluent chain built on unchecked recollection. In the ReAct trace each factual claim is attached to an observation.

Reasoning and acting also help each other in the opposite direction. The cooking example in Section 1.4 shows reasoning helping to choose an action. The Apple Remote trace shows the action results helping to correct the reasoning. "Reason to act" and "act to reason" together are what the lecture credits.

### Variations on the same idea

The lecture then surveys techniques that change *how the agent thinks*, still inside a loop. We list them so that later chapters can be placed against them.

- **Self-consistency** (Wang et al., 2023): prompt the model with chain-of-thought several times to get a diverse set of reasoning paths, then choose the most consistent final answer. This spends more model calls on one question to improve its reliability.
- **Reflexion** (Shinn et al., 2023): after a failed attempt, the agent writes a verbal reflection on the feedback it received and keeps that text as a hint for the next attempt. Long failed trajectories are distilled into short "self-hints".
- **Multi-agent debate** (Du et al., 2023): several model instances propose and critique answers to improve reasoning.
- **Orchestration** (for instance Magentic-One): an orchestrator agent coordinates other agents.

Chapters 6 and 8 treat these in turn. For this chapter only one thing matters: each of them is a *wrapper around the same loop*, changing what text goes in or how many times the model is called.

## 1.6 The agent loop

### The problem the loop solves

A language model call is a function: text in, text out. A real task such as "find out what is in test.py" needs something that is not a function of the question alone: the contents of a file. The model cannot get them by thinking harder. Someone has to read the file and give the contents to the model, and the model has to be the one that decides *which* file to read. The **agent loop** is the small piece of program that makes this exchange work.

### Definition

> **Definition 1.3 (agent loop).** The *agent loop* repeats the following cycle on a growing history.
>
> 1. **Observe/assemble.** Build the model's input from the system prompt, the history so far, and the latest observation.
> 2. **Think/decide.** Call the model once. Its reply either contains a *tool call* or is a *final answer*.
> 3. **Act.** If the reply is a tool call, validate it and execute it. The result, or the error, becomes the next observation, and it is appended to the history.
> 4. **Stop or repeat.** If the reply was a final answer, or a limit has been reached, stop. Otherwise return to step 1.

In the notation of Section 1.4, this is the cycle $a_{t+1} = \pi(h_t)$, $o_{t+1} = \text{Env}(a_{t+1})$, $h_{t+1} = h_t \Vert (a_{t+1}, o_{t+1})$, repeated until a stopping rule fires. The name "observe-think-act" refers to the three labelled stages of each pass: the new observation is read, the model thinks and chooses, and the program acts on the choice.

The course's first homework treats this as a design pattern "usually traced to ReAct": instead of producing an answer in one shot, the model alternates between emitting text and emitting actions, and each action's result is appended to the context before the model continues.

### Anatomy of one tool call

The lecture breaks a tool call into four stages, which the code around the model must implement.

| Stage | What happens | Why it exists |
|---|---|---|
| Select | The model chooses which tool, from the schemas shown in its context | The model can only choose tools it has been told about |
| Arguments | Typed fields are filled in from the task | The tool needs structured input |
| Validate | The call is checked against the tool's schema (and, in some systems, the output format is constrained while decoding) | A malformed call must never be executed |
| Execute | The tool runs, sandboxed; the result returns to the context | Isolation limits damage from wrong calls |

### A worked example: "What does test.py contain?"

The lecture illustrates the four stages with this exact request. The tool is `read_file`, the arguments are the single field `path` with value `test.py`, validation checks that `path` is a string before the call, and the result returned to the context is the file's text, for instance `def add(a, b): ...`.

Let us run the whole loop on it, with numbers. The numbers are ours, chosen to be small enough to check by hand; "tokens" are the units in which a model's input and output are measured (roughly, word pieces).

> **Worked example 1.2: two model calls**
>
> Setup: the system prompt (which names every tool, as the homework requires) is 300 tokens, the user message "What does test.py contain?" is 20 tokens.
>
> **Call 1.** The input is the system prompt plus the user message: $300 + 20 = 320$ tokens. The model replies with a tool call `read_file` with `{"path": "test.py"}`, which is 25 tokens. The program validates it (a known tool, a string argument), executes it, and gets back the file's text, which is 60 tokens. It appends the tool call and the result to the history.
>
> **Call 2.** The input is now $320 + 25 + 60 = 405$ tokens. The model replies with plain text, "test.py defines a function add(a, b) that returns the sum of its arguments", which is 40 tokens and contains no tool call. That is a final answer; the loop stops with status *done*.
>
> **Token accounting.** The homework counts tokens, for the budget, as the sum over model calls of (input tokens + reply tokens). Call 1 costs $320 + 25 = 345$, call 2 costs $405 + 40 = 445$, and the total is $345 + 445 = 790$ tokens.
>
> **Sanity check.** Call 2's input contains all of call 1's input and call 1's reply and the tool result: $320 + 25 + 60 = 405$. The total is not $2 \times 345$ because the second call re-reads the history; Section 1.7 turns this observation into a formula.

### Stopping: the loop must always end

A loop with no stopping rule can run forever or spend unbounded money. The homework (Assignment 1, Problem 7) specifies a precise contract for the loop. We summarise it, since it is the best statement of what a real loop must do, and we present it as a design that any loop of this kind needs, not as the only possible one.

The loop, `send`, takes one user message and returns a result containing non-empty text, a copy of the transcript at that moment, and a **status**:

| Status | Meaning |
|---|---|
| done | The model gave a final answer |
| max_turns | The send has made the configured maximum number of model calls |
| token_budget | The send has used the configured token budget or more |
| malformed | The model wrote three malformed replies in a row |

Four details of the specification repay careful study.

1. **`send` never raises.** Whatever the model writes or a tool does, the loop returns a result. A loop that crashes on a bad model output is not an agent loop but a script that sometimes works.
2. **Budgets are checked *before* each model call.** So a final answer on the very call that crosses the token budget is still *done*. The consequence is that the budget can be *exceeded* by the last call; it is a gate in front of calls, not a hard ceiling. (Exercise 1.4 explores this.)
3. **Errors are sent back to the model.** A reply is malformed if its tool call cannot be parsed, if it names an unknown tool, if its arguments are invalid, or if the output was truncated by the length limit. After a malformed reply, the error text is returned to the model as an observation, so that it can correct itself. A well-formed reply resets the count of consecutive malformed replies. Three in a row end the loop.
4. **Everything the tools return is visible to the model verbatim.** The content of every tool result and error must appear unchanged in the next model call. (Later chapters add context compaction, which changes this, but the transcript, which is an append-only log, remains complete.)

The specification also separates two things that are easy to confuse: the **transcript** is an append-only log of events (user message, assistant reply, tool call, tool result, error) from which nothing is ever removed, while the **model's context** is what is actually sent to the model on one call. They start out identical and diverge once compaction or memory is added.

Finally, the specification leaves one decision to the student: in the tests a reply with no tool call is the final answer, but a live model sometimes writes a reply that *announces* an action without performing it ("I'll look that up"). Does the loop treat that as an answer or ask the model to continue? There is no single correct choice. Treating it as an answer is simple but ends the task early; asking the model to continue costs extra calls and risks never ending. Exercise 1.8 asks you to argue the trade-off.

### The loop in pseudo-code

```
function send(user_message):
    transcript.append(user event)
    calls = 0; tokens_used = 0; bad_in_a_row = 0
    loop:
        if calls >= max_turns:        return result(status = "max_turns")
        if tokens_used >= budget:     return result(status = "token_budget")
        messages = system_prompt + context(transcript)
        reply = model(messages)       # a truncated reply is flagged, not raised
        calls += 1
        tokens_used += count(messages) + count(reply)
        call, error = parse(reply)    # truncation counts as error
        if error or tool unknown or arguments invalid:
            bad_in_a_row += 1
            transcript.append(assistant reply event, error event)
            if bad_in_a_row == 3:     return result(status = "malformed")
            continue
        bad_in_a_row = 0
        if call is none:
            transcript.append(assistant reply event)
            return result(status = "done", text = reply)
        output = execute(call)
        transcript.append(tool_call event, tool_result event)
```

Read the code against the four-step definition. Step 1 is the line building `messages`. Step 2 is `model(messages)` and `parse`. Step 3 is `execute` and the two `append` lines. Step 4 is the two checks at the top of the loop and the other `return` lines (done and malformed). Malformed replies are also appended to the history (the reply and then the error), which is why Exercise 1.7 counts the 25-token bad reply in call 3's input. The order of the two budget checks at the top is not specified by the homework; when both are exhausted, either status is defensible, so the exercises in this chapter avoid that case.

> **Key idea: the loop is the agent's heartbeat**
>
> Everything an agent does happens through repeated passes of one cycle: assemble context, call the model, act on the reply, append the result. Everything else in the course (retrieval, memory, safety, optimisation) is an intervention at one of those four points.

### Step through a loop yourself

The simulator below runs the scripted example of Worked example 1.2. You can lower the maximum number of model calls and the token budget and watch which stopping rule fires, and you can inject a malformed reply to see the error being fed back.

<!-- visual:i1-1 -->

Start with the defaults: two calls, 790 tokens, status *done*. Then set the token budget to 300 and observe that call 1 is still made (nothing has been spent yet), call 2 is not (345 tokens used is already above 300), and the status is *token_budget*. Set the budget to 400 and notice the opposite: call 2 *is* made, because only 345 tokens had been used when it was gated, and the run ends *done* with 790 tokens, nearly twice the budget.

## 1.7 What the loop costs: context growth and compounding errors

The loop is powerful, but it has two costs that are easy to underestimate. Both can be derived with arithmetic you already know.

### Context growth

**The problem.** At every call the model re-reads the entire history. So long runs get expensive faster than you would guess from the per-call cost.

**Notation.** Let $P$ be the number of tokens in the first call's input (the system prompt plus the user message). Suppose, for simplicity, that every model reply has $a$ tokens and every tool result has $r$ tokens, and that the run makes $n$ calls, each (except possibly the last) followed by a tool result. Let $P_k$ be the input size of call $k$ and $T_n$ the total tokens (input plus reply) of all $n$ calls, as in the homework's accounting.

**Derivation.** Call 1 has input $P_1 = P$. Between call $k$ and call $k+1$ the history gains the reply ($a$ tokens) and the tool result ($r$ tokens), so $P_{k+1} = P_k + a + r$. By induction (it is true for $k = 1$, and if $P_k = P + (k-1)(a+r)$ then $P_{k+1} = P + (k-1)(a+r) + (a+r) = P + k(a+r)$),

$$
P_k = P + (k-1)(a + r).
$$

The cost of call $k$ is $P_k + a$, so

$$
T_n = \sum_{k=1}^{n} \bigl(P_k + a\bigr) = nP + na + (a + r)\sum_{k=1}^{n}(k-1).
$$

The sum $S = 0 + 1 + \cdots + (n-1)$ is $n(n-1)/2$. To see it, write the sum twice, once reversed: $S = 0 + 1 + \cdots + (n-1)$ and $S = (n-1) + (n-2) + \cdots + 0$. Adding column by column gives $n$ columns each equal to $n-1$, so $2S = n(n-1)$ (this works for odd and even $n$ alike). Therefore

$$
T_n = n(P + a) + (a + r)\,\frac{n(n-1)}{2}.
$$

**Reading the formula.** The first term grows linearly in $n$: it is the cost if every call were independent. The second grows like $n^2$: it is the cost of *re-reading*. For large $n$ the second term dominates. Doubling the number of steps more than doubles the cost.

> **Worked example 1.3: a ten-step and a twenty-step run**
>
> Take $P = 320$, $a = 25$, $r = 60$ (the numbers from Example 1.2, but with every reply the same length). Then $P + a = 345$ and $a + r = 85$.
>
> For $n = 10$: $T_{10} = 10 \cdot 345 + 85 \cdot \frac{10 \cdot 9}{2} = 3450 + 85 \cdot 45 = 3450 + 3825 = 7275$ tokens. The "independent calls" term is 3450, so 53% of the cost is re-reading.
>
> For $n = 20$: $T_{20} = 20 \cdot 345 + 85 \cdot \frac{20 \cdot 19}{2} = 6900 + 85 \cdot 190 = 6900 + 16150 = 23050$ tokens. Twice the steps, $23050 / 7275 \approx 3.17$ times the cost.
>
> **Sanity check at $n = 2$.** $T_2 = 2 \cdot 345 + 85 \cdot 1 = 775$. Directly: call 1 costs $320 + 25 = 345$, call 2 has input $320 + 25 + 60 = 405$ and reply 25, so costs 430, and $345 + 430 = 775$. (Example 1.2 gave 790 because there the final reply had 40 tokens, not 25.)

<!-- visual:f1-3 -->

The chart plots $T_n$ against $n$ for these numbers, with the straight line $n(P + a)$ for comparison. Notice the widening gap between the curve and the line: that gap is the price of re-reading, and it is what the context-management techniques of later chapters (compaction, memory, observation masking) aim to cut.

**Assumptions and limits.** The formula assumes that the whole history is re-sent each time and that replies and results have constant size. Real systems cache the unchanged beginning of the input, which makes the re-read cheaper in money (not in the count of tokens the model attends to), and real tool results vary hugely, so treat the formula as a model of the *shape* of the cost.

### Error compounding

**The problem.** A task that needs many steps fails if any critical step fails. How fast does reliability fall with the number of steps?

**Model.** Suppose each of $n$ steps must succeed, and each succeeds with probability $p$, independently of the others. Then the probability that all succeed is the product

$$
S(n) = p^n .
$$

The lecture's challenge slide says it in one line: "errors compound in agent setup". The model gives the numbers.

| $p$ | $n = 5$ | $n = 10$ | $n = 20$ | $n = 50$ |
|---|---|---|---|---|
| 0.90 | 0.5905 | 0.3487 | 0.1216 | 0.0052 |
| 0.95 | 0.7738 | 0.5987 | 0.3585 | 0.0769 |
| 0.99 | 0.9510 | 0.9044 | 0.8179 | 0.6050 |

A step that is right 95% of the time sounds excellent. Yet over twenty steps it gives success in only about 36% of runs.

> **Worked example 1.4: how reliable must a step be?**
>
> Suppose we want 90% overall success on a 20-step task. We need $p^{20} \ge 0.9$, so $p \ge 0.9^{1/20}$. Since $\ln 0.9 = -0.10536$, we have $\ln p \ge -0.10536 / 20 = -0.005268$, so $p \ge e^{-0.005268} = 0.99475$. Each step must succeed about 99.5% of the time.
>
> A rule of thumb follows from **Bernoulli's inequality**, $(1 + x)^n \ge 1 + nx$ for $x \ge -1$ and integers $n \ge 1$ (Exercise 1.10 proves it). Take $x = -\varepsilon / n$ where $0 \le \varepsilon \le 1$ is the allowed failure probability (so $x \ge -1$): $(1 - \varepsilon/n)^n \ge 1 - \varepsilon$. So $p = 1 - \varepsilon / n$ always suffices. For $\varepsilon = 0.1$, $n = 20$: $p = 0.995$, just above the exact 0.99475. In words, *the per-step failure rate must be about the overall allowed failure rate divided by the number of steps*.

**Assumptions and what the model misses.** The product formula assumes independence and no recovery. Real loops violate both, in different directions. A loop can *recover*: the Apple Remote trace recovered from a failed search because the failed observation was fed back. Recovery is exactly the purpose of the rule that malformed replies return their error text to the model. So $p^n$ is pessimistic for loops that detect and repair errors. On the other side, $p^n$ is exact only if the chance of success at step $k$, given that all earlier steps succeeded, is still $p$. It is optimistic when later steps are harder than early ones (the context has grown and drifted, or an earlier slip makes later steps more error-prone). Failures that are *correlated* (a model that misreads the task once usually misreads it again) change the picture in a third way: with the per-step $p$ held fixed, the chance that *every* step succeeds can be higher than $p^n$, but the failures arrive in whole-run clumps, and a retry does not help (Exercise 1.15). The value of the independent-step model is to show the *direction and rough size* of the effect, not an exact prediction.

> **Worked example 1.5: how likely is the "three malformed in a row" stop?**
>
> Suppose each reply is malformed with probability $m = 0.1$, independently. What is the probability that a loop making 5 replies is stopped by three malformed replies in a row? (Assume every well-formed reply is a tool call, so that nothing else ends the loop, and ignore the turn and token limits.)
>
> Track the number $j \in \{0, 1, 2\}$ of consecutive malformed replies so far, and let $q_k(j)$ be the probability of being in state $j$ after $k$ replies without having stopped. Then
>
> A well-formed reply (probability 0.9) resets the state to 0, so $q_{k+1}(0) = 0.9\,(q_k(0) + q_k(1) + q_k(2))$. A malformed reply (probability 0.1) moves state 0 to 1 and state 1 to 2, so $q_{k+1}(1) = 0.1\, q_k(0)$ and $q_{k+1}(2) = 0.1\, q_k(1)$. A malformed reply from state 2 is the stop, and its probability mass leaves the table.
>
> Start with $q_0 = (1, 0, 0)$. Then $q_1 = (0.9, 0.1, 0)$; $q_2 = (0.9, 0.09, 0.01)$; $q_3 = (0.9, 0.09, 0.009)$ (total 0.999); $q_4 = (0.8991, 0.09, 0.009)$ (total 0.9981); $q_5 = (0.89829, 0.08991, 0.009)$ (total 0.9972).
>
> The probability of having stopped by reply 5 is $1 - 0.9972 = 0.0028$.
>
> **Sanity check at $k = 3$.** The only way to stop within 3 replies is three malformed replies, probability $0.1^3 = 0.001$, and indeed $1 - 0.999 = 0.001$.

Under independence, then, the three-strikes rule almost never fires on random glitches (0.28% in five replies). If it fires often in practice, the failures are not random, which is a diagnostic in itself.

<!-- visual:i1-2 -->

The second simulator lets you vary the per-step success probability, the number of steps and the number of retries allowed per step, and see the overall success probability. Try $p = 0.9$ with no retries over 10 steps (34.9%), then allow two retries per step: each step now fails only if all three attempts fail, and the effective per-step probability becomes $1 - 0.1^3 = 0.999$. Notice that retries are enormously effective *if* the system can tell that a step failed and the failures are independent, and not at all effective otherwise.

## 1.8 Workflows versus agents: who decides the steps?

### The problem

Section 1.2 showed two compound systems that look different: AlphaCode 2 always does the same sequence of things, and SWE-agent does whatever the model chooses next. Engineers face this choice in every project, and the lecture gives it one question: **who decides the steps?**

> **Definition 1.4 (workflow and agent).** In a *workflow*, program code fixes the sequence of steps, and the language model fills in the content of individual steps. In an *agent*, the language model decides the steps: which tool to call next, how many times to loop, and when to stop.

Both are compound AI systems, "an LLM plus other components" in the lecture's words. The course examples are Agentless and AlphaCode 2 for workflows, and SWE-agent for an agent. The course's schedule describes later work on "five composable workflow patterns", which Chapter 6 covers; here we only need the distinction.

### Control flow is the dividing line

In the notation of Section 1.4 the difference is easy to state. In an agent, the next action is $a_{t+1} = \pi(h_t)$ with $\pi$ the model, and the number of steps $N$ is itself random, depending on what the model decides. In a workflow, the sequence of *kinds* of step is written in code (code may include branches and bounded loops; AlphaCode 2 makes a very large, but code-chosen, number of model calls, so a workflow's cost is not always a single fixed number). For example "classify the email, then drop the ignore pile, then summarise" has exactly three steps in a fixed order, and the model only supplies the classification and the summary text (two of the three steps are model calls).

<!-- visual:f1-4 -->

The figure draws the two as flow charts. On the left the boxes form a fixed chain with arrows set in advance. On the right a single model box sits inside a loop and chooses among tools; the dashed arrows show that any tool may follow any other. Notice that the *same* components (model, search tool, file tool) appear in both pictures. Only the wiring differs.

### A small quantitative comparison

A workflow's cost is predictable. An agent's cost is a random variable. Suppose (in the simplest case) a workflow always uses 3 model calls. Suppose an agent solving the same family of tasks uses 2 calls with probability 0.5, 4 with probability 0.3 and 8 with probability 0.2.

> **Worked example 1.6: expected calls for a workflow and an agent**
>
> The agent's expected number of calls is $E[N] = 2(0.5) + 4(0.3) + 8(0.2) = 1.0 + 1.2 + 1.6 = 3.8$. Its second moment is $E[N^2] = 4(0.5) + 16(0.3) + 64(0.2) = 2.0 + 4.8 + 12.8 = 19.6$, so its variance is $19.6 - 3.8^2 = 19.6 - 14.44 = 5.16$ and its standard deviation is about 2.27 calls.
>
> The workflow has $E = 3$ and variance 0. On average the agent costs 27% more calls (3.8 against 3), and half the time it costs more than the workflow ($P(N > 3) = 0.3 + 0.2 = 0.5$), but half the time it costs less. What the agent buys with that spread is *flexibility*: the hard tasks get 8 calls and the easy ones 2, where the workflow would give every task exactly 3.
>
> **Sanity check.** The probabilities sum to $0.5 + 0.3 + 0.2 = 1$.

### How to choose

The lecture does not give a rule, and we should not invent one as if it were the lecturer's. A reasonable engineering principle (the author's, not the lecturer's) is *use the least agency that solves the task*. If the steps are known in advance, a workflow is cheaper, easier to test, and easier to make safe. If the steps cannot be known in advance (a bug whose location is unknown, a question whose number of hops is unknown), an agent's ability to decide is the whole point. Many production systems are hybrids: a fixed outer workflow with an agent loop inside one step.

> **Warning: "agent" is a spectrum, not a switch.** The lecture's own examples sit at different points on it. Treat the word as a statement about how much control flow the model owns in *this part* of *this system*.

## 1.9 Key challenges

The lecture ends with five challenges, which are the organising themes of the rest of the course. We state each with the reason the loop in Section 1.6 produces it.

| Challenge | Lecture's one-line statement | Where it comes from in the loop |
|---|---|---|
| Reliability | Errors compound in the agent setup | A product of many stochastic steps (Section 1.7) |
| Training | Sparse reward, long horizon, expensive rollouts | A policy that is a language model must be improved from outcomes of whole runs |
| Long-horizon behaviour | Context grows and drifts | The history is re-read every call and keeps growing (Section 1.7) |
| Safety | Task success is not the same as safe behaviour | The model's text becomes real actions |
| Evaluation | What and how to evaluate | The outcome depends on a whole trajectory, not one answer |

### Reliability

The lecture splits reliability into three questions. *Consistency across runs*: given the same task twice, does the agent produce the same outcome? *Robustness to perturbations*: how does it respond to small, realistic shifts in prompts or tools? *Predictable failure modes*: when it fails, does it fail legibly and recoverably, or unpredictably? The lecture points to the HAL reliability dashboard from Princeton for measurements of a **capability-reliability gap**: agents that can sometimes do a task are not thereby agents that reliably do it. The product formula $p^n$ of Section 1.7 is the simplest mathematical shadow of this gap: the per-step probability $p$ can be high while the whole-run probability is low.

### Training

*Training* here means improving the model's behaviour from the outcomes of whole runs. Three words in the lecture's summary explain why it is hard. The reward is *sparse*: usually only the end of a run gives a signal (the tests pass or they do not). The horizon is *long*: dozens of steps separate a decision from its consequence, so it is hard to tell which step to blame. And rollouts are *expensive*: each sample is a complete run with many model calls, whose cost grows as in Section 1.7. Chapter 9 treats this.

### Long-horizon behaviour

On a long task the context "grows and drifts". Growth is the quadratic cost of Section 1.7. Drift is qualitative: as the history fills with old observations, the model may lose track of the goal or attend to irrelevant details. This is the lecture's motivation for memory (Section 1.4) and the reason the homework adds compaction later.

### Safety

The lecture's one-line statement is that task success is not safe behaviour, illustrated with several cases. A slide titled "Task Completion is not Safety Compliance" cites an audit benchmark for the same point: completing a task and obeying safety rules are different things to measure. An agent distracted by pop-up windows had an attack success rate of 87% in one study by the lecturers' own group (the attack makes the agent abandon its original task). The lecture also lists privacy and security concerns (PrivacyLens, a benchmark of whether models respect privacy norms when acting), misalignment and sycophancy, a lack of collaboration awareness in a commercial agent, and risks from multiple agents colluding. A later chapter on safety and guardrails treats these.

### Evaluation

What do we measure? The final answer, the whole trajectory, the cost, the consistency across runs? The course devotes a block of lectures to this, starting from a four-part framework (request, environment, stopping criteria, scorer) that the course's second homework uses. For now note that a loop that returns a status such as *done* or *max_turns* already gives evaluation something to measure: the stopping reason is a basic label of what happened.

## 1.10 The course around this chapter

### Previews: RAG, tools, MCP

The lecture previews three building blocks, each developed later. **Retrieval-augmented generation** (retrieve, augment, generate) is Chapter 3. **Tool use and function calling**, including the four stages of Section 1.6, is Chapter 4. The **Model Context Protocol** is a standard way for a program to publish tools that any compatible agent can discover and call; it appears in Chapter 4 as one of the interfaces the course compares with plain function calling.

### Readings

The schedule attaches three readings to this lecture.

- Zaharia and colleagues, "The Shift from Models to Compound AI Systems" (Berkeley AI Research blog, 2024): the source of the term used in Section 1.2.
- Weng, "LLM Powered Autonomous Agents" (2023): a survey post whose component breakdown the lecture calls a similar definition of agents to its own.
- Kapoor and colleagues, "AI Agents That Matter" (TMLR, 2025).

*Beyond the course:* the third paper, as the author understands it, argues that agent evaluations should report cost together with accuracy, since a method that improves accuracy by calling a model hundreds of times is not comparable to one that does not. Section 1.7's cost formula is the quantitative reason to take that seriously. The reader should check the paper itself before relying on this summary; the course materials we used give only its title.

### How the course is run

The course is Stanford CS 329Z (Fall 2026), taught by Diyi Yang, Michael Ryan and John Yang; it is a 3-unit course that meets Mondays and Wednesdays. Its prerequisite is a background in natural language processing (any of CS224N, CS224U, CS224V, CS336, or equivalent), because it assumes you already know basic LLM concepts. The stated attitude to AI tools is permissive but with accountability: generative AI is expected as a collaborator, AI-generated code is allowed for the project and homework as long as the student can validate and explain every piece of it (checked by oral examination), and AI is not allowed to write the project reports. Copying from others or from the web is not allowed, and neither is using AI to complete an assignment without understanding it.

Two applied homeworks and a project make up the work. The first builds an agent harness from scratch with no framework, just a chat-completion call and your own code, starting from pipelines over a real corporate email archive and growing into an agent with tools, a terminal, memory and a human in the loop. The loop of Section 1.6 is Problem 7 of that homework. The second homework evaluates a given agent.

The grading is a weighted sum, which you can check for consistency.

| Component | Weight | Parts |
|---|---|---|
| Project | 40% | Proposal 5, midway report 5, midpoint demo 5, final submission 15, final system demo 10 |
| Homework | 15% | HW1 7.5, HW2 7.5 |
| Homework-based quizzes | 15% | Quiz 1 7.5, Quiz 2 7.5 |
| Paper video | 10% | One 10-minute video |
| Peer review | 20% | Four activities at 5 each (two reviews at 2.5 each) |

The weights sum to $40 + 15 + 15 + 10 + 20 = 100$. Exercise 1.13 applies them.

## 1.11 Exercises

1. **(Concept)** Classify each system as a monolithic model call, a workflow, or an agent, and say who decides the steps. (a) A program that always retrieves the three most similar documents to a question and then asks a model to answer using them. (b) A program in which the model chooses to run a test, reads the error message, edits a file, and runs the test again until it passes. (c) One call that translates a sentence. (d) AlphaCode 2, which samples up to a million programs, runs them, filters and scores them.
2. **(Concept)** In the ReAct trace of Section 1.5, assign each kind of line (Thought, Act, Obs) to one of the five parts of the anatomy in Section 1.4, and say which part the growing list of earlier lines represents. Which of the three kinds of line must the program, not the model, write, and why?
3. **(Computation)** A loop has a first-call input of $P = 500$ tokens, every reply has $a = 40$ tokens and every tool result has $r = 120$ tokens. Compute $T_8$, the total tokens of an 8-call run, and the share of it that is re-reading (the $(a + r)\,n(n-1)/2$ term).
4. **(Computation)** Same numbers as Exercise 3, and a loop whose token budget is 20000, checked before each call as in Section 1.6, with no practical limit on turns. If the model never produces a final answer (every reply is a valid tool call), how many calls are made, what is the total number of tokens used, and what is the status?
5. **(Computation)** A step succeeds with probability $p = 0.98$, independently. (a) What is the probability that a 30-step run succeeds? (b) What per-step probability is needed for 80% success over 30 steps? (c) What does the Bernoulli-based rule of thumb $p = 1 - \varepsilon/n$ suggest, and is it enough?
6. **(Computation)** Each reply is malformed with probability $m = 0.2$, independently. Using the state table method of Worked example 1.5, find the probability that the three-in-a-row rule has stopped the loop within 4 replies. Check it by counting the ways directly.
7. **(Computation)** The system prompt has 200 tokens and the user message 30. Call 1 replies with a valid tool call of 20 tokens; its tool result has 100 tokens. Call 2 replies with a call to an unknown tool, 25 tokens; the error text sent back has 30 tokens. Call 3 replies with a final answer of 40 tokens. Find the status and the token total for (a) max_turns 3 and token budget 2000; (b) max_turns 2 and token budget 2000; (c) max_turns 10 and token budget 625.
8. **(Concept)** A live model sometimes replies "I'll look that up." with no tool call. Give one argument for treating this reply as the final answer and one against, and propose a rule that limits the downside of whichever choice you make.
9. **(Proof)** Suppose the reply and the tool result at step $j$ have sizes $a_j$ and $r_j$ (not constant). Show that $T_n = nP + \sum_{k=1}^{n} a_k + \sum_{j=1}^{n-1} (n - j)(a_j + r_j)$, and check it against Worked example 1.2.
10. **(Proof)** Prove Bernoulli's inequality $(1 + x)^m \ge 1 + mx$ for $x \ge -1$ and integers $m \ge 1$ by induction, and conclude that $(1 - \varepsilon/n)^n \ge 1 - \varepsilon$ for $0 \le \varepsilon \le 1$. Test it with $\varepsilon = 0.05$, $n = 10$.
11. **(Application)** A workflow always makes 4 model calls. An agent makes 1 call with probability 0.6, 3 with probability 0.3, and 10 with probability 0.1. Each call costs 2 cents. Find the expected cost and the variance of the number of calls for the agent, the probability that the agent is cheaper than the workflow, and the cost of the worst case.
12. **(Application)** You are asked to build an assistant that answers "What did the vendor say about delivery dates last week?" over a company's email archive. List what you would put in each of the five parts of the anatomy, and say which part of the system you would make a fixed workflow and which part an agent loop.
13. **(Computation)** (Adapted from the course's grading policy.) A student earns these fractions of each component: proposal 0.90, midway report 0.80, midpoint demo 1.00, final submission 0.85, final system demo 0.90, HW1 0.80, HW2 0.90, quiz 1 0.60, quiz 2 0.80, paper video 0.95, all four peer-review activities 1.00. Compute the course total out of 100.
14. **(Concept)** Match each scenario to the best-fitting key challenge (reliability, training, long-horizon behaviour, safety, evaluation) and justify. (a) An agent solves a task in 7 of 10 identical runs. (b) An agent passes the tests but also deletes a directory it was not asked to touch. (c) After 200 steps an agent forgets the user's original constraint. (d) You have only a pass/fail signal at the end of a 40-step run and want to improve the policy.
15. **(Computation)** A step succeeds with probability 0.9. The system detects a failed step and retries it, up to 2 retries (3 attempts in all). (a) If attempts are independent, what is the success probability of one step and of a 20-step run? (b) If a failure is perfectly repeatable (the retry fails exactly when the first attempt failed), what is the 20-step probability?

### Solutions

> **Solution 1.1**
>
> (a) A *workflow*: code fixes the steps (retrieve, then generate); the model only writes the answer. (b) An *agent*: the model chooses which action to take next and when to stop. (c) A *monolithic model call*: one call, no other component. (d) A *workflow*, a compound system in which code fixes the order (sample, execute, filter, score); the model supplies content (the candidate programs and scores) but never chooses the next step.

> **Solution 1.2**
>
> Thought lines are reasoning, produced by the LLM core. Act lines are tool calls, also produced by the LLM core in the form of a request, and carried out by the tools. Obs lines come from the environment through the tool. The growing list of earlier Thought, Act and Obs lines is the agent's memory, in the simplest form of the history in the context.
>
> The Obs lines must be written by the program, not the model. If the model could write them, it could fabricate evidence for its own conclusions, and the benefit of acting (the world answers back) would be lost.

> **Solution 1.3**
>
> $P + a = 540$, so $n(P + a) = 8 \cdot 540 = 4320$. The re-reading term is $(a + r)\,n(n-1)/2 = 160 \cdot 28 = 4480$ (since $8 \cdot 7/2 = 28$). So $T_8 = 4320 + 4480 = 8800$ tokens. The share of re-reading is $4480 / 8800 = 0.509$, about 51%.
>
> **Check by summing call by call.** Input sizes $P_k = 500 + 160(k-1)$ for $k = 1..8$ are 500, 660, 820, 980, 1140, 1300, 1460, 1620, which sum to 8480; adding $8 \cdot 40 = 320$ for the replies gives 8800. ✓.

> **Solution 1.4**
>
> By the formula, $T_n = 540n + 160\,n(n-1)/2 = 540n + 80n^2 - 80n = 460n + 80n^2$. Then $T_{12} = 5520 + 11520 = 17040$, $T_{13} = 5980 + 13520 = 19500$, and $T_{14} = 6440 + 15680 = 22120$.
>
> The budget is checked before each call. Before call 14, the tokens used are $T_{13} = 19500 < 20000$, so call 14 is made. After it the total is $T_{14} = 22120 \ge 20000$, so call 15 is not made. The loop makes **14 calls**, uses **22120 tokens**, and ends with status **token_budget**. The budget is overshot by 2120 tokens, because it gates calls, not tokens.

> **Solution 1.5**
>
> (a) $0.98^{30} = e^{30 \ln 0.98}$. Since $\ln 0.98 = -0.020203$, the exponent is $-0.60608$ and $e^{-0.60608} \approx 0.5455$. About 54.5%.
>
> (b) We need $p^{30} \ge 0.8$, so $\ln p \ge \ln 0.8 / 30 = -0.22314/30 = -0.007438$ and $p \ge e^{-0.007438} \approx 0.99259$.
>
> (c) The rule gives $p = 1 - 0.2/30 = 0.99333$. It is slightly above the exact 0.99259, so it is sufficient (as Bernoulli guarantees) but a little more demanding than necessary.

> **Solution 1.6**
>
> Start $q_0 = (1, 0, 0)$. $q_1 = (0.8,\ 0.2,\ 0)$. $q_2$: the sum of $q_1$ is 1, so $q_2(0) = 0.8$, $q_2(1) = 0.2 \cdot 0.8 = 0.16$, $q_2(2) = 0.2 \cdot 0.2 = 0.04$. $q_3$: the sum is 1, so $q_3 = (0.8,\ 0.16,\ 0.2 \cdot 0.16) = (0.8,\ 0.16,\ 0.032)$, total $0.992$. $q_4$: the sum of $q_3$ is 0.992, so $q_4(0) = 0.8 \cdot 0.992 = 0.7936$, $q_4(1) = 0.2 \cdot 0.8 = 0.16$, $q_4(2) = 0.2 \cdot 0.16 = 0.032$, total $0.9856$. The stop probability is $1 - 0.9856 = 0.0144$.
>
> **Direct count.** The loop stops by reply 3 if replies 1, 2, 3 are all malformed: $0.2^3 = 0.008$. It stops exactly at reply 4 if reply 1 is well-formed and replies 2, 3, 4 are malformed: $0.8 \cdot 0.2^3 = 0.0064$. The sum is $0.0144$. ✓.

> **Solution 1.7**
>
> Call 1: input $200 + 30 = 230$, reply 20, cost 250. Call 2: input $230 + 20 + 100 = 350$, reply 25, cost 375. Call 2's reply is malformed (unknown tool), so the 30-token error is returned. Call 3: input $350 + 25 + 30 = 405$, reply 40 (a final answer, well formed), cost 445.
>
> (a) Three calls are allowed. Before call 3, 2 calls have been made (< 3) and 625 tokens used (< 2000), so call 3 happens and is a final answer: status **done**, total $250 + 375 + 445 = 1070$.
>
> (b) With max_turns 2, after call 2 the count of calls is 2, so call 3 is not made: status **max_turns**, total $250 + 375 = 625$.
>
> (c) Before call 3, 625 tokens have been used, and the rule stops at "the budget or more", so $625 \ge 625$ stops the loop: status **token_budget**, total 625. The fact that the third reply would have been a final answer does not matter, because the check precedes the call.

> **Solution 1.8**
>
> *For accepting it as the answer:* it is simple, it ends in bounded time, and a user who sees "I'll look that up" at least learns the agent stopped. *Against:* the task is unfinished, and the agent has told the user something false, namely that work is under way. Asking the model to continue fixes this but costs a call, and a model that keeps announcing without acting could loop until a limit fires.
>
> A rule that limits both downsides: if a reply contains no tool call but matches a pattern of announcing an action, send one nudge ("Call a tool, or give your final answer") and count it against max_turns; if the next reply is again without a call, accept it as the answer. This caps the extra cost at one call per announcement and avoids an endless loop.

> **Solution 1.9**
>
> The input of call $k$ is $P_k = P + \sum_{j=1}^{k-1} (a_j + r_j)$, since call $k$ re-reads everything from earlier steps. The cost of call $k$ is $P_k + a_k$. Summing,
>
> $T_n = \sum_{k=1}^{n} \bigl(P + a_k\bigr) + \sum_{k=1}^{n} \sum_{j=1}^{k-1} (a_j + r_j)$.
>
> In the double sum, the term $(a_j + r_j)$ appears once for each $k$ with $j < k \le n$, which is $n - j$ values of $k$. So the double sum is $\sum_{j=1}^{n-1} (n - j)(a_j + r_j)$ (for $j = n$ the factor is 0). This gives the claimed formula.
>
> **Check on Example 1.2:** $n = 2$, $P = 320$, $a_1 = 25$, $r_1 = 60$, $a_2 = 40$. Then $T_2 = 2 \cdot 320 + (25 + 40) + (2 - 1)(25 + 60) = 640 + 65 + 85 = 790$. ✓ (matches the 790 computed call by call). With constant $a, r$ the last sum is $(a + r)\sum_{j=1}^{n-1}(n - j) = (a+r)\,n(n-1)/2$, which recovers the formula of Section 1.7.

> **Solution 1.10**
>
> *Base case* $m = 1$: $(1 + x)^1 = 1 + x$, so equality holds. *Step:* assume $(1+x)^m \ge 1 + mx$. Since $1 + x \ge 0$, multiplying both sides by $1 + x$ preserves the inequality: $(1+x)^{m+1} \ge (1 + mx)(1 + x) = 1 + (m+1)x + mx^2 \ge 1 + (m+1)x$, because $mx^2 \ge 0$. This completes the induction.
>
> Now put $x = -\varepsilon/n$ and $m = n$. The condition $x \ge -1$ holds because $0 \le \varepsilon \le 1$ and $n \ge 1$. Then $(1 - \varepsilon/n)^n \ge 1 - n\cdot\varepsilon/n = 1 - \varepsilon$.
>
> **Numeric test.** $\varepsilon = 0.05$, $n = 10$: $p = 0.995$ and $0.995^{10} \approx 0.95111 \ge 0.95$. ✓. The exact requirement is $p \ge 0.95^{0.1} \approx 0.99488$, slightly below 0.995.

> **Solution 1.11**
>
> $E[N] = 1(0.6) + 3(0.3) + 10(0.1) = 0.6 + 0.9 + 1.0 = 2.5$ calls, so the expected cost is $2.5 \cdot 2 = 5$ cents, against $4 \cdot 2 = 8$ cents for the workflow. $E[N^2] = 1(0.6) + 9(0.3) + 100(0.1) = 0.6 + 2.7 + 10 = 13.3$, so the variance is $13.3 - 2.5^2 = 13.3 - 6.25 = 7.05$.
>
> The agent is cheaper than the workflow when $N < 4$, that is $N = 1$ or $N = 3$: probability $0.6 + 0.3 = 0.9$. The worst case is $N = 10$ calls, 20 cents, which is 2.5 times the workflow's 8 cents, with probability 0.1.
>
> So the agent saves 3 cents on average, but one run in ten is much more expensive than the workflow. Whether that is acceptable depends on whether the tail can be capped, which is what max_turns and the token budget are for.

> **Solution 1.12**
>
> This is a design answer; a good one covers these points. *LLM core:* one chat model that writes thoughts, tool calls, and the final answer. *Tools:* search over the email archive, read one email by identifier, perhaps a date filter. *Environment:* the email archive, read-only. *Memory:* the loop's history in the context for one session; optionally a store of facts the user asked to remember across sessions. *Reasoning:* the model's own Thought lines, for example "I need to find which vendor, then the emails from last week, then the delivery sentences".
>
> The part that can be a fixed workflow is anything whose steps are known: for instance, "restrict to last week's date range" before any model call, and "format the final answer with a citation to each email" afterwards. The part that should be an agent loop is the search itself, because the number of searches needed (is the vendor named in one email or across a thread?) is not known in advance. This is the hybrid shape described in Section 1.8, and it is also close to what the course's first homework builds.

> **Solution 1.13**
>
> Project: $5(0.90) + 5(0.80) + 5(1.00) + 15(0.85) + 10(0.90) = 4.5 + 4.0 + 5.0 + 12.75 + 9.0 = 35.25$.
>
> Homework: $7.5(0.80) + 7.5(0.90) = 6.0 + 6.75 = 12.75$. Quizzes: $7.5(0.60) + 7.5(0.80) = 4.5 + 6.0 = 10.5$. Paper video: $10(0.95) = 9.5$. Peer review: $20(1.00) = 20$.
>
> Total: $35.25 + 12.75 + 10.5 + 9.5 + 20 = 88.0$ out of 100.

> **Solution 1.14**
>
> (a) *Reliability*, specifically consistency across runs (the same task, different outcomes). (b) *Safety*: task success is not safe behaviour. (c) *Long-horizon behaviour*: the context has grown and the model has drifted from an early instruction. (d) *Training*: a sparse reward (one pass/fail at the end) on a long horizon makes it hard to assign credit to the step that mattered. It is also an *evaluation* issue in that a final pass/fail hides which step failed, so the better answer names training and mentions evaluation as the second.

> **Solution 1.15**
>
> (a) A step fails only if all 3 attempts fail: $0.1^3 = 0.001$, so a step succeeds with probability $0.999$. Over 20 steps: $0.999^{20} = e^{20 \ln 0.999} = e^{-0.020010} \approx 0.98019$.
>
> (b) If a retry fails exactly when the first attempt failed, retries add nothing: the step succeeds with probability 0.9, and $0.9^{20} \approx 0.1216$.
>
> The gap between 98% and 12% is the whole value of independence. Retrying a failure that is caused by a misreading of the task, not by chance, repeats the misreading. Real retries lie in between, so the independent-step answer is an upper bound.

## 1.12 Summary

An agentic system is a compound AI system in which a language model is called repeatedly, decides what to do next, acts through tools on an environment, and sees the results. The course's lecture draws it as five parts (LLM core, planning and reasoning, memory, tools, environment), joined by two arrows, observe and act. The loop that runs it is simple: assemble the context, call the model, execute any tool call, append the result, and stop on a final answer or a limit.

What to remember:

- A compound system gets capability from wiring (retrieval, tools, control flow), not only from a bigger model.
- The history $h_t$ is everything the policy can see; reasoning is an internal action that adds to it; memory is a way to put more useful text into it.
- ReAct interleaves thoughts, actions and observations, and the world's answers can correct the model's reasoning.
- A real loop must always terminate and never crash: it has four statuses (done, max_turns, token_budget, malformed), checks its budgets *before* each call, and feeds errors back to the model.
- Cost grows quadratically in the number of steps, $T_n = n(P + a) + (a + r)\,n(n-1)/2$, because every call re-reads the history.
- Reliability falls geometrically in the number of steps, $p^n$ under independence, so each step must fail with probability about $\varepsilon / n$ for an overall failure rate $\varepsilon$.
- A workflow fixes the steps in code; an agent lets the model decide them. Choose the least agency that solves the problem.
- The five open challenges are reliability, training, long-horizon behaviour, safety and evaluation.

## Sources

Primary sources (the course materials used for this chapter):

- Stanford CS 329Z, Engineering AI Agents (Fall 2026), Lecture 1: "Introduction: What Are Agentic Systems?", by Diyi Yang, Michael Ryan and John Yang. Course site: https://cs329z.stanford.edu/
- CS 329Z course schedule, readings and deadlines, and the logistics, coursework and grading page. https://cs329z.stanford.edu/ and https://cs329z.stanford.edu/logistics.html
- CS 329Z Assignment 1, "Building an Agent Harness" (handout): the overview of the agent loop and Problem 7 (agent_loop), the basis of the stopping rules in Section 1.6 and of Exercises 1.4, 1.7 and 1.8 (adapted).

Works cited by the lecture (read only through the lecture's slides, not independently):

- Yao et al., ReAct: Synergizing Reasoning and Acting in Language Models (ICLR 2023).
- Zaharia et al., The Shift from Models to Compound AI Systems (BAIR Blog, 2024).
- Weng, LLM Powered Autonomous Agents (Lil'Log, 2023).
- Kapoor et al., AI Agents That Matter (TMLR, 2025): listed reading; see the note in Section 1.10.
- Schick et al., Toolformer (NeurIPS 2023); Patil et al., Gorilla (NeurIPS 2024); Shinn et al., Reflexion (NeurIPS 2023); Wang et al., Self-Consistency (2023); Du et al., multi-agent debate (2023); Park et al., Generative Agents (2023); Wang et al., Voyager (2023).

Author-created material: the numerical examples, the cost formula derivation of Section 1.7, the reliability model and the malformed-reply calculation, the workflow-versus-agent expectation example, and Exercises 1.3 to 1.7 and 1.9 to 1.15 are original to this textbook, and go beyond the course as marked in the text.
