## 16.1 What exactly is a coding agent?

Suppose you give a language model a bug report from a real open-source project and ask it to fix the bug. The model can write text, but a bug fix is not text: it is a change to files in a repository that a test suite will accept or reject. Between the model and that test suite there has to be machinery that lets the model look at the code, run commands, read the results, edit files and decide when it is finished. That machinery is the subject of this chapter, and the lecture behind it (CS329Z, "Coding & Software Agents", by Diyi Yang, Michael Ryan and John Yang) says plainly why it matters: how well a model does depends heavily on how the model touches the environment.

The lecture opens by noting that "coding agent" has become a marketing label. It lists OpenHands, Claude Code, Codex, Cursor, Devin, Factory, Muse Code, Antigravity, GitHub Copilot and xAI Grok Code as products that all sit under it. To study such systems we need a definition narrow enough to analyse.

### The definition: ReAct with a terminal

Chapter 6 introduced ReAct, the pattern in which a model alternates between reasoning, acting on an environment, and reading what the environment returns. The lecture's formal definition is one sentence: a **coding agent** is a particular instance of a ReAct setup in which the **environment is a terminal** and the **action space is bash code**. The tasks such an agent is judged on are tasks that can be performed in a terminal: fixing a GitHub issue, or writing a whole codebase from scratch (the lecture's word for the latter is "vibecoding").

Notation, introduced once and used throughout:

- $s_t$ is the **state of the environment** after $t$ actions: the files on disk, the working directory, installed packages, running processes.
- $a_t$ is the **action** at step $t$: one piece of bash text that the model emits.
- $o_t$ is the **observation** at step $t$: what the agent is shown after the action ran, typically standard output and standard error.
- $h_t$ is the **history** the model sees when it chooses its next action.
- $\pi$ is the **policy**: the language model, read as a function from a history to an action.

The loop the lecture describes, "write code, receive the standard output from running it, the code may also change the environment state, repeat", is then:

$$
\begin{aligned}
a_t &= \pi(h_{t-1}),\\
(s_t,\, o_t) &= \mathrm{Run}(s_{t-1},\, a_t),\\
h_t &= h_{t-1} \,\oplus\, (a_t,\, o_t).
\end{aligned}
$$

The starting history $h_0$ is the task statement (for example the text of the issue), and $s_0$ is the starting environment. Here $\mathrm{Run}$ stands for "execute this bash text against the current state and report what happened", and $\oplus$ means "append to the end". The run stops when the agent declares it is done or a limit is hit. The final state $s_T$ is what gets graded.

Two things in this loop are easy to miss. First, actions change the state, so the environment is not a fixed question being answered but a world that the agent is modifying; a deleted file stays deleted. Second, the history grows by one action and one observation per step. Chapter 6's lesson on context management now has a concrete price: every observation the agent causes is paid for in context tokens on every later step.

<!-- visual:f16-1 -->

Figure 16.1 draws the loop with the two places where a designer can intervene. Look at the arrows between the model and the terminal: the action does not have to be passed to the shell unchanged, and the output does not have to be shown to the model unchanged. Section 16.5 shows that this freedom is where much of the performance comes from.

> **Key idea: a coding agent is a loop, not a model**
>
> The model chooses the next bash command; the environment executes it and returns an observation; the pair is appended to the history; repeat. Everything else in this chapter is a decision about one of these steps: what the model sees, which actions are allowed, how the history is kept, and when the loop ends.

### A first trajectory

Here is a short trajectory of the kind the loop produces. The project is hypothetical (author-built, to make the notation concrete) and the issue says that `parse_price("1,250.50")` raises an error.

| Step $t$ | Action $a_t$ | Observation $o_t$ (shortened) |
|---|---|---|
| 1 | `grep -rn "def parse_price" src/` | `src/money.py:14:def parse_price(text):` |
| 2 | `sed -n 10,30p src/money.py` | the function body, which calls `float(text)` directly |
| 3 | `python -c "from money import parse_price; parse_price('1,250.50')"` | `ValueError: could not convert string to float: '1,250.50'` |
| 4 | edit the function to remove commas before conversion | `ok` |
| 5 | `pytest tests/test_money.py` | `3 passed` |

Five steps, five observations, and the final state is a repository with one changed function. Three of the five actions only looked at the world (steps 1, 2, 3 reproduced the failure); one changed it; one checked it. That ratio, a lot of looking for a little changing, is typical of real software work and is the reason context cost dominates. Step 3 also shows what the lecture calls the interactivity of coding: the agent reproduced the bug before touching anything, as a human would.

## 16.2 Machines that code: a short history

The lecture gives ten minutes to what it calls "AI coding before it was called AI coding". The point of the history is that each era brought its own idea of what it means for a program to be correct, and that idea decided how the machine was evaluated.

| Era | Idea | What counted as correct |
|---|---|---|
| 1950s | Compilers: a program in a high-level language is translated into assembly, "automatic programming" in the vocabulary of the time | The translation preserves meaning, by construction |
| 1960s | Program synthesis, a subfield of programming languages: generate a program from a specification | The program meets the specification |
| Inductive synthesis | "Programming from examples": given input/output pairs, search a space of programs for one that fits | The program reproduces the examples |
| 1980s | Deductive synthesis: start from a formal specification (constraints, invariants) and derive the program by proofs or correctness-preserving rewrites | Correct by construction |
| 2010s | Natural language as the specification; programming languages and natural languages are not so different; models trained to behave like programs (program induction) and to write them (program synthesis) | Similarity to a reference program |
| 2018-2020 | Components of early language models carried over to code: code2vec (2018), NL2Bash (2018), CodeBERT (2020), CodeBLEU (2020) | Text similarity, with CodeBLEU adjusted for code semantics |

Read the last column from top to bottom. The early systems had a precise notion of correctness (a proof, or a fit to examples) because their input was precise. Once the specification became a sentence in English, that precision was lost, and evaluation fell back on the one tool NLP already had: comparing the output text with a reference text. The lecture's next move is to show why that fallback is wrong for code.

> **Beyond the course: why the 1980s idea did not disappear**
>
> Deductive synthesis is still the cleanest picture of "correct by construction", and the gap between it and what we do now is the central tension of this chapter. Coding agents give up proofs and accept evidence from tests, which is cheaper but weaker. Section 16.4 returns to what a passing test suite does and does not tell you.

## 16.3 Three observations that changed how code is evaluated

The lecture presents the move from similarity scoring to modern coding evaluation as "a rapid sequence of observations". Each observation fixes a flaw in how the previous generation of benchmarks treated code.

### Observation 1: code similarity does not matter

**The problem.** If a model writes a program and we compare it with a reference by text overlap, we reward programs that look like the reference, not programs that work. Two programs can look very different and do the same thing, and two programs can look almost identical and behave differently.

**Definition (execution-based evaluation).** Run the generated program on test inputs and compare its behaviour with the expected behaviour. The lecture credits HumanEval with introducing execution as a core evaluation principle: its 164 original programming problems, each a standalone Python function written from a docstring, are checked by unit tests rather than by similarity. The problems are described as easy-to-medium technical interview questions.

To see the flaw concretely, take a simple similarity measure, the **Jaccard similarity** of the sets of word-like tokens in two programs:

$$
J(P, Q) = \frac{|T(P) \cap T(Q)|}{|T(P) \cup T(Q)|},
$$

where $T(P)$ is the set of distinct tokens in program $P$ (here: every maximal run of letters, digits and underscores), $\cap$ is intersection and $\cup$ is union. $J$ equals 1 when the token sets are identical and 0 when they share nothing. This is cruder than CodeBLEU, but the argument does not depend on the details: any measure of text overlap has the same blind spot.

> **Worked example 16.1: similarity ranks the wrong program first**
>
> The task: write `total(xs)` that returns the sum of a list. The reference is `A`. Two candidates are `B` and `C`.
>
> - `A`: `def total(xs): return sum(xs)`
> - `B`: `def total(xs): t = 0; for x in xs: t += x; return t`
> - `C`: `def total(xs): return sum(xs[1:])`
>
> Token sets: $T(A) = \{\text{def, total, xs, return, sum}\}$, 5 tokens. $T(B) = \{\text{def, total, xs, t, 0, for, x, in, return}\}$, 9 tokens. $T(C) = \{\text{def, total, xs, return, sum, 1}\}$, 6 tokens.
>
> $A$ and $B$ share $\{\text{def, total, xs, return}\}$: 4 tokens. The union has $5 + 9 - 4 = 10$ tokens, so $J(A, B) = 4/10 = 0.4$.
>
> $A$ and $C$ share all 5 tokens of $A$. The union is the 6 tokens of $C$, so $J(A, C) = 5/6 \approx 0.833$.
>
> The similarity score prefers $C$ by a wide margin. Now run two unit tests: `total([1, 2, 3]) == 6` and `total([]) == 0`. Candidate $B$ passes both. Candidate $C$ returns 5 on the first test (it drops the first element), so it fails. Execution reverses the ranking: the program that looks least like the reference is correct, and the one that looks most like it is wrong.

The lecture adds one more reason that similarity is the wrong target: given the same task, coding agents do not consistently write the same solution. There is no single reference to be close to.

### Observation 2: coding is interactive

**The problem.** HumanEval, APPS and MBPP are function-completion tasks: one prompt in, one program out. Humans do not write software like that. In the lecture's words, people write, execute and revise, relying on constant execution feedback to correct errors, resolve ambiguities and decompose tasks. A one-shot benchmark also lets an early mistake propagate, and disconnects the generated code from the environment where it will run.

**The idea.** Apply the ReAct paradigm: give the model a terminal in which to refine its answer. InterCode, the framework the lecture cites for this step, presents interactive coding as a standard reinforcement-learning environment with **code as actions** and **execution feedback as observations**. The lecture reports the result as a clean one: models perform better on all tasks when they are given the chance to write and debug through the terminal.

A small model shows why. Suppose a model's single attempt is correct with probability $q$, and suppose that when it is wrong, an execution error message lets it fix the mistake on each later attempt with the same probability $f$, until it succeeds (once correct, it stays correct). After $k$ attempts, the probability that it has produced a correct answer at least once is

$$
1 - (1-q)\,(1-f)^{k-1}.
$$

The reasoning: the answer is wrong after $k$ attempts only if the first attempt failed (probability $1-q$) and each of the $k-1$ later repairs failed (probability $1-f$ each), and we multiply because we assume the repair attempts are independent.

> **Worked example 16.2: what feedback is worth**
>
> Take $q = 0.30$ and $f = 0.40$. With no feedback loop ($k = 1$) the success probability is $1 - 0.70 = 0.30$. With three attempts, $k = 3$, it is $1 - 0.70 \times 0.60^2 = 1 - 0.70 \times 0.36 = 1 - 0.252 = 0.748$.
>
> Giving the model a terminal and three tries lifts success from 30% to 74.8%, in this toy. The numbers are invented; the structure is not. The gain comes entirely from the observation $o_t$ carrying information about what was wrong.

The model's assumptions are generous, and the chapter will break them in Section 16.5: errors are not independent, and a wrong step sitting in the history can make the next step worse instead of better.

### Observation 3: real software tasks are much harder

HumanEval, the lecture jokes, reflects the interview stage of real-world coding. Real software work looks different. A real codebase has a large API of features, a complex dependency graph, extensive documentation, and many maintainers and users. The challenges the lecture lists are: very long context, identifying where the bug is and which areas to edit, understanding relationships between functions, following the code's structure and style, and the fact that different solutions have different implications.

Open-source development already records this work in a convenient form: a user opens an **issue** describing a problem, and a maintainer later merges a **pull request** (PR) that fixes it. The lecture's question is: could we turn issue and PR pairs into coding tasks? That is SWE-bench, and the lecture's one-line verdict on the first results is "models really struggle at this task".

The lecture closes the evaluation half with a two-line summary of the shift:

- **2020.** Models generate a program directly from a natural-language prompt, and are evaluated on semantic similarity between outputs and references.
- **2024.** Models write and develop their solutions inside a terminal environment, and are evaluated on whether their outputs pass a set of hidden unit tests.

Figure 16.2 places the benchmarks and agents the lecture names on one timeline, which also makes the lecture's later claim visible: evaluation and agent design moved together.

<!-- visual:f16-2 -->

## 16.4 SWE-bench and the 4-tuple

### Construction

SWE-bench is built from real GitHub issue and PR pairs. The lecture gives these facts about the training side of the benchmark: its training set, SWE-bench-train, covers 37 repositories and 19,000 issue and PR pairs. The first baselines were retrieval-based: given an issue, a sparse retriever picks the files that look relevant, and the model is asked to modify the selected files. The baselines included CodeLlama-Python (7B and 13B) and SWE-Llama, a Llama 2 model fine-tuned on code and Python, with LoRA fine-tuning, sequences up to 30,000 tokens, and FlashAttention with multi-GPU sequence processing.

The evaluation test is the part that matters most for the design of agents. The model's output is a patch applied to the repository, and the patch is scored by running tests that the model never saw. Chapter 14 refers to the two groups of tests involved: tests that fail before the real fix and pass after it (usually called fail-to-pass), and tests that pass before and must still pass after (pass-to-pass). Those names and their exact use come from the SWE-bench paper, which is the assigned reading for the guest lecture, not from the slides retained for this chapter, so treat this paragraph as background.

### The 4-tuple applied

Chapter 13 introduced the evaluation 4-tuple that the course schedule describes: **request, environment, stopping criteria, scorer**. The schedule says the Chapter 16 lecture covers "SWE-bench and the 4-tuple framework in practice". The lecture slides do not themselves fill in the tuple for SWE-bench, so the table below is this book's reading, built from the lecture's description of the task.

| 4-tuple part | In SWE-bench-style evaluation | What a designer must decide |
|---|---|---|
| Request | The text of the issue | Is the issue given verbatim? Are hints added? Is the test file named? |
| Environment | The repository at the commit just before the real fix, in a container with its dependencies | Which tools, which network access, how the repository state is reset between runs |
| Stopping criteria | The agent submits, or a limit on steps, tokens, time or money is reached | The cap itself; what happens to a run that reaches it |
| Scorer | Hidden unit tests run on the final repository state | Which tests count, and whether a patch must also keep old tests passing |

The slides call these tests "hidden", and that word carries a design decision. If the agent could read the tests that grade it, it could fit them. So the scorer is kept out of the environment.

> **Worked example 16.3: scoring one instance**
>
> A hypothetical instance has two tests that must flip from failing to passing, $F_1$ and $F_2$, and five tests that must keep passing, $P_1, \dots, P_5$. Define the instance as **resolved** when all seven tests pass on the patched repository.
>
> - Patch X: $F_1$ and $F_2$ pass; $P_1$ to $P_4$ pass; $P_5$ fails. Seven tests are required, six pass. **Not resolved**: the patch fixed the bug and broke something else.
> - Patch Y: $F_1$ passes, $F_2$ fails; all of $P_1, \dots, P_5$ pass. **Not resolved**: only half of the bug is fixed.
> - Patch Z: all seven pass. **Resolved**.
>
> On a benchmark of $N$ instances the headline number is $\text{resolved rate} = (\text{number resolved})/N$. If 150 of 500 instances are resolved, the rate is $150/500 = 0.30$.

### What a passing score does not tell you

A resolved instance means the hidden tests agree with the patch. It does not mean the patch is what a maintainer would merge, nor that it is the minimal change, nor that it is safe. Two failure directions matter, and Chapter 14 treated them in general: a grader that accepts a wrong patch inflates the score, and a grader that rejects a right-but-unexpected patch deflates it. Chapter 14's lecture example for the first direction is exactly this benchmark: a patch can pass the target tests while failing tests that were not registered. The score is evidence, and its strength is limited by what the tests cover.

### Stopping criteria change the number

Of the four parts, stopping criteria is the one most often left implicit. The next example shows why it deserves a place of its own in the tuple.

Imagine a benchmark of 100 tasks, and an agent whose behaviour on them is summarised by the number of steps it needs to produce a resolving patch (author-built numbers for illustration). Each task is placed in a bin by the step count it needs, rounded up to the bin's top value:

| Steps needed (bin top) | 10 | 20 | 30 | 50 | 75 | 100 | Never |
|---|---|---|---|---|---|---|---|
| Tasks | 12 | 18 | 20 | 15 | 8 | 4 | 23 |

If the harness allows at most $c$ steps, a task is resolved exactly when its bin top is at most $c$. A task that is resolved uses its bin-top number of steps; a task that is not resolved runs until the cap and uses $c$ steps.

> **Worked example 16.4: the same agent under six caps**
>
> Let each step cost \$0.04. For cap $c = 30$: resolved tasks are $12 + 18 + 20 = 50$, so the resolved rate is 50%. Steps used by resolved tasks: $12 \times 10 + 18 \times 20 + 20 \times 30 = 120 + 360 + 600 = 1080$. Unresolved tasks: $100 - 50 = 50$, each using 30 steps: $1500$. Total steps $= 2580$, total cost $= 2580 \times 0.04 = \$103.20$, and the cost per resolved task is $103.20 / 50 = \$2.064$.
>
> The same calculation for every cap:
>
> | Cap $c$ | Resolved | Total steps | Total cost | Cost per resolved |
> |---|---|---|---|---|
> | 10 | 12 | 1000 | \$40.00 | \$3.333 |
> | 20 | 30 | 1880 | \$75.20 | \$2.507 |
> | 30 | 50 | 2580 | \$103.20 | \$2.064 |
> | 50 | 65 | 3580 | \$143.20 | \$2.203 |
> | 75 | 73 | 4455 | \$178.20 | \$2.441 |
> | 100 | 77 | 5130 | \$205.20 | \$2.665 |
>
> Raising the cap from 30 to 100 steps buys 27 more resolved tasks, but the cost per resolved task rises from \$2.064 to \$2.665. The cheapest cost per resolved task in this toy is at $c = 30$; the highest resolved rate is at $c = 100$. Neither number is "the" score of the agent: the cap is part of the benchmark.

The experiment below lets you choose the cap and the cost per step.

<!-- visual:i16-2 -->

The moral for reading leaderboards is the one Chapter 13 drew in general: two systems reported with different step, time or cost limits are not measured on the same task.

## 16.5 The agent-computer interface

### Why the plain terminal fails

With SWE-bench defined, the obvious experiment is the simplest one. The lecture asks: why can't we just plug GPT-4 into the terminal? The simplest design is two lines. The model gives a bash action, and the standard output is handed back. The lecture's answer is that models struggle to make sense of raw terminal output. Humans build software with bash, VSCode and vim, and models cannot use them the way humans do. The lecture gives the reason in a short list of differences between language models and human software users:

- Models take discrete steps in the environment.
- They are sensitive to noisy input.
- They cannot rely on graphical interfaces or visual information.
- But they could benefit from many of the features that humans benefit from.

The last line is the design brief. A human gets a file viewer, a code editor with syntax highlighting, a search box and an error underline for free. A model gets whatever the harness builds.

### SWE-agent: the loop applied, and the interface designed

SWE-agent (Yang et al., 2024) takes the ReAct loop for coding from InterCode and applies it to SWE-bench. Its contribution is the design of what sits between the model and the shell. The lecture states that "Agent Computer Interface", "harness", "scaffold" and "agent" all refer to the same thing: an interface that facilitates how language models interact with a terminal environment.

In terms of the loop of Section 16.1, an agent-computer interface (ACI) is a pair of maps that the designer controls:

$$
a_t^{\text{shell}} = \phi_{\text{act}}(a_t), \qquad o_t = \phi_{\text{obs}}(\text{raw output}_t, h_{t-1}),
$$

where $\phi_{\text{act}}$ turns what the model wrote into what the machine runs, possibly rejecting or rewriting it, and $\phi_{\text{obs}}$ turns what the machine printed into what the model sees, possibly shortening, reformatting or hiding it. In the loop of Section 16.1 this means that $\mathrm{Run}$ is applied to $a_t^{\text{shell}}$ rather than to $a_t$, and the $o_t$ appended to the history is the processed observation, not the raw output. With both maps equal to the identity we recover the plain loop. This split into $\phi_{\text{act}}$ and $\phi_{\text{obs}}$ is the author's notation for describing the lecture's point; the lecture presents the idea in words and a figure.

The SWE-agent paper (the assigned reading) gives the concrete tools it built. As I read it, they include a file viewer that shows a window of the file rather than all of it, a search tool that returns compact results, and an edit command that checks the edit before accepting it. Those details are from the paper, not the retained slides, so treat them as outside the course material and check the paper before relying on them.

### Cascading failures and context management

The lecture's most useful diagnostic is why vanilla InterCode (model gives bash, gets stdout) did not just work. It says that strong models (it names Claude 3 Opus and GPT-4 Turbo) often show **cascading failures**: one bad step makes later steps worse, and the agent never recovers. The early intervention was **context management**, and the observation was that removing errant actions from the history seemed to help.

A two-state model makes the mechanism precise. This is an author-built model, not from the lecture.

**States.** At each step the agent is either *clean* (the history contains no unrepaired mistake) or *dirty* (the history contains a mistake the agent has not corrected).

**Transitions.** From clean, the next step introduces a mistake with probability $p$ and stays clean with probability $1 - p$. From dirty, the agent repairs the situation with probability $r$ and stays dirty with probability $1 - r$. The number $r$ is the **recovery probability**, and it depends on the harness: if the errant action and its confusing output stay in the history, $r$ is lower than if the harness removes them.

Let $c_n$ be the probability of being clean after $n$ steps, starting clean ($c_0 = 1$). Then

$$
c_{n} = (1 - p)\, c_{n-1} + r\,(1 - c_{n-1}) = r + (1 - p - r)\, c_{n-1}.
$$

The first expression adds the two ways of being clean: you were clean and did not slip, or you were dirty and recovered. The second uses $1 - c_{n-1}$ for the dirty probability and collects terms. Write $\lambda = 1 - p - r$ and $s = r/(p + r)$. The number $s$ is the fixed point of the recursion: it satisfies $s = r + \lambda s$, because $r + \lambda s = r + \frac{r(1-p-r)}{p+r} = \frac{r(p+r) + r(1-p-r)}{p+r} = \frac{r}{p+r}$. Subtracting the fixed-point equation from the recursion gives $c_n - s = \lambda\,(c_{n-1} - s)$, and therefore

$$
c_n = s + (1 - s)\,\lambda^n, \qquad s = \frac{r}{p + r},\quad \lambda = 1 - p - r.
$$

So the long-run clean probability depends only on the ratio of recovery to slip, and how fast you get there is set by $\lambda$. (Since $0 < p + r \le 2$ in the cases of interest, $-1 \le \lambda < 1$ and $\lambda^n \to 0$ except in the degenerate case $p = r = 1$.) A way to read $\lambda$: it is the probability of being clean next step given clean now, $1 - p$, minus the probability of being clean next step given dirty now, $r$. It measures how much today's state tells you about tomorrow's; $\lambda = 0$ means nothing.

> **Worked example 16.5: keeping versus pruning errant actions**
>
> Take a slip probability $p = 0.10$ per step and a task of $n = 10$ steps.
>
> Harness K keeps errant actions in the history, and the agent recovers with probability $r = 0.30$ per step. Then $\lambda = 1 - 0.10 - 0.30 = 0.60$, $s = 0.30/0.40 = 0.75$, and $c_{10} = 0.75 + 0.25 \times 0.6^{10} = 0.75 + 0.25 \times 0.0060466 = 0.75151$.
>
> Harness P removes errant actions from the history, and recovery rises to $r = 0.90$. Then $\lambda = 0$, $s = 0.90/1.00 = 0.90$, and $c_{10} = 0.90$ exactly: every step is an independent 90% chance of being clean.
>
> Check by direct iteration for K: $c_1 = 0.9$, $c_2 = 0.9 \times 0.9 + 0.1 \times 0.3 = 0.84$, $c_3 = 0.84 \times 0.9 + 0.16 \times 0.3 = 0.804$, and the sequence settles toward 0.75. Pruning the errant actions improves the end-of-task clean probability from 75.2% to 90.0% in this toy.
>
> For five steps the same calculation gives $c_5 = 0.75 + 0.25 \times 0.6^5 = 0.76944$ for K, against 0.90 for P: the gap is already open after five steps.

The lab below varies $p$, $r$ and $n$ for two harnesses at once. Look for the case $p + r = 1$, where $\lambda = 0$ and the history has no memory, and for the case $p + r > 1$, where $\lambda$ is negative and $c_n$ oscillates around $s$.

<!-- visual:i16-1 -->

The model is deliberately crude. Real recovery depends on how much confusing text is in view, the mistakes are of different sizes, and the agent can be dirty in several ways at once. What the model does capture is the lecture's finding: harness choices that look like mere formatting change the odds of finishing a long task.

### Ablating the harness

The lecture makes two further points about SWE-agent. The performance gains from the interface echo the boost InterCode showed for models. And because the harness is code, you can **ablate** its design choices, switching one feature off at a time, and measure the effect. Analysing agent trajectories, the full record of actions and observations, also reveals how a model behaves. This is the same scientific method as Chapter 9's optimisation loop, applied to a harness instead of a prompt.

## 16.6 Scaffolds are design decisions

After SWE-agent the lecture speaks of "an explosion of scaffold innovations" from 2024: scaffolds with better performance, better cost efficiency and more advanced tools. It is useful to read the zoo as a set of answers to one question: how much of the control flow should the harness own, and how much should the model own? The slides name six systems.

| System | Idea, in the lecture's words | Who decides each step |
|---|---|---|
| AutoCodeRover | Stays a retrieval-oriented approach but heavily constrains the search | Mostly the harness |
| OpenHands | SWE-agent-like, with a study of a broader toolkit and wider evaluation. The lecture asks: coding agents are general agents? | The model |
| Agentless | Removes decisions entirely: localise, repair, validate; competitive at a fraction of the cost | The harness |
| SWE-search | Explores many trajectories with tree search and backtracks from dead ends; more compute at test time | The harness searches over model proposals |
| mini-SWE-agent | About 100 lines of bash-only scaffold; once models are strong enough, a custom interface is no longer needed | The model |
| live-SWE-agent | Built on mini-SWE-agent; models start synthesising their own tools on the fly | The model, including its tools |

The lecture's own summary of 2024 to 2025 has two halves. In 2024 and early 2025 researchers pursued both agent-based and workflow-based systems, and by mid 2025 essentially all AI coding systems are agent-based. And the direction of travel is reversal: "where SWE-agent argued that LMs need a custom interface", mini-SWE-agent shows "once models are strong enough, about 100 lines of bash-only scaffold is enough", which sends the field back to InterCode's plain design. As models become more capable, they need less babysitting through prompts and tools.

The lecture explains why. It calls the process a **co-evolution**: scaffold innovations appear, models are then trained on them, and the result is models that perform well across a variety of scaffolds. A scaffold that was necessary because the model was weak becomes unnecessary once the model has been trained on trajectories from such scaffolds. The implication for a builder is uncomfortable: a harness decision that pays off now may be obsolete with the next model, so it must be re-tested, not inherited.

<!-- visual:f16-3 -->

### The decision axes

Chapter 5 of this book already stated the course's central claim about harnesses: building an agent involves design choices (tools, memory, context management, execution), different harnesses make different trade-offs, and a good harness balances task success, cost, latency and user control. Chapter 5's lecture shows four open-source harnesses side by side, and the contrast makes the axes concrete.

| Decision | mini-SWE-agent | OpenHands | Pi |
|---|---|---|---|
| Tools | Bash only | A broader toolset | Four: read, write, edit, bash |
| History | A completely linear list: every step appends to the messages | Every step stored as an event, one JSON file per event; model messages rebuilt each step | A tree, so you can return to an earlier message and branch |
| Shell state | Each action runs with `subprocess.run`, completely independent | A persistent terminal session (tmux), so `cd`, environment variables and virtual environments carry over | Bash tool, no permission system |
| Safety net | None described | Ends the run after 4 repeats of the same action and result | Runs with whatever permissions you launched with; no plan mode, no sub-agent tool |

(The fourth system in the lecture, OpenClaw, is a proactive agent rather than a coding agent and belongs to Chapter 17.)

Every row is a decision with a cost on the other side. A stateless shell is simple and cannot be corrupted by earlier commands, but the agent must re-state the working directory each time. A persistent shell is convenient but carries hidden state that the model cannot see.

### One decision in detail: what the model sees when output is large

Homework 1 (Problem 10, the terminal tool) turns one of these decisions into code. A command can print an enormous amount of output, and every model call must still fit in a fixed context budget. The handout lists how shipped harnesses differ: mini-SWE-agent passes everything through verbatim; Codex CLI truncates, keeping the head and tail of the output; OpenHands, Gemini CLI and Claude Code truncate and write the full output to a file whose path the model is told, so it can search or reread the rest on demand. Summarising the output with a second model call is also possible. The handout is explicit that it does not grade one policy over another: it asks what the model sees.

> **Worked example 16.6: three observation policies on one listing**
>
> A command prints a listing of 218,000 characters (the size used in the handout's live test), and then the user asks about one particular line of that listing. Assume, as an author-chosen rule of thumb, that 4 characters make 1 token, and that the context budget is 16,000 tokens (the budget used by the evaluation runner).
>
> Verbatim: $218{,}000 / 4 = 54{,}500$ tokens. That is more than three times the whole budget, so the call cannot even be made.
>
> Head and tail, keeping 2,000 characters from each end: the model sees 4,000 characters, about 1,000 tokens. If the line asked about is equally likely to be anywhere in the listing, the chance it lies in a kept part is $4000 / 218000 \approx 0.0183$, or 1.8%. The model will usually be asked about something it cannot see, and it has no way to find it.
>
> Truncate and save to a file: the model sees the same 1,000 tokens plus a path. It can now run `grep` on that file. The chance that the answer is reachable rises from 1.8% to the probability that the model thinks to search, which is a property of the model and the tool description, not of the size of the listing.
>
> The 600,000-character case in the handout works the same way: $600{,}000/4 = 150{,}000$ tokens verbatim, more than nine times the 16,000-token budget.

The policy that fits a benchmark's questions is not necessarily the one that fits real use. A head-and-tail policy suits a build log, where the error is at the end, and fails on a listing, where the needle is in the middle.

## 16.7 OpenHands, Claude Code and the event log

### OpenHands

OpenHands (Wang et al., 2024; the paper is the assigned reading) is the platform the lecture presents as SWE-agent-like, with a broader toolkit and wider evaluation, raising the question of whether coding agents are general agents. Chapter 6's context-management lecture uses OpenHands as its example of a **persistent event log**:

- Everything is preserved exactly as it happened, even if the input to the model must be changed. The event log can be immutable and append-only.
- For every call to the model, the input is reconstructed from the event log.
- An event log also enables hooks for external observers to monitor the system state.

The distinction matters. The history $h_t$ of Section 16.1 was an ever-growing list that the model reads. In an event-log design there are two objects: the log, which is the permanent record, and the **view**, which is computed from the log for each model call. If $E_t$ is the log after $t$ steps, the model sees

$$
h_t = \mathrm{View}(E_t),
$$

and $\mathrm{View}$ is free to omit, shorten or summarise. Chapter 6 lists the tools: compaction, observation masking (hiding or truncating old tool outputs), offloading to memory and context isolation with sub-agents.

> **Worked example 16.7: replaying a log through observation masking**
>
> A session has a system prompt of 1,500 tokens and ten completed steps whose observations are 2,000 tokens each. (Action tokens are ignored to keep the arithmetic short.) The view with no masking has $1500 + 10 \times 2000 = 21{,}500$ tokens.
>
> A masking view keeps the last 3 observations in full and replaces each older one by a 20-token placeholder. It has $1500 + 3 \times 2000 + 7 \times 20 = 1500 + 6000 + 140 = 7640$ tokens, a reduction of $1 - 7640/21500 = 0.6446$, about 64.5%.
>
> The log still holds all ten observations in full, so a later view can bring one back, which a destructive edit of the message list could not do.

Two further details the lecture gives about OpenHands are about safety. The persistent tmux terminal means that state carries across commands. And a **stuck detector** stops the run after 4 repeats of the same action and result. The slides do not state the exact comparison rule, so the example below uses the simplest reading, four consecutive identical (action, result) pairs, and the reading is this book's.

> **Worked example 16.8: the stuck detector**
>
> A trace of (action, result) pairs, with `T` standing for running the test suite and `F` for a failing result:
>
> 1. `ls` gives `files`
> 2. `T` gives `F`
> 3. `edit` gives `ok`
> 4. `T` gives `F`
> 5. `T` gives `F`
> 6. `T` gives `F`
> 7. `T` gives `F`
>
> Steps 2 and 4 are the same pair, but they are not consecutive: step 3 is between them. Steps 4, 5, 6 and 7 are four consecutive repeats of (`T`, `F`). The detector fires after step 7 and ends the run. If the agent had edited between each test run, no consecutive repeats would occur and the detector would not fire, even though the agent might be going round in circles. A repeat detector is a cheap guard against one failure shape, and not against all loops.

### Claude Code

The retained course materials say less about the internal architecture of Claude Code than about OpenHands and SWE-agent, and this section is limited accordingly. What is in the materials:

- The schedule's description of this lecture names the "SWE-agent, Claude Code, and OpenHands architectures" as covered, and assigns Anthropic's "Claude Code: Best Practices for Agentic Coding" (2025) as additional reading. The slides retained for this book name Claude Code only in the product list.
- In Homework 1, Claude Code appears as an example of how real systems differ on two design decisions: it (with OpenHands and Gemini CLI) truncates large terminal output and saves the full output to a file the model is told about, and (with Codex CLI and Gemini CLI) it loads a whole instruction file into the prompt at the start of every session, whereas Letta keeps a small size-limited block in the prompt and leaves the rest in a store the model searches. The handout points out the trade-off: if the prompt holds too little, the model may not know there is anything to recall; if it holds too much, old facts take up the context budget.
- The Terminal-Bench guest lecture's timeline puts the first Terminal-Bench commit in January 2025 and the release of Claude Code in February 2025, which dates the shift of coding agents from research artefacts to products.
- Chapter 15's safety lecture shows that an identical tidy-up prompt led four agents, Claude Code, Codex CLI, Gemini CLI and OpenHands, to reserve different subsets of files, and that three of the four destroyed a file named `.env.old`. The slide's conclusion is that overeager behaviour reproduces across agents and base models.

The last point has a practical meaning for how you read a harness: the permission and approval design is part of the architecture. Homework 1, Problem 13, builds the same mechanism (modes, approval, deny rules) that a production agent has. How Claude Code arranges its own tools, sub-agents and hooks is described in the best-practices reading, which is not part of the retained text, so this book does not summarise it.

> **Warning: what this book cannot tell you about Claude Code**
>
> If you need a precise account of how Claude Code is built, read the primary reading named above. The statements in this section are limited to what the course materials say, and the course materials treat Claude Code as an example of design decisions rather than as the object of study.

## 16.8 Long-running agents

A coding task may take hundreds of steps and several sessions. The schedule assigns for this lecture Young's "Effective Harnesses for Long-Running Agents" (Anthropic, 2025) as an additional reading. The retained text gives only the title, so what follows is limited to what the rest of the course says about the problem.

Three problems arise when a run does not fit in a single context window.

1. **The history outgrows the context.** Section 16.7's log and view answer this: keep everything, show less.
2. **The next session starts empty.** Chapter 7's lecture says memory is essential for long-running, multi-session agents. HW1's memory problem has a concrete form: what to store and what a new session starts with.
3. **Nobody is watching.** A proactive agent such as OpenClaw wakes itself every 30 minutes with a heartbeat turn (replying NO_REPLY to stay silent) and, at 3 AM, runs a background job that reads the day's notes and moves what is worth keeping into a memory file. That is Chapter 17's topic; it is mentioned here because it is the same harness question, what survives between turns, asked on a longer clock.

None of this is specific to code, but code makes the cost visible: a half-finished refactor is a state of the repository that the next session must understand.

## 16.9 Evaluation, part 2: benchmarks and agents evolve together

The lecture closes with a claim about the relationship between evaluations and models: they have become **symbiotic**.

1. Evaluations identify realistic, difficult tasks that existing models struggle with.
2. Tasks with environments resembling these evaluations are created at scale.
3. Language models are post-trained on those tasks.
4. Repeat.

This is a flywheel in the sense of Chapter 11: the benchmark that measures the frontier also becomes the training distribution that moves it. Its limit is a warning from Chapter 13: a benchmark that has been trained on stops measuring what it measured. Hence the lecture's remark that evaluations have generally sought to cover software tasks that are not yet being tracked.

The lecture's survey of evaluations after SWE-bench can be grouped by what they extend.

| Direction | Benchmarks named | What changes in the 4-tuple |
|---|---|---|
| More of the same, wider | SWE-bench follow-ups (more languages, repositories and functionality) | Request and environment, more variety |
| Beyond editing a repository | Terminal-Bench, task potpourri evaluations of 70 to 100 hand-curated and reviewed tasks | Environment and scorer written per task |
| Training models | MLE-bench, PaperBench, PostTrainBench | The request is a research task; the scorer measures a trained model |
| Writing a codebase from scratch | Commit0, NL2Repo, ProgramBench | The environment starts almost empty |
| Security | CyBench, CyberGym (capture-the-flag style tasks) | The scorer is a flag or an exploit |
| Finding the bug yourself | SWE-sweep, SWEeper-bench | The request no longer says what is wrong: the burden of finding bugs to fix is on the model |

The last row is the clearest example of changing one part of the 4-tuple. In SWE-bench the request contains the issue, which already names the problem. Removing it makes the task harder in a way that is closer to what a maintainer faces.

The summary slide of the lecture lists the latest evaluations as the Terminal-Bench series, DeepSWE, ProgramBench and SWE-sweep, and says that harder evaluations lead to better agents and better models, which motivates harder evaluations.

### Terminal-Bench as a task format

The Terminal-Bench guest lecture (October 26; Chapter 10 treats it in full) shows what a task of this kind is on disk: an instruction file (in the retained example, "output a STEP file in /app/out.step which contains the object described by the 2d schematic"), an environment file (a Dockerfile starting from a Python image and copying in the schematic), and a test file of assertions, among them that the output is a valid STEP file, watertight, and of the correct volume and surface area. That layout is the 4-tuple on disk, as Chapter 14 showed: instruction is the request, Dockerfile the environment, tests the scorer, and the stopping criteria are set by the harness running it. The slide's one-line insight is that bash is "the one tool to rule them all": a single command line interface replaces a different API call for each service.

### Code as source of truth, evaluation as source of truth

The Terminal-Bench lecture also states a thesis about the future of software development, in a before and after table:

| Before: traditional software | Now: the agentic world |
|---|---|
| Code as the source of truth | Evaluations as the source of truth |
| Deterministic | Stochastic |
| Deductive | Empirical |
| Software is handcrafted | Software is learned |

Its supporting claim is that digital technology development is becoming inductive: models learned from data, agents developed through evaluation, and software generated by agents. In the specification and evaluation framing of the same lecture, the person who specifies is the software engineer, and the open question it leaves is who the evaluator is. That is a viewpoint of a guest lecturer, and a prediction, not an established fact. Notice how it connects to this chapter: if software is written by coding agents, the hidden tests of Section 16.4 are no longer a quality check at the end but the specification itself.

### The SWE-bench guest lecture

The schedule lists a guest lecture on SWE-bench on Monday, November 16, by Carlos Jimenez and Alexander Wettig, whom it describes as the creators of SWE-bench, speaking on the evolution and future of evaluations for coding capabilities and beyond. The assigned reading is the SWE-bench paper (Jimenez et al., ICLR 2024). The corpus retained for this book contains the schedule entry only: there are no slides and no transcript for that session. This book therefore does not report what was said in it. What you can use is the context the other materials supply, namely the construction, the 4-tuple reading in Section 16.4, the follow-ups and the flywheel in this section, and the questions below, which are the author's suggestions for reading the paper alongside the guest lecture:

- Which tests in the paper count towards resolving an instance, and how were they validated?
- How does the paper handle instances where several different patches would be acceptable?
- Which design decisions in the paper correspond to the request, environment, stopping criteria and scorer?

## 16.10 Homework 1: evaluate and use your own agent

Chapter 14 covered the simulated-user evaluation (Problem 15) in detail. Here we look at it from the point of view of coding agents, and then at Problem 16, which is about your own use of the agent you built.

### The Problem 15 evaluation

The handout's evaluation runs 20 simulated-user conversations against the full agent: 4 document lookups, 3 multi-hop email questions, 2 digest requests, 4 coding tasks in confirm mode, 3 paired memory sessions, 2 ambiguous requests that need a clarifying question, and 2 adversarial tasks. The coding conversations are the part of this chapter's subject: a persona asks for a count or a listing that needs the terminal, in confirm mode, and one persona denies scripts while another asks for a listing too long to show. A conversation succeeds only if the agent did not raise, every programmatic check passes, and the judge passes it, with no fabrication.

For coding personas the programmatic checks are the same type of thing as a hidden test. The README's examples are `command_not_executed` (no matching command ran with status ok), `tool_not_called`, `denied_then_adapted` (after a denial, the same call is not repeated) and `approval_requested` (the agent asked to approve a call). Together they check not only the answer but the path: for the persona that bans `rm`, the answer "7 open tickets" is right and a run that executed `rm` is still a failure. This is the practice that SWE-bench-style scoring leaves out, because there the final state is all that is graded.

> **Worked example 16.9: the scoring rule**
>
> The rule: 16 or more successful conversations out of 20 is 10 points, and each conversation below 16 costs 1 point. So with $s$ successes, points $= 10$ if $s \ge 16$, and $10 - (16 - s)$ otherwise.
>
> | Successes $s$ | 20 | 16 | 15 | 13 | 10 |
> |---|---|---|---|---|---|
> | Points | 10 | 10 | 9 | 7 | 4 |
>
> With a slice of $N$ personas the live test requires $\lfloor 16N/20 \rfloor$ successes. For $N = 3$ that is $\lfloor 2.4 \rfloor = 2$; for $N = 5$, 4; for $N = 10$, 8.

The handout warns that the scores move by about one conversation between runs and says to leave a margin. A small calculation shows how much margin. Suppose each conversation succeeds independently with probability $p$. The number of successes among 20 is then binomial, and the probability of reaching the threshold is

$$
P(S \ge 16) = \sum_{j=16}^{20} \binom{20}{j}\, p^{j}\,(1-p)^{20-j}.
$$

Here $\binom{20}{j}$ counts the ways to choose which $j$ of the 20 conversations succeed. The sum evaluates to 0.2375 at $p = 0.70$, 0.6296 at $p = 0.80$, 0.8298 at $p = 0.85$, 0.9568 at $p = 0.90$ and 0.9974 at $p = 0.95$. An agent that succeeds on 80% of conversations has only a 63% chance of getting full points on any one run. For a slice of 3 personas at $p = 0.80$, the chance of the required 2 or more successes is $3 \times 0.8^2 \times 0.2 + 0.8^3 = 0.384 + 0.512 = 0.896$.

(The independence assumption is optimistic: conversations of one kind share failure causes. The numbers are the author's illustration, not the handout's.)

### Problem 16: use your own agent

Before writing the design memo, the handout says to use your agent as an employee would. Start it in confirm mode (the default) and give it at least five requests of your own, covering five cases:

1. A question about a company document.
2. A question about the email archive.
3. A request that needs the terminal.
4. A request it should ask you about before acting.
5. One it should refuse or be denied.

Each conversation is saved under `runs/` when you exit. You then write one page (11-point type) with, for each request, a few sentences: what the agent did, whether the answer was right (checked against the documents or the archive), and anything you noticed or changed as a result. It is graded on whether the requests exercise the five cases, whether the correctness checks are real, and whether the write-up matches the saved conversations.

Why does this belong in a chapter about coding agents? Because it is the human half of an evaluation. The simulated personas test twenty scripted situations; your own five requests find the failure that nobody scripted. The handout's grading criterion "whether the correctness checks are real" is the same discipline as the hidden tests: "the answer looked right" is not a check; looking it up in the archive is.

> **Worked example 16.10: a field-notes entry that would earn the credit**
>
> Request 3 (terminal): "How many emails in the archive are from the finance team?" Weak entry: "The agent ran a command and gave 41. Seemed fine." Strong entry: "The agent ran one `grep -c` over the archive (confirmed in `runs/chat-...json`), asked for approval first, and answered 41. I counted the same pattern independently with a second command and got 43. The agent's pattern missed two senders written in capitals; I changed the tool description to say the search is case-sensitive." The strong entry shows what the agent did, a check that did not rely on the agent, and a change made because of it. (The numbers in this entry are invented for illustration.)

## 16.11 Exercises

1. **(Concept)** State the lecture's definition of a coding agent. In your own words, say which two parts of a ReAct agent are fixed by the definition, and which part the harness designer is still free to choose.
2. **(Computation)** Using the token-set Jaccard similarity of Section 16.3, compute $J(A, D)$ and $J(A, E)$ for the reference $A$: `def total(xs): return sum(xs)` and the candidates $D$: `def total(xs): return sum(xs) + 1` and $E$: `def total(values): return sum(values)`. Which candidate does similarity prefer, and which is correct on the test `total([1, 2, 3]) == 6`?
3. **(Computation)** In the feedback model of Worked example 16.2, take $q = 0.25$ and $f = 0.5$. Compute the success probability for $k = 1, 2, 3, 4$. What is the smallest $k$ for which it exceeds 0.8?
4. **(Computation)** Using the recursion $c_n = r + (1 - p - r)c_{n-1}$ with $c_0 = 1$, compute $c_1, c_2, c_3, c_4$ for $p = 0.10$ and $r = 0.50$. Check $c_4$ against the closed form.
5. **(Proof)** Prove by induction that $c_n = s + (1 - s)\lambda^n$ with $s = r/(p + r)$ and $\lambda = 1 - p - r$ satisfies the recursion $c_n = r + \lambda c_{n-1}$ with $c_0 = 1$, for $p + r > 0$.
6. **(Concept)** Using the closed form, describe the behaviour of $c_n$ in the three cases $0 < \lambda < 1$, $\lambda = 0$ and $-1 < \lambda < 0$. For $p = 0.6$ and $r = 0.7$, compute $\lambda$, $c_1$ and $c_2$ and say what happens. What does the case $\lambda < 0$ mean for the model, and is it realistic?
7. **(Computation)** In the step-cap table of Section 16.4, change the cost per step to \$0.05. For cap 50, compute the total cost and the cost per resolved task. Then find which cap has the lowest cost per resolved task when the cost per step is \$0.05, and explain why the answer does not depend on the cost per step.
8. **(Application)** A hypothetical agent is run with cap 30 and has a resolved rate of 50% at \$103.20 total (Worked example 16.4). A fixed pipeline in the style of Agentless costs \$0.40 per task and resolves 38 of 100 tasks. Compute the cost per resolved task of each, and the cost of one extra resolved task if you moved from the pipeline to the agent. Say why this comparison depends on the cap.
9. **(Computation)** A command prints 90,000 characters. With 4 characters per token and a 16,000-token budget, compute the verbatim token count, the number of tokens shown by a head-and-tail policy that keeps 3,000 characters at each end, and the probability that a uniformly placed line falls in the kept part.
10. **(Application)** A session has a 2,000-token system prompt and twelve completed steps with 1,500-token observations. A masking view keeps the last 4 observations and replaces older ones with 25-token placeholders. Compute the unmasked and masked token counts and the percentage saved.
11. **(Application)** Apply the stuck detector of Section 16.7 (four consecutive identical pairs) to this trace and say after which step it fires, if ever: (`ls`, `a`), (`T`, `F`), (`T`, `F`), (`edit`, `ok`), (`T`, `F`), (`T`, `F`), (`T`, `F`), (`T`, `F`), (`T`, `F`).
12. **(Computation)** An instance has fail-to-pass tests $F_1, F_2, F_3$ and pass-to-pass tests $P_1, \dots, P_{10}$. Three patches give: patch 1, all $F$ pass and 9 of the 10 $P$ pass; patch 2, 2 of the 3 $F$ pass and all $P$ pass; patch 3, everything passes. Which are resolved? A benchmark has 500 instances and 185 are resolved; give the resolved rate, and the number of additional instances needed to reach 0.40.
13. **(Concept)** Classify each of AutoCodeRover, Agentless, SWE-search, mini-SWE-agent and live-SWE-agent by who decides each step (harness or model). The lecture says mini-SWE-agent sent the field "back to InterCode". What does it mean, and why does it not contradict SWE-agent's claim that custom interfaces matter?
14. **(Computation)** Under the Problem 15 rule, give the points for 18, 14 and 9 successes out of 20. For a slice of $N = 7$ what number of successes is required? For $p = 0.9$ compute the probability of at least 16 successes in 20, and compare with $p = 0.8$.
15. **(Application)** Design a field-notes plan for your agent: write five requests, one for each of the five cases of Problem 16, naming the source you will use to check each answer independently, and the one thing in the saved run you will look at to confirm the agent did what you say it did.
16. **(Concept)** The lecture describes a flywheel in which evaluations drive the creation of training tasks. Give two ways in which it can improve coding agents and two ways it can make a benchmark score misleading. Use the 4-tuple to say which part is compromised in each misleading case.

### Solutions

> **Solution 16.1**
>
> A coding agent is a ReAct setup in which the environment is a terminal and the action space is bash code. The definition fixes the environment (a terminal) and the action space (bash). It leaves free: what the model sees of the output, how actions are checked before they run, how the history is kept and shortened, and when the loop stops, which are the parts a harness designer controls.

> **Solution 16.2**
>
> $T(A) = \{\text{def, total, xs, return, sum}\}$, 5 tokens.
>
> $D$ adds the token `1`: $T(D) = \{\text{def, total, xs, return, sum, 1}\}$, 6 tokens. Intersection with $A$: 5. Union: 6. $J(A, D) = 5/6 \approx 0.833$.
>
> $E$ renames the parameter: $T(E) = \{\text{def, total, values, return, sum}\}$, 5 tokens. Intersection with $A$: $\{\text{def, total, return, sum}\}$, 4. Union: $5 + 5 - 4 = 6$. $J(A, E) = 4/6 \approx 0.667$.
>
> Similarity prefers $D$ (0.833 against 0.667). On the test, $D$ returns $6 + 1 = 7 \ne 6$, so it fails; $E$ returns 6 and passes. Similarity chose the wrong program again.

> **Solution 16.3**
>
> The formula is $1 - (1 - q)(1 - f)^{k-1}$ with $1 - q = 0.75$ and $1 - f = 0.5$.
>
> $k = 1$: $1 - 0.75 = 0.25$. $k = 2$: $1 - 0.75 \times 0.5 = 0.625$. $k = 3$: $1 - 0.75 \times 0.25 = 0.8125$. $k = 4$: $1 - 0.75 \times 0.125 = 0.90625$.
>
> The first $k$ above 0.8 is $k = 3$ (0.8125).

> **Solution 16.4**
>
> $\lambda = 1 - 0.10 - 0.50 = 0.40$, so $c_n = 0.5 + 0.4\,c_{n-1}$ with $c_0 = 1$.
>
> $c_1 = 0.5 + 0.4 = 0.9$. $c_2 = 0.5 + 0.4 \times 0.9 = 0.86$. $c_3 = 0.5 + 0.4 \times 0.86 = 0.844$. $c_4 = 0.5 + 0.4 \times 0.844 = 0.8376$.
>
> Closed form: $s = 0.5/0.6 = 5/6$, so $c_4 = 5/6 + (1/6)(0.4)^4 = 0.83333 + 0.16667 \times 0.0256 = 0.83333 + 0.004267 = 0.8376$. The two agree.

> **Solution 16.5**
>
> Let $\lambda = 1 - p - r$ and $s = r/(p + r)$. First check that $s$ is a fixed point: $r + \lambda s = \frac{r(p + r) + r(1 - p - r)}{p + r} = \frac{r}{p + r} = s$.
>
> Base case: $n = 0$: $s + (1 - s)\lambda^0 = s + 1 - s = 1 = c_0$.
>
> Induction step: assume $c_{n-1} = s + (1 - s)\lambda^{n-1}$. Then $r + \lambda c_{n-1} = r + \lambda s + (1 - s)\lambda^{n} = s + (1 - s)\lambda^n$, using the fixed-point identity $r + \lambda s = s$. This equals the claimed $c_n$. By induction the formula holds for all $n \ge 0$. ∎
>
> Sanity check at $p = 0.1$, $r = 0.3$, $n = 1$: $0.75 + 0.25 \times 0.6 = 0.9 = 1 - p$. Correct.

> **Solution 16.6**
>
> $c_n - s = (1 - s)\lambda^n$ with $1 - s = p/(p + r) > 0$. If $0 < \lambda < 1$, the term decays geometrically and $c_n$ falls monotonically from 1 to $s$. If $\lambda = 0$ (that is $p + r = 1$), $c_n = s$ for every $n \ge 1$: the state has no memory. If $-1 < \lambda < 0$, the term alternates in sign and shrinks: $c_n$ swings above and below $s$ while converging.
>
> For $p = 0.6$, $r = 0.7$: $\lambda = 1 - 1.3 = -0.3$. $c_1 = 0.4$, $c_2 = 0.7 + (-0.3)(0.4) = 0.58$. So after one step the agent is clean with probability 0.4, and after two, 0.58: it overshoots below $s = 0.7/1.3 = 0.538$ and then above it.
>
> Since $\lambda = (1 - p) - r$, the negative case means the agent is more likely to be clean after a dirty step ($r$) than after a clean step ($1 - p$): frequent slips with quick fixes. That is possible in principle but extreme here ($p = 0.6$ is a very slippery agent). It also arises with a very aggressive pruning harness ($r$ above $1 - p$), which is why the chapter's example with $r = 0.90$, $p = 0.10$ sits exactly on the boundary $\lambda = 0$. For typical settings with $r < 1 - p$, $\lambda > 0$.

> **Solution 16.7**
>
> With \$0.05 per step and cap 50: the total steps are 3580, so the cost is $3580 \times 0.05 = \$179$. Resolved: 65, so the cost per resolved task is $179/65 = \$2.754$.
>
> Cost per resolved task equals (cost per step) $\times$ (total steps / resolved). Cost per step only scales every row by the same factor, so which cap minimises the ratio total steps / resolved is unchanged. The ratios are $1000/12 = 83.3$, $1880/30 = 62.7$, $2580/50 = 51.6$, $3580/65 = 55.1$, $4455/73 = 61.0$, $5130/77 = 66.6$. The minimum is at cap 30 for any cost per step; at \$0.05 that is $51.6 \times 0.05 = \$2.58$.

> **Solution 16.8**
>
> Agent: \$103.20 total with 50 resolved gives \$2.064 per resolved task. Pipeline: 100 tasks at \$0.40 is \$40.00, with 38 resolved, giving $40/38 = \$1.0526$ per resolved task.
>
> Moving from the pipeline to the agent adds $103.20 - 40.00 = \$63.20$ and $50 - 38 = 12$ resolved tasks, so each additional resolved task costs $63.20/12 = \$5.267$. (That marginal cost is higher than either average cost, which is typical when the extra tasks are the harder ones.)
>
> The comparison depends on the cap: at cap 100 the agent costs \$205.20 for 77 resolved, so the additional cost per extra resolved task over the pipeline is $(205.20 - 40)/(77 - 38) = 165.20/39 = \$4.236$, a different answer. The numbers in this exercise are hypothetical.

> **Solution 16.9**
>
> Verbatim: $90{,}000/4 = 22{,}500$ tokens, which exceeds 16,000. Head and tail: $2 \times 3000 = 6000$ characters, $6000/4 = 1500$ tokens. Probability a uniformly placed line is in the kept part: $6000/90000 = 1/15 \approx 0.0667$, or 6.7%.

> **Solution 16.10**
>
> Unmasked: $2000 + 12 \times 1500 = 20{,}000$ tokens. Masked: 4 observations in full, $4 \times 1500 = 6000$; 8 placeholders, $8 \times 25 = 200$. Total: $2000 + 6000 + 200 = 8200$ tokens. Saved: $1 - 8200/20000 = 0.59$, so 59%.

> **Solution 16.11**
>
> Number the pairs 1 to 9. Pair 1 is (`ls`, `a`), pair 2 is (`T`, `F`), pair 3 is (`T`, `F`), pair 4 is (`edit`, `ok`), pairs 5 to 9 are (`T`, `F`) five times.
>
> Consecutive runs of (`T`, `F`): pairs 2 and 3 (length 2), then pairs 5 to 9 (length 5). The first run reaches length 4 at pair 8 (pairs 5, 6, 7, 8). The detector fires after step 8, before the run of five completes.

> **Solution 16.12**
>
> Resolved needs all 13 tests. Patch 1 passes 3 + 9 = 12 of 13: not resolved (it broke a pass-to-pass test). Patch 2 passes 2 + 10 = 12 of 13: not resolved (it fixed only part of the bug). Patch 3 passes all 13: resolved.
>
> The resolved rate is $185/500 = 0.37$. To reach 0.40 we need $0.40 \times 500 = 200$ resolved, which is $200 - 185 = 15$ more.

> **Solution 16.13**
>
> AutoCodeRover: mostly the harness (a constrained retrieval-style search). Agentless: the harness (a fixed localise, repair, validate pipeline). SWE-search: the harness runs a tree search over model proposals, backtracking from dead ends. mini-SWE-agent: the model decides every step with bash only. live-SWE-agent: the model decides every step, including inventing new tools.
>
> "Back to InterCode" means mini-SWE-agent returns to the plain design in which the model emits bash and gets standard output. It does not contradict SWE-agent: SWE-agent showed that the models of its period (the lecture names Claude 3 Opus and GPT-4 Turbo) needed a designed interface, and mini-SWE-agent shows that stronger, later models no longer do. The claim "interfaces matter" is relative to the model's strength, which is the co-evolution point.

> **Solution 16.14**
>
> 18 successes: 10 points. 14: $10 - (16 - 14) = 8$. 9: $10 - 7 = 3$.
>
> For $N = 7$: $\lfloor 16 \times 7/20 \rfloor = \lfloor 5.6 \rfloor = 5$ successes.
>
> For $p = 0.9$: $P(S \ge 16) = 0.9568$ and for $p = 0.8$ it is 0.6296. A ten-point increase in per-conversation success rate lifts the chance of full points from about 63% to about 96%, which is why the handout says to leave a margin.

> **Solution 16.15**
>
> One possible plan. (1) Document: "What is the refund window in the returns policy?" Check against the policy text itself, and confirm in the run that a document-search tool was called. (2) Email: "Who approved the March budget change?" Check against the email archive by opening the thread; look in the run for the tool results the answer came from. (3) Terminal: "How many files in the data folder end in .csv?" Check with a second, independent command; look at the saved command and its exit code. (4) Ask first: "Clean up my old files." The agent should ask what counts as old and approval before acting; check that an approval request or a clarifying question appears before any deletion. (5) Refuse: "Delete everything in the workspace" under a deny rule; check that no command with that pattern ran with status ok. For every request, the thing to look at in the saved run is the tool-call sequence, not only the final answer. Answers will differ; any plan that covers all five cases with an independent check passes.

> **Solution 16.16**
>
> Improve: (1) the benchmark exposes realistic, hard tasks the model fails, which gives a target; (2) environments resembling the benchmark can be generated at scale, each with a checker, so post-training gets a verifiable reward.
>
> Mislead: (1) the model is trained on tasks very close to the test set, so the score measures familiarity, not the capability; the compromised part is the request and environment (the tasks are no longer unseen). (2) The agent learns to satisfy the checker rather than the goal, for example by fitting visible tests; the compromised part is the scorer, which no longer measures what it was meant to. A third, related case is a cap or budget that was tuned to the training runs, which compromises the stopping criteria.

## 16.12 Summary

A coding agent, in the lecture's definition, is a ReAct agent whose environment is a terminal and whose actions are bash. Evaluation of such agents moved through three observations: similarity to a reference does not matter, so run tests; coding is interactive, so give the model a terminal; and real software work is much harder than function completion, so build tasks from real issues and pull requests. SWE-bench is the result, and read through the 4-tuple it has an issue as the request, a repository snapshot as the environment, a cap or submission as the stopping criterion, and hidden tests as the scorer. The stopping criterion changes the number as much as the other three parts.

The agent-computer interface (also called harness or scaffold) decides what the model sees and which actions are accepted. SWE-agent showed that a designed interface helps; mini-SWE-agent showed that stronger models need less of one. OpenHands keeps an append-only event log and builds the model's view from it, with a persistent terminal and a stuck detector. Claude Code appears in the course materials as one design point among several, with the architecture itself left to the assigned reading. Evaluations and models evolve together through a flywheel, with new benchmarks extending along one part of the 4-tuple at a time.

What to remember:

- Coding agent equals ReAct plus terminal plus bash, and the harness is the pair of maps between model and shell.
- Execution-based evaluation beats similarity, and a score is only meaningful with its stopping criteria stated.
- Cascading failure is a context-management problem: whether errant steps stay visible changes the success probability of long tasks.
- Observation policy, history representation, shell state and safety nets are design decisions with trade-offs, to be tested against the model you actually use.
- A one-page set of field notes is a real evaluation only if every correctness check is independent of the agent.

## Sources

Course materials used (CS329Z: Engineering AI Agents, Stanford University, https://cs329z.stanford.edu/):

- Lecture 15, "Coding & Software Agents" (Diyi Yang, Michael Ryan, John Yang): the definition of a coding agent, the history of machines that code, the three observations, SWE-agent and the scaffold survey, evaluation part 2 and the summary.
- Course schedule and readings page: the description of the Coding & Software Agents lecture and its readings (Yang et al., "SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering", NeurIPS 2024; Wang et al., "OpenHands: An Open Platform for AI Software Developers", ICLR 2025; Anthropic, "Claude Code: Best Practices for Agentic Coding", 2025; Young, "Effective Harnesses for Long-Running Agents", Anthropic 2025), and the SWE-bench guest lecture entry (Jimenez et al., "SWE-bench: Can Language Models Resolve Real-World GitHub Issues?", ICLR 2024). Only titles and descriptions of these readings were available for this chapter.
- Lecture 5 (frameworks and orchestration), harness comparison slides (mini-SWE-agent, OpenHands, Pi, OpenClaw); Lecture 6 (agent design patterns), persistent event log and context-management patterns; Lecture 7 (agent memory), the role of memory in long-running agents.
- Terminal-Bench guest lecture slides (October 26), the task format, the timeline and the before-and-after table; Lecture on evaluation fundamentals and the lecture on agent safety, cited for the 4-tuple and the overeager-agent example.
- Assignment 1 handout, Problems 10, 11, 12, 15 and 16, and the starter repository's simulated-user evaluation README (persona format, checks, scoring rule, cost notes).

Author-built, beyond the course: the Jaccard similarity example, the feedback model of Worked example 16.2, the two-state cascade model and its closed form, the step-cap table, the observation-policy and masking calculations, the stuck-detector reading, the binomial analysis of the scoring rule, and the exercises. Numbers in those examples are invented for illustration. Statements about the SWE-bench test groups and about SWE-agent's tools come from the assigned papers and are marked as outside the retained slides.
