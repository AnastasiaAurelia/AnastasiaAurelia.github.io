## 13.1 Why a score for an agent is not a score for a language model

You have built an agent. Yesterday it handled a task badly; today you changed the prompt, swapped a tool and upgraded the model. Is it better? Every decision in the earlier chapters (frameworks, memory, multi-agent designs, optimization, training data) rests on being able to answer that question with a number you can trust. The CS329Z lecture on evaluation fundamentals and benchmark design opens with exactly this worry: how do we know that any of these advancements are working?

For a plain language model the answer has a standard shape. A *benchmark* is a set of prompts plus a metric. You write $\text{response} = \text{LM}(\text{prompt})$, compare the response with a reference, and average. The lecture walks through the families that grew out of this idea: exam benchmarks (MMLU, MMLU-Pro, GPQA, Humanity's Last Exam), chat benchmarks scored by win rate (AlpacaEval, ChatbotArena), and safety benchmarks (HarmBench, AIR-Bench). Each is a list of questions with a way to grade one answer.

An agent benchmark breaks that shape in three places. The lecture states the differences compactly:

- **Input.** Not a prompt, but a task together with an environment to act in.
- **Interaction.** Not one response, but many turns of action followed by observation.
- **Output.** Not text, but a trajectory and a *changed environment*.

The lecture's one-sentence definition is: an agent benchmark asks a system to accomplish a task by acting in an environment over many steps, then grades what it accomplished. The last four words carry the weight. You grade what was accomplished in the world, not what was said.

### Why this is hard

Four difficulties follow from the three differences. We make each of them quantitative, because "agents are hard to evaluate" is easy to say and easy to forget.

**1. There is no reference answer to compare with.** For an exam question there is one correct letter. For "fix the failing build" there are infinitely many correct final repositories. So the grader must look at *outcomes* (does the test suite pass?) rather than match text.

**2. The space of behaviours is enormous.** Suppose that at each step the agent chooses among $b$ plausible commands and the task lasts $T$ steps. There are $b^T$ possible trajectories. With $b = 20$ and $T = 10$ that is $20^{10} = 10{,}240{,}000{,}000{,}000$, over ten trillion. No reference list of "good trajectories" can be written down, and two agents that both succeed will usually do so by different routes.

**3. Small per-step errors compound.** If each step is done correctly with probability $\theta$ and the task needs $T$ steps all done correctly, the chance of finishing is $\theta^T$ (assuming steps fail independently, which real steps do not, so treat this as a first estimate). The next worked example shows how fast this erodes.

**4. Measuring changes the thing measured.** The lecture quotes Goodhart's law: when a measure becomes a target, it ceases to be a good measure. Its example is that if you grade essays by length you get long essays, not necessarily good ones. An agent benchmark is a measure that thousands of people optimise against, so this is not a remote worry.

> **Worked example 13.1: why long tasks are fragile**
>
> An agent does each individual step correctly with probability $\theta = 0.95$. (We use $\theta$ here because $q$ is reserved for the request in Section 13.2.) A task takes $T = 20$ steps, all of which must be right. Then
>
> $\theta^T = 0.95^{20} \approx 0.3585$.
>
> A per-step reliability that feels excellent gives a task success rate of only about 36%. Raising $\theta$ to $0.99$ gives $0.99^{20} \approx 0.8179$. To reach an 80% task success rate over 20 steps we need $\theta^{20} = 0.8$, that is $\theta = 0.8^{1/20} \approx 0.9889$: each step must be right more than 98.8% of the time.
>
> Sanity check: $0.9889^{20} = e^{20 \ln 0.9889} = e^{20 \times (-0.011162)} = e^{-0.2232} \approx 0.800$. ✓
>
> This is a model, not a measurement. Real agents recover from mistakes (which helps) and real errors are correlated (which changes the arithmetic). What survives is the lesson: long tasks amplify small weaknesses, so an agent benchmark must report outcomes of whole tasks, not the quality of single steps.

The rest of the chapter is a response to these four difficulties. Section 13.2 gives the framework that makes a task precise. Section 13.3 designs each of its parts. Sections 13.4 and 13.5 say what a protocol and a trustworthy score require. Sections 13.6 and 13.7 say what a *good* benchmark is and what reliability adds. Section 13.8 asks how few tasks you can get away with. Section 13.9 follows the course's second homework, in which you build and validate a task yourself.

## 13.2 The task as a four-part object

### The real problem

If you tell ten people "evaluate my agent on fixing a bug", you get ten different evaluations. One gives the agent the stack trace, one does not. One lets it run for a minute, one for an hour. One checks that the code runs, one checks that a particular test passes. The numbers cannot be compared. To make an evaluation repeatable, every degree of freedom that affects the score must be written down. The question is which ones.

### Two vocabularies, one idea

The course uses two vocabularies for this, and it is worth seeing how they fit together. The lecture slides decompose an agent benchmark into a **task formulation** and an **evaluation protocol**. The task formulation has three components:

- **Problem statement.** What are you asking the agent to do, and what deliverable is it expected to produce?
- **Environment.** Where does the agent carry out the task, and what initial assets does it start with?
- **Verification.** How is the agent's output scored?

The evaluation protocol collects the agent-specific parameters that are *not* tied to one benchmark: how many attempts per task, how a rollout terminates (a cap on turns, wall-clock time or compute budget, or the agent's own decision), the model configuration (reasoning effort, temperature), whether the harness is fixed or bring-your-own, which tools and whether internet are allowed, and how runs are aggregated and which cost dimensions are reported.

The course schedule and the homework description use a second, finer vocabulary: the **4-tuple** of **request, environment, stopping criteria, scorer**. The schedule describes this lecture as covering "why evals are hard, the 4-tuple framework, designing each component, properties of good benchmarks, realistic scaffolding, and reliability dimensions".

The retained lecture slides do not spell out the 4-tuple as a formula, so the mapping below is this book's reading of how the two vocabularies line up, not a quotation from the slides:

| 4-tuple part | Lecture-slide component | The question it answers |
|---|---|---|
| Request | Problem statement | What is the agent asked to do, and what must it deliver? |
| Environment | Environment (with initial assets) | Where does it act, and what does it start with? |
| Stopping criteria | The termination part of the evaluation protocol | When does the rollout end? |
| Scorer | Verification (and the metric) | How is the final outcome turned into a number? |

The reason to pull stopping criteria out as a separate part is that it changes the score as much as the other three, as the next worked example shows, yet it is easy to leave implicit.

### Definition and notation

Write a task as the tuple

$$
\tau = (q,\ E,\ \sigma,\ R) .
$$

Each symbol:

- $q$ is the **request**: the text (and any attached files) the agent receives at the start.
- $E$ is the **environment**: the starting state $s_0$ together with the tools and rules that say how actions change the state and what observations come back.
- $\sigma$ is the **stopping rule**: a function of the trajectory so far that says "stop now". Typical rules are "stop after $T_{\max}$ turns", "stop after a wall-clock or cost budget is used", and "stop when the agent submits".
- $R$ is the **scorer**: a function that takes the final state (and possibly the trajectory) and returns a reward, in the course's homework a number in $[0, 1]$.

One **rollout** is a run of the agent on $\tau$. The agent sees $q$, issues an action, the environment returns an observation and a new state, and this repeats until $\sigma$ fires. The final state $s_{\text{final}}$ is then scored:

$$
r = R(s_{\text{final}}) \in [0, 1].
$$

(If the scorer also reads the trajectory, write $R(s_{\text{final}}, \text{trajectory})$; the examples in this chapter use the final state only.)

The benchmark score of an agent over $n$ tasks, with the protocol saying that each task is attempted once, is the mean reward $\frac{1}{n}\sum_{i=1}^{n} r_i$. With several attempts per task the protocol also says how they are combined; Section 13.7 treats that choice.

<!-- visual:f13-1 -->

Figure 13.1 draws the loop. Notice that the request enters once at the start, the environment and the agent alternate, the stopping rule watches the alternation from the side, and the scorer acts exactly once, at the end, on the world the agent left behind. What the scorer does *not* receive by default is the agent's own account of what it did.

### Worked example: HumanEval as a tuple

The homework's first example task, a local port of one HumanEval problem named `humaneval-0`, shows how the four parts become files. A task in the course's tooling (Harbor) is a folder:

```
tasks/humaneval-0/
    task.toml            # metadata and execution settings
    instruction.md       # the problem statement shown to the agent
    environment/
        Dockerfile       # builds the agent's starting environment
        humaneval_0.py   # initial task asset
    tests/
        test.sh          # verifier entry point
        test_outputs.py  # behavioural tests
    solution/
        solve.sh         # reference solution used by the oracle
```

> **Worked example 13.2: reading a task folder as a 4-tuple**
>
> - **Request** $q$: the contents of `instruction.md`. For this task the instruction asks the agent to complete a function that returns whether any two distinct numbers in a list are closer than a threshold, without changing the function's signature.
> - **Environment** $E$: the container built by `environment/Dockerfile`, with the starting file `humaneval_0.py` inside it. The Dockerfile pins the operating system and packages, so the starting state $s_0$ is the same on every machine.
> - **Stopping rule** $\sigma$: not in the task files for the agent's own run. It comes from `task.toml` (execution settings) and from the protocol of the run: the agent scaffold's turn limit and the job's time limit.
> - **Scorer** $R$: `tests/test.sh` runs `test_outputs.py` after the agent has finished, and the reward is communicated back to the framework. The `tests/` folder is brought in at grading time; the agent never sees it.
> - **Oracle**: `solution/solve.sh` is the reference solution. It is not part of the tuple. It exists to prove that *some* correct run receives full reward through the same scorer.
>
> The homework asks you to answer which files are visible to the agent while it works and which only appear in verification. The answer is that `instruction.md` and the environment are visible, `tests/` and `solution/` are not. This separation matters because an agent that can read the tests can pass by fitting them rather than by solving the task.

<!-- visual:f13-2 -->

### Why stopping criteria deserve their own slot

The slide on the evaluation protocol asks: how does a rollout terminate, by a maximum number of turns, wall-clock time, a compute budget, or the agent's own accord? These are not cosmetic. A turn limit of 10 and a turn limit of 50 define different benchmarks.

> **Worked example 13.3: the same agent under three turn limits**
>
> Ten tasks. The number of turns the agent needs to finish each one (if it is allowed to continue) is
>
> $3,\ 5,\ 5,\ 7,\ 8,\ 12,\ 15,\ 22,\ 40,\ \infty$,
>
> where $\infty$ means the agent never solves that task. The reward is 1 if the task is solved within the cap $T_{\max}$ and 0 otherwise.
>
> - Cap $T_{\max} = 10$: tasks needing 3, 5, 5, 7, 8 turns finish. Score $= 5/10 = 0.5$.
> - Cap $T_{\max} = 20$: add the tasks needing 12 and 15. Score $= 7/10 = 0.7$.
> - Cap $T_{\max} = 50$: add 22 and 40. Score $= 9/10 = 0.9$.
>
> Now the cost. A task that is solved uses the turns it needs; a task that is not solved within the cap uses all $T_{\max}$ turns. With cap 20 the turns used are $3, 5, 5, 7, 8, 12, 15, 20, 20, 20$, total $115$, mean $11.5$ turns. If one turn costs about 2,500 tokens, the mean cost per task is $28{,}750$ tokens and the cost per solved task is $28{,}750 / 0.7 \approx 41{,}071$ tokens.
>
> The same agent scores 0.5, 0.7 or 0.9 depending on a protocol parameter. A reported number is meaningless unless its stopping rule is reported with it.

The interactive below lets you move the cap, and shows both the score and the cost.

<!-- visual:i13-1 -->

Two things to notice as you drag the cap. The score is a step function that only rises when the cap passes a task's requirement, and the cost keeps rising even where the score is flat. A cap larger than any task needs buys nothing. This is the benchmark designer's version of the question every engineer faces: how much compute is a point of accuracy worth?

## 13.3 Designing each component

Having named the four parts, we can ask what a *good* version of each looks like. The homework (Assignment 2) turns this into concrete requirements, which we use as the spine of this section.

### The request: say exactly what is wanted, and nothing else

The lecture asks of the problem statement: what are you asking the agent to do, and what deliverable is it expected to produce? Two failure modes dominate.

- **Under-specification.** The scorer checks a behaviour the request never mentions. The agent fails for a reason the task author knows and the agent could not.
- **Over-specification.** The request dictates the method, so the benchmark measures obedience, not capability.

The homework formalises the first as *task-verifier fidelity*: every behaviour the verifier checks must be stated or clearly implied in the problem statement, and every requirement in the statement must be checked.

### The environment: the starting state and everything the agent can touch

The lecture's questions are: where is your agent going to carry out this task, and what initial assets are available? In the homework the environment is a Docker container. The reason is reproducibility. If you run a task on your laptop and a friend runs it on theirs, differences in the operating system, in package versions or in a missing library can change the result. A container fixes the operating system, the dependencies and the starting files, so the same task folder yields the same starting world everywhere.

The homework requires the environment to build from a clean checkout and to contain *all* the initial assets the agent needs. It also requires the task to be **meaningfully multi-turn**: the agent must explore, act and respond to what it observes rather than produce an answer in one step. This is how the handout makes sure it is testing the agent properties of Section 13.1, not single-shot question answering.

### The scorer: outcomes, not appearances

The course's own Figure 1 lists the kinds of verification: unit or end-to-end tests, rubrics, preference judgements, and in some settings the real world. Whatever the kind, the homework imposes these requirements:

- The verifier must check *outcomes*. File existence alone is not sufficient.
- The reward lies in $[0, 1]$: binary, continuous or discrete values are all acceptable.
- The starting state, or an agent that does nothing, receives reward 0.
- The oracle receives full reward through the *same* verifier used for model attempts.
- The verifier should accept correct solutions that differ from the oracle's approach, and reject plausible shortcuts.

Chapter 10 treated a verifier as a classifier that can make false passes and false failures and showed how those errors distort a leaderboard. The requirements above are the design-time habits that keep those errors small. We now put them together on a small task.

> **Worked example 13.4: a reward function that passes the homework's tests**
>
> Task: "A Python package's date parser raises an error on dates written like `2026-3-5`. Make the parser accept them without breaking anything that already works."
>
> The hidden test suite has two groups.
>
> - **Fail-to-pass tests (F2P).** Five tests that fail in the starting state and should pass after a correct fix (one-digit months, one-digit days, both together, a one-digit date with surrounding spaces, and a one-digit date at the end of a month such as `2026-2-28`).
> - **Pass-to-pass tests (P2P).** Three tests that already pass in the starting state and must keep passing (standard two-digit dates, a timezone case, an invalid date that must raise).
>
> Let $f$ be the number of F2P tests passed and let $u$ be 1 if all three P2P tests pass and 0 otherwise. Define the reward
>
> $R = \frac{f}{5}\, u$.
>
> Trace four runs:
>
> | Run | $f$ | $u$ | $R$ |
> |---|---|---|---|
> | Agent does nothing | 0 | 1 | 0 |
> | Agent fixes three of five, breaks nothing | 3 | 1 | 0.6 |
> | Agent fixes all five but breaks a P2P test | 5 | 0 | 0 |
> | Oracle (reference solution) | 5 | 1 | 1 |
>
> The do-nothing agent scores 0 even though three tests pass, because the reward counts only F2P tests (the P2P tests only gate it). The reward is in $[0, 1]$. The oracle scores 1. A solution that parses dates with a regular expression instead of the oracle's split-and-pad approach passes the same behavioural tests, so it earns full reward too: the tests check *behaviour*, not the shape of the code.
>
> Contrast a lazy verifier that gives reward 1 if the file `date_parser.py` exists. That file exists in the starting state, so the do-nothing agent already scores 1. Such a verifier violates three of the five requirements at once.
>
> A design choice hides in the gate $u$: an agent that fixes everything and breaks one old behaviour gets 0, which is harsh. A softer alternative multiplies by the fraction of P2P tests kept, giving $R' = \frac{5}{5}\times\frac{2}{3} \approx 0.667$ in that case. Neither is "correct"; the point is that the author chose it consciously and states it in the task.

The statement-verifier match can also be checked mechanically in the other direction. For every test in the verifier ask: which sentence of the request licenses this check? For every sentence of the request ask: which test would fail if it were violated? Any test without a sentence is a hidden assumption, and any sentence without a test is a requirement nobody enforces.

## 13.4 The evaluation protocol: everything about the run that is not the task

### The real problem

Two labs run "the same benchmark" and report 41% and 58%. One gave the agent 30 turns and the other 200. One allowed internet access and the other did not. One reported the best of three attempts. Nothing is wrong with the tasks; the *runs* differ. The lecture's answer is to separate the **task formulation** (the four parts of Section 13.2 minus the stopping rule) from the **evaluation protocol**, the agent-specific parameters of a run.

### What a protocol fixes

The lecture lists the protocol questions. We group them and say what each one controls.

| Protocol question | What it changes |
|---|---|
| How many attempts, rollouts or runs per task? | The noise of the score, and which aggregate (mean, best-of, all-must-pass) you can report |
| How does a rollout terminate: turn limit, wall-clock, compute budget, or the agent's own decision? | The score (Worked example 13.3) and the cost |
| Which language-model configuration: reasoning effort, temperature? | Quality and variability of each step |
| Is the harness fixed, or bring-your-own? Which tools are allowed? Is the internet allowed? | What the agent can do at all; whether scores measure the model or the scaffold |
| How are runs aggregated, and which dimensions (cost, turns, tokens) are reported? | What a reader can conclude from the number |

The protocol exists to give *fair comparison*: the lecture's summary says a protocol "ensures fair comparison between all systems". Whenever you report a score you should be able to say, for each row above, what you did.

The distinction between a fixed harness and a bring-your-own harness deserves a moment. With a fixed harness (the homework fixes the mini-SWE-agent scaffold, which exposes a single bash tool to the model), score differences are attributable to the model. With bring-your-own, differences mix model and scaffold, which is realistic for products but muddier for science. Neither is wrong; they answer different questions, and the protocol must say which one the number answers.

## 13.5 What makes a score trustworthy

The lecture separates two questions. A *good benchmark* gives guidelines for effective task formulations (Section 13.6). A *trustworthy score* is about best practice in respecting the protocol when you run it. The lecture names four requirements: **fair, reproducible, transparent, honest**.

### Fair

Follow the benchmark's protocol so that numbers on a leaderboard are comparable: match its scaffold and tools, turn, time and cost budgets, model settings, attempts per task, and internet and resource access. If you deviate, say how and why.

### Reproducible

Make all model and system details explicit so that others can get the same number. The checklist asks that the model snapshot, harness, dataset and image versions be pinned and recorded. This is the same reason the homework puts tasks in Docker containers and pins the agent's dependencies: an unpinned dependency can change the score without anyone touching the agent.

### Transparent

Report more than a single number: the number of runs, error bars, costs, settings, and any tasks you excluded. The lecture's illustration is a comparison in which, at face value, 70% beats 67%, but the three-point gap sits inside the error bars and the higher score costs three times as much per task. We rebuild that kind of reasoning with our own numbers.

#### Error bars on a score and on a gap

Take one task set of $n$ tasks and an agent that passes each task independently with probability $p$ (a simplification: Chapter 10 separated noise from repeated trials and noise from a finite task set, and the formula below treats each task as a single pass-or-fail draw with a common probability $p$). The measured pass rate $\hat p$ has variance $p(1-p)/n$, so its **standard error** is

$$
\text{SE}(\hat p) = \sqrt{\frac{\hat p\,(1-\hat p)}{n}} .
$$

Compare two agents with rates $\hat p_1$ and $\hat p_2$ measured on separate, independent runs. Variances of independent quantities add, so the gap $d = \hat p_1 - \hat p_2$ has

$$
\text{SE}(d) = \sqrt{\frac{\hat p_1(1-\hat p_1)}{n} + \frac{\hat p_2(1-\hat p_2)}{n}} .
$$

If the gap were due to noise alone, $z = d/\text{SE}(d)$ would behave like a standard normal variable, and $|z| > 1.96$ would happen only about 5% of the time. We use the 95% threshold $1.96$. Solving $d \ge 1.96\,\text{SE}(d)$ for $n$ (with $p_1, p_2$ the true rates, standing in for $\hat p_1, \hat p_2$) shows how many tasks are needed for a true gap $d$ to *just reach* the significance threshold on average:

$$
n \ge \frac{1.96^2\,\big(p_1(1-p_1) + p_2(1-p_2)\big)}{d^2} .
$$

This is a minimum, not a guarantee: at exactly this $n$ the observed gap clears the threshold only about half the time, so reliably detecting the gap (say 80% of the time) takes roughly twice as many tasks.

> **Worked example 13.5: is a four-point gap real?**
>
> Agent A passes 72% of $n = 120$ tasks and agent B passes 68%.
>
> - $\text{SE}(\hat p_A) = \sqrt{0.72 \times 0.28 / 120} = \sqrt{0.00168} \approx 0.0410$
> - $\text{SE}(\hat p_B) = \sqrt{0.68 \times 0.32 / 120} = \sqrt{0.001813} \approx 0.0426$
> - $\text{SE}(d) = \sqrt{0.00168 + 0.001813} = \sqrt{0.003493} \approx 0.0591$
> - $z = 0.04 / 0.0591 \approx 0.677$
>
> This is far below 1.96. The 95% interval for the true gap is $0.04 \pm 1.96 \times 0.0591 = [-0.076,\ 0.156]$, and it contains zero. The data do not show that A is better.
>
> How many tasks would a four-point gap need, if the rates were really 0.72 and 0.68? $n \ge 1.96^2 \times (0.2016 + 0.2176) / 0.04^2 = 3.8416 \times 0.4192 / 0.0016 \approx 1006.5$, so at least 1007 tasks (a minimum: at that size the observed gap clears the threshold only about half the time).
>
> Now suppose A also costs three times as much per task. Even if the gap were real, a reader deciding which agent to deploy needs the cost to weigh against four points. A leaderboard row that prints only "72 versus 68" has hidden both facts.
>
> One caveat the arithmetic hides: if both agents run on the *same* tasks, their results are correlated (some tasks are simply easy), and a *paired* comparison on the per-task differences is usually more sensitive than the unpaired formula above (when the correlation is positive, which is the typical case). The unpaired version is then the conservative one.

The next interactive lets you vary the number of tasks and the two rates and watch the error bars and the verdict.

<!-- visual:i13-2 -->

### Honest

The lecture's fourth requirement is to use the test set to measure performance, never to tune or optimise for it. It names three practices:

- **Do not tune on the test set.** The lecture cites a 2015 ImageNet competition in which a team was disqualified for submitting to the test set too many times.
- **Do not cherry-pick runs.** Reporting pass@1 when ten passes were actually run selects the luckiest run.
- **Ship the system you report.** Do not optimise for the leaderboard with one variant and release another.

Cherry-picking is quantifiable, which makes it a good illustration of why it is dishonest rather than merely sloppy.

> **Worked example 13.6: the price of reporting the luckiest run**
>
> An agent's true pass rate is exactly $0.60$ on a 100-task benchmark. One run therefore produces a count $X \sim \text{Binomial}(100, 0.6)$ of passes, with mean 60 and standard deviation $\sqrt{100 \times 0.6 \times 0.4} \approx 4.9$.
>
> Suppose you run the whole benchmark ten times independently and report the best. The best of ten Binomial counts has expected value (computed exactly from the distribution function, since $P(\max \le x) = F(x)^{10}$) of about $67.5$. So the reported "pass@1" is about $0.675$ instead of $0.600$: seven and a half points of pure selection effect, larger than the gap between many neighbouring models on a leaderboard.
>
> A single-task version is even starker. If a task is solved with probability $0.3$ per run, then "solved in at least one of 10 runs" has probability $1 - 0.7^{10} \approx 0.972$, which a reader would take for near-certain success.

The remedy is not secrecy but disclosure: if you ran ten, report ten, with the mean and the spread, and say which aggregate you used.

The lecture closes the section with a four-line checklist, which we restate as questions.

- **Fair:** did you use the benchmark's harness, budget and settings, and say so if not?
- **Reproducible:** are model snapshot, harness, dataset and image versions pinned and recorded?
- **Transparent:** did you report runs, error bars, cost and excluded tasks?
- **Honest:** did you avoid tuning on the test set and picking your best run, and is the evaluated system the one you release?

## 13.6 What makes a benchmark good

### The seven properties

The lecture lists seven qualities and is explicit that the list is not exhaustive and that two facts about it matter: there is a natural tension between the properties, and benchmarks are living software whose properties evolve with the models. A general way to think about "good" is that a benchmark is a vehicle for communicating to others what your model is and is not capable of.

| Property | Meaning in the lecture | A question to ask |
|---|---|---|
| Challenging | Tasks are hard enough to expose behavioural or capability gaps | Is there headroom for the model to improve? |
| Natural | Tasks are realistic; they reflect what people want, not difficulty for its own sake | Do the tasks reflect real work? |
| Discriminative | It distinguishes between models, surfacing fine-grained differences | Does it separate the systems you care about? |
| Easy to run | Runnable with as few commands (ideally one) as possible | Can a classmate run it in an afternoon? |
| Easy to verify | Verification is smoothly runnable and a useful metric | Can tasks be verified automatically and correctly? |
| Interpretable | Easy to understand how the model acted; trajectories can be analysed | When an agent fails, can you tell why? |
| Durable | Resists contamination and gaming; the score means what it claims; the task cannot be reward-hacked | Is it resistant to shortcuts and contamination? |

For "easy to run" the slides give three concrete habits: one script that sets up everything, explicit system requirements, and configurations exposed on the command line instead of requiring edits to code.

### Where the tensions are

Why should the properties pull against each other? Some pairs:

- **Challenging versus discriminative.** A benchmark so hard that every system scores near 0% separates nobody; one so easy that all score near 100% separates nobody either. Discrimination peaks where scores are in the middle and spread out.
- **Natural versus easy to verify.** The lecture's own example is the task "Write a really good TV show". It is difficult and natural, but how would you grade it? Realistic tasks are often open-ended, and open-ended outcomes resist cheap verification.
- **Easy to verify versus durable.** The simpler the scoring rule, the easier it is to satisfy the rule without the underlying capability.

The "TV show" slide compares three ways of verifying such a task, and each has a characteristic weakness:

| Verification route | Idea | Weaknesses named in the lecture |
|---|---|---|
| LM as a judge | Have a language model score the script against a rubric | Favours length and its own style; gameable; varies by prompt and judge |
| Live evaluation | Release it and measure ratings, viewership, retention | Confounded by marketing; one sample per release; months per data point |
| Heuristics | Use a proxy such as winning an award or critic scores | Subjective, small juries; sparse winners; lagging results |

The point is not that one route wins but that a task is only as good as the cheapest verification you can *trust*. The next chapter builds the LM-as-a-judge route carefully; for now notice that every route trades one defect for another.

### Discrimination, measured

"Discriminative" can be given a number in the language of Section 13.5. Two systems are *separated* by a benchmark if the gap between their scores is large relative to $\text{SE}(d)$. This is our own framing, not a formula from the slides, but it uses nothing beyond the formulas above.

> **Worked example 13.7: a saturated benchmark and a healthy one**
>
> A benchmark has $n = 200$ tasks.
>
> **Saturated.** Two models score 96% and 97%. $\text{SE}(d) = \sqrt{0.96 \times 0.04/200 + 0.97 \times 0.03/200} = \sqrt{0.000192 + 0.0001455} = \sqrt{0.0003375} \approx 0.01837$. With $d = 0.01$, $z \approx 0.544$: no separation. To separate 96% from 97% at this rate you would need $n \ge 3.8416 \times 0.0675/0.0001 \approx 2593.1$, so at least 2594 tasks.
>
> **Healthy.** Two models score 40% and 55%. $\text{SE}(d) = \sqrt{0.24/200 + 0.2475/200} = \sqrt{0.0012 + 0.0012375} \approx 0.04937$. With $d = 0.15$, $z \approx 3.04$: clearly separated, with the same 200 tasks.
>
> So the same number of tasks is plenty in one regime and hopeless in the other. This is the quantitative reason benchmarks follow the lifecycle on the lecture's slide.

### The benchmark lifecycle

The lecture states a lifecycle, **propose, adapt, saturate, replace**, and gives successions as examples: exams go from MMLU to MMLU-Pro, GPQA and Humanity's Last Exam; coding from SWE-bench Verified to Multilingual, Pro and DeepSWE; web and computer use from WebShop to WebArena, OSWorld and BrowseComp; terminal tasks from Terminal-Bench 1.0 through 2.1 to 4.0; tool use and customer service from ToolEmu to tau-bench and tau-squared-bench. Each pair is a story in which models saturated the old benchmark (Worked example 13.7, first case) and the community built a harder one. The homework describes the same cycle: a well-posed benchmark gives a common yardstick, later work hill-climbs on it, and the limitations that remain motivate the next benchmark.

### A tour of agent benchmarks through the framework

The lecture's case studies apply the framework across domains. A useful exercise is to fill in the four parts for each. We list what the slides say about each benchmark and leave the exact tuple to Exercise 13.3.

| Benchmark | What the slides say |
|---|---|
| TextWorld | Procedurally generated text adventures; the agent reads room descriptions and types commands to complete quests |
| ALFWorld | Household tasks played as text games that mirror a 3D simulator |
| WebShop | Buy a product matching a user's instruction on a simulated shop; graded by how well the purchased item matches |
| SWE-bench | Resolve real GitHub issues in popular Python repositories; graded by running the repository's own unit tests |
| WebArena | Everyday web tasks on self-hosted copies of real sites; graded on the outcome |
| tau-bench | Customer-service agents follow domain policies while talking to a simulated user; graded on the final database state |
| Terminal-Bench | 89 hard tasks from real workflows done in a terminal, each with its own Docker environment and tests |
| OSWorld | Real desktop tasks across applications from screenshots; graded by checking the final system state |
| CodeClash | Agents improve their codebases over tournament rounds and then compete head to head; given goals, not instructions |
| BrowseComp | Obscure facts that take persistent browsing to find but are easy to verify once found |
| VendingBench | Run a simulated vending business over many days; scored by final net worth |
| AIRS-bench | 20 machine-learning research tasks from state-of-the-art papers; scored against human state of the art |

Notice how often the scorer inspects a *state* (final database, final system, unit tests of the repository) and how rarely it reads the agent's words. BrowseComp is the instructive exception in the other direction: the answer is a short fact, which is easy to check precisely because the difficulty was moved into the search.

## 13.7 Realistic scaffolding and reliability

### Scaffolding is part of the system under test

The agent you evaluate is not a bare model: it is a model inside a scaffold with a prompt, tools, a loop, memory and a stopping rule (Chapters 5 and 6). Two consequences follow.

First, the protocol must pin the scaffold, or declare it free (Section 13.4). The homework pins one: Harbor installs mini-SWE-agent in each container, but without pinned dependencies, so the provided `pinned_agent.py` installs exact versions to make runs reproducible. Second, the *natural* property of Section 13.6 applies to the scaffold too. A scaffold that the benchmark gives special tools no deployed agent would have makes the score hard to transfer to real use. A benchmark should resemble the situation in which the agent will actually work.

### Reliability: more than one success

A benchmark score averages outcomes. Users, however, meet the agent *repeatedly*. The course's opening lecture breaks reliability into three questions, which we reuse:

- **Consistency across runs.** Does the agent produce the same outcome when given the same task twice?
- **Robustness to perturbations.** How does it respond to small, realistic changes in prompts or tools?
- **Predictable failure modes.** When it fails, does it fail in legible, recoverable ways or unpredictably?

The same lecture points to a *capability-reliability gap*: an agent can be capable (it sometimes solves the task) without being reliable (it solves it every time). A single-attempt average blurs the two.

#### Two ways to aggregate $k$ attempts

Chapter 2 introduced pass@k and pass^k for sampling. They matter here as the two natural summaries of repeated attempts at one task. Let $p$ be the per-attempt success probability on a task, and let attempts be independent.

- **pass@k**, the chance that *at least one* of $k$ attempts succeeds: $1 - (1-p)^k$. It answers "can the agent do it if it may retry?".
- **pass^k**, the chance that *all* $k$ attempts succeed: $p^k$. It answers "can I rely on it every time?".

For $k=1$ they coincide with $p$; for $k>1$, pass@k rises toward 1 and pass^k falls toward 0 unless $p$ is 0 or 1. (The next chapter in the course schedule treats these non-determinism metrics again with judges and harness design.)

> **Worked example 13.8: capable but not reliable**
>
> One task with $p = 0.8$ and $k = 3$ attempts.
>
> - pass@3 $= 1 - 0.2^3 = 1 - 0.008 = 0.992$.
> - pass^3 $= 0.8^3 = 0.512$.
>
> The agent "can" do the task (99.2%), but a user who needs three runs in a row to succeed gets it only about half the time.
>
> Now five tasks with per-attempt probabilities $1, 1, 0.8, 0.5, 0$. The mean single-attempt score is $(1+1+0.8+0.5+0)/5 = 0.66$. With $k=3$:
>
> - pass@3 values: $1,\ 1,\ 0.992,\ 0.875,\ 0$, mean $3.867/5 = 0.7734$.
> - pass^3 values: $1,\ 1,\ 0.512,\ 0.125,\ 0$, mean $2.637/5 = 0.5274$.
>
> The same agent is "66%", "77%" or "53%" depending on the aggregate. This is why the protocol must name the aggregate, and why the transparency checklist asks for the number of runs.

Robustness and predictable failure are less easy to put in a formula, but both can be *measured* with a modest extension of what we have. For robustness, build a perturbed version of each task (a paraphrased request, a renamed file, a slightly different tool output) and report the drop in score from original to perturbed. For predictable failure, read the trajectories of failed runs and classify the failures; if a few categories explain most of them the agent fails predictably, which is also what the "interpretable" property of Section 13.6 makes possible.

## 13.8 Benchmarks with fewer examples

### The real problem

Running a large agent benchmark many times is slow and expensive: each rollout is many model calls. Can a smaller subset give almost the same information?

The course touches this in two places. The Week 7 evaluation lecture lists "tinyBenchmarks: Evaluating LLMs with Fewer Examples" as an additional reading, and the data-selection lecture (Chapter 12) lists tiny-but-targeted benchmarks among its topics. The retained course materials contain only these titles and one-line descriptions, not the paper's method. We therefore state clearly what follows: the sampling mathematics below is standard statistics, offered as *Beyond the course*, and it does not describe the cited paper's own estimators.

### Sampling a subset

Suppose the full benchmark has $N$ tasks, of which a fraction $p$ would be passed. Draw a random subset of $m$ tasks without replacement and measure the pass rate $\hat p$ on it. Let $X_j \in \{0, 1\}$ indicate that the $j$-th chosen task is passed. Then $\hat p = \frac{1}{m}\sum_j X_j$ and, writing $v = p(1-p)$ for the population variance of one indicator (we avoid $\sigma$, which is the stopping rule of Section 13.2),

$$
\operatorname{Var}(\hat p) = \frac{v}{m}\cdot\frac{N-m}{N-1} .
$$

The factor $(N-m)/(N-1)$ is the *finite-population correction*. Exercise 13.11 asks you to prove it. It equals 1 for $m=1$ and 0 for $m=N$, which is as it should be: using every task leaves no sampling error.

> **Worked example 13.9: how few tasks?**
>
> A benchmark has $N = 10{,}000$ tasks and an agent's true pass rate is $p = 0.6$.
>
> **Error of a small subset.** With $m = 100$: $\operatorname{Var}(\hat p) = \frac{0.24}{100}\cdot\frac{9900}{9999} \approx 0.0024 \times 0.9901 = 0.002376$, so $\text{SE} \approx 0.0487$. A hundred tasks give about $\pm 9.6$ points at 95% ($1.96 \times 0.0487$).
>
> **Subset size for a given precision.** To get a 95% half-width of $0.02$ we need $1.96^2 v (N-m)/((N-1)m) \le 0.02^2$. Writing $a = 1.96^2 \times 0.24 / 0.02^2 = 2304.96$ and solving for $m$ gives $m \ge aN/(N-1+a) = 23{,}049{,}600/12{,}303.96 \approx 1873.3$, so $m = 1874$.
>
> So a random 19% of the benchmark estimates one agent's score to within two points. For *comparing* two agents on a subset, the gap needs the larger sample sizes of Section 13.5, which is why tiny benchmarks are most useful when the agents are far apart or when the same subset is used for paired comparisons.

Random sampling is the baseline. The whole point of the tiny-benchmark literature is that cleverly *chosen* subsets (those that carry the most information about differences between models) can beat random ones. The course points at this idea under "finding maximally informative data" and does not reproduce the method in the materials retained for this book, so we do not either.

## 13.9 Homework 2: build, validate and report your own task

The second assignment of the course turns this chapter into a project. It has four parts worth 100 points in total: Basics (5%), running existing tasks (10%), making a task (70%), and peer review of three classmates' tasks (15%). The assignment says you may use AI coding tools, and also that an oral quiz will test whether you can explain your own design and code. We follow its structure.

### Basics and example runs

The Basics part installs the two pieces of infrastructure of Section 13.3. **Docker** runs software in isolated, reproducible containers. **Harbor** supplies the conventions for packaging a task, invoking an agent, verifying its work and recording the results. Harbor gives the request, environment and scorer of Figure 13.1 a standard on-disk representation (the folder of Worked example 13.2) and the wiring to launch an attempt, run the verifier and save reward and artefacts. In the assignment, Harbor orchestrates, Docker provides the environment and mini-SWE-agent is the scaffold under test.

You then run three tasks tracing the lineage of coding evaluations. First the HumanEval port, first with the *oracle* (the reference solution, which should receive full reward) and then with a real agent, inspecting the trajectory and the verifier logs. Then a task from SWE-bench Verified (a real GitHub issue from the Django repository), and a task from Terminal-Bench, followed by an analysis of agent trajectories. The handout notes that HumanEval tasks are now easy for current models and not very representative of present coding-agent work, which is why the later tasks follow.

Running the oracle first is a habit worth keeping. If the oracle does not get full reward, the task or the pipeline is broken, and no model result can be interpreted.

### The task you create

The task may target any capability that can be exercised and verified in its environment. The requirements, which we have already met as design principles, are:

- A clear problem statement testing a capability you can motivate.
- Meaningfully multi-turn work: explore, act, respond to observations.
- An environment that builds from a clean checkout and contains all initial assets.
- An oracle that receives full reward through the same verifier used for model attempts.
- A verifier that checks outcomes (file existence is not enough) and returns a reward in $[0, 1]$.
- A task that resembles plausible use of an agent, not a puzzle made hard by ambiguity, hidden assumptions or fragile infrastructure.

The handout draws the key distinction in one sentence: model failures count as evidence of difficulty only when the task is well specified, solvable, and failed for reasons connected to the capability being evaluated. You are also told to test incorrect and incomplete solutions against your verifier, and to check that correct approaches different from the oracle's are accepted.

### Five attempts and the report

Once the task is final you run **five independent attempts** with the same scaffold and model, and submit every artefact, not only the favourable runs. The graders re-run five fresh attempts with the same settings, and *their* runs determine the empirical difficulty score, while yours provide evidence for your report. The report is one page: the capability, the environment and initial assets, the verification strategy, the outcome of all five attempts, and the most informative success or failure. The provided template has four blocks: a description, a construction section, an outcomes table with one column per attempt (rows: verifier reward, wall-clock time, tokens or cost), and a self-assessment where you rate four axes from 1 to 5.

### The grading rubric as a checklist of this chapter

The task is worth 70 points:

| Criterion | Points | What is evaluated |
|---|---|---|
| Reproducibility | 10 | The environment builds, the task runs reliably from a clean checkout, the oracle gets reward 1, and all artefacts are present |
| Capability | 15 | A clear, well-motivated capability with a real-world application, requiring meaningful multi-turn work |
| Task-verifier fidelity | 15 | The verifier accepts correct outcomes and rejects incomplete or incorrect ones; statement and verifier describe the same task |
| Difficulty | 20 | 5 points if the agent succeeds in at most two of five attempts; 15 points if the failures reflect a genuine shortcoming in the targeted capability |
| Report | 10 | The five outcomes are accurately reported and thoughtfully interpreted |

Check the total: $10 + 15 + 15 + 20 + 10 = 70$. Note how the rubric mirrors Sections 13.3 to 13.6. Reproducibility is the environment and the *reproducible* score. Fidelity is statement-verifier agreement. Difficulty is *challenging*, but split so that most of its weight goes to *why* the agent fails. A task that an agent always fails because the request is ambiguous earns at most the 5 points of the 20, never the 15.

The fidelity criterion lists five checks, which together form a good test plan for your own verifier: every checked behaviour is stated or implied and every stated requirement is checked; incorrect and incomplete solutions are penalised; the starting state and a do-nothing agent receive 0; a correct solution that differs from the oracle is accepted; and the outcome is checked more thoroughly than file existence or keyword search.

> **Worked example 13.10: reading five attempts honestly**
>
> Suppose, with invented numbers, your five Gemini attempts on a task receive rewards $1, 0, 0, 0, 0$.
>
> - The point estimate of the success rate is $1/5 = 0.2$.
> - An exact 95% (Clopper-Pearson) confidence interval for a success probability, given one success in five, is about $[0.005,\ 0.716]$. Five attempts say almost nothing about the true rate. The honest summary is "low but not pinned down".
> - The "at most two of five" difficulty criterion is satisfied. If the true success rate were $0.2$ the chance of at most two successes in five is $0.942$; if it were $0.7$, the chance is only $0.163$. So meeting the criterion is mild evidence of a harder task, not proof.
>
> The *informative* part of the report is therefore not the count but the trajectories: did the four failures fail for the same reason, and was that reason the capability you meant to test? If three of the four failed because the instruction did not say which output file to write, you have found a fidelity defect, and the right response is to repair the task rather than celebrate its difficulty.

## 13.10 Exercises

1. **(Concept)** The lecture says an agent benchmark differs from an exam benchmark in input, interaction and output. State each difference, and give one reason each makes grading harder.
2. **(Computation)** An agent completes each of 15 required steps correctly with probability $\theta$, independently. (a) What task success rate results for $\theta = 0.97$? (b) What $\theta$ is needed for a 90% task success rate?
3. **(Concept)** Fill in request, environment, stopping criteria and scorer for the task "book a meeting for three people in a simulated calendar so that no one has a conflict". Say which of the four parts you would worry about first for fairness.
4. **(Computation)** Ten tasks need $2, 4, 6, 6, 9, 14, 18, 25, 30, \infty$ turns. Find the score for caps of 5, 10, 20 and 30, and the mean number of turns used per task at cap 20.
5. **(Computation)** A task has 4 fail-to-pass tests and 2 pass-to-pass tests. Using the reward $R = (f/4)\,u$ of Worked example 13.4, find the reward of (a) an agent that passes 3 fail-to-pass tests and breaks nothing and (b) an agent that passes all 4 but breaks one pass-to-pass test. Then compute (b) under the softer reward $R' = (f/4)(1 - b/2)$, where $b$ is the number of broken pass-to-pass tests.
6. **(Computation)** Agent A passes 62% and agent B 55% of $n = 150$ tasks. Compute $\text{SE}(d)$ and $z$, say whether the gap is distinguishable from noise at the 95% level, and find how many tasks would be needed if the true rates were these values.
7. **(Application)** A task is solved with probability $0.3$ per run. A paper reports it as "solved" if any of 10 runs succeeds. (a) What is the probability that this report says "solved"? (b) What is the probability that all 10 runs succeed? Which one would a deploying team care about?
8. **(Proof)** Derive the sample size formula $n \ge z^2\,(p_1(1-p_1) + p_2(1-p_2))/d^2$ for detecting a true gap $d$ between two independent pass rates, and evaluate it for $p_1 = 0.55$, $p_2 = 0.50$ and $z = 1.96$.
9. **(Concept)** Classify the three verification routes for the task "Write a really good TV show" against the properties of Section 13.6. For each route say which property it protects and which it breaks.
10. **(Computation)** Four tasks have per-attempt success probabilities $1, 0.9, 0.6, 0.2$. Compute the benchmark's mean pass@4 and mean pass^4, and compare both with the mean single-attempt score.
11. **(Proof)** For a population of $N$ tasks of which a fraction $p$ is passed, a subset of $m$ is drawn without replacement. Prove that $\operatorname{Var}(\hat p) = \frac{v}{m}\cdot\frac{N-m}{N-1}$ with $v = p(1-p)$. Evaluate the standard error for $N = 2000$, $p = 0.3$, $m = 200$.
12. **(Application)** Design a task on "diagnose and repair a failing scheduled job" with three fail-to-pass checks and one gating pass-to-pass check. Write its reward function, trace the do-nothing agent, an agent that fixes two of three, and the oracle, and list the five fidelity checks with one concrete test for each.
13. **(Computation)** Your five attempts earn rewards $1, 0, 0, 1, 0$. Compute the empirical success rate. What is the probability of seeing at most two successes in five attempts if the true rate is $0.4$? If it is $0.7$? What would you check in the trajectories?
14. **(Concept)** A student's task is failed in all five attempts because the request never says where to write the output file. Using the rubric of Section 13.9, which criteria are affected and what is the best repair?
15. **(Application)** A benchmark has 60 tasks. Current models score between 92% and 95%. Running it requires fourteen manual set-up steps, results are graded by a judge model without a rubric, and the task files appeared in a public repository two years ago. Audit it against the seven-property checklist. Also compute whether 92% versus 95% is distinguishable.

### Solutions

> **Solution 13.1**
>
> Input: an exam gives a prompt; an agent gets a task plus an environment to act in. The grader must now know the environment's starting state exactly, or results cannot be reproduced.
>
> Interaction: an exam is one response; an agent takes many turns of action and observation. There are many possible trajectories, so there is no single reference answer to compare with, and an early error can cause a later failure.
>
> Output: an exam yields text; an agent yields a trajectory and a changed environment. The grader must inspect the world (tests, database state, system state), which requires code that can run in the environment, and an outcome that looks correct may have been reached by an unintended route.

> **Solution 13.2**
>
> (a) $0.97^{15} = e^{15\ln 0.97} = e^{15 \times (-0.030459)} = e^{-0.45689} \approx 0.6333$.
>
> (b) We need $\theta^{15} = 0.9$, so $\theta = 0.9^{1/15} = e^{\ln(0.9)/15} = e^{-0.105361/15} = e^{-0.0070240} \approx 0.9930$. Check: $0.9930^{15} \approx 0.9000$. ✓
>
> Even 97% per-step reliability gives only 63% over 15 steps, and a 90% task rate needs 99.3% per step.

> **Solution 13.3**
>
> - Request: "Schedule a one-hour meeting for Ana, Ben and Chidi next week; none of them may have a conflict." The deliverable is a calendar event.
> - Environment: a simulated calendar service with the three users' existing events, the tools (list events, add event, find free times) and the date of "today".
> - Stopping criteria: a turn limit (say 20), a time limit, or the agent calling a "done" action.
> - Scorer: read the final calendar and check that exactly one new event exists, with all three attendees, one hour long, in the requested week and overlapping no existing event of any of the three. Reward 1 if all conditions hold, else 0 (or the fraction of conditions, if partial credit is wanted).
>
> For fairness the first worry is the request: "next week", "one hour" and which time zone must be unambiguous, or the scorer will reject valid answers (a fidelity defect). The stopping rule is second: a 5-turn cap would measure speed, not scheduling skill.

> **Solution 13.4**
>
> Cap 5: tasks needing 2 and 4 finish. Score $2/10 = 0.2$.
>
> Cap 10: add 6, 6, 9. Score $5/10 = 0.5$.
>
> Cap 20: add 14, 18. Score $7/10 = 0.7$.
>
> Cap 30: add 25, 30. Score $9/10 = 0.9$.
>
> Turns used at cap 20: $2, 4, 6, 6, 9, 14, 18, 20, 20, 20$ (the last three tasks need 25, 30 and forever, so they use all 20 turns). The total is $2 + 4 + 6 + 6 + 9 + 14 + 18 + 60 = 119$, so the mean is $11.9$ turns.

> **Solution 13.5**
>
> (a) $f = 3$, $u = 1$: $R = (3/4) \times 1 = 0.75$.
>
> (b) $f = 4$, $u = 0$ because a pass-to-pass test is broken: $R = 1 \times 0 = 0$. Under the softer reward with $b = 1$: $R' = (4/4)(1 - 1/2) = 0.5$.
>
> Under the gated reward the agent that did more work scores worse (0 versus 0.75), while the softer reward ranks them 0.5 versus 0.75 as well but with less severity. In both rewards the do-nothing agent scores 0 because $f = 0$.

> **Solution 13.6**
>
> $\text{SE}(\hat p_A) = \sqrt{0.62 \times 0.38/150} = \sqrt{0.0015707}$ and $\text{SE}(\hat p_B) = \sqrt{0.55 \times 0.45/150} = \sqrt{0.00165}$.
>
> $\text{SE}(d) = \sqrt{0.0015707 + 0.00165} = \sqrt{0.0032207} \approx 0.05675$.
>
> $z = 0.07/0.05675 \approx 1.234$. This is below 1.96, so the seven-point gap cannot be distinguished from noise at the 95% level.
>
> Needed tasks: $n \ge 1.96^2 \times (0.2356 + 0.2475)/0.07^2 = 3.8416 \times 0.4831/0.0049 \approx 378.8$, so at least 379 tasks.

> **Solution 13.7**
>
> (a) $1 - 0.7^{10} = 1 - 0.028248 = 0.9718$. The report would call a 30%-reliable task "solved" with probability about 97%.
>
> (b) $0.3^{10} = 5.9 \times 10^{-6}$, about six in a million.
>
> A deploying team that needs each run to work cares about (b). Reporting (a) alone, without the number of runs, is the cherry-picking of Section 13.5.

> **Solution 13.8**
>
> For a true gap $d = p_1 - p_2$ we want the observed gap to exceed $z\,\text{SE}(d)$. The observed gap has mean $d$ and standard error $\sqrt{(p_1(1-p_1) + p_2(1-p_2))/n}$, so the (approximate) condition is
>
> $d \ge z\sqrt{\frac{p_1(1-p_1) + p_2(1-p_2)}{n}}$.
>
> Both sides are positive, so squaring preserves the inequality:
>
> $d^2 \ge z^2\,\frac{p_1(1-p_1) + p_2(1-p_2)}{n} \quad\Longleftrightarrow\quad n \ge \frac{z^2\,(p_1(1-p_1) + p_2(1-p_2))}{d^2}$.
>
> (The second step multiplies by $n/d^2 > 0$.) Evaluate: $p_1(1-p_1) = 0.55 \times 0.45 = 0.2475$, $p_2(1-p_2) = 0.25$, sum $0.4975$, $d^2 = 0.0025$. So $n \ge 3.8416 \times 0.4975/0.0025 = 764.5$, and $n = 765$ tasks per agent. Sanity check: with $n = 765$, $\text{SE}(d) = \sqrt{0.4975/765} = 0.02550$, and $1.96 \times 0.02550 = 0.04998 \approx 0.05 = d$. ✓ (This is the condition for the *expected* gap to just reach the threshold; reliably detecting it with high probability needs more tasks.)

> **Solution 13.9**
>
> - LM as a judge: protects *easy to verify* (runs automatically, cheaply). Breaks *durable* (gameable, favours length and its own style) and risks *interpretable* because a judge's verdict varies by prompt and judge.
> - Live evaluation: protects *natural* (real viewers, real ratings) and is hard to game. Breaks *easy to run* and *discriminative*: one sample per release, months per data point, confounded by marketing.
> - Heuristics (awards, critic scores): protect *easy to verify* once the result exists and are fairly objective in the sense that they are recorded. Break *discriminative* (sparse winners), *natural* (a proxy, not the thing wanted) and speed (lagging results).
>
> No route satisfies all seven, which is the lecture's point about tension between properties.

> **Solution 13.10**
>
> Single-attempt mean: $(1 + 0.9 + 0.6 + 0.2)/4 = 2.7/4 = 0.675$.
>
> pass@4 for each task: $1$; $1 - 0.1^4 = 0.9999$; $1 - 0.4^4 = 1 - 0.0256 = 0.9744$; $1 - 0.8^4 = 1 - 0.4096 = 0.5904$. Sum $= 3.5647$, mean $= 0.891175$.
>
> pass^4 for each task: $1$; $0.9^4 = 0.6561$; $0.6^4 = 0.1296$; $0.2^4 = 0.0016$. Sum $= 1.7873$, mean $= 0.446825$.
>
> So the same agent is "67.5%", "89.1%" or "44.7%" depending on the aggregate. The mean pass@4 is above the single-attempt mean, which is above the mean pass^4, for every task with $0 < p < 1$ (because $p^4 < p < 1 - (1-p)^4$ there).

> **Solution 13.11**
>
> Let $Y_1, \dots, Y_N \in \{0, 1\}$ be the pass indicators of all tasks, with $\sum_i Y_i = Np$. Their mean is $p$ and their population variance is $v = \frac{1}{N}\sum_i (Y_i - p)^2 = p(1-p)$. Let $X_1, \dots, X_m$ be the indicators of the $m$ tasks drawn without replacement, and $D_j = X_j - p$.
>
> Each $X_j$ is equally likely to be any of the $N$ tasks, so $\mathbb{E}[D_j] = 0$ and $\operatorname{Var}(D_j) = v$. For $j \ne k$ let $c = \operatorname{Cov}(D_j, D_k)$; by symmetry it is the same for every pair.
>
> To find $c$, consider the sum over *all* $N$ tasks: $\sum_{i=1}^{N} (Y_i - p) = 0$ exactly, so its variance is zero. Draw all $N$ tasks one after another without replacement, so the draws are a random ordering of the whole population. Any two positions $j \ne k$ in that ordering have the same joint distribution as the pair of draws in our subset (each ordered pair of distinct tasks is equally likely), so they have the same covariance $c$, and every single draw has variance $v$. Then $0 = \operatorname{Var}\big(\sum_{i=1}^{N} D_i\big) = Nv + N(N-1)c$, hence $c = -v/(N-1)$.
>
> Now $\operatorname{Var}(\sum_{j=1}^m D_j) = mv + m(m-1)c = mv\left(1 - \frac{m-1}{N-1}\right) = mv\,\frac{N-m}{N-1}$. Since $\hat p - p = \frac{1}{m}\sum_j D_j$,
>
> $\operatorname{Var}(\hat p) = \frac{1}{m^2}\, mv\,\frac{N-m}{N-1} = \frac{v}{m}\cdot\frac{N-m}{N-1} .$ ∎
>
> Numbers: $v = 0.3 \times 0.7 = 0.21$, so $\operatorname{Var} = \frac{0.21}{200} \times \frac{1800}{1999} = 0.00105 \times 0.90045 = 0.00094547$ and $\text{SE} \approx 0.03075$. Check at $m = N$: the factor is 0, so no error. ✓

> **Solution 13.12**
>
> Task: "A scheduled job `backup.sh` has stopped producing archives. Find out why and repair it so that it creates a valid archive when run."
>
> Checks: three fail-to-pass checks (F1: running the job exits with status 0; F2: an archive file appears in the target folder; F3: the archive extracts and contains the expected files) and one gating pass-to-pass check (P: the job's existing configuration for another, working job is unchanged). Reward $R = (f/3)\,u$.
>
> - Do-nothing agent: $f = 0$, so $R = 0$ (starting state scores 0). ✓
> - Agent that fixes two of three (say F1 and F2 but the archive is incomplete) and leaves the other job alone: $R = 2/3 \approx 0.667$.
> - Oracle: $f = 3$, $u = 1$, $R = 1$. ✓
>
> Fidelity checks with one concrete test each: (1) *Stated and checked*: the request says "create a valid archive", and F3 checks that it extracts and contains the expected files. (2) *Incorrect and incomplete rejected*: an empty archive fails F3. (3) *Do-nothing gets 0*: run the verifier on the starting state and confirm. (4) *Alternative approach accepted*: fix the path via an environment variable instead of editing the script; F1 to F3 still pass. (5) *More than file existence*: F3 extracts the archive and compares contents instead of checking that a file exists.

> **Solution 13.13**
>
> Empirical success rate: $2/5 = 0.4$.
>
> If the true rate is $0.4$: $P(X \le 2) = 0.6^5 + 5(0.4)(0.6)^4 + 10(0.4)^2(0.6)^3 = 0.07776 + 0.2592 + 0.3456 = 0.68256$.
>
> If it is $0.7$: $P(X \le 2) = 0.3^5 + 5(0.7)(0.3)^4 + 10(0.7)^2(0.3)^3 = 0.00243 + 0.02835 + 0.1323 = 0.16308$.
>
> So two successes in five is quite compatible with $0.4$ and fairly unlikely if the true rate were $0.7$, but five attempts cannot settle it. In the trajectories, look at whether the three failures share a cause, whether that cause is the targeted capability, and whether the two successes took a legitimate route (not a shortcut the verifier accepts by mistake).

> **Solution 13.14**
>
> Task-verifier fidelity is hit first: the verifier checks a behaviour (the output location) that the statement neither says nor implies, so the agent cannot know it. Difficulty loses most of its weight: it may still get the 5 points for failing in at least three of five, but the 15 points require failures that reflect a *genuine shortcoming in the targeted capability*, and these failures do not. The report can still be scored well if it honestly diagnoses the defect.
>
> The best repair is to state the required output path in the request (which also makes the verifier's check an explicit requirement), rerun the oracle, and then repeat the five attempts. Loosening the verifier to search several locations is a second option only if the extra locations are all legitimate answers.

> **Solution 13.15**
>
> - *Challenging*: models score 92% to 95%, so headroom is small. Fails.
> - *Natural*: not stated; needs inspection of the tasks.
> - *Discriminative*: fails. $\text{SE}(d) = \sqrt{0.92 \times 0.08/60 + 0.95 \times 0.05/60} = \sqrt{0.0012267 + 0.0007917} = \sqrt{0.0020183} \approx 0.04493$, and $z = 0.03/0.04493 \approx 0.668$. The three-point gap is far within noise.
> - *Easy to run*: fails; fourteen manual steps instead of one script.
> - *Easy to verify*: weak; an unrubric'd judge is the "varies by prompt and judge" route.
> - *Interpretable*: unknown without trajectories.
> - *Durable*: fails on contamination; the task files were public two years ago.
>
> This benchmark is at the "saturate" step of the lifecycle and should be replaced or adapted.

## 13.11 Summary

An agent benchmark grades what an agent accomplished in an environment over many turns, not what it said. That changes the grading problem: there is no reference answer, the trajectory space is huge, small per-step errors compound, and any measure that becomes a target degrades. A task is made precise by four parts, **request, environment, stopping criteria and scorer**, which line up with the lecture's problem statement, environment, verification and evaluation protocol; a *protocol* fixes everything else about a run that affects the score. A score is trustworthy when it is **fair, reproducible, transparent and honest**. A benchmark is good to the degree that it is **challenging, natural, discriminative, easy to run, easy to verify, interpretable and durable**, with tensions between these and a lifecycle of propose, adapt, saturate, replace. Reliability adds consistency, robustness and predictable failure, which pass@k and pass^k summarise in opposite ways.

What to remember:

- Always report the stopping rule and the aggregate with the score; they can move it by tens of points.
- A gap between two scores needs a standard error, and sample size decides what gaps you can see.
- A verifier must give 0 to a do-nothing agent, 1 to the oracle, and accept valid alternatives.
- Run the oracle first, test shortcuts against the verifier, and report all attempts, not the best.
- Failures count as evidence of difficulty only if the task is well specified and solvable.
- A random subset of $m$ of $N$ tasks has variance $\frac{v}{m}\frac{N-m}{N-1}$ (beyond the course); cleverly chosen subsets are the subject of the tinyBenchmarks reading, which this book does not reproduce.

## Sources

- CS329Z, Engineering AI Agents, Stanford, Fall 2026. Course site: https://cs329z.stanford.edu/. Lecture 13 slides, "Evaluation Fundamentals and Benchmark Design" (Yang, Ryan and Yang): the definition of a benchmark, why benchmarks matter and Goodhart's law, the task formulation and evaluation protocol, the benchmark case studies, the seven properties, the benchmark lifecycle, and the fair, reproducible, transparent and honest score checklist.
- CS329Z Assignment 2, "Building an Evaluation Task" (handout and report template): Docker and Harbor basics, the humaneval-0 task layout, requirements and grading rubric for the task you create, the five-attempt protocol and the one-page report. Exercises 13.5, 13.12 and 13.14 are adapted from the structure of this assignment; their numbers are the author's.
- CS329Z course schedule and logistics pages: the 4-tuple description (request, environment, stopping criteria, scorer) and the reading list (Zhu et al., "Establishing Best Practices for Building Rigorous Agentic Benchmarks"; Press, "How to Build Good Language Modeling Benchmarks"; Polo et al., "tinyBenchmarks: Evaluating LLMs with Fewer Examples"). Only the titles of these readings are available in the materials used for this chapter; their contents are not described.
- CS329Z Lecture 1 slides: the reliability dimensions (consistency, robustness, predictable failure modes) and the capability-reliability gap.
- Supplementary, beyond the course: the standard error and sample-size formulas of Sections 13.5 and 13.6, the best-of-ten calculation of Worked example 13.6, the compounding model of Worked example 13.1, the pass@k and pass^k worked numbers of Worked example 13.8, the Clopper-Pearson interval of Worked example 13.10 and the finite-population correction of Section 13.8 are standard statistics worked out by the author. The 4-tuple-to-slide mapping table in Section 13.2 is the author's reading and not a quotation from the course.
