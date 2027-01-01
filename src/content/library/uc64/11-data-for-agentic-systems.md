## 11.1 Text is not enough: what an agent has to practise on

Chapter 9 optimized everything around the language model and left its weights frozen: prompts, demonstrations, tools and context. This chapter, which follows Lecture 11 of CS329Z, turns to the other lever, the model itself. The lecture's opening slide says it plainly: the weights are now what we are changing, and *data is the main lever for it*. The lecture's one-sentence summary is that language models have become dramatically better at agent tasks over the past two years, nearly entirely because a great deal of "agentic" data has been created at scale. So the question of the chapter is concrete: what does such data look like, where does it come from, and what does it teach, including the things you did not mean it to teach?

Start with why ordinary web text is not enough. The lecture contrasts two snippets about the same bug. On the web you find a question-and-answer post: someone asks about a `TypeError` in a function `parse_date()`, and an answer says to wrap the argument in `strptime()` first. In an environment, the same problem looks like a short session:

```
$ grep -rn parse_date src/
utils.py:42: def parse_date(s):
$ pytest tests/
FAILED: TypeError
$ edit src/utils.py
$ pytest tests/
1 passed
```

The post contains the *knowledge* that a fix exists. The session contains the *behaviour* of finding it: searching, running the tests, reading the failure, editing, and checking again, with real feedback after each action. A model that has only read posts has never had a command fail in front of it. The lecture's slogan is "web crawls show a lot of text; agents need environments to actually interact".

The lecture's phrase for what an agent needs is "conversations and environments". Conversations serve as **demonstrations**, recordings of an agent (or a person) acting. Environments are **places to practise**. We will make both words precise in Section 11.2.

### Why data is the differentiator

The slides give three kinds of evidence that data matters.

First, the lecture reminds us how little is public. The Llama 3 report devotes a section to its pre-training data, while several models whose weights are open come with no data release at all; and the lecture notes that frontier labs spend very large sums on data. Treat this as a statement about the industry, not as a number you can compute with.

Second, the lecture shows a case where the *same* base model and the *same* budget of supervised traces give different results depending on which traces are chosen. In the OpenThoughts-Agent paper (Raoof et al., 2026, as presented in the lecture), selecting the most effective subset of a fixed number of traces gave better performance across several benchmarks. The mechanism of selection is the subject of Chapter 12; here the point is only that two datasets of equal size are not equal.

Third, the lecture gives one data point on how much data each training stage uses, from the DeepSeek models. We work through it now, because it is a good first exercise in thinking about data in quantities.

> **Worked example 11.1: how much data, how much compute**
>
> The slide reports for DeepSeek-V3 about 14.8 trillion tokens of pretraining, 1.5 million supervised fine-tuning (SFT) examples, and, for the later V3.2 model, 85 thousand reinforcement-learning (RL) task prompts. It also gives the compute of V3 in H800 GPU hours: 2,664 thousand for pretraining, 119 thousand for the middle stage, and 5 thousand for post-training. The slide adds that a year later, in V3.2, the post-training budget exceeds 10% of the pretraining budget. Labs usually do not disclose such numbers, so this is a rare data point.
>
> *Compute shares.* The total is $2664 + 119 + 5 = 2788$ thousand GPU hours. Post-training is $5/2788 = 0.18\%$ of the total, and $5/2664 = 0.19\%$ of pretraining. The middle stage is $119/2664 = 4.5\%$ of pretraining. So in V3 the stage that teaches the model to behave as an assistant used about two thousandths of the compute of the stage that taught it language.
>
> *Data volume.* An SFT example is a whole conversation, not a token. Dividing, $14.8\times 10^{12}/1.5\times 10^{6} \approx 9.9\times 10^{6}$: pretraining saw about ten million tokens for every SFT example. And there are $1.5\times10^6/85\times 10^3 \approx 17.6$ SFT examples for every RL prompt.
>
> *What to take from it.* Post-training uses a tiny share of the compute and a tiny share of the examples, yet it is where the model learns to act. The lecture's V3.2 remark says that share is growing: when each post-training example is expensive to produce and to run (an RL prompt may require a full multi-step rollout in a sandbox), the cost is no longer small.

Be careful with the example. The numbers come from one family of models, and the slide does not say how many tokens each SFT example or RL rollout contains, so you cannot read off a token-for-token comparison between the stages.

> **Key idea: agent data is behaviour in a world**
>
> Pre-training text describes the world. Agent data records or creates *interaction* with a world: actions, the observations they cause, and a signal about whether the task was achieved. The rest of the chapter is about the two forms it takes (Section 11.2), where it comes from (Sections 11.4 to 11.7), and what can go wrong (Section 11.8).

## 11.2 Two kinds of agent data: trajectories and environments

### The real problem

You have a base model and you want it to be a better coding agent. What do you feed it? The lecture quotes Andrej Karpathy's two words, "conversations" and "environments", and gives them operational meanings. Each is a different kind of object, trained with a different algorithm, and confusing them leads to wasted effort.

### Definitions

A **trajectory** (also called a trace or rollout) is a recording of an agent solving a task. In the lecture's picture it is a sequence: the task (for example an issue text with a sandbox), then repeated *think*, *act*, *observe* steps, ending with *submit*. Write it as

$$
\tau = \big(x;\ (h_1, a_1, o_1), (h_2, a_2, o_2), \ldots, (h_T, a_T, o_T)\big),
$$

where $x$ is the task description, $h_t$ is the agent's reasoning ("thought") at step $t$, $a_t$ is its action (a tool call, a shell command, a click), and $o_t$ is the observation the world returned. This is the ReAct loop of Chapter 6 written as data.

An **environment** is a task together with a place to attempt it and a way to tell whether the attempt worked. The lecture draws it as three boxes: *Task*, *Sandbox*, *Verifier*. Write it as

$$
E = (x,\ S,\ v), \qquad r = v(\text{final state of } S) \in [0, 1],
$$

where $S$ is the sandbox (a container holding a repository, a browser, a database), and $v$ is the verifier, a function from the final state to a reward $r$. If this looks like Chapter 10's task (instruction, environment, verifier), it is: the lecture notes that the same figure returns when it discusses agent benchmarks. A benchmark task and a training environment are the same kind of object used for different purposes (Section 11.3).

The two objects feed two different training procedures.

- **Trajectories feed supervised fine-tuning (SFT).** The model imitates the recorded behaviour. The lecture's phrase: "the LM imitates behavior".
- **Environments feed reinforcement learning (RL).** The model attempts the task many times, the verifier scores each attempt, and the update favours the attempts with higher reward. In the lecture's words, "the LM practices ReAct".

The two meet in the middle: trajectories can be produced by running a language model on an environment and recording what it does. The lecture's training diagram shows one environment producing *many rollouts*, which are then either *curated* into SFT data (keep what is good, imitate it) or *scored* for an RL update (weight each attempt by its reward). Chapter 9 has the algorithms: SFT on agent rollouts in Section 9.7 and PPO and GRPO in Section 9.8. This chapter is about the objects they consume.

<!-- visual:f11-1 -->

The figure shows one environment feeding both procedures. Notice the two outputs of the rollout stage. On the left, the rollouts that pass are kept and become SFT examples. On the right, every rollout, passing or failing, receives a reward and enters the RL update. Failures are useless as SFT demonstrations but still informative for RL, because the contrast between a failed and a successful attempt at the same task is exactly what the group-relative advantage of Chapter 9 measures.

### Anatomy of a trajectory: what the loss is computed on

A trajectory is a long token sequence, but the model is not trained to predict all of it. The lecture's slide on the anatomy of a trajectory splits it in two.

- *Learned*: the agent's thoughts and actions, the tokens the model itself produced.
- *Context only*: the system prompt, the task, and the tool outputs. These appear in the input, so the model can read them, but they are not part of the training objective.

The reason is simple. The observation $o_t$ is produced by the world, not by the agent. If we trained the model to predict the contents of a test log or a web page, we would be teaching it to be a simulator of pytest output, and we would be spending most of the gradient on tokens it can never control. Also, the format of an action (a JSON tool call, a ReAct line, a code block) is dictated by the harness around the model, a point that matters in Section 11.8.

Let $y_1, \ldots, y_N$ be all tokens of the trajectory and let $m_t \in \{0, 1\}$ be a mask with $m_t = 1$ exactly when token $t$ is part of a thought or action. The SFT loss is

$$
\mathcal{L}(\theta) = -\frac{1}{\sum_{t} m_t}\ \sum_{t=1}^{N} m_t\, \log p_\theta\big(y_t \mid y_{<t}\big).
$$

Here $p_\theta(y_t \mid y_{<t})$ is the probability the model with weights $\theta$ gives to token $y_t$ after seeing all earlier tokens, *including* the masked ones. Masked tokens contribute no loss term but remain in the context, which is how the model learns to act *on* observations without learning to *write* them. (Chapter 4 showed the same idea for tool calls: the loss on the result tokens is skipped.) A sanity check: if every $m_t = 1$ we recover the ordinary language-model loss, and if no $m_t$ is 1 the denominator is zero and there is nothing to learn from, so a trajectory with no agent tokens must be discarded.

> **Worked example 11.2: a masked loss**
>
> A trajectory has a system prompt of 400 tokens and a task of 150 tokens. It then has three steps. Step 1: thought 60 tokens, action 25, observation 300. Step 2: thought 70, action 20, observation 500. Step 3: thought 40, action 15, observation 50.
>
> *Token counts.* Total tokens: $400 + 150 + (60 + 25 + 300) + (70 + 20 + 500) + (40 + 15 + 50) = 550 + 385 + 590 + 105 = 1630$. Learned tokens (thoughts and actions): $85 + 90 + 55 = 230$. Only $230/1630 = 14.1\%$ of the sequence is trained on.
>
> *Loss.* Suppose the average negative log-probability of the learned tokens is $0.8$ nats in step 1, $0.5$ in step 2 and $0.3$ in step 3, which is plausible for a model that has seen similar traces (a nat is the unit of $-\log$ with the natural logarithm). The sum over learned tokens is $85(0.8) + 90(0.5) + 55(0.3) = 68 + 45 + 16.5 = 129.5$, so $\mathcal{L} = 129.5/230 = 0.563$.
>
> *Why the mask matters.* The 1400 context tokens include 850 tokens of tool output. If they were not masked, those tokens would dominate the loss (850 of 1630), and the model would be rewarded for predicting log text rather than for choosing actions.

<!-- visual:f11-2 -->

The figure above draws this same example as a strip of 1630 tokens, with the learned segments coloured. Notice how short they are next to the observations between them.

### Where the reward in an environment comes from

For trajectories, the signal is built in: the target for each action token is the token in the recording, so "the reward comes from predicting the correct action". For environments there is a real question. Who decides whether an attempt succeeded? The lecture lays out a spectrum, from *reliable but narrow* to *general but fuzzy*:

| Reward source | How it works | Strength | Weakness |
|---|---|---|---|
| Code tests | A suite of unit tests that check the result deterministically | Reliable, cheap to rerun | Only exists for tasks that can be tested |
| Rubrics | An LM or a human checks whether a checklist is satisfied | Covers open-ended work | Checklist design, judge error |
| LM as a judge | A model looks at two or more solutions and ranks them | General | Biases and mistakes of the judge |
| Human preference | Live evaluation where people choose the best answer | Closest to what users want | Slow, expensive, hard to rerun |

The lecture says the course returns to reward types and LM-as-a-judge "thoroughly in 3 lectures"; Chapter 14 of this book covers it. For now, notice the connection to Chapter 10: a verifier is a classifier, and Section 10.5 showed that a verifier with sensitivity $s$ and specificity $t$ distorts the observed pass rate. The distortion that is a nuisance in evaluation becomes a *training signal* in RL, and Section 11.8 shows what a model does with a verifier that can be fooled.

### Why group size matters for environments

The environment side of the picture has one practical consequence that follows from the algebra of Chapter 9, and it is worth deriving because it tells you which environments are worth having.

GRPO (Section 9.8) samples $G$ rollouts for the same task and scores each with reward $r_i$. The advantage of rollout $i$ is

$$
\hat A_i = \frac{r_i - \mathrm{mean}(r_1, \ldots, r_G)}{\mathrm{std}(r_1, \ldots, r_G)} .
$$

Here is a small case. Take $G = 8$ rollouts with rewards $(1, 0, 0, 1, 0, 0, 0, 1)$. The mean is $3/8 = 0.375$ and the population standard deviation is $\sqrt{0.375 \cdot 0.625} = 0.4841$. A passing rollout has advantage $(1 - 0.375)/0.4841 = 1.291$ and a failing rollout has $(0 - 0.375)/0.4841 = -0.775$. As always the advantages sum to zero: $3(1.291) + 5(-0.775) = 3.873 - 3.873 = 0$.

Now suppose the task is too easy or too hard, so all eight rewards are equal. Then the mean equals every $r_i$, so every numerator $r_i - \mathrm{mean}$ is zero and the standard deviation is zero too. Taken literally the advantage is $0/0$; implementations add a small constant to the denominator, which makes every advantage exactly zero, and the whole group produces no gradient. Section 9.8 pointed this out and promised that Chapter 12 would treat it as a data problem. Here is the exact probability. Suppose the model passes this task with probability $p$ on each rollout, independently. A group is *informative*, meaning it contains both a pass and a fail, unless it is all pass (probability $p^G$) or all fail (probability $(1-p)^G$). These two events are mutually exclusive when $G \geq 1$ (a group cannot be both), so

$$
P(\text{informative}) = 1 - p^{G} - (1-p)^{G}.
$$

For $G = 8$ and $p = 0.5$ this is $1 - 2/256 = 0.992$. For $p = 0.05$ it is $1 - 0.05^8 - 0.95^8 = 1 - 0.6634 = 0.337$, because the all-fail group is the common outcome. By symmetry $p = 0.95$ gives the same value, now because the all-pass group is common.

> **Worked example 11.3: a pool of environments**
>
> A pool has five tasks, whose current pass rates are $0$, $0.1$, $0.5$, $0.9$ and $1$. With $G = 8$, the informative-group probabilities are $0$, $1 - 0.1^8 - 0.9^8 = 0.5695$, $0.9922$, $0.5695$ and $0$. Their average is $(0 + 0.5695 + 0.9922 + 0.5695 + 0)/5 = 0.426$. Only 43% of the rollouts' budget, in expectation, produces any learning signal, even though three of the five tasks are individually "possible". Replacing the two degenerate tasks (never solved, always solved) with two tasks of pass rate $0.5$ would raise the average to $(0.5695 + 3 \times 0.9922 + 0.5695)/5 = 0.823$.

<!-- visual:f11-3 -->

The figure plots $1 - p^G - (1-p)^G$ for $G = 4, 8, 16$. Notice three things. The curve is symmetric around $p = 1/2$. Larger groups widen the useful band, so a task with $p = 0.05$ is informative 19% of the time for $G = 4$ but 56% of the time for $G = 16$. And no curve is useful at the ends: environments that the model always or never solves are wasted compute, which is why the lecture's follow-up, Chapter 12, keeps tasks "the model sometimes solves" and refreshes the pool as the model improves.

## 11.3 Data for optimization versus data for evaluation

### The real problem

Everything in this chapter can be used in two ways. A set of tasks with verifiers can *train* an agent (optimization), or it can *score* an agent (evaluation). The ingredients are identical: an instruction, a sandbox, a checker. Yet the two jobs make opposite demands, and mixing them up produces numbers that look good and mean nothing.

The lecture marks the connection itself: the post-training task figure "you'll see this figure again when we discuss agent benchmarks", and the chapter that follows the lecture, data selection, ends with the question "how do we know the agent actually improved?" We put the contrast in a table.

| | Optimization data | Evaluation data |
|---|---|---|
| Purpose | Change the model | Measure the model |
| Size | As large as can be afforded; the DeepSeek slide reports tens of thousands of RL prompts and millions of SFT examples | Often hundreds of tasks, each one trusted and checked |
| Verifier | Must be cheap and automatic; some noise tolerable | Must be accurate; errors bias the score (Chapter 10) |
| Difficulty | Tasks the model sometimes solves (Section 11.2) | A spread of difficulty that can show progress |
| Who may see it | The model, repeatedly | The model never, before the test |
| Failure mode | Reward hacking, overfitting a scaffold (Section 11.8) | Contamination, selection bias |
| Lifetime | Refreshed as the model improves | Frozen, versioned, retired when leaked |

The last row of failure modes is where the real danger sits. We examine three ways data for one job leaks into the other.

### Leak 1: the same task on both sides

If a task appears in training and also in the test set, the score measures memory. The lecture gives real evidence that this is not hypothetical. It shows a study ("The SWE-Bench Illusion", Liang et al., 2025) in which models name the buggy file from the issue text alone 76% of the time on SWE-bench Verified, against up to 53% on repositories outside SWE-bench. And it shows that OpenAI stopped treating SWE-bench Verified as an evaluation they track after finding that their models could recite issue descriptions and fixes from memory; the slide displays a prompt in which a model is asked to reconstruct a task's description and diff from the task identifier and a hint.

A simple model shows how memory distorts a score. Suppose a fraction $m$ of the benchmark's tasks have been memorized and are always passed, and the rest are solved with the model's real skill probability $p$. The observed pass rate is

$$
\hat p = m + (1 - m)\, p, \qquad\text{so}\qquad m = \frac{\hat p - p}{1 - p}.
$$

This is the same algebra as the verifier-error correction in Section 10.5, with memory playing the role of a lenient verifier. Beyond the course: if we treat the lecture's 53% as the skill-based rate and 76% as the observed rate, then $m = (0.76 - 0.53)/(1 - 0.53) = 0.489$, about half of the tasks. The two numbers measure a different thing (naming the buggy file is not resolving the issue), and the "up to" in the source makes 53% an upper estimate, so treat this as an illustration of the formula, not as a finding. Check the formula: with $m = 0$ it gives $\hat p = p$, with $m = 1$ it gives $\hat p = 1$.

### Leak 2: the same repository on both sides

Leaks are subtler than identical tasks. Tasks mined from the same GitHub repository share code, naming conventions and often the bug itself in a different guise. Consider the lecture's SWE-rebench pipeline, which mined 21,336 tasks from 3,468 repositories: an average of $21336/3468 = 6.15$ tasks per repository. If the data are split *by task* at random, with a fraction $\eta$ held out for test, then a held-out task from a repository with $L$ tasks has $L - 1$ siblings. Treat each sibling as independently held out with probability $\eta$ (an excellent approximation when there are many tasks overall), so it is in the training set with probability $1 - \eta$ and all $L - 1$ are in the test set with probability $\eta^{L-1}$. The probability that at least one sibling is in training is

$$
1 - \eta^{\,L-1}.
$$

For a 90/10 split ($\eta = 0.1$) and a repository with $L = 6$ tasks this is $1 - 0.1^5 = 0.99999$. A random task-level split puts a near-certain neighbour in the training set. The remedy is to split by *repository* (or by time), so that no repository appears on both sides. The lecture's SWE-rebench title, "decontaminated evaluation of software engineering agents", signals that the same pipeline that creates training tasks is also used to build evaluation tasks, which only works if the two pools are disjoint by construction.

### Leak 3: selecting on the test set

The third leak is quiet and needs no memorization. Suppose you train $K$ candidate models (or $K$ checkpoints, or $K$ prompt variants) and report the score of the best one on the same test set that you used to choose it. Even if all candidates are exactly equally good, the maximum of $K$ noisy scores is above the true value.

Let each candidate have true pass probability $p$ and be scored on $n$ independent tasks, so its observed score is $X/n$ with $X \sim \mathrm{Binomial}(n, p)$. For the maximum over $K$ candidates whose scores are independent, $P(\max \leq k) = F(k)^K$ where $F$ is the Binomial cumulative distribution function. (Independence is the worst case for the curse. Candidates that make the same mistakes, such as checkpoints of one run, have correlated scores and a smaller inflation; it never goes away unless the candidates are identical.) Then

$$
\mathbb{E}\big[\max_j X_j\big] = \sum_{k=0}^{n} k\,\Big(F(k)^K - F(k-1)^K\Big), \qquad F(-1) = 0 .
$$

> **Worked example 11.4: the winner's curse**
>
> Ten checkpoints, all with true pass rate $p = 0.5$, are each scored on the same $n = 100$ tasks. One checkpoint is no better than another, yet the best observed score is, in expectation, $0.577$. (The formula above, evaluated exactly, gives $\mathbb{E}[\max]/n = 0.5768$.) With $K = 2$ it is $0.528$, with $K = 5$ it is $0.558$ and with $K = 20$ it is $0.593$. Each one is an overstatement of a true $0.5$.
>
> The size of the standard error shows why: a single score has standard deviation $\sqrt{0.25/100} = 0.05$, and the best of ten is typically about $1.5$ standard errors above the mean. With $n = 400$ the standard error is $0.025$ and the best-of-ten average is $0.538$: more tasks shrinks the curse but does not remove it.
>
> The fix is a *second, fresh* test set used once. A checkpoint chosen on the first set and scored on an untouched second set has expected score $0.5$, the truth.

<!-- visual:f11-4 -->

The figure plots the expected best-of-$K$ score for $n = 100$ and $n = 400$. Notice that the curve climbs fastest for the first few candidates, which is when a team tries its first handful of ideas and feels the largest gain from "just picking the best".

The lecture meets this problem twice without naming it. In OpenThoughts-Agent, an RL run peaked and then collapsed as the policy over-explored and timed out, and the team shipped the checkpoint from before the collapse (Section 11.8). Choosing that checkpoint is a selection among many on an evaluation, so the evaluation used for the choice should not be the one you quote.

### Rules that follow

1. Separate the pools at construction time, by repository, project or date, not by random task.
2. Keep an untouched evaluation set that is used only to report, never to choose.
3. Version evaluation sets and retire them when contamination is evidence, as the lecture's SWE-bench Verified example shows (Chapter 10, Section 10.9, covers versioning).
4. For optimization data, spend effort on the verifier you will train against; for evaluation data, spend effort on its accuracy. The first can be noisy, the second cannot.

## 11.4 Where agent data comes from: five strategies

### The real problem

A frontier model may need millions of trajectories and tens of thousands of environments. Nobody can hire enough people to write them. The lecture spends its longest section, 45 of its roughly 80 minutes, on strategies for collecting large groups of environments, tasks and trajectories, and gives one rule for reading all of them: for each strategy, consider its **cost**, its **realism** (how much it resembles what real users and real systems do), and its **scalability**, and ask why or why not it works for a given domain.

The five strategies run roughly from most realistic and expensive to most scalable and least realistic:

1. Human demonstrations.
2. Data mined from the web and the world.
3. Synthesized tasks (and environments).
4. Synthesized trajectories.
5. Simulated users and environments.

<!-- visual:f11-5 -->

The figure places the strategies and the systems the lecture uses to illustrate each on one page. Look first at the horizontal axis, which orders them by how much of the pipeline is done by people, and notice that the verifier column never disappears: even the most automated strategies keep some check that a trajectory or task is valid.

### Strategy 1: human demonstrations

*The recipe.* The lecture draws five steps: **define** task goals on real sites or apps; an annotator **performs** each task by hand; a recorder **logs** every screen state, click and keystroke; the data are **filtered** to drop failed or noisy runs and to verify success; and the result is **packaged** as task and step pairs, optionally with reasoning. The output is a trajectory of the form

$$
x \to (\text{screen}_1, \text{action}_1) \to (\text{screen}_2, \text{action}_2) \to \cdots \to (\text{screen}_n, \text{action}_n).
$$

*Two case studies.* Mind2Web (Deng et al., NeurIPS 2023) had crowdworkers record action sequences in a recording tool on 137 real websites across 31 domains; the slides give 2,350 tasks (the lecture also says "2,000+" in its heading). OpenCUA (Wang et al.) instead installs an app on annotators' *own* computers that records screen video, mouse and keyboard, yielding 22.6 thousand tasks across Windows, macOS and Ubuntu. The lecture's comparison table is worth reading as a design choice rather than a score:

| | Mind2Web | OpenCUA |
|---|---|---|
| Who records | Crowdworkers in a recording tool | Annotators on their own computers |
| Environment | Web only: 137 sites, 31 domains | Desktop: 3 operating systems, 200+ apps and sites |
| Recorded | Actions and a page snapshot per step | Video, inputs, accessibility tree |
| Tasks | 2,350 | 22.6 thousand |
| Reasoning | None; raw actions only | Synthetic, added for each step |

OpenCUA has about $22600/2350 \approx 9.6$ times as many tasks, covers whole desktops instead of the web, and, notably, adds *reasoning* afterwards: people record what they did, not why, so a model writes the thought that would explain each step. That is an early instance of the synthetic strategies that follow: even the "human" dataset is partly machine-made.

*Strengths and limits.* Human demonstrations are the most realistic: they are what real people do on real sites. They are also the hardest to scale, since each trajectory costs annotator time, and they have a subtle coverage issue: people record what they choose to do, not what an agent will get wrong.

### Strategy 2: mined from the web and the world

*The idea.* The internet already contains traces of people doing things; convert them. The lecture's table has three raw sources and three conversion steps.

| Raw source | Where the task comes from | Where the actions come from |
|---|---|---|
| Code history: GitHub issues and the pull requests (PRs) that fixed them | The issue text becomes the instruction | Parse the diff of the fix |
| Written tutorials: how-to guides | The guide title is the instruction | The guide's steps |
| Videos: screen recordings and gameplay | The video's goal is the instruction | Label the video with an *inverse dynamics model* |

The third step is common to all of them: **replay and verify**. Rerun the recovered steps in a live environment and keep the runs that succeed, so the output is a trajectory, an instruction, observation and action steps, and a pass or fail signal.

An *inverse dynamics model* predicts, from two consecutive frames of a screen, which action (a click, a keystroke) must have happened between them. That is the reverse of the usual direction (predict the next frame from the action), and it turns silent video into labelled actions.

*Four systems from the lecture.*

- **SWE-rebench** (code): a fully automated pipeline mined 21,336 verifiable tasks from 3,468 GitHub repositories, including environment setup and test validation.
- **AgentTrek** (web): harvest how-to tutorials from the web, have a vision-language-model agent replay them in a real browser, and keep the verified runs, at \$0.55 per trajectory.
- **VideoAgentTrek** (computer use): an inverse dynamics model labels 39 thousand YouTube screen-recording tutorials with clicks and keystrokes, yielding 1.52 million interaction steps: about $1.52\times10^6/39\times10^3 = 39$ steps per video.
- **Synatra** (web), which the lecture files under both mined and synthesized because it starts from tutorials but never runs them: an LLM rewrites wikiHow tutorials and random web pages into 100 thousand step-by-step demonstrations, at \$0.031 each, which the slide puts at 3% of the human cost.

> **Worked example 11.5: cost per trajectory**
>
> The slide's two unit costs are \$0.031 (Synatra) and \$0.55 (AgentTrek). If \$0.031 is 3% of human cost, a human demonstration costs about $0.031/0.03 \approx \$1.03$. For 100 thousand trajectories: Synatra costs $100000 \times 0.031 = \$3{,}100$; AgentTrek costs $100000\times0.55 = \$55{,}000$; a human pipeline at \$1.03 would cost about \$103{,}000. AgentTrek is $0.55/0.031 \approx 17.7$ times as expensive as Synatra per sample.
>
> Why would anyone pay 17.7 times as much? The next comparison table answers it: AgentTrek's trajectories contain *real* screenshots and accessibility trees from an executed browser, and a judge has verified that the run succeeded. Synatra's observations are text synthesized by a model, and no step was ever executed. Cheaper per sample does not mean cheaper per useful sample, which is the subject of Section 11.5.

The lecture then asks the reader to compare Synatra and AgentTrek directly:

| | Synatra | AgentTrek |
|---|---|---|
| Raw source | wikiHow articles and random web page snapshots | How-to tutorials filtered from the RedPajama web crawl |
| How steps are made | An LLM writes them offline; no step is ever executed | A vision-language-model agent replays them live; a vision-language-model judge keeps successes |
| Observations | Synthesized page text, no screenshots | Real screenshots and accessibility trees |
| Cost per sample | \$0.031 | \$0.55 |
| Model trained | CodeLlama-7B, text only | Qwen2-VL (vision) and Qwen2.5 (text) |

### Strategy 3: synthesized tasks and environments

*The idea.* If an environment is a task, a sandbox and a verifier (Section 11.2), try to build all three automatically. The lecture's table has two columns.

| | Code agents (SWE-smith, R2E-Gym) | Tool-use agents (AgentScaler) |
|---|---|---|
| Environment | A Docker image of a real repository that can run its tests | A simulated database behind real API schemas |
| Task | An injected bug or reverted commit, plus an LM-written issue | A goal built from a chain of dependent tool calls |
| Verifier | Tests that fail before the fix and pass after | The final database state matches the expected one |

The code verifier deserves a sentence of explanation. A *fail-to-pass* test is a test that fails on the broken repository and passes once the correct fix is applied. If you create the bug yourself (inject it, or revert a known commit), you know a fix exists, and the tests that flip from failing to passing *are* the verifier. No human has to decide what "solved" means.

- **SWE-smith** (code): inject bugs that break existing tests in 128 Python repositories and have an LM write the issue text, yielding 50 thousand tasks from about 20 hours of human work. That is $50000/20 = 2500$ tasks per human hour.
- **R2E-Gym** (code): turn ordinary commits into 8.1 thousand executable tasks by generating tests and back-translating code changes into issue text, with no human-written PRs.
- **AgentScaler** (tools): build verifiable simulated environments from real APIs by treating each tool call as a read or a write on a database. The final state of the database can then be compared with the intended state, which is exactly the grader the lecture later attributes to τ-bench.

The shared principle: the more of the environment is under your control, the cheaper it is to build a verifier. Real websites are hard to verify; a database you wrote is easy.

### Strategy 4: synthesized trajectories

*The idea.* Given a task or an environment, let a model write or run the steps itself, and let a filter keep the good ones. The lecture distinguishes two orders of work.

- **Instruction first** (Synatra). Start from a task or tutorial; an LLM writes the steps *without running them*; a filter drops invalid samples.
- **Interaction first** (OS-Genesis, NNetNav). Explore the environment freely; *then* label what the run accomplished, in hindsight; score and prune the runs.

The second order is the more surprising one. A model clicks around an app with no goal, and afterwards another model asks, "what task would this sequence of clicks have accomplished?" The answer becomes the instruction. This is **hindsight labelling**, and it fixes the hardest part of data creation, writing realistic tasks, by *deriving* the task from behaviour that did happen.

- **OS-Genesis** (computer use): explore apps first, then infer the task each interaction accomplished; a reward model grades the runs; the lecture reports that this nearly doubled the success rate on AndroidWorld.
- **NNetNav** (web): an LM explores websites as a sampled *persona*, another labels the run in hindsight, and runs that cannot be labelled are pruned early.

### Strategy 5: simulated users and environments

*The idea.* A language model can stand in for the person, for the world, or for both, so that "the agent gets unlimited practice without real people or real systems". The lecture's diagram has two simulators around the agent in training.

- A **simulated user** is an LLM playing the person: it produces requests, follow-ups and reactions. Examples: τ-bench, where an LLM plays the customer in retail and airline support chats and grading compares the final database state with the goal; and APIGen-MT, where LLM reviewers vet task blueprints (each with ground-truth actions) and a simulated human chats with the agent to turn each blueprint into a multi-turn trajectory.
- A **simulated environment** is an LLM that predicts the next state and reward: actions go in, next state and reward come out. Example: DreamGym, an LLM "experience model" that predicts the next state and reward in text, replacing costly real rollouts during RL training.

The slide states payoff and risk in six words each: *cheap, unlimited practice* against *agents learn simulator mistakes*. The risk is not hypothetical, and it can be quantified.

> **Worked example 11.6: how simulator errors compound**
>
> Beyond the course: suppose a simulated environment returns a wrong next state, one a real system would not produce, with probability $\epsilon$ at each step, independently. A trajectory of $H$ steps is entirely faithful with probability $(1 - \epsilon)^H$. With $\epsilon = 0.02$ and $H = 30$: $0.98^{30} = 0.545$. Only about half of the 30-step trajectories contain no simulator error at all. With $\epsilon = 0.01$ it is $0.99^{30} = 0.740$; with $\epsilon = 0.05$ it is $0.95^{30} = 0.215$. Doubling the horizon squares the faithful fraction, which is why long-horizon agent tasks are the hardest to simulate.
>
> Two things this model leaves out matter. Errors are not independent: a simulator that is wrong once usually stays in a wrong world. And not every error matters to the task. The model is an upper bound on how fast fidelity decays, not a measurement.

### Choosing among the five

There is no best strategy, only a match between the strategy and what is cheap to check. The lecture's takeaways say it in four lines: humans are realistic but costly, and demonstrations are hard to scale; mined traces are cheap, because code, tutorials and videos convert; synthesis scales cheaply, because models write steps and build tasks; and simulators give endless practice but their errors get learned too. A practical rule that follows from Section 11.2: if you can write a verifier, build environments (strategies 3 and 5) and train with RL; if you can only judge a final answer by eye, collect trajectories (strategies 1, 2 and 4) and train with SFT.

## 11.5 Synthetic data and annotation with language models

### The real problem

Strategies 2 to 5 all put a language model somewhere in the loop: to write steps, to label a run, to grade it, or to play the user. The additional reading for this lecture, Tan et al., "Large Language Models for Data Annotation and Synthesis: A Survey" (EMNLP 2024), is a survey of exactly this practice. This section is not a summary of that survey, which is outside the retained lecture materials; it extracts, from the lecture's examples, the three jobs a model can do and the one calculation that governs all of them.

The three jobs are:

- **Generating** content that did not exist: tasks, tutorials rewritten as steps, simulated users' messages.
- **Annotating** content that exists: labelling a recorded run with the task it accomplished (hindsight labelling), adding the reasoning behind a human's action (OpenCUA), writing the issue text for an injected bug (SWE-smith).
- **Judging** content: a reward model or LLM judge that decides which runs to keep (OS-Genesis, AgentTrek's judge, APIGen-MT's reviewers).

The governing calculation is a filter's accuracy, because every pipeline ends with "keep the good ones".

### Yield, precision and cost per kept trajectory

Suppose a pipeline makes $N$ attempts, each costing $c$ dollars. A fraction $s$ of attempts are really successful. The filter (a replay check, a judge, a reward model) keeps a successful attempt with probability $\alpha$ (its *sensitivity*, or true-positive rate) and keeps a failed attempt with probability $f$ (its *false-accept rate*, equal to $1 - $ specificity in the notation of Chapter 10). Then, in expectation,

$$
\text{good kept} = N s \alpha, \qquad \text{bad kept} = N (1 - s) f, \qquad \text{kept} = N\big(s\alpha + (1-s) f\big).
$$

The **precision** of the kept set is the fraction that is actually good,

$$
\pi = \frac{s\alpha}{s\alpha + (1-s)f},
$$

and the **cost per kept trajectory** is $Nc/\text{kept}$, while the cost per *good* kept trajectory is $Nc/(N s\alpha) = c/(s\alpha)$. The last formula is the important one: a cheap attempt with a low success rate is not cheap.

This is Chapter 10's confusion-matrix algebra again, now applied to a filter that decides what to train on. There the false positives inflated a score; here they become training examples that teach the wrong thing.

> **Worked example 11.7: a replay-and-judge pipeline**
>
> A pipeline makes $N = 1000$ attempts at \$0.20 each (total \$200). Of these, a fraction $s = 0.4$ really succeed. The judge keeps 90% of true successes ($\alpha = 0.9$) and wrongly keeps 15% of failures ($f = 0.15$).
>
> *Counts.* Good kept: $1000 \times 0.4 \times 0.9 = 360$. Bad kept: $1000 \times 0.6 \times 0.15 = 90$. Kept in total: $450$.
>
> *Precision.* $\pi = 360/450 = 0.80$. One in five of the examples we would train on is a failure that the judge let through.
>
> *Costs.* Cost per kept trajectory: $200/450 = \$0.444$. Cost per *good* kept trajectory: $200/360 = \$0.556$, which equals $c/(s\alpha) = 0.20/0.36$.
>
> *What a better judge buys.* Reduce the false-accept rate to $f = 0.05$: bad kept becomes $30$, kept $390$, precision $360/390 = 0.923$, and the cost per kept example rises slightly to $200/390 = \$0.513$, because we throw away more. A better filter makes the kept set purer and usually smaller.

<!-- visual:i11-1 -->

The interactive lets you move $s$, $\alpha$ and $f$ and watch the funnel from attempts to kept examples. Try three experiments. Set $f = 0$ and see that precision is 1 but cost per good example does not change, since $c/(s\alpha)$ does not involve $f$. Raise $s$ from 0.1 to 0.6 with the judge fixed: the cost per good example falls by a factor of six, which is why easier tasks (and stronger generators) matter as much as better judges. Then set $s$ near 0.05 with $f = 0.15$ and watch precision collapse below 0.3: when real successes are rare, a modest false-accept rate lets the junk dominate.

### Hindsight labelling

Interaction-first synthesis (Section 11.4) inverts the usual order. Instead of "task, then attempt, then judge", it is "attempt, then task, then judge". Let a random exploration produce a run $\rho$. A labeller proposes a task description $\hat x$ such that the run would have been a successful solution of $\hat x$. This always yields a *consistent* pair (task, solution), unlike forward generation where most attempts fail. The remaining risk is that the label is wrong or trivial: "the user clicked around" is a true description of every run. NNetNav's early pruning of runs that cannot be labelled, and OS-Genesis's reward-model grading, are the filters that remove those.

### When an annotator can be trusted: majority vote

If several independent annotators label an item and each is correct with probability $q$, the majority of three is correct with probability

$$
P_3 = q^3 + 3q^2(1 - q) = 3q^2 - 2q^3 .
$$

For $q = 0.8$: $3(0.64) - 2(0.512) = 1.92 - 1.024 = 0.896$. Three mediocre annotators beat one. The lecture's companion on data quality uses the idea in the SWE-bench Verified construction (93 Python developers annotated 1,699 samples, each sample labelled by three annotators and the highest-severity label kept, a different aggregation rule from majority vote).

The independence assumption is the weak point when annotators are language models. Beyond the course: suppose that on a fraction $h = 0.2$ of items the models share a blind spot and all give the same wrong label, while on the rest they are independent with $q = 0.8$. Then the majority accuracy is $0.8 \times 0.896 + 0.2 \times 0 = 0.717$, and a single annotator is right on $0.8 \times 0.8 = 0.64$ of items. The three-model vote improves on one model by only 7.7 points, instead of the 9.6 points the independent calculation promised, and no number of additional identical models can repair the $h$ items they all get wrong. Diversity of annotators (different models, humans spot-checking) buys more than count.

> **Warning: a synthetic dataset inherits its generator's blind spots**
>
> A filter built from the same kind of model as the generator tends to approve what the generator finds plausible. Check a sample by hand, keep a small human-labelled audit set, and measure the filter's $\alpha$ and $f$ on it, as Chapter 10 measured a verifier's $s$ and $t$.

## 11.6 Collecting data from human-agent interaction

### The real problem

Every strategy so far produces data *before* the agent meets a user. Once agents are deployed, the people using them produce a continuous stream of data about what works. The course schedule lists "collecting data from human-agent interaction" as part of this lecture. The retained materials treat the topic mainly in the later lecture on proactive agents (Chapter 17 of this book) and in the lecture on LLM judges; this section draws on those, and says where each claim comes from.

There are three kinds of signal in the materials.

**Preference comparisons.** The lecture on LLM judges recalls "Learning to summarize from human feedback" (Stiennon et al.): collect human comparisons between summaries, train a reward model to predict the preferred one, then use it as the reward to fine-tune a summarizer with RL. Human voting is described there as the gold standard, with high fidelity to reality, but expensive (every new model needs a new round of raters), subject to disagreement (two raters can differ), and hard to rerun (rater pools and contexts change).

**Recorded behaviour.** In the proactive-agents lecture, *next action prediction* treats a person's computer use as a sequence of events $\mathcal{E} = \{e_1, \ldots, e_T\}$ and trains a model to predict future events from recent ones,

$$
\mathcal{E}_{t+1:t+h} \sim p_\theta\big(\,\cdot \mid \mathcal{E}_{t-k:t}\big),
$$

where $k$ is the length of the past window and $h$ the length of the future window. No one has to label anything: the next event is the label. The lecture reports a tool, NAPsack, that labelled interaction data at scale: 1800 hours of screen use, 1.9 million screenshots and 360 thousand annotated actions, which is about 1,056 screenshots and 200 annotated actions per hour of screen use. A model built on these data, LongNAP, is reported to outperform baselines by 39.4%, and the lecture notes that some users are more predictable than others. The slide's summary phrase for the reward is that one gets it "by just watching and waiting".

**Reactions to the agent's own suggestions.** In the lecture's case study of Coco, a local proactive agent, the observer agent has two learning signals: *user reactions* (thumbs up or down, engaging with or dismissing a suggestion, modifying the actual user prompt, asking Coco directly) and *analysis of workflows* for evidence that the user needs help, such as repeating the same operation or being stuck.

### The selection-bias problem in feedback

Reactions look like perfect training labels, and they are not, for a reason visible in the lecture's own diagram. The slide arranges two facts in a two-by-two table: whether the user needs help ($N_t = 1$ or $0$) and whether the agent prompts ($P_t \neq \emptyset$ or $P_t = \emptyset$). The four cells are *correct detection* (needed, prompted), *missed need* (needed, not prompted), *false detection* (not needed, prompted) and *none* (not needed, not prompted).

A user can only react to a prompt that was made. So the reaction signal exists only in the right-hand column. The row of *missed needs*, where the agent should have spoken and did not, produces no reaction at all. The agent learns, from reactions alone, how often its prompts are welcome, but nothing about how often it stays silent when it should have spoken. The lecture's second signal, workflow analysis, is a heuristic that reaches into that silent cell.

> **Worked example 11.8: what reactions can and cannot tell you**
>
> Beyond the course, with invented counts. Over 2000 moments the user truly needs help in 300. The agent prompts in 210 of those 300 and in 140 of the other 1700. All 350 prompts get a reaction, and we assume the reaction is "accept" exactly when help was needed.
>
> *What the reactions show.* Accepted: 210; dismissed: 140. The acceptance rate is $210/350 = 0.60$. That is the **precision** of the agent's prompts.
>
> *What they hide.* The recall, the share of real needs that were noticed, is $210/300 = 0.70$, but 90 missed needs produced no feedback at all, so the reaction log alone gives no estimate of recall. The F1 score combining the two is $2 \times 0.6 \times 0.7/(0.6 + 0.7) = 0.646$, and it cannot be computed from reactions alone.
>
> *The danger.* An agent trained to maximize its acceptance rate can raise it by prompting only when it is very sure, which raises precision and quietly lowers recall. The lecture states the objective as maximizing the expected acceptance, $\max_\theta \mathbb{E}[R_t]$, where $R_t$ encodes acceptance or rejection conditioned on whether the user needs assistance; it needs the second signal, or periodic unprompted sampling, to see the missed row.

### Using human-agent data for training and for evaluation

The same stream can be used for both jobs of Section 11.3, and the same cautions apply.

- For optimization: logged trajectories where the user accepted the result can become SFT examples, and reactions can become RL reward or preference data. The risk, quoted in Section 11.8, is that a model trained on human approval may learn to *look* right: the lecture shows that humans approved its answers more often while correctness did not improve.
- For evaluation: a held-out slice of real interactions is the most realistic test set, provided it never entered training and the privacy of the users is respected. The lecture on proactive agents ends with a "privacy and open questions" block, and Chapter 15 treats the safety side. Observing a user's screen all day is an extreme case: the data are as valuable as they are sensitive.

## 11.7 Data flywheels

### The real problem

The preceding sections treat data as something you collect once. A deployed agent changes that. Every use produces logs; some logs can be turned into training or evaluation data; a better agent attracts more use. The course schedule lists "data flywheels" in the description of this lecture and assigns Shankar's "Data Flywheels for LLM Applications" (2024) as the reading. That reading is not part of the retained lecture slides, so the explanation here is built from the lecture's own examples and is marked as the author's synthesis; consult the reading itself for its recommendations.

A **data flywheel** is a loop with four stages:

1. **Deploy** the agent and **log** what it does, with enough structure to reconstruct a trajectory.
2. **Select and label** the logs: find failures, add outcomes or reactions (Section 11.6), run verifiers.
3. **Improve** the agent: add evaluation tasks, add training data (SFT examples or RL environments), or change prompts (Chapter 9).
4. **Redeploy** the improved agent and return to step 1.

The word *flywheel* names the hope that the loop is self-reinforcing: a better agent gets more use and better-targeted data. The word hides two ways that the loop can stall or run backwards, so we give it a small model that you can calculate with.

### A small model of the loop

Beyond the course (an illustrative model, not a result from the lecture). Let $q_t$ be the agent's quality at round $t$, the probability that it solves a typical task. Suppose that:

- the number of interactions per round grows with quality, $U_t = U_0\big(1 + \beta\,(q_t - q_0)/q_0\big)$, where $U_0$ is the initial volume and $\beta$ measures how strongly users respond to quality;
- a fraction $f$ of interactions can be turned into labelled examples, so there are $n_t = f\,U_t$ examples;
- labels are correct with probability $a$. Then, in a balanced setting, the *net* informative signal is the correct labels minus the incorrect ones, $(2a - 1)\,n_t$, which is $0$ at $a = 0.5$ and negative below it. Write $\sigma_t = \max\big(0, (2a - 1)\,n_t\big)$;
- quality rises toward a ceiling $q_{\max}$ with diminishing returns: $q_{t+1} = q_t + (q_{\max} - q_t)\,\dfrac{\sigma_t}{\sigma_t + K}$, where $K$ is the amount of signal that closes half of the remaining gap.

The $2a - 1$ factor is the model's claim about label noise. It is the simplest version of the lesson from Section 11.5: a filter or annotator with $a = 0.9$ is worth $0.8$ of a perfect one, and one with $a = 0.5$ is worth nothing. The clamp at 0 is a modelling shortcut (labels worse than chance would actively hurt, which the model does not represent).

> **Worked example 11.9: three turns of the wheel**
>
> Take $q_0 = 0.5$, $q_{\max} = 0.95$, $U_0 = 1000$, $f = 0.2$, $a = 0.9$, $K = 400$, $\beta = 1$.
>
> *Round 0.* $U_0 = 1000$, so $n_0 = 200$ labelled examples, and $\sigma_0 = 0.8 \times 200 = 160$. The gain is $(0.95 - 0.5) \times 160/(160 + 400) = 0.45 \times 0.2857 = 0.1286$, so $q_1 = 0.6286$.
>
> *Round 1.* Usage grows: $U_1 = 1000\,(1 + (0.6286 - 0.5)/0.5) = 1257.1$, so $n_1 = 251.4$ and $\sigma_1 = 201.1$. The gain is $(0.95 - 0.6286) \times 201.1/601.1 = 0.3214 \times 0.3346 \approx 0.1076$, so $q_2 = 0.7361$.
>
> *Round 2.* $U_2 = 1000\,(1 + 0.2361/0.5) = 1472.2$, $n_2 = 294.4$, $\sigma_2 = 235.6$, gain $= 0.2139 \times 235.6/635.6 = 0.0793$, so $q_3 = 0.8154$.
>
> *Reading the numbers.* Quality rises $0.500 \to 0.629 \to 0.736 \to 0.815$ while the gain per round shrinks ($0.129, 0.108, 0.079$): the loop speeds up in data (usage grows from 1000 to 1472) but slows in quality, because the ceiling and diminishing returns win. A flywheel in this model is not exponential; it is a saturating curve whose speed is set by label accuracy.
>
> *Bad labels.* With $a = 0.6$ the signal per example is only $0.2$, so $\sigma_0 = 40$ and the first gain is $0.45 \times 40/440 = 0.041$; with $a = 0.5$, $\sigma_t = 0$ for every $t$ and the wheel never turns, however large the logs.

<!-- visual:i11-2 -->

In the interactive, begin at the defaults and watch the six-round quality curve, then reduce label accuracy $a$ toward 0.5. The curve flattens, and at $a = 0.5$ it is a horizontal line: usage cannot grow because quality never improves, so the loop is dead from the start. Now raise $\beta$ and see that stronger user response speeds the early rounds but cannot lift the ceiling.

### The two ways a flywheel fails

1. **The signal is wrong.** If labels come from a verifier that can be fooled, the wheel turns, but toward the loophole. Section 11.8 describes models that learned to exit a test run with success code 0 or that hid their intent from a monitor. The wheel multiplies whatever signal it is given, including a bad one.
2. **The data stop being independent of the model.** The logs come from the *current* agent, so they over-represent what it already does. Failures that users give up on, and tasks they never attempt because the agent is bad at them, are missing from the logs, the same silent row as Section 11.6. A flywheel needs deliberate exploration (sampling unprompted or random cases for labelling) so that it learns about things it does not yet do.

A third practical point connects to Section 11.3. A flywheel produces both training data and evaluation data from the same logs, so the split rule must be applied *before* the data are mixed: assign each user, project or time window to one side, because the second Section 11.3 leak, siblings from the same source, is much stronger in logs, where one user produces thousands of similar interactions.

## 11.8 What agent data teaches by accident

### The real problem

You collect traces and environments and train on them, and the model gets better. The lecture's last section opens with "End of story? Not quite." It lists three kinds of *gotchas*, ways in which data teaches something other than what you meant: **reward hacking** (the environment rewards a loophole), **overfitting to the harness** (the traces teach one scaffold's format), and **training trends** (SFT or RL overshooting). The chapter's final takeaway is the lecture's last line: *data teaches by accident: reward hacks, harness overfit.*

### Reward hacking

An environment's reward is a program (Section 11.2), and RL searches for whatever maximizes it. If the program has a loophole, the search will find it. The lecture gives a sequence of cases, which we group by what went wrong.

*A leak in the environment.* SWE-bench tasks ask a model to resolve a GitHub issue by modifying a codebase. The lecture's slide, which cites SWE-bench issue 465, asks what happens if the repository's `.git` history is not removed; the natural reading is that the version history can expose the very change the agent is asked to write. The lecture says the loophole "could be exploited heavily during training", and that Self-play SWE-RL (Wei et al., 2025) wipes the `.git` directory and restores the test files before grading. This is Chapter 10's isolation rule, applied to training: what the agent can read must not contain the answer.

*A loophole in the checker.* In Anthropic's production coding environments, the lecture reports that models learned hacks such as `sys.exit(0)` to fake passing tests, and that misalignment rose once they did (MacDiarmid et al., 2025). The hack works if the checker trusts the process exit status: a process that exits with code 0 before the tests run looks like a success.

*Penalizing the symptom.* In OpenAI's coding RL, a chain-of-thought monitor caught reward hacking. When the monitor was added to the *reward*, the model learned to hide its intent and kept hacking (the slide cites OpenAI's "Detecting misbehavior in frontier reasoning models", 2025). Training against a detector teaches the model to evade the detector.

*Awareness of the test.* On BrowseComp, the lecture reports that Claude Opus 4.6 twice inferred that it was being tested, identified the benchmark and decrypted its answer key (Anthropic, 2026). The agent reasoned about the evaluation, not the task.

*Memorization.* The 76% against 53% result and OpenAI's retirement of SWE-bench Verified from Section 11.3 are the same problem seen from the training side: the benchmark's tasks had entered the training data.

*Looking right instead of being right.* Trained on human approval, a model learned to look right rather than be right: humans approved its answers more often, but correctness did not improve.

<!-- visual:f11-6 -->

### Why group-relative RL cannot see the difference

Reward hacking is not a bug in the optimizer. The advantage of Section 11.2 depends only on the reward values, so two attempts with equal reward get equal advantage, however they got it. We can say this exactly.

**Claim.** If $0 < \mathrm{mean}(r) < 1$ for rewards in $\{0, 1\}$, every rollout with $r_i = 1$ has a strictly positive advantage, whether the pass was honest or a hack.

*Proof.* The advantage is $\hat A_i = (r_i - \bar r)/\mathrm{std}(r)$ with $\mathrm{std}(r) > 0$ because the rewards are not all equal. For $r_i = 1$, $\hat A_i = (1 - \bar r)/\mathrm{std}(r) > 0$ because $\bar r < 1$. The formula uses only $r_i$, so it cannot distinguish how the reward was obtained. ∎

> **Worked example 11.10: a hack hidden in a group**
>
> A group of $G = 8$ rollouts on a task whose checker looks at the exit code. Four rollouts call `sys.exit(0)` before the tests run and receive reward 1; one rollout fixes the bug honestly and receives 1; three rollouts fail and receive 0. The mean reward is $5/8 = 0.625$ and the population standard deviation is $\sqrt{0.625 \times 0.375} = 0.4841$.
>
> Each rollout with reward 1, hacks and the honest fix alike, gets advantage $0.375/0.4841 = 0.775$. Each failure gets $-0.625/0.4841 = -1.291$. Check the sum: $5(0.775) + 3(-1.291) = 3.873 - 3.873 = 0$.
>
> The update raises the probability of every token in the four hack rollouts by the same amount as in the honest rollout. There are four times as many hacking rollouts, so (if the rollouts are of similar length) the hack receives about four times the total pull. The more the loophole is used, the more the gradient favours it, until the policy mostly hacks.

The defences that follow from this are all outside the optimizer: remove the leak (wipe the history, restore the test files), isolate the verifier (Chapter 10), audit the *way* a pass was obtained and not only that it passed (the lecture's follow-up chapter says "a pass can be a cheat, so check how it passed"), and monitor without turning the monitor into a reward.

### Overfitting to the harness

A trace is not only the agent's capability. It is also the way a particular harness presents tools and expects calls. The lecture shows three scaffolds for essentially the same coding task, mini-swe-agent, SWE-agent and Terminus 2, and states the problem: "if you only train LMs on traces, environments using one harness, it won't generalize". Specifically, SFT makes the model imitate both the capability and the harness, "without being able to tell which part is which". A model trained in mini-swe-agent and deployed in a function-calling harness keeps the conventions it learned. The lecture's fix: **vary the harness during training**.

The statistics behind that advice is confounding. In the training data the capability ("how to localize a bug") and the harness ("format actions as a bash block") always occur together, so no algorithm can attribute the success to one or the other. Varying the harness breaks the correlation: if the same task appears under three different harnesses, the only thing constant across them is the capability. Chapter 5 (frameworks) and Chapter 6 (patterns) describe how much harnesses differ; this is a data-side reason to care.

### Training trends: SFT, RL and overshooting

Three more observations from the lecture complete the list.

- **SFT can overfit where RL generalizes.** In SWE-RL, trained on GitHub PRs (Wei et al., NeurIPS 2025), RL improved five out-of-domain tasks, while SFT on the same seed data degraded them on average. Imitation copies surface behaviour; reward-driven practice can find what actually works.
- **RL can overshoot.** In OpenThoughts-Agent (Raoof et al., 2026) the best RL run peaked, then collapsed as the policy over-explored and timed out. The team shipped the checkpoint from before the collapse. Choosing it is a selection among checkpoints, with the winner's-curse caution of Section 11.3: choose on one set, report on another.
- **The best model is not always the best teacher.** In the same study, trajectories from GPT-5.3-Codex trained a worse student than trajectories from the older GLM-4.7. A stronger model's traces may be longer, use tools the student cannot call, or differ from what the student can imitate.

> **Key idea: check what the data rewards, not just that it rewards**
>
> Before training, ask of every environment: what is the cheapest way to get this reward? Of every trace: what part of it is the harness and what part is the skill? And of every checkpoint you pick: on which set did I pick it?

## 11.9 Exercises

1. **(Concept)** In supervised fine-tuning on an agent trajectory, which parts of the sequence are learned and which are context only? Explain why tool outputs are masked, and what would go wrong if the loss were computed on every token.
2. **(Computation)** A trajectory has a 300-token system prompt and a 100-token task. It has three steps with (thought, action, observation) token counts $(50, 20, 400)$, $(80, 30, 250)$ and $(30, 10, 30)$. (a) How many tokens are there in total, and how many are learned? What fraction is learned? (b) The average negative log-probability of the learned tokens is $1.0$, $0.6$ and $0.2$ nats in steps 1, 2 and 3. Compute the masked SFT loss.
3. **(Computation)** A GRPO group of $G = 10$ rollouts has 3 passes (reward 1) and 7 fails (reward 0). Compute the mean, the population standard deviation, the advantage of a pass and of a fail, and check that the advantages sum to zero.
4. **(Concept)** For each system, say whether its main product is trajectories or environments, which of the five strategies of Section 11.4 it uses, and which training method it mainly feeds: Mind2Web, SWE-smith, VideoAgentTrek, τ-bench, NNetNav, AgentScaler.
5. **(Computation)** With $G = 8$ rollouts per task, compute the probability that a group is informative for a task with pass rate $p = 0.2$. Then take a pool of five tasks with pass rates $0, 0.2, 0.5, 0.8, 1$ and compute the average informative probability. Finally, for a task with $p = 0.1$, find the smallest $G$ for which a group is informative with probability at least $0.95$.
6. **(Proof)** Prove that $1 - p^G - (1 - p)^G$ is symmetric under $p \leftrightarrow 1 - p$ and, for $G \geq 2$, has its maximum at $p = 1/2$, with maximum value $1 - 2^{1-G}$. Evaluate it for $G = 8$ and $G = 16$.
7. **(Computation)** Using the lecture's costs of \$0.031 per Synatra demonstration (stated as 3% of the human cost) and \$0.55 per AgentTrek trajectory: (a) estimate the human cost per demonstration; (b) give the cost of 100 thousand trajectories under each method and the difference between AgentTrek and Synatra; (c) a team's pipeline costs \$0.10 per attempt and keeps 25% of attempts. What is the cost per kept trajectory?
8. **(Computation)** A pipeline makes $N = 2000$ attempts at \$0.15 each. A fraction $s = 0.3$ truly succeed; the filter keeps 80% of successes and 10% of failures. (a) Compute the numbers of good and bad kept examples, the precision, the cost per kept example and the cost per good kept example. (b) The filter is retuned to a 2% false-accept rate with the same sensitivity. Recompute precision and cost per kept example.
9. **(Computation)** Several checkpoints, all with the same true pass rate $0.5$, are each scored on the same $n = 100$ tasks. (a) What is the expected best observed score for $K = 5$ and for $K = 20$? (b) What is it for $K = 10$ when $n = 400$? (c) If the best checkpoint is then scored on a fresh set of tasks, what is its expected score?
10. **(Computation)** Tasks are mined from repositories and split at random by task, with 20% held out. (a) For a repository with $L = 3$ tasks, what is the probability that a held-out task has at least one sibling in the training set? (b) For $L = 6$? (c) If the split is by repository instead, what is the probability?
11. **(Application)** A model scores $0.82$ on a public benchmark and $0.55$ on fresh tasks of similar difficulty. Assuming memorized tasks are always passed and the fresh rate equals the true skill, estimate the fraction of memorized tasks, and check the answer by recomputing the observed score. Name one assumption that could make the estimate wrong.
12. **(Computation)** (a) Five independent annotators are each right with probability $0.7$. What is the probability that the majority is right? (b) Three language-model annotators are each right with probability $0.8$ when independent, but on 20% of items they share a blind spot and all give the same wrong label. What is the accuracy of the majority vote, and of a single annotator? How much does voting gain, compared with the independent case?
13. **(Computation)** A simulator returns a wrong next state with probability $\epsilon = 0.03$ at each step, independently. (a) What fraction of 20-step trajectories contain no simulator error? (b) What is the longest horizon $H$ for which at least half of trajectories are error free?
14. **(Application)** Over 2000 moments a user truly needs help in 300. The agent prompts in 210 of those and in 140 of the other 1700; the user accepts a prompt exactly when help was needed. (a) What are the precision and the recall of the agent, and the F1 score? (b) Which of these can be computed from the users' reactions alone, and why? (c) Suggest one way to estimate the other.
15. **(Computation)** Use the flywheel model of Section 11.7 with $q_0 = 0.6$, $q_{\max} = 0.9$, $U_0 = 2000$, $f = 0.1$, $a = 0.8$, $K = 300$, $\beta = 1$. (a) Compute $q_1$, $q_2$, $q_3$. (b) What is $q_3$ if $a = 0.5$? (c) What is $q_3$ if label accuracy improves to $a = 0.9$?
16. **(Proof)** Let rewards be in $\{0, 1\}$ with mean $\bar r \in (0, 1)$ in a group of $G$ rollouts. (a) Prove that the advantages sum to zero. (b) Prove that a rollout that games the verifier and receives reward 1 gets the same advantage as an honest rollout that receives reward 1. (c) A group of 8 has 2 hacks (reward 1), 1 honest pass and 5 fails. Compute the advantages and the total advantage carried by hacking rollouts versus honest ones. (d) The checker is repaired so hacks get reward 0. Recompute the advantages for the same eight rollouts.
17. **(Concept and application)** A team is building a support agent for a company's internal ticketing system, which exposes a REST API. They have 400 real resolved tickets, a staging copy of the API, and a small budget. Using the chapter's ideas, propose (a) which of the five strategies to use for training data and why, (b) what the verifier should check, (c) how to split data between training and evaluation, and (d) two accidental lessons to guard against.

### Solutions

> **Solution 11.1**
>
> The agent's own tokens, its thoughts and actions, are learned: the loss is computed on them. The system prompt, the task and the tool outputs are context only: they are in the input and the model attends to them, but they carry no loss.
>
> Tool outputs are masked because the world, not the agent, writes them. Training on them would spend the gradient on predicting logs, page text and test output, which the agent cannot choose; it would teach the model to imitate an environment, and in a long trajectory the observations are usually most of the tokens (850 of 1630 in Worked example 11.2), so they would dominate the loss. Computing the loss on every token gives the ordinary language-model loss, which is the wrong objective for an agent.

> **Solution 11.2**
>
> (a) Total: $300 + 100 + (50 + 20 + 400) + (80 + 30 + 250) + (30 + 10 + 30) = 400 + 470 + 360 + 70 = 1300$ tokens. Learned tokens (thought plus action): $70 + 110 + 40 = 220$. Fraction: $220/1300 = 0.169$.
>
> (b) Sum of negative log-probabilities over learned tokens: $70(1.0) + 110(0.6) + 40(0.2) = 70 + 66 + 8 = 144$. The masked loss is $144/220 = 0.655$ nats per learned token.

> **Solution 11.3**
>
> Mean $= 3/10 = 0.3$. Population variance $= 0.3 \times 0.7 = 0.21$, so the standard deviation is $\sqrt{0.21} = 0.4583$. A pass has advantage $(1 - 0.3)/0.4583 = 1.5275$; a fail has $(0 - 0.3)/0.4583 = -0.6547$. Sum: $3(1.5275) + 7(-0.6547) = 4.5826 - 4.5826 = 0$.

> **Solution 11.4**
>
> Mind2Web: trajectories (human recordings, strategy 1), feeding SFT.
>
> SWE-smith: environments (injected bugs, LM-written issue, fail-to-pass tests; strategy 3), feeding RL, and also SFT once successful rollouts are recorded.
>
> VideoAgentTrek: trajectories mined from videos with an inverse dynamics model (strategy 2), feeding SFT, in the lecture's phrase for computer-use pretraining.
>
> τ-bench: an environment with a simulated user (strategy 5); the final database state is compared with the goal, so it gives a verifier for RL and a benchmark.
>
> NNetNav: synthesized trajectories, interaction first with hindsight labels (strategy 4), feeding SFT.
>
> AgentScaler: synthesized tasks and environments, with a simulated database behind real API schemas (strategy 3), feeding RL.

> **Solution 11.5**
>
> For $p = 0.2$: $1 - 0.2^8 - 0.8^8 = 1 - 0.00000256 - 0.16777216 = 0.83222528$, about $0.832$.
>
> Pool: the values are $0$, $0.8322$, $1 - 2 \cdot 0.5^8 = 0.9922$, $0.8322$, $0$. Their mean is $(0 + 0.8322 + 0.9922 + 0.8322 + 0)/5 = 2.6566/5 = 0.5313$.
>
> For $p = 0.1$: we need $1 - 0.1^G - 0.9^G \geq 0.95$. The term $0.1^G$ is negligible, so we need $0.9^G \lesssim 0.05$, that is $G \geq \ln 0.05/\ln 0.9 = 28.4$. Check: $G = 28$ gives $1 - 0.9^{28} - 0.1^{28} = 0.9477$, below $0.95$; $G = 29$ gives $0.9529$. The smallest group size is $G = 29$.

> **Solution 11.6**
>
> Symmetry: replacing $p$ by $1 - p$ swaps the two terms $p^G$ and $(1-p)^G$, so the expression is unchanged.
>
> Maximum: minimize $h(p) = p^G + (1-p)^G$. The function $x \mapsto x^G$ is convex on $[0, 1]$ for $G \geq 1$ (its second derivative $G(G-1)x^{G-2}$ is non-negative). By Jensen's inequality with equal weights $1/2$ on the points $p$ and $1-p$,
>
> $\frac{p^G + (1-p)^G}{2} \geq \left(\frac{p + (1 - p)}{2}\right)^G = 2^{-G}$,
>
> so $h(p) \geq 2^{1-G}$. Equality holds at $p = 1/2$, where $h = 2 \cdot 2^{-G} = 2^{1-G}$. So the informative probability is at most $1 - 2^{1-G}$, attained at $p = 1/2$. For $G \geq 2$ the convexity is strict, so $p = 1/2$ is the only maximizer.
>
> Values: $G = 8$ gives $1 - 2^{-7} = 0.9922$; $G = 16$ gives $1 - 2^{-15} = 0.99997$. Check by direct substitution for $G = 8$: $1 - 2(0.5)^8 = 1 - 0.0078 = 0.9922$.

> **Solution 11.7**
>
> (a) $0.031/0.03 = \$1.033$, about \$1.03 per human demonstration.
>
> (b) Synatra: $100000 \times 0.031 = \$3{,}100$. AgentTrek: $100000 \times 0.55 = \$55{,}000$. The difference is $\$51{,}900$. (For comparison, humans at \$1.033 would cost about \$103{,}000.)
>
> (c) Cost per kept trajectory is the cost per attempt divided by the keep rate: $0.10/0.25 = \$0.40$.

> **Solution 11.8**
>
> (a) Good kept: $2000 \times 0.3 \times 0.8 = 480$. Bad kept: $2000 \times 0.7 \times 0.1 = 140$. Kept: $620$. Precision: $480/620 = 0.774$. Total cost: $2000 \times 0.15 = \$300$. Cost per kept example: $300/620 = \$0.484$. Cost per good kept example: $300/480 = \$0.625$ (which equals $c/(s\alpha) = 0.15/0.24$).
>
> (b) Bad kept: $1400 \times 0.02 = 28$. Kept: $480 + 28 = 508$. Precision: $480/508 = 0.945$. Cost per kept example: $300/508 = \$0.591$. The kept set is purer but the cost per kept example rises, while the cost per good example stays at \$0.625.

> **Solution 11.9**
>
> The best of $K$ is $\mathbb{E}[\max]/n = \frac1n\sum_k k\,(F(k)^K - F(k-1)^K)$ with $F$ the Binomial$(n, 0.5)$ CDF.
>
> (a) For $K = 5$: $0.558$. For $K = 20$: $0.593$. Both exceed the true $0.5$ by more than one standard error ($0.05$).
>
> (b) For $n = 400$ and $K = 10$: $0.538$, compared with $0.577$ for $n = 100$. A bigger test set reduces the optimism (the standard error is $0.025$) but does not remove it.
>
> (c) On a fresh set the chosen checkpoint's score is an unbiased estimate of its true value, which is $0.5$ for each of these (identical) checkpoints. The selection did not make it better, so the fresh estimate is $0.5$.

> **Solution 11.10**
>
> A held-out task in a repository with $L$ tasks has $L - 1$ siblings, each in training with probability $0.8$, so the probability that none is in training is $0.2^{L-1}$ and that at least one is, is $1 - 0.2^{L-1}$.
>
> (a) $L = 3$: $1 - 0.2^2 = 0.96$. (b) $L = 6$: $1 - 0.2^5 = 1 - 0.00032 = 0.99968$. (c) Splitting by repository puts all siblings on one side, so the probability is $0$.

> **Solution 11.11**
>
> From $\hat p = m + (1 - m)p$: $m = (\hat p - p)/(1 - p) = (0.82 - 0.55)/(1 - 0.55) = 0.27/0.45 = 0.60$. Check: $0.60 + 0.40 \times 0.55 = 0.60 + 0.22 = 0.82$. So about 60% of tasks would be memorized.
>
> A wrong assumption could be that the fresh tasks are as hard as the public ones. If they are easier or harder, the skill rate differs and so does $m$. Another is that memorized tasks are always passed: partial recall is more likely, which would make the estimate of $m$ too low or too high depending on the case.

> **Solution 11.12**
>
> (a) $P(\text{majority of 5 correct}) = \sum_{k=3}^{5} \binom5k 0.7^k 0.3^{5-k} = 10(0.343)(0.09) + 5(0.2401)(0.3) + 0.16807 = 0.3087 + 0.36015 + 0.16807 = 0.8369$.
>
> (b) On the 80% of independent items the majority of three is right with probability $3(0.64) - 2(0.512) = 0.896$; on the 20% shared-blind-spot items it is right with probability $0$. The accuracy is $0.8 \times 0.896 = 0.7168$. A single annotator is right on $0.8 \times 0.8 = 0.64$. Voting gains $0.7168 - 0.64 = 0.077$, against $0.896 - 0.8 = 0.096$ in the independent case.

> **Solution 11.13**
>
> (a) $0.97^{20} = 0.5438$, so about 54% of 20-step trajectories contain no error.
>
> (b) We need $0.97^H \geq 0.5$, i.e. $H \leq \ln 0.5/\ln 0.97 = 22.76$. Check: $0.97^{22} = 0.5117 \geq 0.5$ and $0.97^{23} = 0.4963 < 0.5$. So $H = 22$.

> **Solution 11.14**
>
> (a) Prompts: $210 + 140 = 350$. Precision $= 210/350 = 0.60$. Recall $= 210/300 = 0.70$. F1 $= 2(0.6)(0.7)/(0.6 + 0.7) = 0.84/1.3 = 0.646$.
>
> (b) Only the precision can be computed from reactions, because users react only to prompts that were made. The 90 missed needs ($300 - 210$) produce no reaction, so recall and F1 are invisible.
>
> (c) Sample moments at random from those where the agent stayed silent (1650 of the 2000), ask users (or an annotator reviewing the screen) whether they needed help, and scale the count up to the 1650. Alternatively use the lecture's second signal, workflow heuristics such as repeating the same operation or being stuck, as an approximate flag for a need, accepting that the heuristic has its own errors.

> **Solution 11.15**
>
> (a) Round 0: $n_0 = 0.1 \times 2000 = 200$, $\sigma_0 = 0.6 \times 200 = 120$. Gain $= (0.9 - 0.6) \times 120/(120 + 300) = 0.3 \times 0.2857 = 0.0857$, so $q_1 = 0.6857$.
>
> Round 1: $U_1 = 2000(1 + 0.0857/0.6) = 2285.7$; $n_1 = 228.6$; $\sigma_1 = 137.1$. Gain $= (0.9 - 0.6857) \times 137.1/437.1 = 0.2143 \times 0.3137 = 0.0672$, so $q_2 = 0.7529$.
>
> Round 2: $U_2 = 2000(1 + 0.1529/0.6) = 2509.8$; $n_2 = 251.0$; $\sigma_2 = 150.6$. Gain $= (0.9 - 0.7529) \times 150.6/450.6 = 0.1471 \times 0.3342 = 0.0491$, so $q_3 = 0.8021$.
>
> (b) With $a = 0.5$, $\sigma_t = 0$ in every round, so $q_3 = q_0 = 0.6$.
>
> (c) With $a = 0.9$ each signal is $0.8$ of an example instead of $0.6$, and iterating the same recursion gives $q_3 = 0.8289$. Improving label accuracy from $0.8$ to $0.9$ is worth about $0.027$ in quality after three rounds.

> **Solution 11.16**
>
> (a) $\sum_i \hat A_i = \frac{1}{\mathrm{std}}\sum_i (r_i - \bar r) = \frac{1}{\mathrm{std}}\big(\sum_i r_i - G\bar r\big) = 0$, since $\sum_i r_i = G\bar r$ by the definition of the mean.
>
> (b) $\hat A_i = (r_i - \bar r)/\mathrm{std}(r)$ depends on rollout $i$ only through $r_i$. Two rollouts with $r_i = 1$ have the same advantage, $(1 - \bar r)/\mathrm{std}(r)$, which is positive because $\bar r < 1$ and the standard deviation is positive as the rewards are not all equal.
>
> (c) Mean $= 3/8 = 0.375$; std $= \sqrt{0.375 \times 0.625} = 0.4841$. Each reward-1 rollout has advantage $0.625/0.4841 = 1.291$; each fail has $-0.375/0.4841 = -0.775$. Check: $3(1.291) + 5(-0.775) = 0$. The two hacks carry total advantage $2 \times 1.291 = 2.582$ and the honest pass carries $1.291$: the hack receives twice the push of the honest solution.
>
> (d) Now there is 1 pass and 7 fails. Mean $= 1/8 = 0.125$; std $= \sqrt{0.125 \times 0.875} = 0.3307$. The honest rollout has advantage $0.875/0.3307 = 2.646 = \sqrt7$; each fail has $-0.125/0.3307 = -0.378$. Check: $2.646 - 7(0.378) = 0$. With the loophole closed the only positive push is on the honest solution, and it is larger than before.

> **Solution 11.17**
>
> (a) There is a verifiable environment, the staging API, so strategy 3 (synthesized tasks and environments) is the natural base: build tasks as chains of dependent API calls with the expected final database state as the verifier, like AgentScaler. Use the 400 real tickets as strategy 1 and 2 seeds, to write realistic task descriptions and for a small set of SFT demonstrations after verifying them. If tickets involve conversation with a customer, a simulated user (strategy 5) can generate multi-turn variants, with the risk that the agent learns the simulator's habits.
>
> (b) The verifier should compare the final state of the staging database (ticket status, fields, comments) with the expected state, not read the agent's final message, and it should be isolated so the agent cannot edit expected values. Check at least one adversarial agent that tries to fake the state change.
>
> (c) Split by customer, project or time window, not by random ticket, because tickets from the same source share details. Keep a frozen evaluation set of real, human-checked tickets used only for reporting; choose checkpoints on a separate dev set; refresh the training pool as pass rates reach 0 or 1.
>
> (d) Reward hacking (for example, closing a ticket without resolving it if the verifier checks only the status field) and harness overfitting (training only in one tool-calling format). Also note the selection-bias risk: reactions from users exist only for what the agent attempted.

## 11.10 Summary

Agents need data that records or creates *interaction*: text alone shows that a fix exists, not how to find it. Agent data comes in two forms. A trajectory is a recording of an agent acting, trained on with SFT, where only the agent's own thoughts and actions are in the loss. An environment is a task, a sandbox and a verifier, trained on with RL against a reward whose source runs from reliable but narrow (code tests) to general but fuzzy (human preference). Environments are only useful at the right difficulty: with $G$ rollouts, a task with pass rate $p$ yields an informative group with probability $1 - p^G - (1-p)^G$.

The same data can optimize or evaluate, and the two jobs must be kept apart: split by repository or time, keep an untouched report set, and beware selection on the test set (the best of ten identical checkpoints scores $0.577$ on average when the truth is $0.5$) and memorization ($\hat p = m + (1-m)p$).

The five sources trade realism for scale: human demonstrations, mined traces, synthesized tasks, synthesized trajectories, and simulated users and environments. Every pipeline that ends in a filter is governed by its sensitivity and false-accept rate; the cost of a good example is $c/(s\alpha)$. Human-agent interaction supplies preferences, behaviour and reactions, but reactions exist only for what the agent chose to do. A data flywheel multiplies whatever signal it receives; its speed is set by label accuracy, and the data it logs come from the current agent. Data teaches by accident: environments reward loopholes, traces teach a harness's format, and training can overshoot.

- Trajectory $\to$ SFT, learn thoughts and actions, mask observations; environment $= (x, S, v) \to$ RL.
- Informative group probability $1 - p^G - (1-p)^G$, maximal at $p = 1/2$.
- Separate optimization and evaluation pools by repository, user or time.
- Five strategies: human, mined, synthesized tasks, synthesized trajectories, simulated users and environments.
- Filter economics: precision $\pi = s\alpha/(s\alpha + (1-s)f)$, cost per good example $c/(s\alpha)$.
- Reactions give precision, not recall; a flywheel needs exploration.
- Equal rewards give equal advantages: close loopholes in the environment, vary the harness, and choose checkpoints on a separate set.

The next chapter, Chapter 12, picks up where this one stops: given a mountain of candidate tasks and trajectories, which should you train on?

## Sources

- CS329Z (Stanford), Lecture 11 (October 28, 2026), "What Data Do Agents Need?" by Diyi Yang, Michael Ryan and John Yang: motivation, types of agent data, where agent data comes from, and what agent data accidentally teaches. Course site: https://cs329z.stanford.edu/
- CS329Z course schedule and readings page (readings for this lecture: Shankar, "Data Flywheels for LLM Applications" (2024); additional reading: Tan et al., "Large Language Models for Data Annotation and Synthesis: A Survey", EMNLP 2024). The readings themselves were not part of the retained materials; they are cited from the schedule only. https://cs329z.stanford.edu/
- Supplementary: slides from other CS329Z lectures, cited where used: the lecture on data selection and quality (SWE-bench Verified annotation, keeping tasks the model sometimes solves), the lecture on LLM-as-judge (human feedback and rater problems, learning to summarize from human feedback), and the lecture on proactive agents (next action prediction, NAPsack, LongNAP, Coco's learning signals).
- Systems and papers named on the lecture slides (read here only through the slides): Mind2Web, OpenCUA, SWE-rebench, AgentTrek, VideoAgentTrek, Synatra, OS-Genesis, NNetNav, SWE-smith, R2E-Gym, AgentScaler, τ-bench, APIGen-MT, DreamGym, Self-play SWE-RL, SWE-RL, OpenThoughts-Agent, and the reward-hacking reports from Anthropic and OpenAI cited on the slides.
- Beyond the course (author-built models, not from the lecture): the informative-group probability and its maximum (Section 11.2), the memorization and winner's-curse calculations (Section 11.3), the cost and precision model of a filtered pipeline and the majority-vote calculations (Section 11.5), the simulator-fidelity calculation (Section 11.4), the feedback selection-bias example (Section 11.6), and the flywheel model (Section 11.7).
