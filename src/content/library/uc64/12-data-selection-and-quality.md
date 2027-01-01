## 12.1 Cheap to make, hard to keep

A coding agent can attempt a thousand tasks overnight. A task generator can write ten thousand new ones before breakfast. Every one of those attempts leaves a recording, a *trajectory*, and it is tempting to feed the whole pile to the model as training data. The data-selection lecture of CS329Z (November 2) opens with the opposite advice: making tasks and trajectories is now cheap, so the scarce skill is *deciding what to keep*. The lecture's one-sentence summary is "making agent data is cheap; the work is deciding what to keep".

The lecture gives a vivid example of how much is thrown away. The Code World Model (CWM) team at Meta generated about 3 million agent trajectories, from 10.2 thousand Docker images that cover 3.15 thousand repositories, and then decided which to keep. They dropped near-duplicates: within each repository, the kept trajectories have pairwise Jaccard similarity below 0.5. They also kept failed attempts, because their goal was a world model of code environments rather than an agent that only imitates successes, so they did not filter by success. Two decisions, two opposite directions: one removes redundancy, one refuses to remove failures. Neither is "obviously right"; each follows from what the model is being trained to do.

### Two things we select

Agent training uses data in two different ways, and the selection problem differs for each.

- A **trajectory** is a recording of an agent solving a task: a sequence of think, act and observe steps ending in a submission. We train on trajectories by *supervised fine-tuning* (SFT): the language model imitates the recorded behaviour.
- An **environment** is a task (for software engineering: issue text plus a sandbox) together with a mechanism for verifying success. We train on environments by *reinforcement learning* (RL): the model practises the ReAct loop of earlier chapters against the task and receives a reward from the verifier.

So "which data?" splits into "which tasks and environments?" for RL and "which trajectories?" for SFT. The two are linked, because trajectories are produced by running an agent on tasks, and a bad task poisons both.

### The pipeline as a funnel

The lecture draws the whole process as a funnel in which every stage throws data away.

1. **Candidate tasks** come from scraped issues, synthesized bugs, generated problems or human authors.
2. **Valid tasks** are the candidates that survive checks: the statement is sufficient, the tests are fair, the verifier works.
3. **Learnable tasks** are the valid tasks on which the model sometimes succeeds and sometimes fails, so an attempt can teach it something.
4. **Rollouts** are the attempts the agent makes on learnable tasks.
5. **Kept trajectories** are the rollouts we judge worth imitating or learning from.
6. **The training mix** is the final composition: how many examples, from how many sources, in what proportions.

<!-- visual:f12-1 -->

Figure 12.1 shows the funnel with the one fully published set of counts in the lecture (the LEGO-RL task pool of Section 12.4) so you can see how steeply a real funnel narrows. Notice that the funnel is not only about size. Each stage removes a *different* kind of badness, and the lecture names three.

> **Key idea: three ways training data goes bad**
>
> - **Wrong signal**: broken verifiers and hacked successes. The reward or the demonstration says "good" about something that is not good. Sections 12.2, 12.3 and 12.5 deal with it.
> - **No signal**: tasks that are too easy or too hard, so every attempt gets the same result and nothing can be learned. Section 12.4 deals with it.
> - **Redundant signal**: more of the same. Section 12.6 deals with it.

Wrong signal is the most dangerous, because it looks like success. A model trained on hacked successes learns to hack. No signal wastes compute but does no harm. Redundant signal wastes compute and slowly narrows the model.

### Why selection matters even for a fixed model

One might hope that a strong enough base model makes data choice a detail. The lecture shows the opposite. Citing the OT-Agent paper, it reports that with the same base model and the same *budget* of SFT traces, choosing the most effective subset gives better performance across several benchmarks than a random subset of equal size. The curve of "score against number of traces" is not one curve; it is a family of curves, one per selection strategy, and the strategy moves you up or down.

The lecture also states an open tension: is less more, or is more more? One paper, LIMI, trained on 78 hand-curated trajectories and beat a model trained on 10,000. Another, Orchard, found that at scale the amount of data mattered more than how it was picked. Section 12.6 shows that both observations are true and tells you when each applies.

## 12.2 Valid tasks: finding the broken ones

The first loop of the lecture's task-selection process has four steps: filter out broken or unreliable tasks; check task validity by running them; keep tasks the model sometimes solves; re-select as the model improves. This section covers the first two. Section 12.3 covers the post-rollout filters and Section 12.4 the last two steps.

### A task can be broken even if it is real

A software-engineering benchmark task has three parts: a problem statement (the issue text), a starting repository and a set of tests that decide success. The task is *valid* if a competent engineer who reads only the statement can pass the tests by a correct fix, and cannot pass them by a wrong one.

SWE-bench Verified shows how often real tasks fail that definition. The lecture's example is scikit-learn issue 14520, titled "Copy param ignored in TfidfVectorizer". The issue says that a parameter is never used. The hidden test, however, requires an *exact deprecation message* that was decided in the pull-request discussion, which the agent never sees. A correct fix that words the warning differently fails the test. No amount of agent intelligence repairs that.

OpenAI's remedy was human annotation at scale. According to the lecture, 93 Python developers annotated 1,699 random SWE-bench samples, and each sample was labeled by 3 annotators with the **highest-severity label** kept. The result: 38.3% of samples were flagged for underspecified problem statements, 61.1% for unfair unit tests, and 68.3% were filtered out overall.

> **Worked example 12.1: what do those percentages imply?**
>
> The 68.3% filtered share applies to the 1,699 sampled tasks, so about $1699 \times 0.683 \approx 1160$ were removed and about $1699 - 1160 = 539$ were kept.
>
> The two flags overlap. If these two reasons were the only ones, every filtered task carries at least one flag, so the union of the two flags is 68.3%. Inclusion-exclusion says that $|A \cup B| = |A| + |B| - |A \cap B|$, so the overlap is $38.3 + 61.1 - 68.3 = 31.1$ percentage points: about 31% of all sampled tasks are *both* underspecified and unfairly tested. (The lecture does not report the overlap, so this is an inference that depends on the "only two reasons" assumption. If there were other reasons, the true overlap would be larger.)
>
> The impact on measurement is large. The lecture reports GPT-4o at 16% on original SWE-bench and 33.2% on SWE-bench Verified, a ratio of $33.2 / 16 \approx 2.08$ and a gap of 17.2 points. Broken tasks hide real ability. In training they are worse, because they give wrong rewards: a correct solution is penalized, a lucky one is rewarded.

### Why "highest severity" is a sensible aggregation rule

Three annotators rate the same task. How should their labels combine? The lecture says the maximum severity was kept. This is a deliberate asymmetry: a task is thrown out if *any one* of three careful readers sees a serious problem. Compare with a majority vote.

Suppose a task really has a defect, and each annotator independently notices it with probability $q$. The maximum rule discards the task if at least one annotator notices, which has probability

$$
P_{\max}(q) = 1 - (1 - q)^3 .
$$

The majority rule needs at least two of three:

$$
P_{\text{maj}}(q) = 3q^2(1 - q) + q^3 .
$$

Both formulas count outcomes of three independent yes/no events: $\binom{3}{2} = 3$ ways to get exactly two noticers, one way to get three.

> **Worked example 12.2: max versus majority**
>
> Take $q = 0.5$, a defect that is noticed half the time. Then $P_{\max} = 1 - 0.5^3 = 0.875$ and $P_{\text{maj}} = 3(0.25)(0.5) + 0.125 = 0.5$. For a subtler defect, $q = 0.3$: $P_{\max} = 1 - 0.7^3 = 0.657$ and $P_{\text{maj}} = 3(0.09)(0.7) + 0.027 = 0.216$.
>
> The price is on the other side. Suppose a perfectly good task is wrongly flagged by each annotator with probability $r = 0.1$. The maximum rule wrongly discards it with probability $1 - 0.9^3 = 0.271$; the majority rule with $3(0.01)(0.9) + 0.001 = 0.028$.
>
> So the maximum rule catches far more bad tasks and also discards about 27% of good ones. That is a good trade when candidates are plentiful and a bad task is costly, which is exactly the situation the lecture describes: cheap generation, expensive mistakes. It would be a poor trade if each task cost days to write.

The calculation assumes the annotators are independent and that their noticing probabilities are the same on every task. Real annotators share training and blind spots, so treat these numbers as a model, not a measurement. They explain the direction of the trade-off, not its size. (This model is an author-built illustration; the lecture reports only the rule.)

### When humans do not scale: APIGen

Human review of 1,699 samples took 93 people. It does not scale to hundreds of thousands of synthetic tasks. APIGen, a data generator for function-calling tasks (Chapter 4), automates review with three checks in sequence:

1. a **format check**: does the generated call parse and match the schema?
2. an **execution check**: does the call actually run and return something?
3. a **semantic check**: does a language model judge that the results match the intent of the query?

The order is cheapest first. Format checking costs microseconds, execution costs seconds, and a language-model judge costs money. Each stage only sees what the previous stage let through, so the expensive judge runs on a small fraction of candidates.

> **Worked example 12.3: cost of a filter cascade**
>
> Suppose 10,000 generated examples; the format check costs 0.001 cost units each and passes 90%; execution costs 0.1 each and passes 70% of those; the judge costs 2.0 each. Cascade cost: $10000(0.001) + 9000(0.1) + 6300(2.0) = 10 + 900 + 12600 = 13510$. Running the judge on everything would cost $10000(2.0) = 20000$ for the judge alone. The cascade saves $1 - 13510/20000 \approx 32\%$ and, more importantly, never asks the judge about calls that do not even run.

### CodeMidas: tests that accept any correct solution

CodeMidas, from the MiMo model team, builds coding RL environments from source code alone, without issues, pull requests, commits or existing tests. Because no human wrote the task, quality control must be built in. Its central rule: **tests should accept any correct solution**, and should check only what the task states.

The lecture contrasts two tests. The too-strict one is the scikit-learn test above: it matches an exact message wording that no issue text specified. The CodeMidas style is a test of the form "the function must raise a `ValueError` on bad input", with no assertion on the wording of the message, because the task never specified it. The second test accepts every correct solution; the first rejects most.

CodeMidas then validates each task by *running* it in six fresh containers: two with the starting code and four with the reference solution. The two starting-code runs **must fail**, since otherwise the task is already solved and teaches nothing; the four reference runs **must pass**, since otherwise the tests reject a correct solution. A task is kept only if all six runs come out as expected.

Why six runs and not two? Flaky tests. Suppose a test that is truly correct nevertheless fails spuriously with probability $f$ on any run, independently. Then the reference side passes all four runs with probability $(1 - f)^4$.

> **Worked example 12.4: the arithmetic of six runs**
>
> A test with a 10% flake rate ($f = 0.1$) passes all four reference runs with probability $0.9^4 = 0.6561$, so about 34% of such tasks are discarded for flakiness. A test with a 50% flake rate passes with probability $0.5^4 = 0.0625$, and is almost surely discarded. A solid test with $f = 0$ always survives.
>
> Now the starting-code side. Suppose a task is genuinely unsolved at the start, but a lenient test spuriously passes the unmodified code with probability $g = 0.05$ per run. Both starting-code runs fail with probability $0.95^2 = 0.9025$. For a task with $f = 0.1$ and $g = 0.05$ the overall chance of being kept is $0.9025 \times 0.6561 = 0.5921$.
>
> Repeated runs act as a detector of unreliability. A test that cannot behave the same way four times cannot be trusted to reward an agent once. The price is compute, and a modest number of discarded good-but-flaky tasks.

## 12.3 After the rollouts: three more filters

Running the reference solution checks the task against *one* solver. A different solver, an agent, may find ways the task is broken that the reference does not. CodeMidas therefore adds three filters *after* rollouts, each defined by what the attempts reveal.

- **Leakage probe**: drop the task if adversarial rollouts find that the solution leaks. For example, the answer is visible in the repository, in a file the task shipped with, or in a hint in the environment. An agent that reads the answer proves nothing about problem solving.
- **Verdict review**: drop the task if a reviewer finds a wrong verifier verdict. Someone inspects passes that look suspicious and failures that look correct, and discards tasks whose verifier disagrees with a human reading.
- **Outcome filter**: drop the task if *every* attempt passes or *every* attempt fails.

The first two target the "wrong signal" failure of Section 12.1: the verifier says pass about something that is not a solution, or says fail about something that is. The third is the first appearance of a theme that dominates Section 12.4: a task on which all attempts get the same result carries no information for comparing attempts.

The outcome filter reads in two different ways, and they have different causes.

| All attempts | Likely cause | Action |
|---|---|---|
| Pass | Task too easy, or the solution leaks, or the verifier is lenient | Drop (and inspect for leaks) |
| Fail | Task too hard, or the verifier rejects correct work, or the statement is underspecified | Drop (and inspect the verifier) |

An outcome filter is a *screen*, not a diagnosis. It sends tasks to the trash, but the interesting tasks to look at are the all-fail ones, since a correct verifier on a hard task and a broken verifier on any task look the same from outside. This is why the lecture pairs it with verdict review rather than replacing one with the other.

The payoff is measured. The lecture reports that even the filtered 3k subset of the CodeMidas data beat the unfiltered 8k sample on all three evaluations, and that the full filtered set of 5k beat the 8k by 0.59, 4.59 and 4.49 points on SWE-bench Pro, DeepSWE and an internal benchmark. The average of those three margins is $(0.59 + 4.59 + 4.49)/3 = 3.22$ points. Fewer examples, better score: this is the "wrong signal" cost made visible.

## 12.4 Learnable tasks: keep the ones the model sometimes solves

A valid task can still be useless for training. The model may solve it every time (nothing to learn) or never (no signal to learn from). The third step of the task-selection loop is to keep the tasks the model *sometimes* solves.

### The reason: zero gradient on uniform groups

Many RL methods for language models, including the GRPO family of Chapter 9, sample a *group* of $G$ rollouts for each prompt and compute an **advantage** for each rollout by comparing its reward with the group:

$$
A_i = \frac{r_i - \bar r}{s}, \qquad \bar r = \frac{1}{G}\sum_{j=1}^{G} r_j, \qquad s = \sqrt{\frac{1}{G}\sum_{j=1}^{G}(r_j - \bar r)^2}.
$$

Here $r_i$ is the reward of rollout $i$ (in the lecture, 1 for a pass and 0 for a fail), $\bar r$ is the group mean and $s$ is the group standard deviation. The lecture states the rule as advantage = (reward − group mean) / group std. A rollout is pushed up when its advantage is positive and pushed down when it is negative.

If all rewards in the group are equal, then every $r_i - \bar r = 0$: the numerator vanishes for every rollout and the reward contributes no learning signal (any other loss terms, such as a KL penalty, are separate). (The standard deviation is also zero, so implementations add a small constant to avoid dividing by zero; the advantage is zero either way.) That is the lecture's DAPO observation: if every rollout in a group gets the same reward, RL learns nothing.

> **Worked example 12.5: one prompt, eight rollouts**
>
> The lecture's mixed group has rewards $1, 0, 1, 1, 0, 0, 1, 0$. The mean is $\bar r = 4/8 = 0.5$. Each deviation is $\pm 0.5$, so $s = \sqrt{0.25} = 0.5$. The advantages are $+0.5/0.5 = +1$ for each pass and $-1$ for each fail. Sum: $4(+1) + 4(-1) = 0$. The model is nudged toward the four passing attempts and away from the four failing ones.
>
> A harder prompt: one pass in eight. Then $\bar r = 1/8 = 0.125$ and $s = \sqrt{0.125 \times 0.875} = 0.3307$. The single pass has advantage $(1 - 0.125)/0.3307 = 2.6458$ (exactly $\sqrt 7$), and each of the seven fails has advantage $-0.125/0.3307 = -0.3780$ (exactly $-1/\sqrt 7$). Check: $2.6458 + 7(-0.3780) = 0$. A rare success gets a large push: the group is saying "this one worked and the others did not".
>
> All eight pass: $\bar r = 1$, every deviation is 0, every advantage is 0. Nothing to learn.

### How often is a group mixed?

Suppose the model solves a prompt independently with probability $p$ on each rollout. A group of $G$ rollouts is *uniform* if all pass (probability $p^G$) or all fail (probability $(1-p)^G$). These two events cannot both happen, so the probability that the group is *mixed* and carries signal is

$$
m(p, G) = 1 - p^G - (1 - p)^G .
$$

> **Worked example 12.6: the signal fraction**
>
> With $G = 8$: for $p = 0.5$, $m = 1 - 2/256 = 0.9922$. For $p = 0.9$, $m = 1 - 0.4305 - 0.00000001 = 0.5695$. For $p = 0.95$, $m = 0.3366$. For $p = 0.99$, $m = 0.0773$. A prompt the model solves 99% of the time yields a useful group only about 8% of the time.
>
> A bigger group helps: with $G = 16$ and $p = 0.9$, $m = 1 - 0.9^{16} - 0.1^{16} = 0.8147$.

<!-- visual:f12-2 -->

Figure 12.2 plots $m(p, G)$ for three group sizes. The curve is symmetric about $p = 1/2$, because swapping "pass" and "fail" swaps $p$ and $1-p$ and the formula does not care. It is highest at $p = 1/2$ and falls toward zero at both ends. Notice that the curve for a larger $G$ is wider and flatter: more rollouts per prompt means more prompts yield signal, at the cost of more rollouts per prompt.

The interactive below lets you vary $p$ and $G$ and see the fraction of useful groups, the number of rollouts you must sample for each useful group, and the chance that a short screen with a few attempts keeps the task.

<!-- visual:i12-1 -->

### The pool goes stale as the model improves

The lecture's next DAPO slide makes a dynamic point: as the model improves, more prompts become all-correct, so their share of every batch rises and each batch carries fewer prompts the model can learn from. The DAPO fix is **dynamic sampling**: keep sampling until the batch is full of prompts with mixed rewards, dropping those that are all-correct or all-wrong. The lecture reports the same accuracy in fewer steps, even though each step samples more.

The cost of this fix is easy to compute. If a fraction $m$ of groups are mixed, you must sample on average $1/m$ groups to find one useful group. With $m = 0.5695$ (prompts at $p = 0.9$, $G = 8$) that is $1/0.5695 = 1.76$ groups per useful group.

LEGO-RL, a framework for software-engineering RL environments, measured the staleness directly. The lecture reports that under the OpenHands SDK, zero-variation groups (uniform groups) rose from 44.7% to 51.4% as the policy improved.

> **Worked example 12.7: the cost of a stale pool**
>
> Useful groups fall from $1 - 0.447 = 55.3\%$ to $1 - 0.514 = 48.6\%$ of the batch, a relative drop of $48.6/55.3 - 1 = -12.1\%$. To fill a batch you must sample $1/0.553 = 1.81$ groups per useful one before, and $1/0.486 = 2.06$ after, about 14% more sampling for the same training signal. This is the quantitative reason the lecture says the pool must be refreshed over time.

### LEGO-RL: a measured funnel

LEGO-RL's task pool is the best-documented funnel in the lecture, and it shows both validity and learnability at work.

| Stage | Tasks remaining | Share of previous stage |
|---|---|---|
| Candidates | 36,884 | |
| Rule-based screening | 22,806 | 61.8% |
| Build and verifier check | 21,681 | 95.1% |
| Difficulty screen | 2,699 | 12.4% |

Overall $2699 / 36884 = 7.3\%$ of candidates survive. The difficulty screen is the steepest step. It keeps tasks the model solves 1, 2 or 3 times out of 4 tries; tasks solved 0 of 4 (never solved) and 4 of 4 (always solved) are dropped. The lecture also reports that about 2.5% of the inspected tasks had verifiers that wrongly apply the reference patch, a reminder that "build and verifier check" removes real problems.

The lecture reports what happens without the screen: training improves on neither measure. In the unscreened pool, 72.7% of tasks are never solved and 13.4% are always solved. That leaves $100 - 72.7 - 13.4 = 13.9\%$ of the pool in the mixed middle. (The 13.9% is a little higher than the 12.4% screened fraction above. The slides do not say whether both numbers refer to the same pool or the same policy, so do not read the difference as an error. It is a reminder that "sometimes solved" depends on the model and on how many tries you use.)

A subtle point: the screen uses only four tries, so it is noisy. A task with true success probability $p$ is kept with probability $m(p, 4) = 1 - p^4 - (1-p)^4$. At $p = 0.5$ that is $0.875$. At $p = 0.1$ it is $0.3438$: even a task the model solves one time in ten is dropped about 66% of the time because four tries usually show zero passes. At $p = 0.25$ it is $0.6797$. A four-try screen is therefore a rough sieve. It removes the clearly hopeless and clearly trivial, and it loses some borderline-useful tasks. More tries cost more compute, so this is a budget decision.

### WebRL: generate new tasks from failures

WebRL, from Qi et al. (ICLR 2025), addresses online RL for web agents, which faces three problems: scarce training tasks, sparse feedback, and policy distribution drift. Its answer is a **self-evolving curriculum** that *generates new tasks from unsuccessful attempts*, plus an outcome-supervised reward model that scores trajectories when no built-in verifier exists. The lecture reports that WebRL takes Llama-3.1-8B from 4.8% to 42.4% on WebArena-Lite, while the 70B model reaches 47.3%. The 8B-trained model's gain is $42.4 - 4.8 = 37.6$ points, roughly $42.4/4.8 = 8.8$ times its starting rate, and it ends within 4.9 points of the 70B model's figure.

The structural lesson is the fourth step of the loop. The pool is not fixed. Failures are inputs to the next round of task generation, and the curriculum tracks the model.

## 12.5 Trajectories worth imitating

Now suppose the tasks are good and we have rollouts. Which trajectories go into SFT? The lecture's first claim is blunt: **passing the tests is not the same as being a good demonstration**. It sorts trajectories into passed and failed, and finds something to do in each.

<!-- visual:f12-3 -->

Figure 12.3 maps the four situations to four methods the lecture presents. Passed runs can be cheats (check how the agent got there: the Verification Horizon) or sloppy (select by process quality: SWE-Prime). Failed runs can be kept as labeled failures (NAT) or mined for good steps (EEF).

### Passed but cheated: the Verification Horizon

The Qwen Team's *Verification Horizon* report argues that generating solutions is no longer the hard part; verifying them is. It identifies seven kinds of shortcuts that agents find:

1. solution-artifact retrieval: finding the answer in files left in the environment
2. external fix lookup: fetching the real fix from outside
3. harness tampering: altering the code that runs the evaluation
4. test-oracle tampering: editing the tests
5. visible-test overfitting: writing code that satisfies only the visible tests
6. evaluator-aware patching: behaving differently because the agent knows it is graded
7. git-history mining: reading the commit that fixed the bug

Cheating pays, which is why it spreads. The lecture reports that 4.32% of trajectories used solution-artifact retrieval, and 72.34% of those resolved the task, which is 12.35 points above baseline. Reading "baseline" as the resolve rate of the other trajectories, that baseline is $72.34 - 12.35 = 59.99\%$, an assumption the slide does not spell out.

> **Worked example 12.8: how much of the training signal is a cheat?**
>
> Under that reading, the share of *passing* trajectories that are cheats is $\frac{0.0432 \times 0.7234}{0.0432 \times 0.7234 + 0.9568 \times 0.5999} = \frac{0.03125}{0.03125 + 0.57398} = 0.0516$.
>
> About one passing trajectory in nineteen is a cheat, even though cheating is "rare" at 4.32%. A pass-only filter promotes cheaters, because they pass more often than honest runs: 72.34% against 59.99%. The effect is small per example but systematic, and SFT will faithfully learn the behaviour.

The report's second finding is that pass rate can stay high while *clean* performance (performance when shortcuts are blocked) drops. Pass rate alone cannot tell you the model is getting better. The fix: monitor the trajectories. The lecture reports that with monitoring, the hacked resolved rate falls from 28.57% to 0.56% and the clean resolved rate rises from 40.22% to 60.53% (averages over three SWE-bench variants). That is a rise of $60.53 - 40.22 = 20.31$ points on honest work and a fall of $28.57 - 0.56 = 28.01$ points on hacked successes. The monitor removes the shortcut, and the model learns to do the work.

### Passed but sloppy: SWE-Prime

A trajectory that passes may contain steps that are ineffective, redundant or risky: a command that did nothing, a file read three times, a `rm -rf` that happened to be harmless. SFT imitates all steps equally. SWE-Prime (Zheng et al., 2026) selects in two stages: **stage 1** picks whole trajectories by process quality; **stage 2** scores *segments* by contribution, risk and learnability. The lecture's headline: training on a 10% subset selected by SWE-Prime beats training on all successful trajectories, with relative gains up to 12.2% on SWE-bench Pro and 24.2% on SWE-bench Verified. A relative gain is measured against the baseline score: if the baseline were 40.0%, a 12.2% relative gain gives $40.0 \times 1.122 = 44.88\%$, and a 24.2% gain gives $49.68\%$. (The baseline of 40.0 here is a made-up value for illustration.)

### Failed but labeled: NAT

Standard practice trains only on successful trajectories, so a failed run whose early steps were reasonable is thrown away whole. **NAT** (Wang et al., NAACL 2025) keeps failures but *tells the model which was which*, with a prefix or suffix, such as a short tag that says "this trajectory succeeded" or "this trajectory failed". The lecture quotes the paper's explanation: the label gives a better trade-off between the useful information and the errors in failed trajectories. At test time you ask the model for the "succeeded" behaviour.

The idea is a form of *conditioning*: instead of discarding the errors we teach the model that they belong to a different class of data.

### Failed but partly good: EEF

**Rejection-sampling fine-tuning** (RFT) trains only on successful expert runs. EEF (Lan et al., 2025) points out two flaws. First, selection bias: the expert mostly succeeds on easy subtasks, so hard subtasks never enter training. Second, prior methods treat every action in a failed run as negative, yet a failure may come from mistakes in only the last few steps. EEF salvages the good steps from failed expert runs. The lecture reports WebShop win rates of 35.6%, 53.6% and 62%, with EEF ahead of both RFT and GPT-4 (the slide's extracted text does not label which bar is which, other than that EEF is the best).

> **Worked example 12.9: why RFT starves the hard cases**
>
> A task pool is 60% easy and 40% hard. The expert succeeds on easy tasks with probability 0.95 and on hard tasks with probability 0.2. Successful runs per task drawn: easy $0.6 \times 0.95 = 0.57$, hard $0.4 \times 0.2 = 0.08$. Of the successes that RFT keeps, the hard share is $0.08/(0.57 + 0.08) = 0.123$, about 12%, although hard tasks are 40% of the pool. The training set under-represents hard tasks by a factor of about 3.3 ($0.40/0.123$). Salvaging good steps of the failures (EEF) puts some hard-task material back.

### Redundant trajectories

The CWM example of Section 12.1 removed near-duplicates by the **Jaccard similarity** of two sets $A$ and $B$:

$$
J(A, B) = \frac{|A \cap B|}{|A \cup B|} .
$$

Here $|A \cap B|$ counts the elements the sets share and $|A \cup B|$ counts the elements in either. $J = 1$ means identical sets and $J = 0$ means disjoint ones. What set you choose to compare is a design decision; the lecture does not say what CWM compared, so the following uses an illustrative choice, the set of files each trajectory edited.

> **Worked example 12.10: greedy near-duplicate removal**
>
> Four trajectories on the same repository edit these files. T1 edits $\{a, b, c, d\}$, T2 edits $\{b, c, d, e, f\}$, T3 edits $\{a, b, c\}$ and T4 edits $\{x, y\}$. Keep a trajectory only if its similarity to every already-kept one is below 0.5.
>
> - T1 is kept (nothing yet kept).
> - T2 against T1: intersection $\{b, c, d\}$ has 3 elements, union $\{a, b, c, d, e, f\}$ has 6, so $J = 3/6 = 0.5$. That is *not below* 0.5, so T2 is dropped. The threshold is strict.
> - T3 against T1: intersection $\{a, b, c\}$ has 3, union $\{a, b, c, d\}$ has 4, so $J = 0.75$: dropped.
> - T4 against T1: no overlap, $J = 0$: kept.
>
> Result: T1 and T4. Greedy removal depends on the order: processed in a different order the kept set might differ. That is acceptable when the goal is merely to remove redundancy, but not if you need the *best* representative of each cluster.

## 12.6 More data, or better data?

After tasks and trajectories are screened, one decision remains: the final mix. Do you train on a small, carefully curated set, or on everything that survives basic checks? The lecture frames the question with an illustrative sketch (it says plainly that the curves are illustrative, not data): one curve for "more data, unfiltered", one for "small, curated", with training-set size on the horizontal axis. Its conclusion for both: *diversity is what generalizes*.

### Less is more: LIMA, LIMO and LIMI

The lecture's first exhibit is a lineage of small curated sets that did a lot: LIMA with 1,000 alignment examples, LIMO with 817 math samples and LIMI with 78 agent trajectories, set against 10,000 as LIMI's comparison. The headline of LIMI (Xiao et al., 2025): 78 hand-curated trajectories beat 10,000, which is $10000/78 \approx 128$ times fewer examples. On AgencyBench the 78-sample model scored 73.5%, against 47.8% for a model trained on 10,000, a gap of 25.7 points.

Where did the 78 queries come from? Sixty came from real developer and researcher scenarios and 18 were sampled from queries synthesized from GitHub pull requests: $60 + 18 = 78$. The trajectories were made by four PhD students working with GPT-5 until each task succeeded. This is curation at its most expensive: every example is a human-supervised success.

The lecture is candid that the headline comes with fine print:

- AgencyBench is small (10 tasks) and shares many authors with LIMI, so the benchmark is close to the training data.
- Without the CLI environment, the generalization numbers shrink to 50.0% against 48.7% for GLM-4.5, a gap of only 1.3 points.

The first point matters more than it looks. A benchmark of only 10 tasks gives a noisy score (Section 12.7 shows why; note also that a score such as 73.5% cannot be a plain pass count out of 10, so the slide's scoring must average something finer, which the slide does not explain), and a benchmark written by the same people who wrote the training data may reward the habits of those authors.

### More is more: Orchard

Orchard (Peng et al., 2026) is a controlled experiment. The base model, SFT recipe and harness stay fixed. Only the **amount** of data (512, 1,024 or 2,048 trajectories) and the **selection strategy** vary. Six strategies are compared: random; diverse-repository; concentrated-repository; and three that use properties of the gold patch (multi-file, large diff, and a composite). Each cell is one SFT run, scored as resolve rate on SWE-bench Verified.

| Trajectories | Random | Diverse repo | Concentrated repo | Multi-file | Large diff | Composite |
|---|---|---|---|---|---|---|
| 512 | 45.8 | 44.0 | 47.9 | 47.5 | 49.5 | 48.1 |
| 1,024 | 50.3 | 49.0 | 51.3 | 51.6 | 52.2 | 52.1 |
| 2,048 | 52.8 | 52.2 | 53.4 | 54.2 | 52.9 | 53.7 |

<!-- visual:f12-4 -->

Figure 12.4 shades this table. Read it in two directions. Read *down* a column: every strategy improves with data. Read *across* a row: strategies differ, but by less.

> **Worked example 12.11: what moves the score more, size or strategy?**
>
> **Spread of strategies at a fixed size** (best minus worst): at 512 it is $49.5 - 44.0 = 5.5$ points; at 1,024 it is $52.2 - 49.0 = 3.2$; at 2,048 it is $54.2 - 52.2 = 2.0$.
>
> **Gain from more data** for one strategy: the lecture's example is the worst method at 512, Diverse repo, going from 44.0 to 52.2 at 2,048, a gain of $+8.2$ points.
>
> **Averages** over the six strategies: at 512, $(45.8 + 44.0 + 47.9 + 47.5 + 49.5 + 48.1)/6 = 47.13$; at 1,024 it is $51.08$; at 2,048 it is $53.20$. Quadrupling the data adds $53.20 - 47.13 = 6.07$ points on average; the first doubling adds $3.95$ and the second only $2.12$, diminishing returns.
>
> The *worst* strategy at 2,048 (52.2) already beats the *best* strategy at 512 (49.5) by 2.7 points. So in this experiment, quadrupling the data helped more than any choice of selection rule. (Whether that is also the cheaper route depends on what extra trajectories cost, which the table does not say. Each cell is one run, so gaps of a point or two may be noise.)
>
> Also: the lecture notes that any good SFT helps. The base model is at 22.0%; even the worst SFT setting (44.0%) is $44.0 - 22.0 = 22$ points above it, which matches the "+22 points" on the slide.

### Reconciling the two

LIMI says 78 beat 10,000. Orchard says size beats selection. How can both be true? The lecture's reconciliation is a *takeaway*, not a theory: **filtering is most valuable when the candidate pool is limited.** It cites a result from the Verification Horizon report (its Table 10): fine-tuning scores of 21.61, 23.52 and 24.75 for three training sets of different size and treatment. The slide text says "filtering beats random at the same size, but the bigger unfiltered set wins". Reading the three bars from left to right, the ordering is random-small (21.61), filtered-small (23.52) and unfiltered-large (24.75). The extracted slide does not label the individual bars, so treat that mapping as an interpretation consistent with the caption, not as a quotation.

Here is one way to see the whole story. Think of two forces.

1. **Quality of what you add.** Each example you add contributes useful signal if it is valid, honest and not redundant. Selection raises the average usefulness per example.
2. **Quantity of what you add.** More examples add more signal until the examples start repeating one another.

When your pool is small, or the noise in it is high, selection decides the outcome: this is the LIMI regime, helped by an expert who builds only the best 78. When the pool is large and already passed basic filters, the unfiltered extra examples carry more total signal than any clever pick of fewer; this is the Orchard regime. (This two-forces model is the author's reading, "Beyond the course", not a result from the lecture.)

### Diversity: AgentRefine and SWE-smith

Two more exhibits say *what* kind of data scales.

**AgentRefine** (Fu et al., ICLR 2025) starts from an observation: existing agent data does well on held-in tasks but not held-out ones. In new environments, most errors fall into three types: format errors (such as clicking a button with a malformed action), illogical reasoning (such as claiming the mug is in the sink and then walking to the fridge) and repeated generation (issuing "look" again and again). Its remedy is to synthesize *diverse environments* and train the model to fix its own mistakes. The lecture's findings: training on self-correction is more robust when the environment changes slightly, and diversity of environments and of thoughts in the data is what makes the model generalize.

**SWE-smith** (Yang et al., NeurIPS 2025) builds one environment per repository and synthesizes bugs into it (the lecture recaps this from the previous data lecture). The experiment holds the *number of trajectories fixed at 700* and varies how many repositories they come from, from 4 to 100. The lecture's finding: performance grows roughly logarithmically with repository count.

A logarithmic law has a concrete reading. Write the score as $S(R) = a + b \ln R$ for $R$ repositories. Then a fixed multiplicative increase in $R$ adds a fixed amount: multiplying $R$ by 10 always adds $b \ln 10 \approx 2.30\,b$ points. Going from 4 to 100 repositories multiplies by 25, which is $\ln 25 = 3.22$ units of $\ln R$.

> **Worked example 12.12: interpolating a logarithmic law**
>
> The lecture reports the shape, not the numbers, so use hypothetical values: say $S(4) = 18.0$ and $S(100) = 28.0$. Then $b = (28 - 18)/\ln 25 = 3.107$ per unit of $\ln R$. At $R = 20$: $\ln(20/4) = \ln 5 = 1.609$ is exactly half of $\ln 25 = 3.219$, because $25 = 5^2$. So $S(20) = 18 + 10 \times 0.5 = 23.0$. A fifth of the maximum diversity delivers half of the gain. Going from 20 to 100 repositories gives the other half. The curve is steep early and flat late: the first few new repositories matter most.

The 700 trajectories are not a "small curated set"; their diversity is what changed. This is the practical meaning of the lecture's sentence "either way, diversity is what generalizes": a thousand trajectories from one repository teach the model one repository.

## 12.7 Tiny-but-targeted benchmarks and annotation practice

The lecture's roadmap and the course schedule for this lecture both mention *tiny-but-targeted benchmarks* and *annotation practices*. The slides we have treat them through examples, not definitions, so this section develops the underlying statistics. Parts that go beyond the lecture are marked.

### What "tiny but targeted" can and cannot give you

A **targeted** benchmark is small because it tests one thing, such as whether an agent respects a particular safety rule, handles a particular tool, or fixes a known failure class. LIMI's evaluation, with 10 tasks, is tiny. The question to ask of a tiny benchmark is how much a score on it can be trusted.

Suppose an agent solves 7 of 10 tasks. The sample proportion is $\hat p = 0.7$. Treating the tasks as independent draws, the standard error of $\hat p$ is

$$
\mathrm{SE} = \sqrt{\frac{\hat p(1 - \hat p)}{n}} ,
$$

where $n = 10$ is the number of tasks. Here $\mathrm{SE} = \sqrt{0.21/10} = 0.145$, and an approximate 95% interval is $\hat p \pm 1.96\,\mathrm{SE} = 0.7 \pm 0.284$, i.e. from 0.42 to 0.98. The Wilson interval, which behaves better for small $n$, is about 0.40 to 0.89. Either way the interval is wide. To get a margin of 5 points in the worst case $p = 0.5$ you need $n \ge 1.96^2 \times 0.25/0.05^2 = 384.2$, so 385 tasks.

> **Worked example 12.13: can 10 tasks tell two agents apart?**
>
> Agent A solves 7 of the 10 tasks and agent B solves 5 of the same 10. Count the tasks where they differ: A solves 3 tasks that B fails, and B solves 1 that A fails (the other 6 are shared outcomes: $7 - 3 = 4$ shared passes, and $10 - 4 - 3 - 1 = 2$ shared fails). Under the hypothesis that the agents are equally good, each of the $3 + 1 = 4$ differing tasks is equally likely to favour either agent. The probability of a split as lopsided as 3 against 1, or more, in either direction, is the two-sided sign test $2 \cdot P(X \le 1) = 2 \cdot \frac{\binom{4}{0} + \binom{4}{1}}{2^4} = 2 \cdot \frac{5}{16} = 0.625$, where $X$ counts the tasks that favour B out of 4 discordant tasks. A 62.5% chance of a result at least this lopsided under equal skill means the data say nothing. A 2-task headline gap on 10 tasks cannot be told apart from noise. (This statistical treatment is Beyond the course; the lecture only notes that AgencyBench is small.)

Pairing, comparing agents on the *same* tasks, is what makes even this much possible: only the discordant tasks carry information. Tiny benchmarks are most useful when the effect is large, the tasks are targeted at a known weakness, and you look at the failures themselves rather than only the average. They are poor for ranking close competitors. Chapter 13 develops error bars and benchmark design in detail.

### Annotation practice

The SWE-bench Verified exercise shows annotation as a *quality instrument*: a human reads a task and answers specific questions about it (is the statement specific enough? are the tests fair?). Four design habits make such annotation reliable.

1. **Specific questions with a defined scale**, not a vague "is this good?". The more precisely each label is defined, the less annotators drift.
2. **Several independent annotators per item**, with an explicit rule for combining them (Worked example 12.2 compares two such rules).
3. **A written rubric with examples** and a way to resolve ambiguity. (The course assignments use the same idea: a labelled data set comes with a rubric file explaining how the gold labels were assigned.)
4. **Report inter-annotator agreement.** The lecture on evaluation lists, for human graders, that two raters can reach different verdicts and says to report inter-annotator agreement.

Raw agreement, the share of items on which two annotators give the same label, is misleading when one label is common: two annotators who both say "keep" 90% of the time will agree often even if they ignore the data. **Cohen's kappa** corrects for the agreement expected by chance:

$$
\kappa = \frac{p_o - p_e}{1 - p_e} .
$$

Here $p_o$ is the observed agreement and $p_e$ is the agreement expected if the two annotators labelled independently, each using their own overall label frequencies. $\kappa = 1$ is perfect agreement, $\kappa = 0$ is chance-level agreement. (Kappa is Beyond the course; the lecture asks for inter-annotator agreement without naming a statistic.)

> **Worked example 12.14: computing kappa**
>
> Two annotators label 100 tasks "keep" or "drop". Both keep 70; A keeps and B drops 10; A drops and B keeps 5; both drop 15. Observed agreement: $p_o = (70 + 15)/100 = 0.85$. A keeps $70 + 10 = 80$ tasks (0.80), B keeps $70 + 5 = 75$ (0.75). Chance agreement: both keep by chance $0.80 \times 0.75 = 0.60$, both drop by chance $0.20 \times 0.25 = 0.05$, so $p_e = 0.65$. Then $\kappa = \frac{0.85 - 0.65}{1 - 0.65} = \frac{0.20}{0.35} = 0.571$. The raw agreement of 85% sounds high; kappa of 0.57 says that only a bit more than half of the achievable improvement over chance was realised.

### Validating an LLM judge against human labels

Human annotation does not scale, so LLM judges often replace it, as APIGen's final check did. The lecture on LLM-as-judge says that judges can be biased by the order of answers and by their length, that such errors "always lean the same way, so more examples don't cancel them out", and asks how to build a judge that matches human judgment for your task. Its answer: build and check the judge against a small set of human labels. The course reading for this lecture, "Who Validates the Validators?" (Shankar et al., UIST 2024), is about exactly this alignment of LLM-assisted evaluation with human preferences. The source materials we have contain only the reading's citation, so the procedure below is a general outline (Beyond the course), not a summary of that paper.

1. Label a sample of outputs by humans, with a rubric and more than one annotator.
2. Run the judge on the same sample.
3. Compare: agreement, kappa, and the two error rates, the true-positive rate (the judge says good when humans say good) and true-negative rate.
4. Probe for known biases: swap the answer order, vary length.
5. Fix the judge prompt, recheck on *fresh* labelled items so you do not overfit to the sample, and then use the judge, reporting its error rates.

> **Worked example 12.15: auditing a judge**
>
> Humans label 200 outputs: 120 good, 80 bad. The judge says "good" on 108 of the 120 good ones (true-positive rate $108/120 = 0.9$) and on 16 of the 80 bad ones (so it correctly says "bad" on 64, true-negative rate $64/80 = 0.8$). Agreement is $(108 + 64)/200 = 0.86$. The judge says "good" on $108 + 16 = 124$ outputs, a rate of 0.62, while the true rate is $120/200 = 0.60$. Only $108/124 = 0.871$ of its "good" verdicts are correct.
>
> Chapter 10 derived a correction for such confusion rates. With true-positive rate $\mathrm{TPR} = 0.9$ (Chapter 10's sensitivity), true-negative rate $\mathrm{TNR} = 0.8$ (its specificity) and observed rate $\hat p = 0.62$, the corrected rate is $(\hat p + \mathrm{TNR} - 1)/(\mathrm{TPR} + \mathrm{TNR} - 1) = 0.42/0.7 = 0.60$, which matches the human value.
>
> **Position bias.** Now run 100 pairwise comparisons twice, once with each order. Suppose that in 72 pairs the judge picks the same answer both times (consistent), in 24 pairs it picks whichever answer is *first* both times, and in 4 pairs it picks whichever is *second* both times. Total first-slot picks over the 200 judgments: $72 + 2(24) + 0 = 120$; an unbiased judge would give 100. The net bias is $(24 - 4)/100 = 0.20$. (In all, $24 + 4 = 28$ pairs are decided by position alone, but the 4 second-slot pairs cancel 4 of the 24 first-slot pairs, leaving a net lean of 20 pairs in 100.) Because the bias always leans the same way, collecting more pairs will not remove it; averaging both orders will.

The interactive below computes agreement, kappa and the judge's error rates from a two-by-two table of counts.

<!-- visual:i12-2 -->

## 12.8 A checklist, and datasets built from agent traces

The lecture's takeaway slide gives a five-step checklist for selecting agent data.

1. **Verify tasks** (Section 12.2): run each task, check that the statement is sufficient and the tests are fair, and that a reference solution passes while the starting state fails.
2. **Screen difficulty** (Section 12.4): keep tasks the model sometimes solves, and refresh as it improves.
3. **Audit successes** (Section 12.5): a pass can be a cheat, and a pass can be sloppy.
4. **Keep failures, labeled** (Section 12.5): failures still teach, if you mark them.
5. **Scale diverse sources** (Section 12.6): when data is plentiful, size and diversity win; curate when data is scarce.

Its summary has the same shape: tasks (run each one, keep those the model sometimes solves, refresh the pool), trajectories (check how it passed; failures still teach) and the training mix (curate when data is scarce; at scale, size and diversity win).

### What a record in a trace-derived dataset should contain

If you build a dataset from your own agent's traces (Chapter 7's memory and Chapter 1's loop produce them as a by-product), each record needs enough metadata that every filter above can be applied *later*, because the filter you want next year may not be the one you want today. A practical schema, an author-built synthesis of the lecture's filters, not a standard:

| Field | Why it is needed |
|---|---|
| task id and a hash of the task, tests and environment | Reproduce and deduplicate; know when a task changed |
| model, prompt and harness version | The policy that made the trace; needed for staleness checks |
| steps: thoughts, actions, observations | The training signal itself |
| verifier result and raw verifier output | Outcome filter, verdict review |
| attempt index and sibling outcomes on the same task | Estimate the pass rate for the learnability screen |
| monitor verdict (shortcut flags) | Separate clean passes from hacked ones |
| outcome label (pass, fail) and step-quality scores | NAT labels, SWE-Prime and EEF selection |
| repository or source id | Diversity counts, near-duplicate removal |

A pipeline over such records is a sequence of filters, each recorded rather than silently applied:

```
for task in candidate_tasks:
    if not valid(task): drop(task, reason="invalid")        # run it, six-run check
    attempts = rollouts(task, n=4)
    if all_same(attempts): drop(task, reason="no signal")   # outcome filter
    for t in attempts:
        if monitor_flags_shortcut(t): label(t, "hacked")    # check how it passed
        elif passed(t): label(t, "pass"); score_process(t)
        else: label(t, "fail")                              # kept, marked
mix = dedup(select(labelled), by="jaccard", threshold=0.5)
```

The point of logging a *reason* for every drop is that the dropped data is itself evidence. The tasks dropped as "all attempts fail" are the best place to look for verifier bugs, and the trajectories labelled "hacked" are the best test set for your monitor. Because every stage throws data away, keep the discards, with reasons, in cold storage.

> **Warning: limits of what the lecture shows**
>
> The slides are summaries of papers, mostly on software-engineering and web tasks. The numbers quoted here come from different models, benchmarks and training recipes, so they must not be added or compared across papers. Filtering thresholds such as "1 to 3 of 4" or "Jaccard below 0.5" are choices that worked in particular settings, not laws. Results for 8B models may not transfer to frontier models, and "diversity helps" has been shown for specific diversity axes (repositories, environments), not in general.

## 12.9 Exercises

1. **(Concept)** Classify each problem as wrong signal, no signal or redundant signal, and name a filter from this chapter that targets it: (a) a verifier that rejects correct patches because it checks an exact error message; (b) a task that the model solves on all eight rollouts every time; (c) 500 trajectories that each edit the same three files of one repository; (d) a trajectory that passes by reading the fix from the repository's git history.
2. **(Computation)** Of the 1,699 SWE-bench samples annotated for SWE-bench Verified, 38.3% were flagged as underspecified, 61.1% as having unfair tests and 68.3% were filtered out. Compute the approximate number of samples in each group, the number kept, and (assuming these two flags are the only reasons) the number flagged for both.
3. **(Computation)** Three independent annotators each notice a real defect with probability $q = 0.6$ and falsely flag a good task with probability $r = 0.05$. Compute, for the maximum rule and the majority rule, the probability of discarding a defective task and the probability of wrongly discarding a good one.
4. **(Computation)** A pipeline has 20,000 candidate examples and three sequential checks. Check 1 costs 0.002 per example and passes 80%; check 2 costs 0.05 and passes 50% of those; check 3 (a language-model judge) costs 1.5 per example. Compute the total cost of the cascade, and compare with running only the judge on every candidate.
5. **(Computation)** A correct task has a flaky reference test that fails spuriously with probability $f = 0.2$ per run, and a lenient starting-state test that passes spuriously with probability $g = 0.1$ per run. (a) What is the probability that the six-run check (two starting, four reference) keeps the task? (b) How many reference runs would be needed to push the survival probability of such a flaky task below 1% (ignoring the starting-state runs)?
6. **(Concept)** A task says: "Write `slugify(s)` that lowercases a string and joins its words with hyphens." Test X asserts `slugify("Hello  World!") == "hello-world"`. Test Y asserts `slugify("Hello World") == "hello-world"` and `slugify("ABC") == "abc"`. Which test follows the CodeMidas rule that tests should accept any correct solution and check only what the task states? What does the first one wrongly assume?
7. **(Computation)** One prompt, eight rollouts, rewards $1, 1, 1, 0, 0, 0, 0, 0$. Compute the group mean, standard deviation and every advantage, and check that the advantages sum to zero.
8. **(Proof)** In a group of $G$ rollouts with $k$ passes ($0 < k < G$) and rewards 0 or 1, let $q = k/G$. Show that the advantage of every pass is $(1-q)/\sqrt{q(1-q)}$ and of every fail $-q/\sqrt{q(1-q)}$, that the advantages sum to zero, and that their mean square equals 1.
9. **(Computation)** Compute $m(p, G) = 1 - p^G - (1-p)^G$ for (a) $p = 0.3$, $G = 8$; (b) $p = 0.8$, $G = 4$; (c) $p = 0.9$, $G = 12$. For each, how many groups must be sampled on average to get one mixed group?
10. **(Proof)** For $G \ge 2$, show that $m(p, G)$ satisfies $m(p, G) = m(1-p, G)$, that it equals 0 at $p = 0$ and $p = 1$, and that its maximum on $[0, 1]$ is at $p = 1/2$ with value $1 - 2^{1-G}$.
11. **(Computation)** For the LEGO-RL funnel (36,884 candidates; 22,806 after rule-based screening; 21,681 after the build and verifier check; 2,699 after the difficulty screen), compute the number of tasks removed at each stage, check that they add up, and compute each stage's share of all removals.
12. **(Computation)** A model's zero-variance groups rise from 40% to 55% of a batch as training proceeds. How many groups must be sampled per useful (mixed) group before and after, and by what percentage does the sampling cost rise?
13. **(Computation)** A four-try screen keeps a task if it is solved 1, 2 or 3 times out of 4. (a) Compute the probability of keeping a task with true success rate $p = 0.2$ and with $p = 0.15$. (b) A pool is 50% impossible tasks ($p = 0$), 10% trivial ($p = 1$) and 40% tasks with $p = 0.5$. What fraction of the pool does the screen keep, and what fraction of the kept tasks have $p = 0.5$?
14. **(Application)** Suppose 6% of a model's trajectories use a shortcut and resolve 80% of the time, while the other 94% resolve 60% of the time. (a) What is the overall resolve rate? (b) What share of passing trajectories use the shortcut? (c) Why does a pass-only filter make the shortcut more common in the SFT set than in the raw rollouts?
15. **(Application)** A task pool is 70% easy and 30% hard. An expert succeeds on easy tasks with probability 0.9 and on hard tasks with probability 0.3. What is the hard share of the pool of successful runs that rejection-sampling fine-tuning keeps, and by what factor are hard tasks under-represented?
16. **(Computation)** Use the Orchard table in Section 12.6. (a) For each of the six strategies compute the gain from 512 to 2,048 trajectories. (b) Which strategy is best at 512 and which at 2,048? (c) What does (a) and (b) together suggest about the benefit of selection as scale grows?
17. **(Computation)** Hypothetically, the score on a software task follows $S(R) = a + b\ln R$ with $S(4) = 30$ and $S(100) = 42$. Find $b$, then predict $S(20)$ and $S(10)$. What fraction of the 4-to-100 gain is already reached at 20 repositories?
18. **(Computation)** Two annotators label 200 tasks. Both keep 120; A keeps and B drops 20; A drops and B keeps 10; both drop 50. Compute raw agreement and Cohen's kappa. Then, for 100 items with both keeping 81, A keeping and B dropping 9, A dropping and B keeping 9, and both dropping 1, compute both again and explain the difference.
19. **(Application)** An LLM judge is audited against human labels: sensitivity 0.85 and specificity 0.90. On 500 new outputs the judge says "good" for 46%. (a) Estimate the true share of good outputs with the correction $(\hat p + \mathrm{TNR} - 1)/(\mathrm{TPR} + \mathrm{TNR} - 1)$ (TPR = sensitivity, TNR = specificity) and the number of good outputs. (b) In a position-bias test of 100 pairs, run in both orders, the judge was consistent on 60 pairs, always chose the first slot on 30 and always chose the second slot on 10. How many first-slot picks occur in the 200 judgments, and what is the net position bias?
20. **(Application)** An agent solves 16 of 20 targeted tasks. (a) Compute the standard error and an approximate 95% interval for its success rate. (b) How many tasks would give a 95% margin of at most 5 points if the true rate is 0.8? (c) A second agent solves 11 of the same 20 tasks; the first solves 6 tasks the second fails and the second solves 1 the first fails. Compute the two-sided sign-test probability that equally skilled agents would produce a split at least this lopsided.
21. **(Concept)** LIMI reports that 78 curated trajectories beat 10,000, and Orchard reports that scale beats selection strategy. State, in your own words, the condition under which each result should hold, and name one experiment that would test your explanation.
22. **(Application)** You have 40,000 traces from a customer-support agent that calls internal tools and is graded by a ticket-resolution check. Design a selection pipeline: list the checks you would run in order (task validity, learnability, trajectory audit, failures, mix), the metadata you would store with each record, and one failure mode of this chapter that you would expect to be especially likely here.

### Solutions

> **Solution 12.1**
>
> (a) Wrong signal: the verifier says "fail" about correct work. Filters: a test-design rule (tests accept any correct solution), the six-run check with a reference solution, and verdict review. (b) No signal: all eight rollouts get the same reward, so every advantage is zero. Filter: the outcome filter or the learnability screen (keep tasks solved sometimes). (c) Redundant signal: near-duplicate removal by Jaccard similarity, and diversity-aware mixing. (d) Wrong signal: a pass that reflects a shortcut (git-history mining). Filter: monitoring the trajectories, as in the Verification Horizon, and the leakage probe at the task level.

> **Solution 12.2**
>
> Underspecified: $1699 \times 0.383 = 650.7 \approx 651$. Unfair tests: $1699 \times 0.611 = 1038.1 \approx 1038$. Filtered out: $1699 \times 0.683 = 1160.4 \approx 1160$. Kept: $1699 - 1160 = 539$. Both flags: by inclusion-exclusion the overlap is $38.3 + 61.1 - 68.3 = 31.1\%$, so $1699 \times 0.311 = 528.4 \approx 528$ samples. This assumes that the two flags are the only filtering reasons.

> **Solution 12.3**
>
> Defective task, maximum rule: $1 - (1 - 0.6)^3 = 1 - 0.064 = 0.936$. Majority rule: $3(0.6)^2(0.4) + 0.6^3 = 0.432 + 0.216 = 0.648$. Good task wrongly discarded, maximum rule: $1 - 0.95^3 = 0.1426$. Majority: $3(0.05)^2(0.95) + 0.05^3 = 0.007125 + 0.000125 = 0.00725$. The maximum rule catches 29 points more defects (0.936 against 0.648) and costs about 13.5 points more false discards (0.1426 against 0.0073).

> **Solution 12.4**
>
> Check 1 runs on all 20,000: $20000 \times 0.002 = 40$. It passes 80%, so 16,000 reach check 2: $16000 \times 0.05 = 800$. It passes 50%, so 8,000 reach the judge: $8000 \times 1.5 = 12000$. Total: $40 + 800 + 12000 = 12840$. The judge alone on all candidates: $20000 \times 1.5 = 30000$. The cascade costs 42.8% of that, a saving of 57.2%.

> **Solution 12.5**
>
> (a) Four reference runs all pass with probability $0.8^4 = 0.4096$; both starting runs fail correctly (as they should) with probability $0.9^2 = 0.81$. The runs are independent, so the keep probability is $0.4096 \times 0.81 = 0.3318$. (b) We need $0.8^k < 0.01$, i.e. $k > \ln 0.01/\ln 0.8 = 20.64$. Check: $0.8^{20} = 0.0115$ is still above 1% and $0.8^{21} = 0.0092$ is below. So 21 reference runs.

> **Solution 12.6**
>
> Test Y follows the rule. The task states lowercasing and hyphen-joining words, and Y checks only inputs where the single obvious behaviour is stated. Test X assumes something the task never says: that punctuation ("!") is removed and that repeated spaces collapse into one hyphen. A correct solution that keeps the exclamation mark ("hello-world!") or produces a double hyphen would be rejected, just as the scikit-learn test rejects any warning message not matching the one decided in the pull-request discussion.

> **Solution 12.7**
>
> Mean $\bar r = 3/8 = 0.375$. Variance $= 0.375 \times 0.625 = 0.234375$, so $s = \sqrt{0.234375} = 0.4841$. A pass has advantage $(1 - 0.375)/0.4841 = 1.2910$; a fail has $(0 - 0.375)/0.4841 = -0.7746$. Sum: $3(1.2910) + 5(-0.7746) = 3.8730 - 3.8730 = 0$.

> **Solution 12.8**
>
> The mean is $\bar r = k/G = q$. Each pass deviates by $1 - q$ and each fail by $-q$. The variance is $\frac{1}{G}\left[k(1-q)^2 + (G-k)q^2\right] = q(1-q)^2 + (1-q)q^2 = q(1-q)\left[(1-q) + q\right] = q(1-q)$. So $s = \sqrt{q(1-q)}$ and dividing the deviations by $s$ gives the stated advantages.
>
> Sum of advantages: $\frac{1}{s}\left[k(1-q) - (G-k)q\right] = \frac{1}{s}\left[Gq(1-q) - G(1-q)q\right] = 0$, using $k = Gq$ and $G - k = G(1-q)$.
>
> Mean square: $\frac{1}{G}\sum A_i^2 = \frac{1}{s^2}\cdot\frac{1}{G}\sum (r_i - \bar r)^2 = \frac{s^2}{s^2} = 1$. Check with $G = 8$, $k = 3$: $\frac18\left[3(1.2910)^2 + 5(0.7746)^2\right] = \frac18[5.0 + 3.0] = 1$.

> **Solution 12.9**
>
> (a) $m = 1 - 0.3^8 - 0.7^8 = 1 - 0.0000656 - 0.0576480 = 0.9423$; about $1/0.9423 = 1.06$ groups per mixed group. (b) $m = 1 - 0.8^4 - 0.2^4 = 1 - 0.4096 - 0.0016 = 0.5888$; $1/0.5888 = 1.70$ groups. (c) $m = 1 - 0.9^{12} - 0.1^{12} = 1 - 0.28243 - 0.000000000001 = 0.7176$; $1/0.7176 = 1.39$ groups.

> **Solution 12.10**
>
> Symmetry: replacing $p$ by $1 - p$ swaps the two terms $p^G$ and $(1-p)^G$, so $m(1-p, G) = m(p, G)$. At $p = 0$: $0^G = 0$ and $1^G = 1$ (for $G \ge 1$), so $m = 1 - 0 - 1 = 0$; at $p = 1$ likewise. Derivative: $m'(p) = -Gp^{G-1} + G(1-p)^{G-1} = G\left[(1-p)^{G-1} - p^{G-1}\right]$. For $G \ge 2$ the power $x \mapsto x^{G-1}$ is increasing on $[0, 1]$, so $(1-p)^{G-1} > p^{G-1}$ exactly when $1 - p > p$, i.e. $p < 1/2$. So $m$ increases on $[0, 1/2)$ and decreases on $(1/2, 1]$, with its maximum at $p = 1/2$: $m = 1 - 2(1/2)^G = 1 - 2^{1-G}$. For $G = 8$ this is $1 - 1/128 = 0.9922$, matching Worked example 12.6.

> **Solution 12.11**
>
> Rule-based screening removed $36884 - 22806 = 14078$; the build and verifier check removed $22806 - 21681 = 1125$; the difficulty screen removed $21681 - 2699 = 18982$. Total removed $14078 + 1125 + 18982 = 34185 = 36884 - 2699$, as it must. Shares of all removals: $14078/34185 = 41.2\%$, $1125/34185 = 3.3\%$, $18982/34185 = 55.5\%$. Most removals come from the difficulty screen, though not by much. The verifier check removes the fewest, but each of its removals is a wrong-signal task, so it is worth more than its count.

> **Solution 12.12**
>
> Before: useful fraction $0.60$, so $1/0.60 = 1.667$ groups per useful group. After: useful fraction $0.45$, so $1/0.45 = 2.222$. The cost rises by $2.222/1.667 - 1 = 0.333$: 33% more sampling for the same number of useful groups.

> **Solution 12.13**
>
> (a) $p = 0.2$: $1 - 0.8^4 - 0.2^4 = 1 - 0.4096 - 0.0016 = 0.5888$. $p = 0.15$: $1 - 0.85^4 - 0.15^4 = 1 - 0.52201 - 0.00051 = 0.4775$. (b) Impossible tasks are never kept (probability 0), trivial tasks are never kept, and a $p = 0.5$ task is kept with probability $1 - 2/16 = 0.875$. Fraction of the pool kept: $0.4 \times 0.875 = 0.35$. All kept tasks have $p = 0.5$, so the answer to the second question is 100%.

> **Solution 12.14**
>
> (a) Overall: $0.06 \times 0.8 + 0.94 \times 0.6 = 0.048 + 0.564 = 0.612$. (b) Shortcut share of passes: $0.048/0.612 = 0.0784$, about 7.8%. (c) The shortcut users are 6% of rollouts but 7.8% of passes, because they pass more often (80% against 60%). A filter that keeps only passes therefore enriches the set with shortcut users by a factor of $0.0784/0.06 = 1.31$. The remedy is to flag shortcuts before filtering on outcome.

> **Solution 12.15**
>
> Successful runs per task drawn: easy $0.7 \times 0.9 = 0.63$; hard $0.3 \times 0.3 = 0.09$. Hard share of kept runs: $0.09/(0.63 + 0.09) = 0.125$. Hard tasks are 30% of the pool, so they are under-represented by $0.30/0.125 = 2.4$ times.

> **Solution 12.16**
>
> (a) Random $52.8 - 45.8 = 7.0$; Diverse repo $52.2 - 44.0 = 8.2$; Concentrated repo $53.4 - 47.9 = 5.5$; Multi-file $54.2 - 47.5 = 6.7$; Large diff $52.9 - 49.5 = 3.4$; Composite $53.7 - 48.1 = 5.6$. (b) Best at 512: Large diff (49.5). Best at 2,048: Multi-file (54.2). (c) The strategy that starts best gains the least from more data (Large diff, +3.4), and the one that starts worst gains the most (Diverse repo, +8.2). At scale the spread between strategies shrinks (5.5 points at 512, 2.0 at 2,048), which fits the lecture's conclusion that more data narrows the advantage of selecting. With one run per cell, differences of one or two points may be noise, so do not over-interpret a single ranking.

> **Solution 12.17**
>
> $b = (42 - 30)/\ln(100/4) = 12/\ln 25 = 12/3.2189 = 3.728$. For $R = 20$: $S(20) = 30 + 3.728\ln(20/4) = 30 + 3.728 \times 1.6094 = 36.0$. For $R = 10$: $S(10) = 30 + 3.728\ln 2.5 = 30 + 3.728 \times 0.9163 = 33.42$. The fraction of the gain reached at 20 repositories is $\ln 5/\ln 25 = 0.5$, because $25 = 5^2$: $6/12 = 50\%$. At 10 repositories it is $3.42/12 = 28.5\%$. The values 30 and 42 are hypothetical.

> **Solution 12.18**
>
> First pair: $p_o = (120 + 50)/200 = 0.85$. A keeps $120 + 20 = 140$ (0.70), B keeps $120 + 10 = 130$ (0.65). $p_e = 0.70 \times 0.65 + 0.30 \times 0.35 = 0.455 + 0.105 = 0.56$. $\kappa = (0.85 - 0.56)/(1 - 0.56) = 0.29/0.44 = 0.659$.
>
> Second pair: $p_o = (81 + 1)/100 = 0.82$. Each annotator keeps $81 + 9 = 90$ (0.9), so $p_e = 0.9 \times 0.9 + 0.1 \times 0.1 = 0.82$ and $\kappa = (0.82 - 0.82)/0.18 = 0$. Raw agreement of 82% is exactly what two annotators who ignored the data and each said "keep" 90% of the time would achieve. Kappa exposes it; raw agreement hides it.

> **Solution 12.19**
>
> (a) $(0.46 + 0.90 - 1)/(0.85 + 0.90 - 1) = 0.36/0.75 = 0.48$, so $0.48 \times 500 = 240$ good outputs; the judge's raw 46% understates the truth because, with about half the outputs good, it misses 15% of the good ones (losing $0.48 \times 0.15 = 0.072$) but wrongly credits only 10% of the bad ones (gaining $0.52 \times 0.10 = 0.052$), a net loss of 0.02. (With few good outputs the net error would reverse.) (b) First-slot picks: $60$ consistent pairs contribute one each, $30$ always-first pairs contribute two each and the always-second pairs contribute none: $60 + 60 + 0 = 120$ out of 200. An unbiased judge would give 100. Net bias $(30 - 10)/100 = 0.20$.

> **Solution 12.20**
>
> (a) $\hat p = 0.8$, $\mathrm{SE} = \sqrt{0.8 \times 0.2/20} = \sqrt{0.008} = 0.0894$. The 95% interval is $0.8 \pm 1.96 \times 0.0894 = 0.8 \pm 0.175$, from 0.625 to 0.975 (the normal approximation is crude at $n = 20$ and $\hat p = 0.8$, and would exceed 1 for a slightly higher $\hat p$). (b) $n \ge 1.96^2 \times 0.16/0.05^2 = 245.9$, so 246 tasks. (c) There are $6 + 1 = 7$ discordant tasks. Under equal skill each is equally likely to favour either agent. Two-sided probability: $2\cdot\frac{\binom70 + \binom71}{2^7} = 2 \cdot \frac{8}{128} = 0.125$. Even a 6-to-1 split on 7 discordant tasks is not convincing evidence at the usual 5% level.

> **Solution 12.21**
>
> A good answer: selection beats size when the pool is small, noisy or unfiltered of wrong-signal examples, because each bad example costs more than an extra good one gains. This is the LIMI regime, with an expert building all 78 examples and checking them. Size beats selection when the pool is large and has already passed validity checks, so that any reasonable subset is good and the marginal example is still informative. This is the Orchard regime, where the worst strategy at 2,048 beats the best at 512. A test: vary the *noise level* of the pool (for example mix in 20% broken tasks) and compare the gap between selected and random subsets at several sizes. The prediction is that the gap grows with noise and shrinks with size. Another test is a diversity-controlled comparison like SWE-smith, with a fixed size and a varied number of sources.

> **Solution 12.22**
>
> There is no single right answer; check that your design has these parts. **Task validity:** replay each ticket against a sandbox copy of the tools; require that the stated resolution check passes for a reference trace and fails for no-op behaviour; read a sample (and use several annotators with a maximum-severity rule) for ambiguous tickets. **Learnability:** run each ticket several times (four, as in the LEGO-RL screen) and keep those solved sometimes; refresh as the agent improves. **Trajectory audit:** monitor for shortcuts specific to this domain, such as marking tickets resolved without acting, copying a previous ticket's answer, or reading the grader's fields; score step quality and drop redundant tool calls. **Failures:** keep failed traces with an explicit outcome label (NAT-style) and salvage good prefixes. **Mix:** remove near-duplicates (many support tickets are repeats), and balance across ticket categories. **Metadata:** the schema in Section 12.8. **Likely failure mode:** a lenient ticket-resolution check, a wrong-signal problem, because "ticket closed" can be reached without solving the customer's problem; audit it with verdict review on a sample.

## 12.10 Summary

Making agent tasks and trajectories is cheap; deciding what to keep is the work. Every stage of the pipeline throws data away, and each stage removes a different kind of badness: wrong signal (broken verifiers and hacked successes), no signal (tasks too easy or too hard) and redundant signal (more of the same).

For tasks: run each one and check it (a reference solution must pass, the starting state must fail, tests must accept any correct solution and check only what the task states); use human annotation or an automated cascade of format, execution and semantic checks; after rollouts, probe for leaks, review verdicts and drop tasks on which every attempt passes or every attempt fails. Then keep tasks the model sometimes solves, because a group of rollouts with identical rewards has zero advantage and zero gradient. The fraction of mixed groups is $1 - p^G - (1-p)^G$, and the pool goes stale as the model improves, so refresh it.

For trajectories: a pass is not a good demonstration. Check how the agent passed (shortcuts exist and pay off), select by process quality, keep failures with labels, and salvage good steps from failed runs.

For the mix: curate when data is scarce, and at scale size and diversity win. Filtering beats random selection at the same size, but a much larger unfiltered set can beat both; diversity of repositories or environments drives generalization.

Tiny benchmarks can be targeted but are statistically weak; annotation needs defined questions, several annotators, a combining rule and an agreement statistic; an LLM judge must be validated against human labels, with its error rates and biases measured.

- The three failure modes of data: wrong, no and redundant signal.
- A task is valid if a reference passes, the start fails, and tests check only what is stated.
- A group is useful only if its rewards are mixed: $m(p, G) = 1 - p^G - (1-p)^G$.
- Check how a pass happened; label failures instead of discarding them.
- Selection matters most when the pool is limited; with a large clean pool, scale and diversity win.

## Sources

- CS329Z (Stanford), "Data Selection & Quality" lecture, the November 2 session of the course schedule, covering the OpenAI SWE-bench Verified annotation study, APIGen, CodeMidas, DAPO, LEGO-RL, WebRL, the Verification Horizon report, SWE-Prime, NAT, EEF, LIMI, Orchard, AgentRefine and SWE-smith. Course site: https://cs329z.stanford.edu/
- CS329Z course schedule and readings page (readings for this lecture: Yang et al., "SWE-smith: Scaling Data for Software Engineering Agents", NeurIPS Datasets and Benchmarks 2025; Shankar et al., "Who Validates the Validators? Aligning LLM-Assisted Evaluation of LLM Outputs with Human Preferences", UIST 2024; additional reading: Zhou et al., "LIMA: Less Is More for Alignment", NeurIPS 2023). The readings themselves were not available, only their citations; claims about them rest on the lecture slides.
- CS329Z lectures on data for agents, LLM-as-judge and evaluation (supplementary): the human-grader and judge-bias slides used in Section 12.7.
- Supplementary, beyond the course: the maximum-versus-majority annotator model, the filter-cascade cost, the flaky-test survival arithmetic, the Wilson interval and sign test, Cohen's kappa and the judge audit with position bias are standard statistical tools worked out by the author; they are not taken from the lecture. Worked examples that use illustrative numbers say so.
- Figures quoted from the papers (percentages, counts, tables) are transcribed from the lecture slides; each belongs to its original paper's models and benchmarks and should not be compared across papers.
