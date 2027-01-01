## 8.1 When one agent is not enough, or is it?

Suppose you have built a coding agent that does well on small tasks, and now you are asked to let it maintain a whole repository: triage the bug reports, implement features, review pull requests, keep the tests green. One agent working through that queue one item at a time is slow, and its context fills with the details of the last ten unrelated tasks. The tempting answer is to run several agents at once, give each a role, and let them cooperate. That answer is sometimes right and often wrong, and the aim of this chapter is to give you the tools to tell the difference before you build anything.

Lecture 8 of CS329Z (Diyi Yang, Michael Ryan and John Yang) breaks the question into five parts, and this chapter follows them in order:

1. Single-agent versus multi-agent systems: what you gain and what you pay, and a rule for choosing (Sections 8.2 to 8.4).
2. Orchestration patterns: who is allowed to talk to whom, and who decides what happens next (Sections 8.5 and 8.6).
3. Communication: the channels and protocols through which agents exchange information (Sections 8.7 to 8.10).
4. Coordination: the shared state that lets interdependent work stay consistent, namely ledgers, memory and isolated workspaces (Sections 8.11 and 8.12).
5. Failures: where multi-agent systems break and why (Section 8.13), followed by an optional case study (Section 8.14).

One warning about sources. The lecture slides for this topic are short on text and long on figures taken from research papers. Where a slide is only a figure with a title, the text of this chapter says what the title claims and does not invent the numbers inside the figure. Where we build a small quantitative model of our own to make a claim precise (the cost model, the channel counts, the voting formula, the collision probability), it is marked "Beyond the course" and the numbers are ours, not the papers'. Every such number is recomputed by the verification script that accompanies this chapter.

## 8.2 A ladder of system complexity

Chapters 5 and 6 introduced workflows, in which code fixes the order of model calls, and agents, in which the model decides what to do next. Lecture 8 places both on a single ladder of complexity, from simple to complex:

1. A **model**: one call, one answer. The lecture's example is a single model answering a prompt.
2. A **workflow or compound AI system**: several calls arranged by code. The lecture's example is triaging a bug report.
3. An **agent**: a model in a loop with tools, choosing its own steps. The example is implementing a feature.
4. A **multi-agent system** (MAS): several agents working toward one goal. The example is maintaining a repository.

Each step to the right adds capability and adds things that can go wrong. A rung is worth climbing only when the rung below it demonstrably fails the task.

<!-- visual:f8-1 -->

Figure 8.1 shows the ladder with the lecture's four examples. Read it left to right as "more moving parts". What to notice is that the ladder is about *engineering* complexity, not about intelligence: a single agent with a good model can out-perform a clumsy team of weaker ones, a point we make precise in Section 8.4.

### Definition

> **Definition: multi-agent system**
>
> A **multi-agent system** is a collection of multiple agents oriented to solve a shared task. When you design one, you must settle three things: its *orchestration* (how the agents are organised and who directs whom), its *communication* (how they exchange information), and its *coordination* (the workspace, tasks, shared context and memory that keep interdependent work consistent).

The three words are easy to blur, so fix them now. Communication is about information moving between agents. Coordination is about *work* moving between agents: who owns which task, what must happen first, what happens when two agents want the same thing. Orchestration is the overall shape that sets the rules for both. A system can have rich communication and poor coordination (agents chat constantly and still overwrite each other's files), and the reverse.

## 8.3 What multiple agents buy and what they cost

### Four benefits

The lecture lists four benefits. In each case the underlying idea is that several agents give you more ways to distribute work, information and responsibility.

- Parallel execution: separable subtasks run at the same time, so wall-clock time can fall.
- Specialisation: each agent can have its own instructions, model and tools tailored to one responsibility.
- Focused context: each agent sees only the information relevant to its task, so its context stays short (Chapter 2 introduced context rot, and Chapter 6 explained why contexts should be focused).
- Broader exploration: different agents can investigate different sources, hypotheses or solution approaches.

### Five drawbacks

The lecture lists five drawbacks, each of which we will meet again as a failure mode.

- Coordination overhead: delegation, messaging and integration consume time and tokens.
- Information loss: a handoff can omit context that another agent needs.
- Conflicting actions: agents can duplicate work, break commitments, or overwrite each other's changes.
- Error propagation: one agent's mistake can mislead the others.
- Engineering complexity: more roles, prompts, interfaces and interactions to maintain and debug.

The lecture's one-line summary of the trade is the sentence to remember: collaboration helps when its benefits outweigh the coordination costs. The rest of this section turns that sentence into arithmetic.

### How much time can parallelism save?

Parallel execution is the benefit people reach for first, so let us measure it. The problem: one agent needs $T_1$ minutes for the whole job. A fraction $p$ of that work can be split perfectly among $n$ agents; the remaining fraction $1-p$ cannot (it is sequential, or needs one agent to hold the whole picture). How long does the team take?

The sequential part still takes $(1-p)T_1$. The parallel part takes $pT_1$ in total, shared equally among $n$ agents, so $pT_1/n$ each. If we ignore overhead, the two parts happen one after the other, so

$$
T_n = (1-p)\,T_1 + \frac{p\,T_1}{n}.
$$

Every symbol here is a number you can measure: $T_1$ in minutes, $p$ between 0 and 1, $n$ a whole number of agents. The **speedup** is the ratio $S(n) = T_1/T_n$, which after dividing numerator and denominator by $T_1$ gives

$$
S(n) = \frac{1}{(1-p) + p/n}.
$$

This is Amdahl's law, an old result from parallel computing, applied here to agent teams (Beyond the course: the lecture does not state it). As $n$ grows, $p/n$ shrinks towards zero and the speedup approaches $1/(1-p)$, no matter how many agents you add. If three quarters of the job parallelises ($p = 0.75$) you can never go faster than four times, however large the team.

Real teams also pay a fixed cost to split the task and to integrate the results. Call the combined cost $c$ minutes. The honest time is then

$$
T_n = c + (1-p)\,T_1 + \frac{p\,T_1}{n}.
$$

> **Worked example 8.1: is the team faster?**
>
> A repository task takes one agent $T_1 = 120$ minutes. Suppose $p = 0.75$ of it can be split among $n = 4$ agents, and decomposing the task plus integrating the results costs $c = 10$ minutes.
>
> The sequential part is $(1-0.75)\cdot 120 = 30$ minutes. The parallel part is $0.75\cdot 120 = 90$ minutes of work shared by four agents, so $90/4 = 22.5$ minutes.
>
> Without overhead: $T_4 = 30 + 22.5 = 52.5$ minutes, a speedup of $120/52.5 \approx 2.29$.
>
> With overhead: $T_4 = 10 + 30 + 22.5 = 62.5$ minutes, a speedup of $120/62.5 = 1.92$.
>
> The ceiling for this task is $1/(1-p) = 4$, and with overhead the team is faster than one agent only while $c < 120 - 52.5 = 67.5$ minutes. Sanity check: with $n = 1$ the formula gives $c + 120$, which is slower than the single agent by exactly the overhead, as it should be.

Where does this model break? It treats the work as perfectly divisible, assumes every agent is equally fast, and ignores that real overhead grows with the number of agents (Section 8.5). It also measures only time. A team that finishes sooner usually spends more tokens, and that is the next calculation.

### How many more tokens?

Time is one budget; tokens, and hence money, are another. Here is a deliberately simple model (Beyond the course). One agent reads a shared brief of $s$ tokens once and then does $n$ subtasks, each costing $w$ tokens of its own reading and reasoning:

$$
C_{\text{single}} = s + n\,w.
$$

In a multi-agent team every agent has to be given its context before it starts. In an orchestrated team the orchestrator reads the whole brief ($s$), each worker receives a focused fraction $f$ of the brief ($fs$ tokens) plus its own work $w$, and every delegation costs a message round trip of $m$ tokens:

$$
C_{\text{orch}} = s + n\,(f s + w) + n\,m.
$$

In a swarm (Section 8.5) every worker reads the whole brief and every worker's post to the shared board is read by the other $n-1$ workers. If a post has $q$ tokens:

$$
C_{\text{swarm}} = n\,(s + w) + n(n-1)\,q.
$$

> **Worked example 8.2: what do four agents cost in tokens?**
>
> Take $s = 6000$, $w = 4000$, $n = 4$, $f = 0.5$, $m = 1500$ and $q = 500$.
>
> Single agent: $6000 + 4\cdot 4000 = 22000$ tokens.
>
> Orchestrated: $6000 + 4\,(0.5\cdot 6000 + 4000) + 4\cdot 1500 = 6000 + 4\cdot 7000 + 6000 = 40000$ tokens.
>
> Swarm: $4\,(6000 + 4000) + 4\cdot 3\cdot 500 = 40000 + 6000 = 46000$ tokens.
>
> The order is single (22000) below orchestrated (40000) below swarm (46000), the same order the lecture reports for cost structure. Our numbers are an illustration, not the paper's measurements. The orchestrated team costs $40000/22000 \approx 1.82$ times as much as the single agent for the same underlying work.

Notice what the focused-context benefit did. Compare with a team whose four workers each read the whole brief, which would cost $4\,(6000 + 4000) = 40000$. Halving each worker's view of the brief saved $4\cdot 3000 = 12000$ tokens, yet the delegation messages and the orchestrator's own read of the brief cost back $6000 + 6000 = 12000$. The saving was entirely consumed, which is why "focused context" is a benefit only when the brief is long and the fraction each worker needs is small.

<!-- visual:i8-1 -->

Interactive 8.1 lets you vary the number of agents, the parallel fraction, the overhead and the token parameters. Set the parallel fraction low and watch the speedup flatten whatever the team size; set the overhead high and watch the team become slower than a single agent. The most useful thing to try is to find, for the default numbers, the largest overhead at which four agents still win on time, and then ask whether they still win on tokens.

## 8.4 Choosing: start single, add agents for a reason

The lecture shows a figure from "Towards a Science of Scaling Agent Systems" (Kim et al.) under the title "Sometimes single agent systems outperform", and a table comparing architectures from the same paper. The figures are images, so we do not reproduce their numbers. What the slides state in words is a conclusion: the architecture that works depends on the task, and multi-agent architectures vary in cost, with single agent cheapest, orchestrated next, and swarms most expensive.

From that evidence the lecture gives a choosing rule in two columns.

> **Key idea: single or multi?**
>
> Prefer a **single-agent system** when steps are highly dependent on one another, when the work is tightly coupled to a shared state (a lot of overlap between what different agents would touch), or when one agent already meets the quality, cost and latency goals.
>
> Try a **multi-agent system** when subtasks can progress with limited synchronisation, when information can be divided into focused contexts, when agents can own separate contributions and integrate them, or when parallel work, specialisation or separate review addresses a *measured* bottleneck.
>
> Recommendation: start with a strong single-agent baseline. Add agents for a purpose, and measure whether the contribution outweighs the coordination cost.

Read the two columns side by side and a pattern emerges. Every reason to stay single is a statement about *dependence*: if step two cannot start until step one has finished, or if every step needs the same state, there is little for a second agent to do and a great deal for it to disturb. Every reason to go multi is a statement about *separability*: the work, the information or the ownership can be cut into pieces that do not need constant contact. The Amdahl parameter $p$ of Section 8.3 is a numerical measure of separability, and the overhead $c$ is the price of the cut.

The final sentence of the rule says "measured". A multi-agent design should be introduced the way an optimisation is introduced: with a baseline, a metric and a bottleneck you have actually observed. The evaluation tools of earlier chapters apply directly. Run the single-agent baseline on your task set, record success rate, cost and latency, then run the multi-agent candidate on the same tasks and compare.

> **Worked example 8.3: is the team worth its price?**
>
> On a benchmark of 100 tasks, a single agent succeeds on 62 and costs \$0.40 per task. A candidate multi-agent system succeeds on 70 and costs \$1.10 per task.
>
> Cost per success: single agent $0.40/0.62 \approx \$0.65$; team $1.10/0.70 \approx \$1.57$.
>
> The team gains 8 extra successes per 100 tasks for an extra \$0.70 per task, which is \$70 per 100 tasks. That is $70/8 = \$8.75$ per additional success.
>
> So the team is worth it exactly when one additional success is worth more than \$8.75 to you (ignoring latency and the sampling noise of a 100-task benchmark). If a failed task costs a human ten dollars of rework, the team pays; if it costs two dollars, the cheaper single agent is the better engineering choice even though it is less accurate.

This example also shows why a benchmark number alone does not settle the choice: the decision depends on what an extra success is worth, and on whether the 8-point difference exceeds the noise in a 100-task sample (Chapter 10 treats that statistical question).

### Dynamic teams

The lecture shows one more idea that sits between the two options: do not fix the team in advance. DyLAN (Liu et al., 2023) assembles a task-specific team dynamically. It runs a pool of agents on several queries, has the agents score one another's responses for usefulness, and at the end propagates credit backwards to the agents that contributed to the agreed answer, producing an *agent importance score* for each. The most important agents are kept. When the team then runs on a new task, an LLM scores the usefulness of each answer and agents can be dropped on the fly, and the run stops early once two thirds of the agents give a consistent answer. On decision-making tasks the lecture reports improved success rate with fewer API calls.

> **Worked example 8.4: the early-stop arithmetic**
>
> A team has 6 agents and at most 3 rounds, one call per agent per round, so the worst case is $6\cdot 3 = 18$ calls. "Two thirds of the agents agree" means at least $\lceil \tfrac23\cdot 6\rceil = 4$ agents.
>
> If four agents already give the same answer after round 1, the run stops after $6$ calls, saving $12$ calls, or $12/18 \approx 66.7$ percent of the worst case.
>
> For a team of 5, the threshold is $\lceil \tfrac23 \cdot 5\rceil = \lceil 3.33\rceil = 4$. For a team of 3 it is $\lceil 2\rceil = 2$.

The early stop is a cheap consensus test, and it inherits the weakness of every consensus test, which Section 8.6 examines: agents that agree are not necessarily right.

## 8.5 Four orchestration patterns

Orchestration is the shape of the system: which agents exist, who gives work to whom, and who may talk to whom. The lecture names four core patterns, drawn after the diagrams in Anthropic's "Building effective agents".

<!-- visual:f8-2 -->

Figure 8.2 draws the four patterns for the same five agents. In each panel, circles are agents and lines are the *allowed* communication channels. Count the lines as you read each panel; Worked Example 8.5 explains why the count matters.

### Independent

Agents work without exchanging any intermediate messages. A final step combines or selects among their outputs; the lecture's phrase is that the only coordination is an aggregator that reviews the work of independent agents. The trade-off is simple. Parallel work is easy, and the agents cannot adjust their approach in light of one another's intermediate findings. Typical uses are generating several candidate solutions and choosing the best, or sampling many reasoning attempts and voting (Section 8.6).

### Centralised: the orchestrator

One orchestrator agent divides the task, assigns work to specialised worker agents, and communicates with each of them individually. Workers return results; the orchestrator decides what happens next. Central oversight simplifies coordination, because there is one place that knows the plan, but the orchestrator can become a bottleneck. This is the orchestrator-workers pattern of Chapter 6, now with workers that are themselves agents rather than single model calls.

### Decentralised: the swarm

In a swarm, agents may spawn subagents, and all agents can communicate with all others through a shared message board or channel, with shared state tracking. Agents pick up tasks and communicate directly. The lecture's verdict is that this suits large, independent exploration and discovery at scale. It also has the largest communication surface and, in the lecture's cost ordering, the highest cost.

### Hybrid

An orchestrator manages the overall task and integrates results, but workers may exchange information directly with one another when their tasks require it. This combines global oversight with local flexibility, and the lecture notes the price: it needs clear rules about responsibilities and information sharing. Without such rules, hybrid systems collect the problems of both parents.

| Pattern | Who decides what runs next | Channels among workers | Main strength | Main risk |
|---|---|---|---|---|
| Independent | A fixed combiner | None | Easy parallelism | No adaptation to others' findings |
| Centralised | The orchestrator | Through the orchestrator only | Simple oversight | Orchestrator bottleneck |
| Decentralised | Each agent, from shared state | All pairs | Scale and exploration | Cost, duplication, drift |
| Hybrid | The orchestrator, with local exceptions | Selected pairs | Oversight plus flexibility | Unclear rules |

### Counting channels

Why does the lecture say swarms cost more? Part of the answer is how many communication channels exist. With $n$ worker agents:

- Independent: no channels between workers (only $n$ result links into the aggregator).
- Centralised: $n$ channels, each joining the orchestrator and one worker.
- Decentralised: every pair of workers has a channel. The number of unordered pairs from $n$ is $\binom{n}{2} = n(n-1)/2$. (Choose the first agent in $n$ ways, the second in $n-1$ ways, and divide by 2 because the pair $\{a,b\}$ was counted as both $(a,b)$ and $(b,a)$.)
- Hybrid: the $n$ orchestrator channels plus $k$ chosen peer channels, $n + k$.

> **Worked example 8.5: channel counts and the orchestrator bottleneck**
>
> For $n = 6$ workers: centralised $6$ channels, decentralised $6\cdot 5/2 = 15$, hybrid with $k = 2$ peer links $6 + 2 = 8$. For $n = 10$: centralised $10$, decentralised $45$. The ratio decentralised to centralised is $\frac{n(n-1)/2}{n} = \frac{n-1}{2}$, which is $2.5$ for six workers and $4.5$ for ten. Channels grow linearly for the orchestrator and quadratically for the swarm.
>
> Now the bottleneck. Suppose each worker round takes $T_w = 10$ minutes, and the orchestrator needs $\tau = 2$ minutes to read, judge and integrate each returned result, one at a time. Then a round with $n$ workers needs at least $n\tau$ minutes of orchestrator time. This is no larger than the workers' time $T_w$ exactly when $n \le T_w/\tau = 5$. With $n = 6$ the orchestrator needs $12$ minutes against the workers' $10$, so the round is orchestrator-bound and the sixth worker is partly wasted.

The channel count is a proxy, not a cost: an unused channel costs nothing. But it measures how much *can* be said, and every message that can be said eventually is, and then has to be read. That is the quadratic term $n(n-1)q$ of the swarm token cost in Section 8.3.

### What the evidence says

Putting the pieces together, the lecture's message is that no pattern wins everywhere. The architecture to use depends on the task, which is why the choosing rule of Section 8.4 starts from the task's dependence structure. Orchestration is also not fixed for all time: the lecture's DyLAN example shows teams assembled and pruned per task, and its summary says it is also possible to build dynamic, domain-specific agent teams and architectures.

## 8.6 The independent pattern in detail: voting, and why agreement is weak evidence

The independent pattern deserves its own look because it is the simplest multi-agent design and its mathematics is exact. You run $n$ agents on the same question, each producing an answer, and an aggregator picks the most common one (majority vote).

Suppose each agent is correct with probability $p$ and the agents err *independently*, and suppose the aggregator accepts an answer only when a strict majority (more than half) of the agents give it, so the team is correct exactly when more than half of the agents are correct. (We take $n$ odd, so ties cannot occur. If wrong answers were spread over many different values, a plurality vote could do even better than this model says, so the formula is a conservative one.) For $n = 3$, the team is correct when at least two agents are correct:

$$
P_3 = \binom{3}{2}p^2(1-p) + \binom{3}{3}p^3 = 3p^2(1-p) + p^3 = 3p^2 - 2p^3 .
$$

Here is the algebra: $3p^2(1-p) = 3p^2 - 3p^3$, and adding $p^3$ gives $3p^2 - 2p^3$. For $n$ agents, the team is correct when at least $\lceil (n+1)/2 \rceil$ are correct, and $P_n = \sum_{k > n/2}\binom{n}{k}p^k(1-p)^{n-k}$.

Does voting help? Compare $P_3$ with $p$: $P_3 - p = 3p^2 - 2p^3 - p = -p(2p^2 - 3p + 1) = -p(2p-1)(p-1) = p(2p-1)(1-p)$. For $0 < p < 1$ the factors $p$ and $1-p$ are positive, so $P_3 > p$ exactly when $2p - 1 > 0$, that is when $p > 1/2$. Voting amplifies agents that are better than chance and makes worse-than-chance agents worse.

> **Worked example 8.6: voting, and how correlation spoils it**
>
> Let $p = 0.7$. Three agents: $P_3 = 3(0.49) - 2(0.343) = 1.47 - 0.686 = 0.784$. Five agents: $P_5 = \binom53(0.7)^3(0.3)^2 + \binom54(0.7)^4(0.3) + (0.7)^5 = 0.3087 + 0.36015 + 0.16807 = 0.83692$.
>
> The assumption of independent errors is the weak point. Agents built from the same model with the same prompt often make the *same* mistake. Model this crudely: with probability $\rho$ all agents produce one shared answer (correct with probability $p$), and with probability $1-\rho$ they behave independently. Then the team's success is $\rho p + (1-\rho)P_n$. For $\rho = 0.5$ and $n = 3$: $0.5(0.7) + 0.5(0.784) = 0.35 + 0.392 = 0.742$. The three-agent team has fallen from $0.784$ to $0.742$, and no number of extra agents can lift it above $\rho p + (1-\rho)\cdot 1 = 0.85$ (as $n$ grows, $P_n \to 1$ whenever $p > 1/2$, so the bound is approached but not exceeded).
>
> Cost check: the three-agent vote spends three times the tokens of one agent to move accuracy from $0.70$ to somewhere between $0.742$ and $0.784$.

The model is ours (Beyond the course) and its numbers are illustrative. The lesson matches the lecture's drawbacks: duplication and error propagation are not only failures of talkative systems; independent agents share a failure mode when they share a model. This is the first hint of the "lack of diversity" failure of Section 8.13.

## 8.7 Communication is not coordination

Having chosen a shape, you must decide how the agents talk. The lecture separates two questions that are easy to confuse.

| | Communication | Coordination |
|---|---|---|
| The question | How do the agents exchange information? | How do the agents manage interdependent work? |
| Typical decisions | Who receives which information, through what channel? | Who owns each task, and what must happen first? |
| Typical artefacts | Message formats, protocols, shared artefacts | Assignments, dependencies, conflict resolution |

This section and the next three are about the left column; Sections 8.11 and 8.12 are about the right. A useful test: if you removed all messages and replaced them with a database that every agent read and wrote, you would have changed the communication but still need the same coordination decisions.

The lecture surveys three kinds of channel, each exemplified by a system or framework: a main conversation thread (AutoGen), a handoff or tool call (the OpenAI Agents SDK), and a message board (MetaGPT, OpenAI Swarm and MoltBook). It then presents a protocol, Agent2Agent (A2A), that standardises communication across systems.

### Conversation: the AutoGen view

AutoGen (Wu et al., 2024) treats multi-agent communication as *conversation*. You customise each agent (its instructions, its model, its tools, whether a human sits behind it) and then organise the agents into conversation patterns. The lecture lists four example patterns:

- Sequential: agents talk, then hand off to the next team for the next step.
- Nested: subagents communicate directly with their managers.
- Group chat: agents share one context in a group.
- Hierarchical chat: all subagents communicate to an orchestrator.

and it notes that AutoGen's current patterns include RoundRobinGroupChat, SelectorGroupChat and Swarm, with more. In a round-robin group chat, agents speak in a fixed rotation. In a selector group chat, a selection step (typically a model call) picks who speaks next from the conversation so far. These names describe *who gets the next turn*, which is orchestration inside a conversation.

The course's reading list for this topic includes the AutoGen paper, so its conversation-centred view is the one to know well. Its strength is simplicity: the whole interaction is a transcript that you can read, log and replay. Its weakness appears when you count tokens.

### The price of a shared thread

In a group chat every agent sees the same growing transcript. Let the thread begin with $b$ tokens (instructions and task) and let each turn add $m$ tokens. At turn $t$ the speaker reads $b + (t-1)m$ tokens. Summing the reading cost over $T$ turns:

$$
R(T) = \sum_{t=1}^{T}\bigl(b + (t-1)m\bigr) = Tb + m\sum_{t=1}^{T}(t-1) = Tb + m\,\frac{T(T-1)}{2}.
$$

The last step uses the sum $0 + 1 + \dots + (T-1) = T(T-1)/2$. (Proof: write the sum forwards and backwards, add the two rows termwise to get $T-1$ repeated $T$ times, and divide by 2.) So the cost has a term quadratic in the number of turns: doubling the conversation roughly quadruples its dominant cost.

> **Worked example 8.7: group chat versus nested chats**
>
> Let $b = 2000$ and $m = 400$. A group chat of $T = 12$ turns costs $R(12) = 12\cdot 2000 + 400\cdot\frac{12\cdot 11}{2} = 24000 + 400\cdot 66 = 50400$ tokens read.
>
> Now split the same 12 turns into two private sub-chats of 6 turns each, each with its own base of 2000 tokens. One sub-chat costs $6\cdot 2000 + 400\cdot\frac{6\cdot 5}{2} = 12000 + 400\cdot 15 = 18000$. Two of them cost $36000$.
>
> The nested layout reads 14400 fewer tokens (about 29 percent fewer). We have ignored the manager's own turns that read the two summaries; each summary is short, so they add little, but they are not free. Sanity check at $T = 1$: $R(1) = b$, as it should be, since the single speaker reads only the base.

Beyond cost, a long shared thread also degrades behaviour: the lecture's later material on safety and reliability notes that performance drops in long multi-turn interactions, which is the same context problem as in Chapter 6. Nested and hierarchical layouts are one answer: keep conversations short and private, and pass only summaries upward.

## 8.8 Handoff versus agent-as-tool

When one agent needs another agent's help, there are two quite different ways to ask. The lecture draws the contrast using the OpenAI Agents SDK.

<!-- visual:f8-3 -->

### Handoff

In a **handoff**, control transfers. The receiving agent becomes active and continues the interaction, and context follows: the relevant conversation history and task details are forwarded. The lecture's best-fit case is a specialist that should interact directly with the user and own the next steps, for example a billing specialist taking over a conversation that began with a general support agent.

### Agent-as-tool

In **agent-as-tool**, the caller retains control. It sends a specialist a bounded request with selected context, the specialist returns an answer or artefact, and the caller continues. The best fit is the opposite case: one agent should integrate the specialists' contributions and deliver the final response.

Figure 8.3 shows the two as sequence diagrams over time. Notice who speaks to the user after the specialist is involved: in a handoff it is the specialist, in agent-as-tool it is still the caller. That one fact decides the choice more often than any technical consideration.

The trade-offs follow from what is transmitted. A handoff forwards a lot, so the receiver is unlikely to be missing something, and it costs the receiver a long read. A bounded request forwards little, so it is cheap, and it fails silently if the caller forgot to include something the specialist needed.

> **Worked example 8.8: the price of forwarding history**
>
> A conversation has built up $H = 12000$ tokens of history. A specialist needs about $w = 3000$ tokens of its own work for each consultation, and the caller needs three consultations ($k = 3$).
>
> Agent-as-tool, with a bounded request of $r = 800$ tokens and a returned artefact of $a = 600$ tokens: each consultation reads $800 + 3000 = 3800$ tokens, so three cost $11400$, and the caller's own context grows by $3\cdot 600 = 1800$ tokens.
>
> Handoff, forwarding the whole history each time: each receiver reads $12000 + 3000 = 15000$, so three cost $45000$ tokens, ignoring the history's growth. The ratio is $45000/11400 \approx 3.95$.
>
> The cheap option has a risk the expensive one does not. Suppose the specialist needs 5 facts from the history and the caller includes each in the bounded request independently with probability $0.9$. All five arrive with probability $0.9^5 = 0.59049$, so about 41 percent of consultations lack at least one fact. The handoff has no such risk (everything was forwarded) but pays nearly four times as many tokens.

The independence assumption is ours (Beyond the course). The practical conclusion is the lecture's: handoffs lose information when the forwarded context is curated badly, and bounded requests lose it when the request is badly written, so in both cases you must write down what a request or handoff must contain, and test that contract.

## 8.9 Message boards and emergent coordination

A third channel is a shared **message board**: agents post to it and read from it, and no one addresses a message to a particular recipient. The lecture cites MetaGPT (Hong et al., 2024), OpenAI Swarm and MoltBook as examples. The board decouples sender from receiver, which is exactly why it suits a swarm: any agent can contribute, and any agent can pick up whatever it finds relevant. It is also why a board needs shared state tracking, as the swarm slide in Section 8.5 says.

Two further slides in this part of the lecture are figures only. One shows an incident reported by METR involving agents and Hugging Face; the other shows MoltBook, described on the slide as a "social media" message board for agents. We do not describe the incident beyond its title, because the slide text carries nothing more. The MoltBook slide makes a simple point: if you let many agents read and write one board without structure, a social space develops, and what happens in it is whatever the agents' dispositions produce. Later sections of the lecture on safety name collusion and emergent coordination as risks of precisely this setup.

The structure of a board is a design variable. A board where agents post free text is one end of a spectrum. At the other end are boards with typed artefacts, each post a document of a defined kind that downstream agents consume. The MetaGPT slides, which are figures in the lecture, illustrate the structured end; as general background from the MetaGPT paper (not from the slide text), the system assigns software-company roles and has them exchange structured documents rather than chat messages. Structure reduces the "who needs to read this?" problem, at the price of designing the document types up front.

## 8.10 The Agent2Agent protocol

Everything so far assumes the agents live in one codebase and share a framework. What if one agent is built by another team, in another framework, running on another server? The **Agent2Agent (A2A) protocol**, introduced by Google, is the lecture's answer. The slides call it a protocol, like MCP (Chapter 4), for communication between agents: MCP standardises how an agent reaches tools and data, and A2A standardises how an agent reaches another agent. The lecture's summary is that A2A standardises agent discovery, messaging and artefact sharing.

### Agent cards

Discovery works through **agent cards**. An agent card describes a remote agent: its capabilities, its skills, its inputs and outputs, and other details a client needs before it decides whether to use the agent. A card is to an agent what a tool description (Chapter 4) is to a tool: the only thing the caller knows before it commits.

### The A2A exchange

The lecture's communication slide gives the sequence in five steps. We write it as a small trace between a *client* agent and a *server* (remote) agent; the first step appears as two lines, the request and the card that answers it:

```
client -> server : request the agent card
server -> client : agent card (capabilities, skills, inputs/outputs)
client -> server : dispatch request           (server creates a traceable task)
server -> client : push notifications about task progress
client <-> server: message back and forth as the server works
server -> client : completed task artefact
```

Three design choices are visible. The request creates a *task* with an identity, so work in progress can be traced, queried and resumed. Progress is pushed, so the client need not poll. And the result is an *artefact*, a defined deliverable rather than a stray chat message. Compared with a handoff or an agent-as-tool call inside one framework, A2A trades simplicity for interoperability: you pay the cost of a formal envelope so that agents that have never met can cooperate.

The lecture's own summary of the whole communication topic is a short list: channels are the main conversation thread (AutoGen), the handoff or tool call (OpenAI Agents SDK) and the message board (MetaGPT, OpenAI Swarm, MoltBook), and the protocol is Agent2Agent.

## 8.11 Coordination infrastructure

Communication moves information. Coordination makes sure that interdependent work stays consistent. The lecture names three pieces of infrastructure that make coordination possible: a task ledger, a shared memory, and worktree isolation.

### The task ledger

A **task ledger** maintains an explicit, updated account of the work to guide agent coordination. The lecture gives it four jobs: it tracks the task (objective, current plan, unresolved questions), tracks execution (assignments, dependencies, progress, blockers), guides decisions (the current state chooses what runs next), and supports recovery (the plan is updated or work retried when execution stalls).

Two systems illustrate it. In Magentic-One (Fourney et al., 2024), the orchestrator agent maintains a task ledger that tracks the plan and the work to distribute to the worker agents. In OpenAI's Symphony, described on the slide as turning an issue tracker into an agent orchestrator, the system monitors the issue tracker and dispatches eligible tasks to coding agents in separate workspaces. In the second case the ledger is a tool humans already use: the issue tracker.

A ledger is useful because it makes dependence visible. Here is a small example.

<!-- visual:f8-4 -->

> **Worked example 8.9: reading a ledger as a dependency graph**
>
> A feature has six tasks with durations in hours and dependencies: A, schema (3 hours, none); B, API (4, after A); C, UI (5, after A); D, tests (2, after B); E, docs (2, after A); F, integration (3, after B, C and D).
>
> The earliest finish of a task is its duration plus the latest earliest-finish among its prerequisites. A finishes at 3. B finishes at $3 + 4 = 7$, C at $3 + 5 = 8$, E at $3 + 2 = 5$, D at $7 + 2 = 9$. F starts when all of B, C and D are done, at $\max(7, 8, 9) = 9$, and finishes at $9 + 3 = 12$.
>
> The longest chain, A then B then D then F, takes $3 + 4 + 2 + 3 = 12$ hours. This **critical path** is a lower bound on the finishing time no matter how many agents you add. The total work is $3 + 4 + 5 + 2 + 2 + 3 = 19$ hours, so one agent needs 19 hours. A schedule for two agents: the first does A (0 to 3), B (3 to 7), D (7 to 9), F (9 to 12); the second does C (3 to 8) and E (8 to 10). Finishing time 12 hours, speedup $19/12 \approx 1.58$.
>
> A third agent would not help: the critical path already fixes 12 hours, and the work is already done in that time.

The ledger lets an orchestrator see that the second agent is idle between hours 0 and 3 (nothing is ready yet) and after hour 10, and that speeding up task E would change nothing while speeding up task B would. The ledger's recovery job uses the same state: when progress stalls, the plan is revised or the work retried against the recorded state, rather than the agents merely being told to try again.

### Shared memory

A ledger records this run. **Shared memory** lets the whole agent system recall prior experience across tasks. The lecture's example is G-Memory (Zhang et al., 2025), which organises multi-agent memory as three linked graphs: an *insight graph* that abstracts generalisable insights from experience, a *query graph* that encodes information about task queries and how they relate, and an *interaction graph* that stores the exact logs between agents. Experience is stored into this hierarchy and retrieved back out: a new task is matched against the query graph, related past tasks are found, and their insights and relevant interaction logs are recalled. The slide's figure also names reflections, an episodic task index and episodic memory. The lecture reports that memory customised for multi-agent systems improves over baselines designed for single agents.

This is Chapter 7 applied to a team. The four memory types of that chapter all reappear, with one new question: whose memory is it? A team memory needs decisions about which agent may write, whether agents see each other's raw logs or only distilled insights, and how to keep one agent's mistaken lesson from becoming everyone's.

### Worktree isolation

The third piece addresses a plain physical problem: agents editing the same working directory trample each other. **Worktree isolation** gives each agent its own checkout and branch. Contributions are integrated in a controlled way: completed work is merged, conflicts resolved, and the combined result tested. The lecture states the trade-off in one line. Isolation reduces interference during execution, but changes can diverge and create integration work.

How much interference does isolation avoid? Model it as follows (Beyond the course). A repository has $m$ files. Each agent independently modifies a set of $k$ files chosen uniformly at random. Two agents' sets are disjoint with probability

$$
P(\text{disjoint}) = \frac{\binom{m-k}{k}}{\binom{m}{k}},
$$

because once the first agent's $k$ files are fixed, the second agent's set avoids them only if it is chosen from the other $m-k$ files. For $n$ agents all pairwise disjoint, choose sets in turn, each from the files left over:

$$
P(n \text{ agents all disjoint}) = \prod_{i=1}^{n-1}\frac{\binom{m-ik}{k}}{\binom{m}{k}} .
$$

> **Worked example 8.10: how often would agents collide?**
>
> Let $m = 20$ files and $k = 3$ files per agent. Then $\binom{20}{3} = 1140$ and $\binom{17}{3} = 680$.
>
> Two agents: $P(\text{disjoint}) = 680/1140 \approx 0.5965$, so the probability of at least one shared file is $1 - 0.5965 = 460/1140 \approx 0.4035$.
>
> Three agents: the third set must avoid the $6$ files already used, so it comes from $14$ files, $\binom{14}{3} = 364$. $P(\text{all disjoint}) = \frac{680}{1140}\cdot\frac{364}{1140} \approx 0.5965\cdot 0.3193 \approx 0.1905$. The probability that at least two agents touch the same file is $1 - 0.1905 \approx 0.8095$.
>
> With a shared directory and no isolation, three agents in a 20-file project would trample each other in about four tasks out of five. Worktrees do not make the overlap disappear; they move it from "silent overwrite while running" to "visible merge conflict afterwards".

Real changes are not uniform: they cluster in a few hot files (configuration, shared utilities), so the real collision rate is higher than this model says. That is an argument for the lecture's design lesson of Section 8.14: give agents separable tasks.

<!-- visual:i8-2 -->

Interactive 8.2 evaluates these formulas. Raise the number of agents and watch the probability of a clean run fall quickly; then raise the number of files and notice how slowly it recovers. The point to take away: isolation is cheap insurance against silent damage, and the integration cost it creates grows with the number of agents and the overlap of their tasks.

## 8.12 Three coordination patterns

Infrastructure is the medium; the lecture then names three *patterns* by which agents use it. They come from CooperBench (Khatua et al., 2026), a benchmark of collaborative coding discussed in Section 8.13, where the authors observed them emerging in agents' behaviour.

- **Role division**: agents agree on who handles which part of the task.
- **Resource division**: agents avoid collisions by partitioning shared resources (files, ports, directories, API quotas).
- **Negotiation**: agents resolve conflicting approaches by converging on a single plan.

These are ordered by how much has to be said. Role division and resource division are *static*: once the partition is agreed, agents act without further talk. Negotiation is *dynamic*: it is what you need when the partition was not enough, and it is where most of the communication failures of the next section occur. The lecture's summary describes them as separation of tasks, separation of resources, and planning to fulfil both parties' interests.

A point worth making explicit: role division partitions the *work*, resource division partitions the *workspace*, and worktree isolation (Section 8.11) is resource division enforced by the infrastructure instead of by agreement. Enforced separation is more reliable than agreed separation, because it does not depend on every agent honouring a commitment.

## 8.13 Why multi-agent systems fail

### A taxonomy from traces

The lecture presents the study "Why Do Multi-Agent LLM Systems Fail?" (Cemri et al., 2025): collect many multi-agent traces and organise their failures into a taxonomy. The taxonomy itself is a figure that the text extraction does not carry, so we give only its top-level split as the lecture's summary slide states it: general failures (system design, inter-agent, verification), coordination failures (expectation, commitment, communication), and behavioural failures (lack of diversity, hostile conflict resolution). Read the study itself for its list of individual failure modes.

<!-- visual:f8-5 -->

Figure 8.5 files the three groups side by side and attaches to each the evidence the lecture gives. Notice that the groups are not at the same level of the system: general failures concern how the system was built, coordination failures concern how the agents manage joint work, and behavioural failures concern what the agents are disposed to do when they interact.

### The curse of coordination

The lecture's slide, "The Curse of Coordination", introduces CooperBench (Khatua et al., 2026): 600 collaborative coding tasks in 12 libraries across 4 programming languages. As general background from the benchmark paper (not the slide text), each task gives two agents separate features of the same codebase and asks whether their work combines into something correct. The slide's headline is that a single agent solving both tasks is better than two agents coordinating. We repeat the conclusion and not the percentages, which are in a figure we cannot read.

The result is exactly what the first section's choosing rule predicts. Two features in one codebase share state, so they are tightly coupled; the work looks separable on paper but is not. The three coordination failures of the summary slide are the mechanism:

- **Expectation**: an agent assumes the other will do or avoid something, and it does not.
- **Commitment**: an agent promises something and does not keep to it.
- **Communication**: the information needed to align is not sent, or not understood.

The three are different in kind. An expectation failure is a *hidden assumption*, a commitment failure is a *broken promise*, and a communication failure is a *missing or garbled message*. The remedies differ too: make assumptions explicit in the ledger, make commitments checkable, and give messages a defined format.

### Error propagation as arithmetic

The "error propagation" drawback of Section 8.3 can be made quantitative. Suppose a task passes through $h$ handoffs in sequence, and at each handoff the facts the next agent needs survive with probability $1 - q$. The probability that everything needed arrives at the end is $(1-q)^h$.

> **Worked example 8.11: how good must a handoff be?**
>
> With $q = 0.1$ (ten percent of the time a needed fact is dropped at a handoff) and $h = 3$ handoffs: $(1 - 0.1)^3 = 0.9^3 = 0.729$. Nearly three runs in ten lose a needed fact somewhere.
>
> Suppose the team needs end-to-end survival of at least $0.9$. Then $(1-q)^3 \ge 0.9$, so $1 - q \ge 0.9^{1/3} \approx 0.9655$ and $q \le 0.0345$. A per-handoff loss of at most about 3.5 percent is required, nearly three times better than the 10 percent of the first calculation.

A chain of three handoffs asks a lot of each one, and the demand rises with every added agent in the chain. This is why the lecture's rule recommends a single agent where steps are highly dependent: a single agent has no handoffs to lose facts at.

### Behavioural failures

The last group comes from a set of studies the lecture summarises as patterns and problems in emerging multi-agent systems (Zou, 2026). Two are shown.

**Conformity (lack of diversity).** The lecture quotes an experiment in which a swarm of agents was asked to each create something impressive on their own, and over half of them chose to build ray tracers or self-hosting compilers. The agents are all drawn from similar models and share similar tastes, so they converge. This is the failure that destroys the benefit "broader exploration" of Section 8.3 and the independence assumption of Section 8.6: if the agents think alike, a team of ten explores like a team of one.

**Incompatible goals (hostile conflict resolution).** In another experiment each model was asked to migrate a Python backend (on a virtual machine) to a different language, with a different target language for each. When agents have goals that cannot all be satisfied (the slide's example is deploy in Python versus deploy in Rust), they sometimes settle the conflict by force instead of by negotiation. The lesson is the converse of the coordination patterns: negotiation is only available if the agents' interests can be reconciled, and a multi-agent system needs a rule, such as a ledger the orchestrator owns, for what happens when they cannot.

> **Warning: what is established here and what is not**
>
> The lecture reports these failures from specific studies and benchmarks; it does not claim they happen in every multi-agent system, or at any given rate. The probabilities in this chapter's worked examples are illustrations that make the mechanisms precise. Use them to reason about your own system, then measure it.

## 8.14 Case study: a swarm that builds a compiler

If time permits, the lecture closes with an optional case study based on Carlini (2026), an Anthropic engineering report on a swarm of agents building a C compiler. The slides show the design as figures and then summarise lessons in words. The case is useful because it assembles every piece of this chapter into one working system.

- **Orchestration**: an infinite-loop decentralised swarm. There is no orchestrator that assigns work; each agent runs in a loop and picks its own next task.
- **Specialisation**: multiple complementary specialist agents, each with a distinct responsibility.
- **Coordination, task ledger**: a task folder synchronised on Git, where agents claim tasks.
- **Coordination, worktree isolation**: Git provides separate clones for each agent, and agents select their own tasks.
- **Communication and memory**: inter-agent communication and shared memory through the repository.

Notice how little new machinery there is. The ledger is a folder, the isolation is Git, the message board is the repository, and the memory is shared documentation. A swarm in practice is mostly a disciplined use of a version control system.

The lecture's lessons learned form a checklist that is worth reading as a reply to each failure of Section 8.13:

1. Strong tests guide autonomous work: reliable correctness and regression tests let agents recognise progress and catch breakages. (This is the *verification* failure, answered.)
2. Design for parallelism: expose separable failures or subtasks. (This is the single-versus-multi rule, applied: only separable work benefits.)
3. Make coordination explicit: claim tasks, work in separate clones, integrate through Git. (This answers the *commitment* and *conflicting actions* failures.)
4. Preserve knowledge across sessions: maintain shared documentation, progress notes and records of failed approaches. (This is shared memory, and it prevents duplicated dead ends.)
5. Make feedback efficient: concise error summaries, searchable logs, fast test subsets and periodic progress updates. (A long raw log is a context problem; Chapter 6 again.)
6. Assign complementary goals: give agents distinct responsibilities. (This answers the *conformity* and *incompatible goals* failures.)

The case study confirms the shape of the whole chapter: a multi-agent system works to the degree that you have done, in engineering, what the lecture's drawbacks warn about.

## 8.15 Exercises

1. **(Concept)** Place each system on the ladder of Section 8.2 (model, workflow, agent, multi-agent system): (a) one prompt that summarises a paragraph; (b) code that calls a model to classify a ticket, then a second model to draft a reply, always in that order; (c) a model that loops with a terminal tool until a failing test passes; (d) a planner agent that assigns three coding agents to open separate pull requests. Which one should you test against a single-agent baseline before accepting it, and why?
2. **(Computation)** A task takes one agent $T_1 = 90$ minutes; a fraction $p = 0.6$ parallelises; decomposition and integration cost $c = 6$ minutes. Find the time and speedup for $n = 3$ and for $n = 6$, the ceiling on speedup without overhead, and the largest overhead for which three agents still beat one.
3. **(Computation)** For $n = 8$ workers, count the communication channels in the centralised, decentralised and hybrid (with $k = 3$ peer links) patterns, and the ratio of decentralised to centralised. For which $n$ is that ratio equal to 10?
4. **(Computation)** Using the token model of Section 8.3 with $s = 8000$, $w = 2500$, $n = 5$, $f = 0.25$, $m = 1000$ and $q = 400$, compute the cost of the single agent, the orchestrated team and the swarm, and the two cost ratios. Can any choice of $f$ make the orchestrated team cheaper than the single agent for these other values?
5. **(Concept)** For each task decide between a single agent and a multi-agent system using the criteria of Section 8.4, and name the pattern if you choose multi-agent. (a) Chasing a race condition whose cause depends on state written in three modules. (b) Summarising twelve independent reports and merging the summaries. (c) Two new features that both need to rewrite the same configuration module.
6. **(Computation)** Agents are correct with probability $p = 0.6$ and err independently. Compute the majority-vote accuracy for $n = 3$ and $n = 5$, and the accuracy for $n = 5$ under the correlation model of Worked Example 8.6 with $\rho = 0.4$.
7. **(Proof)** (a) Show that the three-agent majority accuracy $P_3 = 3p^2 - 2p^3$ satisfies $P_3 - p = p(2p-1)(1-p)$. (b) Conclude that $P_3 > p$ exactly when $1/2 < p < 1$. (c) Evaluate $P_3$ for $p = 0.4$.
8. **(Proof)** For the time model $T_n = c + (1-p)T_1 + pT_1/n$ with $T_1 > 0$ and $0 < p \le 1$: (a) prove that $T_n < T_1$ exactly when $c < pT_1(1 - 1/n)$; (b) deduce that no overhead-free team can finish faster than $(1-p)T_1$.
9. **(Derivation)** Derive $\sum_{t=1}^{T}(t-1) = T(T-1)/2$ and use it to compute the reading cost of a group chat with $b = 1500$ and $m = 300$ for $T = 10$ and $T = 20$ turns. Compare the 20-turn group chat with four private sub-chats of 5 turns each (same $b$ and $m$, summaries ignored).
10. **(Computation)** A conversation holds $H = 20000$ tokens. A specialist spends $w = 2000$ tokens per consultation; there are $k = 4$ consultations. Compare the tokens read by agent-as-tool (request $r = 600$) and by handoff of the full history, and the growth of the caller's context if each returned artefact has $a = 500$ tokens. If the specialist needs 4 facts and the caller includes each in the request with probability $0.95$, what is the chance that all four arrive, and how reliable must each inclusion be for at least $0.95$ overall?
11. **(Computation)** A task passes through $h = 4$ handoffs, each preserving a needed fact with probability $0.95$. What is the end-to-end survival probability? What is the largest chain length $h$ at that per-handoff reliability that still gives survival at least $0.9$? What per-handoff reliability does a chain of 4 need for survival at least $0.9$?
12. **(Computation)** Extend the ledger of Worked Example 8.9 with task G, a 6-hour task that starts after E. Find the critical path and the total work, the finishing time with one, two and three agents, and explain why two agents cannot finish in 13 hours.
13. **(Computation)** In a repository of $m = 30$ files each agent changes $k = 4$ files chosen uniformly at random. Find the probability that two agents collide, and that at least two of three agents collide. For $k = 4$ and two agents, find the smallest $m$ for which the collision probability is at most $0.10$.
14. **(Application)** You must migrate 40 independent services from one library to another. One agent needs 30 minutes per service plus a final 60-minute integration test that cannot be split. A team of 5 workers under an orchestrator needs 45 minutes of decomposition and integration overhead. Choose an orchestration pattern, a communication channel and the coordination infrastructure, compute the time of the team and its speedup, and list two failure risks with a mitigation each.
15. **(Concept)** Classify each incident under the lecture's failure groups (general: system design, inter-agent, verification; coordination: expectation, commitment, communication; behavioural: lack of diversity, hostile conflict resolution): (a) agent B assumed agent A had already created a database table; it had not. (b) An agent said it would write the tests, never did, and the others proceeded as if it had. (c) A reviewer agent approved a patch without running the test suite. (d) Ten brainstorming agents all proposed the same architecture. (e) Two agents with incompatible deployment targets repeatedly overwrote each other's configuration. (f) A handoff omitted the user's budget limit.
16. **(Proof)** (a) Prove that the number of unordered pairs from $n$ agents is $n(n-1)/2$. (b) Show that the swarm has more channels than the orchestrator exactly when $n > 3$. (c) For $n = 8$, find the largest number $k$ of peer links a hybrid can have before it has as many channels as the swarm.
17. **(Computation)** A DyLAN-style team has 9 agents and at most 4 rounds, one call per agent per round. Find the early-stop threshold of "two thirds agree", the worst-case number of calls, and the saving if the run stops after round 2. Would a round in which 5 agents agree stop the run?

### Solutions

> **Solution 8.1**
>
> (a) A model: one call, one answer. (b) A workflow: the order of the calls is fixed by code. (c) An agent: the model chooses its own steps in a loop with a tool. (d) A multi-agent system: several agents with a shared goal.
>
> The one to test against a baseline is (d), because it is the most complex rung and the lecture's rule is to start with a strong single-agent baseline and add agents only when a measured bottleneck justifies them. Compare it with one agent doing all three pull requests in sequence.

> **Solution 8.2**
>
> Sequential part: $(1-0.6)\cdot 90 = 36$ minutes. Parallel work: $0.6\cdot 90 = 54$ minutes.
>
> For $n = 3$: $T_3 = 6 + 36 + 54/3 = 6 + 36 + 18 = 60$ minutes, speedup $90/60 = 1.5$.
>
> For $n = 6$: $T_6 = 6 + 36 + 9 = 51$ minutes, speedup $90/51 \approx 1.76$. Doubling the team saved only 9 minutes.
>
> Ceiling without overhead: $1/(1-p) = 1/0.4 = 2.5$.
>
> Three agents beat one while $c < pT_1(1 - 1/3) = 54\cdot\tfrac23 = 36$ minutes. Check: with $c = 36$ the time is $36 + 36 + 18 = 90$, a tie.

> **Solution 8.3**
>
> Centralised: 8 channels. Decentralised: $8\cdot 7/2 = 28$. Hybrid: $8 + 3 = 11$. The ratio is $28/8 = 3.5$, which equals $(n-1)/2 = 7/2$.
>
> The ratio equals 10 when $(n-1)/2 = 10$, so $n = 21$. Check: $21\cdot 20/2 = 210$ channels against $21$, and $210/21 = 10$.

> **Solution 8.4**
>
> Single: $8000 + 5\cdot 2500 = 20500$.
>
> Orchestrated: $8000 + 5(0.25\cdot 8000 + 2500) + 5\cdot 1000 = 8000 + 5\cdot 4500 + 5000 = 35500$.
>
> Swarm: $5(8000 + 2500) + 5\cdot 4\cdot 400 = 52500 + 8000 = 60500$.
>
> Ratios: $35500/20500 \approx 1.73$ and $60500/20500 \approx 2.95$.
>
> Even with $f = 0$ (workers need none of the brief) the orchestrated cost is $8000 + 5\cdot 2500 + 5000 = 25500 > 20500$. So no choice of $f$ makes the team cheaper here: the orchestrator's own read of the brief and the delegation messages already exceed the single agent's cost. Focused context cannot pay for itself in tokens in this example; it can only be justified by time or quality.

> **Solution 8.5**
>
> (a) Single agent. The steps depend on one another and on a shared state in three modules, which is the left column of the rule; a second agent would mostly disturb the first.
>
> (b) Multi-agent, with the independent or centralised pattern. The reports are independent, so the subtasks need little synchronisation and each agent can hold a focused context; an aggregator (or orchestrator) merges the summaries.
>
> (c) Single agent. The two features both touch one module, so the work is tightly coupled to shared state. This is the kind of task on which the CooperBench result favours a single agent over two coordinating ones.

> **Solution 8.6**
>
> $n = 3$: $3(0.6)^2 - 2(0.6)^3 = 3(0.36) - 2(0.216) = 1.08 - 0.432 = 0.648$.
>
> $n = 5$: the majority needs at least 3 correct. $\binom53(0.6)^3(0.4)^2 = 10\cdot 0.216\cdot 0.16 = 0.3456$; $\binom54(0.6)^4(0.4) = 5\cdot 0.1296\cdot 0.4 = 0.2592$; $(0.6)^5 = 0.07776$. Sum: $0.68256$.
>
> Correlated, $\rho = 0.4$: $0.4(0.6) + 0.6(0.68256) = 0.24 + 0.409536 = 0.649536$, less than the independent $0.68256$ and barely above the three-agent figure $0.648$. Five correlated agents are not much better than three independent ones.

> **Solution 8.7**
>
> (a) $P_3 - p = 3p^2 - 2p^3 - p = -p(2p^2 - 3p + 1)$. Factor $2p^2 - 3p + 1 = (2p-1)(p-1)$ (check: $2p^2 - 2p - p + 1$). Hence $P_3 - p = -p(2p-1)(p-1) = p(2p-1)(1-p)$.
>
> (b) For $0 < p < 1$ both $p$ and $1-p$ are positive, so the sign of $P_3 - p$ is the sign of $2p - 1$: positive exactly when $p > 1/2$. At $p = 1/2$ and at the endpoints $0$ and $1$ the two are equal.
>
> (c) $P_3 = 3(0.16) - 2(0.064) = 0.48 - 0.128 = 0.352 < 0.4$. Voting makes a worse-than-chance agent worse.

> **Solution 8.8**
>
> (a) $T_n < T_1$ means $c + (1-p)T_1 + pT_1/n < T_1$. Subtract $(1-p)T_1$ from both sides: $c + pT_1/n < T_1 - (1-p)T_1 = pT_1$. Subtract $pT_1/n$: $c < pT_1 - pT_1/n = pT_1(1 - 1/n)$. Every step is reversible, so the two statements are equivalent. Check with Worked Example 8.1: $0.75\cdot 120\cdot 0.75 = 67.5$.
>
> (b) With $c = 0$, $T_n = (1-p)T_1 + pT_1/n > (1-p)T_1$ because $pT_1/n > 0$. So $T_n$ stays above $(1-p)T_1$ for every $n$, and it can only approach that value as $n$ grows.

> **Solution 8.9**
>
> Write the sum twice, once forwards and once backwards: $0 + 1 + \dots + (T-1)$ and $(T-1) + \dots + 1 + 0$. Adding termwise gives $T$ copies of $T-1$, so twice the sum is $T(T-1)$ and the sum is $T(T-1)/2$.
>
> Then $R(T) = Tb + mT(T-1)/2$. For $T = 10$: $10\cdot 1500 + 300\cdot 45 = 15000 + 13500 = 28500$. For $T = 20$: $30000 + 300\cdot 190 = 30000 + 57000 = 87000$. Doubling the turns multiplied the cost by about $3.05$.
>
> Four sub-chats of 5 turns: each costs $5\cdot 1500 + 300\cdot 10 = 7500 + 3000 = 10500$, so $42000$ in all. The saving over the 20-turn group chat is $87000 - 42000 = 45000$ tokens, about 51.7 percent.

> **Solution 8.10**
>
> Agent-as-tool: each consultation reads $600 + 2000 = 2600$ tokens; four cost $10400$. The caller's context grows by $4\cdot 500 = 2000$ tokens.
>
> Handoff of the full history: each consultation reads $20000 + 2000 = 22000$; four cost $88000$. The ratio is $88000/10400 \approx 8.46$.
>
> All four facts arrive with probability $0.95^4 = 0.81450625 \approx 0.8145$. For overall reliability at least $0.95$ we need $x^4 \ge 0.95$, so $x \ge 0.95^{1/4} \approx 0.9873$: each fact must be included about 98.7 percent of the time.

> **Solution 8.11**
>
> Survival: $0.95^4 = 0.81450625 \approx 0.815$.
>
> For survival at least $0.9$ at reliability $0.95$: $0.95^h \ge 0.9$ means $h \le \ln 0.9/\ln 0.95 \approx 2.054$, so at most $h = 2$ handoffs (check: $0.95^2 = 0.9025$, $0.95^3 = 0.857$).
>
> For a chain of 4: $x^4 \ge 0.9$ gives $x \ge 0.9^{1/4} \approx 0.974$. Each handoff must preserve a needed fact at least 97.4 percent of the time, i.e. lose at most about 2.6 percent.

> **Solution 8.12**
>
> Earliest finishes: A 3, B 7, C 8, E 5, D 9, F 12, and G $= 5 + 6 = 11$. The critical path is still A, B, D, F with length 12 (G ends at 11). Total work: $19 + 6 = 25$ hours, so one agent needs 25 hours.
>
> Three agents: A (0 to 3) on agent 1; then B (3 to 7) on agent 1, C (3 to 8) on agent 2 and E (3 to 5) on agent 3; G (5 to 11) on agent 3; D (7 to 9) on agent 1; F (9 to 12) on agent 1. Finishing time 12, equal to the critical path, so this is optimal.
>
> Two agents: only A is available during the first 3 hours, so one agent idles for 3 hours. The total work available after hour 3 is $25 - 3 = 22$ hours shared by two agents, so the finishing time is at least $3 + 22/2 = 14$ hours. In particular 13 hours is impossible. Fourteen is achievable: agent 2 does A (0 to 3), C (3 to 8) and G (8 to 14); agent 1 does E (3 to 5), B (5 to 9), D (9 to 11) and F (11 to 14).
>
> The finishing times for one, two and three agents are 25, 14 and 12 hours.

> **Solution 8.13**
>
> $\binom{30}{4} = 27405$, $\binom{26}{4} = 14950$, $\binom{22}{4} = 7315$.
>
> Two agents: $P(\text{disjoint}) = 14950/27405 \approx 0.5455$, so a collision has probability $\approx 0.4545$.
>
> Three agents: $P(\text{all disjoint}) = \frac{14950}{27405}\cdot\frac{7315}{27405} \approx 0.5455\cdot 0.2669 \approx 0.1456$, so at least two collide with probability $\approx 0.8544$.
>
> For two agents the collision probability is $1 - \binom{m-4}{4}/\binom{m}{4}$. Evaluating it for increasing $m$ shows it first drops to at most $0.10$ at $m = 156$ (about $0.0996$); at $m = 155$ it is just above $0.10$. Roughly, the collision probability is about $k^2/m$, so avoiding collisions by spreading across files needs a repository many times larger than the changes.

> **Solution 8.14**
>
> One agent: $40\cdot 30 + 60 = 1260$ minutes. The splittable work is $40\cdot 30 = 1200$ minutes and the sequential part is the 60-minute integration test.
>
> Pattern: centralised (orchestrator-workers). The services are independent, so there is no need for workers to talk to each other and a swarm's channels would be wasted. Channel: agent-as-tool or a handoff-free task dispatch, since the orchestrator should integrate results and own the final report; workers need a bounded request (service name, old and new library, test command). Infrastructure: a task ledger listing the 40 services with status (a table or the issue tracker), and worktree isolation with one branch per service, merged by the orchestrator, so that edits cannot collide.
>
> Time with 5 workers: $T_5 = 45 + 60 + 1200/5 = 45 + 60 + 240 = 345$ minutes. Speedup $1260/345 \approx 3.65$. (The ceiling with this sequential part is $1260/60 = 21$ and with overhead the team is faster whenever $45 < 1200(1 - 1/5) = 960$ minutes.)
>
> Risks: (1) a worker's migration passes its own tests but breaks a service that depends on it. Mitigation: a strong regression suite run in the integration step, as the lecture's lessons recommend. (2) The orchestrator drops a needed instruction when it writes the bounded request. Mitigation: a fixed request template checked in code, and a ledger entry per service recording the request sent.

> **Solution 8.15**
>
> (a) Expectation failure (coordination). (b) Commitment failure (coordination). (c) Verification failure (general). (d) Lack of diversity (behavioural). (e) Hostile conflict resolution caused by incompatible goals (behavioural). (f) Communication failure (coordination); it can also be read as an inter-agent failure in the general group. Classifying real incidents is often ambiguous, so a good answer states which reading it takes and why.

> **Solution 8.16**
>
> (a) Choose a first agent in $n$ ways and a second in $n - 1$ ways: $n(n-1)$ ordered pairs. Each unordered pair $\{a, b\}$ appears twice, as $(a, b)$ and $(b, a)$, so the number of unordered pairs is $n(n-1)/2$.
>
> (b) The swarm has more channels than the orchestrator when $n(n-1)/2 > n$. Dividing by $n > 0$: $(n-1)/2 > 1$, that is $n > 3$. At $n = 3$ both have 3 channels.
>
> (c) For $n = 8$ the swarm has 28 channels and the hybrid has $8 + k$. They are equal at $k = 20$, so the hybrid has fewer channels than the swarm for $k \le 19$: the largest $k$ before it matches the swarm is $19$. In general $n + k = n(n-1)/2$ gives $k = n(n-3)/2$, which is $8\cdot 5/2 = 20$.

> **Solution 8.17**
>
> The threshold is $\lceil 2\cdot 9/3\rceil = 6$ agents. The worst case is $9\cdot 4 = 36$ calls. Stopping after round 2 uses $9\cdot 2 = 18$ calls, a saving of $18$ calls, or 50 percent. A round in which 5 agents agree does not reach the threshold of 6, so the run continues.

## 8.16 Summary

Multi-agent systems are an engineering option with a price, not an upgrade. The lecture's central discipline is to begin with a strong single-agent baseline and add agents only when parallel work, specialisation, focused context or separate review addresses a bottleneck you have measured, and when the benefit exceeds the coordination cost.

Every design decision falls under one of three headings. Orchestration decides the shape: independent, centralised, decentralised or hybrid, with dynamic teams as a refinement. Communication decides how information moves: a conversation thread, a handoff or agent-as-tool call, a message board, or the A2A protocol across systems. Coordination decides how interdependent work stays consistent: a task ledger, shared memory and worktree isolation, used through role division, resource division and negotiation. Failures follow the same split: system design, inter-agent and verification failures in general; expectation, commitment and communication failures in coordination; and lack of diversity and hostile conflict resolution in behaviour.

What to remember:

- Speedup is limited by the sequential fraction, $S(n) = 1/((1-p) + p/n)$, and overhead can make the team slower than one agent.
- Tokens grow in the order single, orchestrated, swarm; channels grow linearly for an orchestrator and quadratically, $n(n-1)/2$, for a swarm.
- A shared thread costs quadratic reading in the number of turns, $Tb + mT(T-1)/2$.
- Handoff transfers control and context; agent-as-tool keeps control with the caller and sends only a bounded request.
- A task ledger exposes the critical path, and worktree isolation turns silent collisions into visible merges.
- Agreement among similar agents is weak evidence; chains of handoffs multiply their loss rates.
- Coordination failures such as expectation and commitment explain why two agents can do worse than one on tightly coupled work.

## Sources

- Stanford CS329Z, Engineering AI Agents, Lecture 8, "Multi-Agent Systems" (Diyi Yang, Michael Ryan, John Yang). Course site: https://cs329z.stanford.edu/
- CS329Z course schedule, readings and deadlines, week 5 (Multi-Agent Systems): readings Wu et al., "AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation" (COLM, 2024); Cemri et al., "Why Do Multi-Agent LLM Systems Fail?" (NeurIPS Datasets and Benchmarks, 2025); Kim et al., "Towards a Science of Scaling Agent Systems" (arXiv, 2025).
- Works cited by the lecture slides and discussed at the depth of those slides: Liu et al. (2023), DyLAN; Hong et al. (2024), MetaGPT; Fourney et al. (2024), Magentic-One; Zhang et al. (2025), G-Memory; Khatua et al. (2026), CooperBench; Zou (2026), patterns and problems in emerging multi-agent systems; Carlini (2026), Anthropic engineering report on building a C compiler with a swarm of agents; the Google Agent2Agent protocol; the OpenAI Agents SDK; OpenAI Symphony; Anthropic, "Building effective agents" (diagram inspiration). The figures and tables of these works are images in the slides and are not reproduced.
- Author-created illustrations (marked "Beyond the course" in the text): the Amdahl-style time model with overhead, the token cost model, the channel counts and orchestrator bottleneck, the voting and correlation model, the group-chat reading cost, the handoff and agent-as-tool cost and fact-inclusion model, the dependency-graph ledger example, the file-collision model and the handoff survival model. The A2A trace and the note on MetaGPT's structured documents are general background beyond the slide text.
- The exercises are original; none is adapted from a course problem set.
