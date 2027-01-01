## 9.1 Which prompt is best?

Lecture 9 of CS329Z opens with a quick poll. Three instructions were placed after the same grade-school maths problems and given to the same model, PaLM 2-L-IT. Which one scored best?

| Instruction appended to the problem | Accuracy |
|---|---|
| A: "Let's think step by step." | 71.8% |
| B: "Take a deep breath and work on this problem step-by-step." | 80.2% |
| C: "Let's combine our numerical command and clear thinking to quickly and accurately decipher the answer." | 74.5% |

Few people guess B. Nothing about "take a deep breath" suggests better arithmetic, yet on this model and this dataset it is worth 8.4 percentage points over the famous "Let's think step by step" ($80.2 - 71.8 = 8.4$). The winning sentence was not written by a person. It was *found* by a language model acting as an optimizer, in the OPRO paper that Section 9.4 explains.

The poll makes two points at once. First, small wording choices matter, and their effect is not predictable by introspection: you cannot read the three sentences and know which is best for a given model. Second, if the effect is real and measurable, it can be *searched for*. You do not need to guess; you need a set of problems, a way to score answers, and a procedure that proposes and tests candidates.

The lecture states the chapter's thesis on its fourth slide: optimization lets us specify intent through data and evals and then improve the system. In Chapter 5 we wrote that idea as a formula. A program $P_\theta$ has tunable parts $\theta$ (instructions, few-shot examples, or model weights); a dataset $D = \{(x_i, y_i)\}_{i=1}^{n}$ supplies inputs $x_i$ and, often, reference outputs $y_i$; a metric $m$ scores an output against a reference. The optimizer approximately solves

$$
\theta^{\ast} = \arg\max_{\theta} \; S(\theta), \qquad S(\theta) = \frac{1}{n}\sum_{i=1}^{n} m\big(P_\theta(x_i),\, y_i\big) .
$$

Read $S(\theta)$ as "the average score of the program with settings $\theta$ on the data". Every method in this chapter is an answer to one question: *what is $\theta$, and how do we search over it?* The lecture organises the answers into four parts, and so does this chapter:

- **Conditions for optimization** (Section 9.2): when the search is worth running at all.
- **Context optimization** (Sections 9.3 to 9.6): $\theta$ is text in the prompt, either demonstrations or instructions. The model's weights stay frozen.
- **Weight optimization** (Sections 9.7 to 9.9): $\theta$ is the model's parameters, changed by supervised fine-tuning, reinforcement learning or distillation.
- **Agents as optimizers** (Section 9.10): $\theta$ is anything that runs as software, including the agent's own code, and the optimizer is itself an agent.

Section 9.11 then answers the practical question the lecture ends on: which strategy should you use?

## 9.2 When optimization pays off: a metric, data and headroom

### Three pillars, all required

The lecture recalls the "three pillars" of AI systems that Chapter 5 introduced: **data** (training data, rollouts, demonstrations, human feedback), the **system or model** (a language model, a compound AI workflow, an agentic system) and **evaluation plus metric** (pass rate, exact match, an LLM judge, cost and latency). Its one-line conclusion: to optimize an AI system you need all three.

The formula for $S(\theta)$ shows why. Remove the metric $m$ and there is no number to maximize. Remove the data $D$ and the average has no terms. Remove the system $P_\theta$ and there is nothing with settings to change. Each pillar is a different symbol in the same expression.

### Is optimization still necessary?

A fair objection, which the lecture raises itself: do we really need to fiddle with prompts any more? Won't models simply get better with scale?

The lecture's answer is that optimization is for **last-mile adaptation**. A frontier model is an excellent *general* solution. Your setting is specific: your users, your tools, your definition of a good answer, your budget. Once the exact setting is known, the general solution can be adapted to it. Better base models raise the starting point; they do not remove the gap between "good in general" and "right for this task".

An analogy helps. A well-made off-the-rack suit fits most people reasonably. A tailor's last adjustments are small compared with making the suit, but they are what makes it fit *you*. The analogy breaks in one place: a tailor can measure you directly, whereas an optimizer only sees you through the dataset and the metric. If those are unrepresentative, the optimizer will tailor the suit to the wrong person, very precisely.

### When to optimize

The lecture lists three situations in which optimization is the right tool.

1. You have data and evals that suit your particular domain.
2. Examples and feedback can communicate requirements that are hard to express completely in a prompt. Sometimes a good eval conveys intent better than any instruction, and you can tune the system to the eval.
3. The system has many complex components that are hard to tune by hand.

The second point deserves a moment. Suppose you want a support agent's replies to be "concise but not curt". You could try to write that down. Or you could collect fifty replies that your team rated, and let a metric that agrees with those ratings guide a search. The ratings contain thousands of small judgements that no instruction would capture. The third point is a matter of combinatorics: a pipeline with four model calls, each with an instruction and a few demonstrations, has far too many combinations to try by hand (Exercise 4 counts them for a single call).

The lecture also lists the **benefits** you can expect: greater reliability (fewer recurring errors, more consistency); domain adaptation to specialized tasks and requirements; lower cost and latency (keeping quality with a smaller model, a shorter prompt or fewer tool calls); learning from experience (turning successful trajectories and failure feedback into lasting improvements); and adaptability as models, tools and requirements change.

### Headroom: is there anything to gain?

There is a further condition that the three pillars hide: **headroom**, the gap between how well the system does now and how well it could do. If the current program already scores close to the best achievable, no optimizer can produce a meaningful gain. (Chapter 7 met the same word in a memory benchmark, where "lots of headroom" meant that current systems were far from perfect.)

Define, for a starting setting $\theta_0$,

$$
h = S_{\text{ceiling}} - S(\theta_0),
$$

where $S_{\text{ceiling}}$ is an estimate of the best achievable score. You never know the true ceiling, but you can estimate it: the score of a stronger model on the same data, the score of a best-of-$k$ run where you keep any correct sample, or the fraction of dev examples a human expert gets right.

Headroom has to be compared with a second number: how large an improvement your dev set can *detect*. A dev score is an average of $n$ noisy outcomes. Chapter 5 showed that its standard error for a pass/fail metric with success rate $p$ is $\sqrt{p(1-p)/n}$. If two programs are scored on independent sets of $n$ examples each, the difference of their scores has variance equal to the sum of the two variances, so, taking both rates near $p$, its standard error is

$$
\mathrm{SE}_{\Delta} = \sqrt{\frac{p(1-p)}{n} + \frac{p(1-p)}{n}} = \sqrt{\frac{2p(1-p)}{n}} .
$$

A gain is distinguishable from noise at the usual 5% two-sided level when it exceeds about $1.96\,\mathrm{SE}_{\Delta}$. Call that the **minimum detectable gain** (more precisely, the smallest *observed* gain that would be called significant),

$$
\Delta_{\min}(n) = 1.96\sqrt{\frac{2p(1-p)}{n}} .
$$

Solving $\Delta_{\min}(n) = \Delta$ for $n$ gives the dev-set size at which an observed gain of size $\Delta$ just reaches significance: square both sides, $\Delta^2 = 1.96^2 \cdot 2p(1-p)/n$, so

$$
n = 2p(1-p)\left(\frac{1.96}{\Delta}\right)^2 .
$$

This is a *necessary* condition, not a guarantee. If the true gain is exactly $\Delta$ and $n$ is the value above, the observed gain falls below the threshold about half the time, so you would reliably see the gain only about 50% of the time. To see a true gain $\Delta$ with 80% probability ("80% power"), replace $1.96$ by $1.96 + 0.84 = 2.80$ in the formula for $n$. The chapter uses the simpler threshold because it is enough to rule things out: a headroom below $\Delta_{\min}$ cannot be reliably detected at any power.

> **Worked example 9.1: headroom against detectability**
>
> A ticket-routing agent passes $p = 0.62$ of a dev set with $n = 200$ examples. A larger model, run once on the same data as a ceiling estimate, passes 0.70. So the headroom is $h = 0.70 - 0.62 = 0.08$.
>
> The standard error of a difference is $\sqrt{2 \cdot 0.62 \cdot 0.38 / 200} = \sqrt{0.4712/200} = \sqrt{0.002356} = 0.04854$. The minimum detectable gain is $1.96 \times 0.04854 = 0.0951$, about 9.5 points.
>
> The whole headroom, 8 points, is smaller than what this dev set can detect. Even an optimizer that closed the gap completely would produce a result indistinguishable from noise. For an 8-point gain to just reach the significance threshold you need $n = 2 \cdot 0.2356 \cdot (1.96/0.08)^2 = 0.4712 \times 600.25 = 282.8$, so at least 283 examples per evaluation. Check: $1.96\sqrt{0.4712/283} = 1.96 \times 0.04080 = 0.0800$. That is the bare minimum: with 80% power the factor $1.96$ becomes $2.80$ and the requirement is $0.4712 \times (2.80/0.08)^2 = 0.4712 \times 1225 = 577.2$, about 578 examples.
>
> The decision is not "do not optimize". It is "first collect more examples (at least 83, preferably several hundred more), or evaluate both programs on the same examples (a paired comparison, which usually has a smaller standard error), and only then spend money on the search."

The figure below draws $\Delta_{\min}(n)$ as a function of the dev-set size for three baseline accuracies. Find the point $n = 200$ on the middle curve and compare it with the dashed headroom line: the curve is above the line, so the gain would be invisible. The curve crosses the line at $n \approx 283$. Notice also how slowly the curves fall: halving the detectable gain needs four times as many examples, because $n$ grows like $1/\Delta^2$.

<!-- visual:f9-1 -->

> **Warning: selection inflates scores**
>
> Chapter 5 (the winner's curse) showed that if an optimizer tries many candidates on the same dev set and keeps the best, the winner's dev score overstates its true quality. Every method in this chapter selects. Keep a test set that the optimizer never sees, and report the final number on it.

> **Key idea: conditions for optimization**
>
> Optimize when you have all three pillars (a system with tunable parts, representative data, and a metric that captures intent) and when the headroom is larger than the gain your evaluation can detect. Optimization adapts a general model to the last mile of a specific task.

## 9.3 Few-shot optimization: choosing, ordering and bootstrapping demonstrations

### Few-shot prompting

The first and simplest kind of $\theta$ is a set of **demonstrations**: input–output examples placed in the prompt before the real input. The lecture shows the few-shot prompting figure from the GPT-3 paper (Brown et al., 2020): zero-shot gives only a task description, one-shot adds one example, few-shot adds several, and the model's weights never change. The model picks up the format and the task from the examples in its context.

If demonstrations are parameters, three questions follow. *Which* examples should be shown? In *what order*? And where do examples come from when a task needs intermediate reasoning that no dataset records? The lecture takes them in the reverse order of difficulty: ordering, then bootstrapping, then search.

### Order matters: entropy-based ordering

The lecture presents "Fantastically Ordered Prompts and Where to Find Them" (Lu et al., 2022). The finding behind the paper is that the *same* demonstrations in different orders can give very different accuracy. With $k$ demonstrations there are $k!$ orders (4 demonstrations already give $4! = 24$), and trying every order against a labelled dev set to find the best is what the lecture calls the oracle.

Lu et al. avoid needing labels. The method, as the lecture describes it: try many orderings of the training demonstrations, and for each ordering measure how the model *labels* a separate **probing set** of inputs. Interestingly, the ground-truth labels of the probing set are ignored. The probing set only needs inputs, which the paper generates with the model itself.

What can you learn from predictions without knowing which are right? The lecture's slides show two signals.

**Global entropy.** Run the probing set through the prompt and count the predicted labels. If an ordering makes the model answer "0" for every probe, it has collapsed onto one label; that is a symptom of a bad ordering, because a real dataset contains both labels. The lecture's slide contrasts a high-global-entropy ordering (predictions 0, 1, 0, 1 on four movie-review snippets) with a low-global-entropy one (0, 0, 0, 0). In symbols, if $\hat p_c$ is the fraction of probes predicted as class $c$,

$$
\mathrm{GlobalE} = -\sum_{c} \hat p_c \ln \hat p_c .
$$

**Local entropy.** For each probe $x$ the model gives a probability $p(c \mid x)$ for each label (from its log-probabilities). The entropy of that distribution measures how unsure the model is about $x$; averaging over the probe set $\mathcal{P}$ gives

$$
\mathrm{LocalE} = \frac{1}{|\mathcal{P}|}\sum_{x \in \mathcal{P}} \Big( -\sum_{c} p(c \mid x)\ln p(c \mid x) \Big) .
$$

An ordering that makes the model extremely confident on every probe, whatever the probe says, has low local entropy; that overconfidence is again a symptom. The paper ranks orderings by these entropies and keeps the highest. The lecture's result slide: using the probing set and measuring entropy approaches the accuracy of the oracle ordering.

Here $\ln$ is the natural logarithm, so entropies are in nats; with two labels the largest possible entropy is $\ln 2 = 0.6931$ (both labels equally likely), and the smallest is 0.

> **Worked example 9.2: ranking two orderings without labels**
>
> A sentiment classifier has 4 probes. Under ordering A, the model's probabilities of "positive" are $0.9, 0.2, 0.7, 0.6$; it predicts positive, negative, positive, positive. Under ordering B they are $0.1, 0.05, 0.3, 0.15$: negative every time.
>
> Global entropy. A: $\hat p = (3/4, 1/4)$, so $\mathrm{GlobalE} = -(0.75\ln 0.75 + 0.25\ln 0.25) = -(0.75 \cdot (-0.28768) + 0.25 \cdot (-1.38629)) = 0.21576 + 0.34657 = 0.5623$. B: $\hat p = (0, 1)$, and $\mathrm{GlobalE} = 0$ (by convention $0 \ln 0 = 0$, the limit of $u \ln u$ as $u \to 0$).
>
> Local entropy. The binary entropy of a probability $q$ is $-q\ln q - (1-q)\ln(1-q)$. For A: $0.3251, 0.5004, 0.6109, 0.6730$, mean $0.5273$. For B: $0.3251, 0.1985, 0.6109, 0.4227$, mean $0.3893$.
>
> Both signals prefer A. We never used a true label: B is suspicious simply because it says "negative" to everything, confidently.

Where does the method break? If the probing distribution really is dominated by one label (say 95% of real inputs are negative), maximizing global entropy pushes towards a *balanced* prediction that is wrong for the data. The entropy signal encodes an assumption, roughly balanced labels, and like every assumption it should be checked against the domain.

### Bootstrapping reasoning

Chain-of-thought prompting (Wei et al., 2022, whose figure the lecture shows) improves many tasks by showing demonstrations *with reasoning* before the answer. The lecture names the snag: labelled examples for few-shot usually do not come with reasoning. A dataset of iris flowers has measurements and species, not a paragraph explaining why each flower is a setosa.

**STaR** (Zelikman et al., 2022) answers with what the lecture calls rejection sampling: ask the model to write reasoning and an answer for each training input, and keep the reasoning only when the answer is correct. "We can rejection sample our way to mining reasoning traces." STaR then fine-tunes the model on the kept traces and repeats.

**DSPy** (Khattab et al., 2023) makes the same move without fine-tuning: "We don't even need to fine-tune; just rejection sample successful reasoning." The lecture's diagram has two lanes. In each, an input goes through the model, which produces reasoning and an output; the metric scores the output; a passing trace is kept and a failing one discarded. The kept traces become candidate demonstrations, and the optimizer then tries out combinations of them on the dev set to find the best-performing few-shot set.

The lecture walks through this on a small DSPy program, `classify_iris(ptl_len, ptl_wid, sep_len, sep_wid)`, which asks a chain-of-thought module for the species of an iris from four measurements:

1. Take a training input and run the program on it.
2. The module produces a species prediction *with a rationale*.
3. Apply the metric. If the output scores poorly, discard the trace; if it scores highly, keep it.
4. The kept trace is stored as a complete demonstration: the four measurements, the rationale ("Let's think step by step in order to predict the iris species. We know that the petal length is 1.4 cm, which is relatively short…") and the answer "setosa".

This is a probabilistic process, and a little arithmetic tells you what it costs. Suppose the unoptimized program is correct on a given example with probability $p$ per attempt, and you allow up to $r$ attempts per example, stopping at the first success. The attempts fail independently (an assumption; at temperature above zero it is roughly right), so the chance that all $r$ fail is $(1-p)^r$, and

$$
P(\text{at least one kept trace}) = 1 - (1-p)^r .
$$

The expected number of attempts per example is $\sum_{j=0}^{r-1} (1-p)^j$ (attempt $j+1$ happens only if the first $j$ failed), a geometric sum equal to $\big(1 - (1-p)^r\big)/p$.

> **Worked example 9.3: a bootstrapping budget**
>
> With $p = 0.4$ and $r = 3$, an example yields a demonstration with probability $1 - 0.6^3 = 1 - 0.216 = 0.784$, and costs on average $0.784 / 0.4 = 1.96$ model runs (check: $1 + 0.6 + 0.36 = 1.96$).
>
> The optimizer then forms candidate demonstration sets from the kept traces and scores each on 20 dev examples. Four candidate sets score 14, 16, 13 and 15 correct. It keeps set 2, with dev accuracy $16/20 = 0.80$. With only 20 dev examples the standard error of one score is about $\sqrt{0.8 \cdot 0.2/20} = 0.089$, so sets 2 and 4 are not reliably different; the choice is a reasonable bet, not a proof.

The lecture's evidence slide (from the DSPy and MIPROv2 papers) states the striking conclusion: bootstrapping reasoning or outputs and then randomly searching on the training set can be *better than providing human reasoning or gold labels*. Model-written demonstrations are in the model's own style and, because they passed the metric, they demonstrate a path the model can actually follow.

> **Warning: the metric checks the answer, not the reasoning**
>
> A kept trace is only guaranteed to have passed the metric. If the metric compares the final species, a trace with a flawed rationale and a lucky answer is kept too. One of the bootstrapped iris traces in the lecture's MIPROv2 walk-through says a petal length of 5.1 cm is "relatively long compared to the setosa species, which typically has a petal length of around 4.8", although setosa petals are short: the lecture's own first trace, for a setosa, calls a petal length of 1.4 cm "relatively short". The second trace reaches a plausible answer through a doubtful comparison. Demonstrations like this teach the model to imitate the doubtful step. Remedies: a metric that also checks the reasoning (for example a judge, Chapter 14), several kept traces per example, or a human pass over the final demonstrations.

> **Key idea: few-shot optimization**
>
> Demonstrations are parameters. Their order matters and can be chosen without labels (entropy on a probing set); reasoning for them can be mined by rejection sampling against the metric (bootstrapping); and the final set is chosen by search on a dev set. The lecture's takeaway: bootstrapping reasoning or outputs and searching for useful few-shot examples is a strong pattern for prompt optimization.

## 9.4 Reflective optimization: OPRO, MIPROv2 and TextGrad

Few-shot optimization changes the examples. The second family in the lecture, **reflective optimization**, changes the *instruction*, and it does so by asking a language model to look at evidence and propose something better. The three methods below differ in what evidence the model sees: past instructions and their scores (OPRO), a structured description of the program, the data and successful traces (MIPROv2), or a critique of one specific output (TextGrad).

### OPRO: a language model reads the score history

"Large Language Models as Optimizers" (Yang et al., 2024), usually called OPRO, is the source of the opening poll. The lecture summarises the method in one sentence: allow the LLM to see past instructions and how well they performed, then ask it to write a new instruction.

The prompt given to the optimizing model is called the **meta-prompt**. In the paper it contains three things: a short description of the task with a few example problems; a list of previous instructions, each with its score on a training subset, sorted from worst to best so that the strongest appear last, nearest to where the model starts writing; and a request to write a new instruction that differs from the old ones and scores higher. Each step proposes a few new instructions, scores them, adds them to the list and repeats. In pseudo-code:

```
history = [(seed_instruction, score(seed_instruction))]
repeat for T steps:
    shown = best k entries of history, sorted by score, lowest first
    meta_prompt = task description + example problems + shown + "write a better instruction"
    for each new instruction c proposed by the optimizer LM from meta_prompt:
        history.append((c, score(c)))      # score = accuracy on a training subset
return the instruction with the highest score in history
```

This is an optimizer in the same sense as gradient descent: it has a state (the history), a proposal step (the model writes a candidate) and an acceptance rule (keep the best). What is unusual is that the proposal step uses the *meaning* of the previous instructions. The model can notice that every high-scoring instruction mentions steps and propose another variation on that theme. The lecture's slide notes that this process identified strategies a person would not have tried, like "Take a deep breath…".

> **Worked example 9.4: one OPRO step**
>
> Instructions for a maths task are scored on 100 training problems, and the meta-prompt shows the best $k = 3$, lowest first. The history so far:
>
> "Answer immediately." 0.48; "Solve the problem." 0.61; "Let's solve this carefully." 0.66; "Work out each quantity, then compute." 0.70; "Let's think step by step." 0.72.
>
> The meta-prompt therefore lists 0.66, 0.70, 0.72 in that order. The optimizer proposes "Break the problem into steps and check each calculation." (scored 0.75) and "Think step by step and double-check the final number." (scored 0.71).
>
> After the update the best three are 0.71, 0.72, 0.75; the next meta-prompt shows them in that order, and the current best is 0.75. One caution from Section 9.2: with 100 problems, the standard error of a difference near 0.72 is $\sqrt{2 \cdot 0.72 \cdot 0.28/100} = 0.0635$, so the 3-point gain from 0.72 to 0.75 is well within noise. OPRO's history is a noisy signal, and the final instruction should be re-scored on held-out data.

### MIPROv2: grounded proposals and a Bayesian search

MIPROv2 (Opsahl-Ong et al., 2024) is the optimizer the lecture walks through in most detail, again on the iris program. It combines the two ideas so far. Its three steps, as the lecture lists them:

1. **Bootstrap demonstrations** (reasoning and output, if the program uses chain of thought), exactly as in Section 9.3.
2. **Propose instructions** based on reflection.
3. **Search the combinations** of instructions and demonstrations.

**Step 2: grounded instruction proposal.** OPRO's proposer sees only instructions and scores. MIPROv2's proposer is *grounded*: before writing instructions, the optimizer collects details about the task to inform the proposal model. The lecture shows four sources of grounding.

- *Program-aware grounding.* A model reads the program's code and writes a summary. For the iris program the summary says the task is classifying iris flowers into one of three species from the dimensions of their petals and sepals, using a language model that reasons through the dimensions.
- *Data-aware grounding.* A model reads rows of the training set and writes a summary of the dataset: three classes, each with a distinct distribution of petal length and width, while sepal measurements show less clear trends. (The summary on the slide ends with the model asking "Is this correct? Can I improve this?", a reminder that these intermediate artefacts are model output, chatty habits included.)
- *Successful bootstrapped traces* from step 1, showing the inputs, rationale and answer of runs that passed the metric.
- *Prompting tips*, one shown at a time, such as "Don't be afraid to be creative", "Keep the instruction clear and concise", "Provide the LM with a persona that is relevant to the task" and one asking for a high-stakes scenario in which the model must solve the task.

All four go to a proposal model, which writes candidate instructions. The lecture shows three that it produced. One is plain and accurate (predict the species from the four measurements, with step-by-step reasoning). The other two follow the high-stakes tip and ask the model to predict the species accurately "to save a critically endangered species from extinction". Rotating the tips is a cheap way to make the candidates *diverse*, which matters because the search in step 3 can only choose among what was proposed.

**Step 3: searching the combinations.** Steps 1 and 2 leave $N$ candidate instructions and $N$ candidate demonstration sets. Trying every pair on the full training set would cost $N^2$ full evaluations. MIPROv2 instead keeps **beliefs**, a probabilistic estimate of how good each instruction and each demonstration set is, and uses what the lecture calls a Bayesian surrogate model. One iteration of the loop, slide by slide:

1. Sample parameters for the program based on the current beliefs (for example Instruction 1 and Demo Set 2).
2. Slot those parameters into the program.
3. Sample a minibatch from the training data.
4. Run the minibatch through the updated program and score it with the metric.
5. Update the beliefs based on the minibatch result.

The loop repeats `num_batches` times, and every few iterations the most promising configuration gets a full evaluation. Minibatches make each trial cheap; the occasional full evaluation guards against a configuration that was lucky on a small batch.

### A simple surrogate you can compute by hand

The lecture does not give the surrogate's formulas; the DSPy implementation uses a Bayesian optimization method called the Tree-structured Parzen Estimator. To see what "beliefs" and "sample based on beliefs" mean, here is a simpler surrogate of our own that captures the idea. *It is a teaching model, not MIPROv2's actual algorithm.*

Model each instruction $I_i$ as having an unknown success rate $q$, and describe our uncertainty about $q$ with a **Beta distribution** $\mathrm{Beta}(a, b)$, whose density on $0 \le q \le 1$ is proportional to $q^{a-1}(1-q)^{b-1}$. The numbers $a$ and $b$ behave like counts of successes and failures (plus one each for the uniform starting belief $\mathrm{Beta}(1, 1)$). Do the same for each demonstration set $D_j$.

Why is the Beta convenient? Suppose a minibatch of $B$ examples gives $k$ successes. If each example succeeds independently with probability $q$, the probability of this result is proportional to $q^{k}(1-q)^{B-k}$. Bayes' rule says the new belief is proportional to old belief times likelihood:

$$
q^{a-1}(1-q)^{b-1} \cdot q^{k}(1-q)^{B-k} = q^{(a+k)-1}(1-q)^{(b+B-k)-1},
$$

which is again a Beta density, $\mathrm{Beta}(a + k,\ b + B - k)$. Updating is just adding counts. The mean and variance of $\mathrm{Beta}(a, b)$ are

$$
E[q] = \frac{a}{a+b}, \qquad \mathrm{Var}[q] = \frac{ab}{(a+b)^2(a+b+1)} .
$$

The simplification is to credit each minibatch result to *both* the instruction and the demonstration set that were used, as if their effects were independent. "Sample parameters based on beliefs" then has a natural reading, **Thompson sampling**: draw one random $q$ from each instruction's belief, pick the instruction with the largest draw, and likewise for demonstration sets. Configurations with high means are chosen often; configurations with few trials have wide beliefs and are still chosen sometimes, which is exactly the exploration a search needs.

> **Worked example 9.5: beliefs after four minibatches**
>
> Three instructions and three demonstration sets start at $\mathrm{Beta}(1, 1)$. Four minibatches of $B = 5$ give:
>
> $(I_1, D_2)$: 4 of 5. $(I_2, D_1)$: 2 of 5. $(I_3, D_2)$: 3 of 5. $(I_1, D_3)$: 3 of 5.
>
> Instruction beliefs. $I_1$ was used twice: $7$ successes and $3$ failures, so $\mathrm{Beta}(1+7, 1+3) = \mathrm{Beta}(8, 4)$ with mean $8/12 = 0.667$. $I_2$: $\mathrm{Beta}(3, 4)$, mean $3/7 = 0.429$. $I_3$: $\mathrm{Beta}(4, 3)$, mean $4/7 = 0.571$.
>
> Demonstration beliefs. $D_1$: $\mathrm{Beta}(3, 4)$, mean $0.429$. $D_2$ was used twice with $4 + 3 = 7$ successes: $\mathrm{Beta}(8, 4)$, mean $0.667$. $D_3$: $\mathrm{Beta}(4, 3)$, mean $0.571$.
>
> Uncertainty. The standard deviation of $\mathrm{Beta}(8, 4)$ is $\sqrt{32/(144 \cdot 13)} = \sqrt{0.01709} = 0.131$; that of $\mathrm{Beta}(3, 4)$ and $\mathrm{Beta}(4, 3)$ is $\sqrt{12/(49 \cdot 8)} = \sqrt{0.03061} = 0.175$. The beliefs overlap heavily: after 20 examples nothing is settled, which is why the loop runs many minibatches and confirms with full evaluations.
>
> The highest means point to $(I_1, D_2)$, the pair that scored 4 of 5. But Thompson sampling will still try $I_3$ fairly often, because a draw from $\mathrm{Beta}(4, 3)$ exceeds an independent draw from $\mathrm{Beta}(8, 4)$ with probability about 0.34 (computed by integrating the first density against the second distribution function).

The interactive below starts from exactly this state. Add minibatch results for any pair and watch the beliefs move: each result shifts two curves at once (one instruction, one demonstration set). Try recording a poor result for $(I_1, D_2)$ and see how quickly a single minibatch of 5 can change the ranking, then compare with how little it moves after many results have accumulated.

<!-- visual:i9-1 -->

The independence assumption is where this surrogate breaks. If Instruction 3 works well only with Demo Set 1 (say the instruction asks for a format that only those demonstrations show), crediting results separately to $I_3$ and $D_1$ cannot represent the interaction. Real surrogates, including TPE, model configurations jointly for this reason. The figure below places the surrogate in MIPROv2's overall pipeline.

<!-- visual:f9-2 -->

### TextGrad: feedback that flows backwards

The third reflective method, TextGrad (Yuksekgonul et al., 2024), borrows its vocabulary from neural-network training. The lecture's description: have an LLM reflect on what can be improved about an output and propagate that feedback back through the prompts in the system.

Recall how backpropagation works in a numerical network. The forward pass computes outputs; a loss scores them; the backward pass applies the chain rule to compute, for each parameter, how the loss would change if the parameter changed; an update moves each parameter against its gradient. TextGrad keeps the structure and replaces every number with text.

- **Variables** are pieces of text in a computation graph: a system prompt, a retrieved passage, an intermediate answer, the final answer. Some are marked as trainable (usually the prompts).
- **The forward pass** runs the pipeline of model calls.
- **The loss** is itself an LLM call, an evaluation that returns a *textual* critique of the final output ("the answer ignores the unit conversion").
- **The backward pass** asks an LLM, for each edge of the graph from an input $x$ to an output $y$: given $x$, $y$ and the feedback on $y$, how should $x$ change? The answer is the **textual gradient** of $x$. If $x$ feeds several outputs, their feedback texts are collected together.
- **The update**, which the TextGrad paper calls textual gradient descent, asks an LLM to rewrite each trainable variable in light of its gradients.

Writing $\frac{\partial L}{\partial y}$ for "the feedback on $y$", the backward step is a textual chain rule,

$$
\frac{\partial L}{\partial x} \;=\; \nabla_{\text{LLM}}\Big(x,\ y,\ \frac{\partial L}{\partial y}\Big),
$$

where $\nabla_{\text{LLM}}$ denotes a prompted model call, not a derivative.

> **Worked example 9.6: a textual gradient through two steps**
>
> A pipeline has two calls. Call 1, with prompt $P_1$ ("Write a search query for the question"), produces a query; call 2, with prompt $P_2$ ("Answer using the search results"), produces the answer. On a question about the population of a city in 2010, the answer gives the 2020 figure.
>
> Loss: the evaluator writes "The answer reports the wrong year's figure."
>
> Backward to the answer's inputs: given the results and that feedback, the gradient model writes "The search results contained only 2020 data; the year constraint was lost before answering."
>
> Backward to $P_1$: given the query ("city population") and that feedback, it writes "The query dropped the year in the question. The query-writing prompt should require keeping explicit dates and numbers."
>
> Update: $P_1$ becomes "Write a search query for the question. Keep every explicit date, number and named entity." The fix lands in the component that caused the failure, two steps upstream of the place where the error appeared.

The analogy with calculus is instructive, and it fails in important places. A numerical gradient has a magnitude and a sign, and for a small enough step it is guaranteed to reduce the loss; a textual gradient has neither, and an update can make things worse. Numerical gradients from many examples average cleanly; textual feedback from many examples must be *summarized*, and the summary may drop the rare but important case. So TextGrad is best read as a structured way to route critique to the right component, with acceptance still decided by the metric.

## 9.5 What an optimized module looks like

The lecture closes its MIPROv2 walk-through with the result: the example optimized module. It is worth examining closely, because it shows exactly what an optimizer changes and what it does not.

Before optimization the module's instruction was the obvious one, "Given the petal and sepal dimensions in cm, predict the iris species." After optimization the module has:

- **A new instruction**, the high-stakes variant from step 2: given the critical situation in which a rare iris species is on the brink of extinction, predict the species from the petal and sepal dimensions in order to save it.
- **Demonstrations**: complete bootstrapped traces, each with the four measurements, a rationale and an answer. The one on the slide has petal length 1.5, petal width 0.1, sepal length 5.2 and sepal width 4.1, a rationale that calls the petals short and narrow, and the answer setosa.

Nothing else changed. The program's code, its signature (four measurements in, a species out), its module type (chain of thought) and the model are exactly as before. In code, the difference is invisible; it lives entirely in the saved parameters. In pseudo-code in the style of DSPy:

```
class ClassifyIris(Signature):
    "Given the petal and sepal dimensions in cm, predict the iris species."
    petal_length, petal_width, sepal_length, sepal_width -> species

program = ChainOfThought(ClassifyIris)
optimized = MIPROv2(metric=species_match).compile(program, trainset=train)
# optimized has the same code as program; only its instruction and
# demonstrations differ, and they can be saved and inspected as text
```

Three lessons follow.

First, **an optimized prompt is a fitted parameter, not a statement of truth**. The extinction framing does not mean the model cares about endangered flowers. It means that, for this model on this data, that wording scored well among the candidates tried. Change the model and the best wording may change; this is the "adaptability" benefit of Section 9.2 seen from the other side: optimization should be rerun when the model changes.

Second, **the result is readable**. Unlike changed weights, an optimized prompt can be read, reviewed, version-controlled and rolled back. A reviewer can spot a demonstration with flawed reasoning (Section 9.3) and remove it.

Third, **the prompt got longer**. Each demonstration adds its rationale to every call. Section 9.11 returns to this cost: context bloat is one of the lecture's reasons to move from context to weight optimization.

## 9.6 GEPA: reflective prompt evolution on a Pareto frontier

### The idea

GEPA (Agrawal et al., "GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning", a reading for this lecture) stands for *Genetic-Pareto* prompt evolution. It combines the reflective idea of TextGrad with an evolutionary search, and its title makes a claim the lecture returns to at the end: a prompt optimizer can beat reinforcement learning on the weights.

GEPA's loop, as the paper describes it (the lecture shows the paper's figure):

1. Keep a **pool of candidate programs**, starting from the seed program. Each candidate has one instruction per module.
2. **Select** a candidate to improve, using the Pareto rule explained below.
3. **Pick a module** of that candidate to mutate (the modules take turns).
4. **Run** the candidate on a small minibatch of training examples and record the full traces: inputs, outputs and intermediate steps of every module.
5. **Collect feedback.** The metric returns a score and, where possible, *text* explaining the score: which test failed, which private detail leaked, which constraint was violated.
6. **Reflect.** A model reads the module's current instruction, the traces and the feedback, and writes an improved instruction.
7. **Accept or reject.** If the new candidate does better on the minibatch, evaluate it on a separate validation set and add it to the pool.

Step 6 is the "reflective prompt evolution". The lecture's summary of context optimization puts the lesson plainly: running the task and reflecting on what to change, then including that into the prompt, is a strong pattern; evolving the prompt based on improvements to the Pareto frontier also helps.

### The lecture's example: PAPILLON

The lecture illustrates GEPA on PAPILLON (Siyan et al., 2025), a privacy-conscious pipeline. A user's query may contain private information. A small, trusted model rewrites the query into a privacy-preserving request for a powerful external model, the external model answers, and the trusted model composes the final response. Two modules need instructions. The baseline instructions shown in the lecture (taken from the GEPA paper) are short: module 1 is asked to create a privacy-preserving request for a powerful external LLM, so that the LLM may help without learning private information about the user; module 3 is asked to respond to a user query, using as inspiration a related request to an external LLM and its response.

This is a good fit for GEPA because the metric has two parts (quality of the answer, amount of private information leaked) and because the feedback can be textual: "the request still contained the user's employer's name". A reflection model reading that sentence can add a precise rule to module 1's instruction, something a scalar score of 0.6 could never tell it. The lecture's next slide shows the optimized instruction from the paper, considerably longer and more specific than the baseline.

### Why a Pareto frontier?

A greedy optimizer always mutates the candidate with the best average score. That converges fast and can get stuck: the best-average candidate may have learnt a strategy that handles most examples, while another candidate, worse on average, has learnt a lesson that solves a particular kind of example the leader fails on. Throwing that candidate away throws the lesson away.

GEPA keeps every candidate that is *the best on at least one validation instance*, the **Pareto frontier** of the score matrix. Formally, let $s_{c,j}$ be candidate $c$'s score on validation instance $j$, and let $s^{\ast}_j = \max_c s_{c,j}$ be the best score on instance $j$. Candidate $c$ **dominates** candidate $c'$ if $s_{c,j} \ge s_{c',j}$ for every $j$, with strict inequality for at least one $j$. The selection rule, as the paper describes it:

1. For each instance $j$, find the candidates that achieve $s^{\ast}_j$.
2. Collect all candidates that appear in at least one of these sets.
3. Remove candidates that are dominated by another candidate in the collection.
4. Sample a survivor with probability proportional to the number of instances on which it is among the best.

> **Worked example 9.7: Pareto selection on a score matrix**
>
> Four candidates are scored on five validation instances.
>
> | Candidate | inst. 1 | inst. 2 | inst. 3 | inst. 4 | inst. 5 | average |
> |---|---|---|---|---|---|---|
> | C0 (seed) | 0.4 | 0.4 | 0.3 | 0.6 | 0.2 | 0.38 |
> | C1 | 0.7 | 0.6 | 0.3 | 0.5 | 0.4 | 0.50 |
> | C2 | 0.5 | 0.4 | 0.8 | 0.6 | 0.3 | 0.52 |
> | C3 | 0.6 | 0.6 | 0.2 | 0.4 | 0.4 | 0.44 |
>
> Best per instance: inst. 1, 0.7 by C1; inst. 2, 0.6 by C1 and C3; inst. 3, 0.8 by C2; inst. 4, 0.6 by C0 and C2; inst. 5, 0.4 by C1 and C3. Every candidate appears at least once.
>
> Domination. C2 dominates C0: compare entry by entry, $0.5 \ge 0.4$, $0.4 \ge 0.4$, $0.8 \ge 0.3$, $0.6 \ge 0.6$, $0.3 \ge 0.2$, with strict inequality in three places. C1 dominates C3: $0.7 \ge 0.6$, $0.6 \ge 0.6$, $0.3 \ge 0.2$, $0.5 \ge 0.4$, $0.4 \ge 0.4$. C1 and C2 do not dominate each other (C1 wins instances 1, 2, 5; C2 wins 3 and 4). The frontier is $\{C1, C2\}$.
>
> Counts among the survivors: C1 is best on instances 1, 2 and 5 (three), C2 on instances 3 and 4 (two). Selection probabilities: $3/5 = 0.6$ for C1 and $2/5 = 0.4$ for C2.
>
> A greedy rule would always pick C2, the best average (0.52). GEPA picks C1 most often, because C1 has solved more distinct instances, and keeps both lessons alive.

The figure below shows this matrix as a heat map, with each instance's best score outlined and the dominated rows greyed out, next to a diagram of GEPA's loop.

<!-- visual:f9-3 -->

### GEPA versus reinforcement learning

GEPA's title compares it with reinforcement learning, specifically with GRPO, the method of Section 9.8. The lecture's results slide states that reflective prompt evolution with GEPA outperforms baselines across tasks, and its strategy slide puts the comparison in one line: prompt optimization is much more sample-efficient than RL. The paper's abstract reports that GEPA outperformed GRPO while using up to 35 times fewer rollouts, and that it also beat MIPROv2.

Why should a prompt optimizer be so frugal? Compare what one rollout teaches each method. In RL with a pass/fail reward, one rollout contributes a single number, 0 or 1, which carries at most one bit of information about what went wrong. In GEPA the same rollout contributes the whole trace plus textual feedback, which a reflection model can turn into a specific rule. A rule learned from a handful of failures, written in plain words, can fix a whole class of examples at once.

The comparison has limits, and the lecture's strategy section (Section 9.11) states them: prompts cannot hold unlimited knowledge, small models may not follow complex instructions, and a weight update can keep improving with thousands of examples where a prompt saturates. GEPA wins when rollouts are expensive and the model is capable; RL wins when rollouts are cheap, plentiful and the model must learn a skill rather than a rule.

> **Key idea: reflective context optimization**
>
> OPRO lets a model propose instructions from a scored history; MIPROv2 grounds proposals in the program, the data and successful traces, then searches instruction and demonstration combinations with a Bayesian surrogate on minibatches; TextGrad routes textual critiques backwards to the responsible prompt; GEPA reflects on traces and textual feedback and keeps a Pareto frontier of candidates. All four leave the weights untouched and produce readable, reversible changes.

## 9.7 Weight optimization I: supervised fine-tuning on agent rollouts

Context optimization never touches the model. The second half of the lecture asks the opposite question: what if $\theta$ is the model's weights? Then the search is ordinary gradient-based training, and the questions become *which data* and *which loss*. The lecture covers three answers: supervised fine-tuning (this section), reinforcement learning (Section 9.8) and on-policy distillation (Section 9.9).

### Recall: the cross-entropy loss

Chapter 2 introduced the training signal of every language model. At each position the model gives a probability $p_v$ to every token $v$ in the vocabulary; the data says which token actually came next. With $y_v = 1$ for the token in the data and $y_v = 0$ for every other token, the cross-entropy loss is

$$
\ell = -\sum_{v} y_v \ln p_v = -\ln p_{\text{true token}} .
$$

The lecture's slide labels the parts exactly this way: the indicator is 1 for the token in the data and 0 otherwise, the logarithm is the log probability of that token, and the sum runs over every token in the vocabulary, which collapses to a single term. **Instruction fine-tuning** (the lecture shows the figure from Chung et al., "Scaling Instruction-Finetuned Language Models") applies this loss to examples of an instruction followed by a good response.

### SFT for agents

For agents, the lecture's recipe has four points:

- Roll out a **teacher** model on agentic tasks.
- Post-train a **student** model on the tasks the teacher completed.
- Focus on the **diversity** of tasks and environments.
- The student learns **task execution**.

The lecture adds a refinement: it is also possible to verify the teacher's output somehow and train only on verified runs, which is **rejection sampling** again, now feeding fine-tuning instead of a prompt. That is STaR's loop from Section 9.3 with a teacher instead of the student generating the traces.

A rollout is a trajectory $\tau = (x, a_1, o_1, a_2, o_2, \ldots, a_T)$: the task $x$, then the agent's actions $a_t$ (reasoning, tool calls, the final answer) interleaved with observations $o_t$ returned by the environment (tool outputs, file contents, error messages). As text, $\tau$ is a long token sequence. Which tokens should the loss cover?

Only the agent's own. Writing $M$ for the set of token positions that the agent generated, the SFT loss for one trajectory is

$$
\mathcal{L}_{\text{SFT}}(\theta) = -\frac{1}{|M|}\sum_{t \in M} \ln \pi_\theta(\tau_t \mid \tau_{<t}) ,
$$

where $\pi_\theta(\tau_t \mid \tau_{<t})$ is the student's probability of token $\tau_t$ given everything before it. Observation tokens are still in the context (the student must *read* them) but are excluded from the loss (it must not learn to *predict* them). This masking is standard practice rather than something the lecture's slides spell out; Chapter 2 noted the same convention for instruction tuning. Without it, the student would be trained to imagine tool outputs, which is exactly the hallucinated-observation failure an agent must avoid.

> **Worked example 9.8: the masked SFT loss of one rollout**
>
> A short teacher trajectory has an action of 3 tokens, an observation of 4 tokens from a search tool, and a final answer of 2 tokens. The student currently gives the action tokens probabilities $0.6, 0.9, 0.5$ and the answer tokens $0.8, 0.95$.
>
> Per-token losses: $-\ln 0.6 = 0.5108$, $-\ln 0.9 = 0.1054$, $-\ln 0.5 = 0.6931$, $-\ln 0.8 = 0.2231$, $-\ln 0.95 = 0.0513$. Their sum is $1.5838$ (computed from unrounded values; the five rounded terms add to 1.5837); averaged over $|M| = 5$ agent tokens the loss is $0.3168$.
>
> The four observation tokens contribute nothing, whatever probabilities the student gives them. The largest single term is the third action token (probability 0.5): that is where a gradient step will change the student most.

### What the evidence shows

The lecture cites two works. **OpenThoughts-Agent** (Raoof et al., 2026) builds a large SFT dataset of agent trajectories; the lecture's takeaway is that fine-tuning on rollouts from a strong teacher helps, and it defers the details of how such data is built to the course's agent-data lectures (Chapters 11 and 12 of this book). **FireAct** (Chen et al., 2023) fine-tunes Llama 2 on GPT-4 rollouts that use various agent reasoning patterns (the lecture's slide names "various agent reasoning design patterns"), and at inference time lets the model choose how to reason. The lecture's result slide: fine-tuning Llama2-13B on GPT-4 rollouts makes it a better agent than prompted GPT-3.5. A smaller open model, trained on a stronger model's behaviour, overtook a larger model that was only prompted.

### The weakness of imitation

SFT is **off-policy**: the student learns from states the *teacher* visited. At test time it acts on its own, makes a small mistake the teacher never made, and finds itself in a state no training trajectory contains. Errors compound over a long trajectory. As a rough illustration, if the student deviates from good behaviour at each step independently with probability $\varepsilon$, a $T$-step task stays on track with probability $(1-\varepsilon)^T$; for $\varepsilon = 0.02$ and $T = 30$ that is $0.98^{30} = 0.545$. The student was never shown how to *recover*, because the teacher never needed to. The next two sections are two different fixes: let the student learn from its own rollouts with a reward (RL), or with a teacher grading every token (on-policy distillation).

## 9.8 Weight optimization II: reinforcement learning with PPO and GRPO

### RL for agents

The lecture's recipe for RL mirrors the SFT recipe with one word changed:

- Roll out the **student** on agentic tasks.
- Reward the student for successfully completing the task.
- Focus on varying environments and task complexity.
- **Verifiability is key.**

The reward is external: a program verifies whether the task was completed (tests pass, the file has the right contents, the answer matches). The lecture's diagram runs the student several times on the same task to form a **group**, and several groups make a batch. Chapter 2 derived the basic policy gradient: to maximize $J(\theta) = E_{o \sim \pi_\theta}[r(o)]$, sample outputs and increase the log-probability of each in proportion to its reward,

$$
\nabla_\theta J = E_{o \sim \pi_\theta}\big[r(o)\,\nabla_\theta \ln \pi_\theta(o)\big] .
$$

That estimator is correct but noisy, and it says nothing about how far one update may move the model. PPO and GRPO are two engineered answers. The lecture presents both through the comparison figure of the DeepSeekMath paper (Shao et al., 2024, a reading for this lecture).

### PPO: four models and per-token advantages

In **Proximal Policy Optimization** as used for language models, a question $q$ goes to the **policy model** $\pi_\theta$ (the model being trained), which generates an output $o = (o_1, \ldots, o_T)$. Three more models then look at it:

- The **reward model** gives *one reward for the entire output*, $r_\phi(q, o)$.
- The **reference model** $\pi_{\text{ref}}$ (a frozen copy of the starting policy) is used to compute a **KL penalty per token**, which turns the single reward into a *per-token reward*.
- The **value model** $V_\psi$ estimates, at every token, the reward still to come: a *per-token value*.

The per-token reward is

$$
r_t = r_\phi(q, o)\,\mathbb{1}[t = T] \;-\; \beta \ln\frac{\pi_\theta(o_t \mid q, o_{<t})}{\pi_{\text{ref}}(o_t \mid q, o_{<t})} ,
$$

where $\mathbb{1}[t = T]$ is 1 at the last token and 0 elsewhere, and $\beta > 0$ sets the strength of the penalty. The log-ratio is positive where the policy has become more confident than the reference about a token; subtracting it discourages drifting far from the reference model, which protects the fluency and knowledge the model had before RL.

From rewards and values, PPO computes a **generalized advantage estimate** (GAE). The lecture's gloss of the advantage: how useful is this token compared with other possible tokens? First define the **temporal-difference residual**

$$
\delta_t = r_t + \gamma V_\psi(s_{t+1}) - V_\psi(s_t),
$$

where $s_t$ is the state before token $t$ (the question plus $o_{<t}$), $V_\psi(s_{T+1}) = 0$ after the last token, and $\gamma \le 1$ is a discount. $\delta_t$ compares "what I got from this token plus what I now expect" with "what I expected before choosing it". GAE averages these residuals over the future with a decay $\lambda \in [0, 1]$:

$$
A_t = \sum_{l=0}^{T-t} (\gamma\lambda)^{l}\,\delta_{t+l} .
$$

Splitting off the first term gives a recursion that is how it is computed in practice: $A_t = \delta_t + \gamma\lambda\,\big(\sum_{l=0}^{T-t-1}(\gamma\lambda)^{l}\delta_{t+1+l}\big) = \delta_t + \gamma\lambda\,A_{t+1}$, with $A_T = \delta_T$. At $\lambda = 0$ the advantage is the one-step residual (low variance, but biased if the value model is wrong); at $\lambda = 1$, with $\gamma = 1$, it is the total future reward minus $V_\psi(s_t)$ (unbiased, but noisy).

> **Worked example 9.9: per-token rewards and GAE for a three-token output**
>
> An output has $T = 3$ tokens. The reward model scores it $r_\phi = 1.0$. Take $\beta = 0.1$, $\gamma = 1$, $\lambda = 0.95$. The log-ratios $\ln(\pi_\theta/\pi_{\text{ref}})$ at the three tokens are $0.2, -0.1, 0.3$, and the value model predicts $V(s_1), V(s_2), V(s_3) = 0.5, 0.6, 0.8$.
>
> Per-token rewards: $r_1 = -0.1 \times 0.2 = -0.02$; $r_2 = -0.1 \times (-0.1) = 0.01$; $r_3 = 1.0 - 0.1 \times 0.3 = 0.97$.
>
> Residuals: $\delta_1 = -0.02 + 0.6 - 0.5 = 0.08$; $\delta_2 = 0.01 + 0.8 - 0.6 = 0.21$; $\delta_3 = 0.97 + 0 - 0.8 = 0.17$.
>
> Advantages, from the end: $A_3 = 0.17$; $A_2 = 0.21 + 0.95 \times 0.17 = 0.3715$; $A_1 = 0.08 + 0.95 \times 0.3715 = 0.432925$.
>
> Check with the sum formula: $A_1 = 0.08 + 0.95(0.21) + 0.95^2(0.17) = 0.08 + 0.1995 + 0.153425 = 0.432925$. All three tokens are reinforced, the first most, because the value model expected less (0.5 to 0.8) than the reward actually delivered, and with $\lambda = 0.95$ that surprise is credited back to the earlier tokens.

### The clipped objective

With advantages in hand, PPO updates the policy. Generation is done by the policy as it was before the update, $\pi_{\theta_{\text{old}}}$, and the same batch is reused for several gradient steps. To account for the policy changing in between, each token gets an **importance ratio**

$$
\rho_t(\theta) = \frac{\pi_\theta(o_t \mid q, o_{<t})}{\pi_{\theta_{\text{old}}}(o_t \mid q, o_{<t})},
$$

which is 1 at the start of the update and measures how much more (or less) likely the token has become. The PPO objective, in the form the DeepSeekMath paper writes it, averages over the tokens of an output:

$$
\mathcal{J}_{\text{PPO}}(\theta) = E\left[\frac{1}{T}\sum_{t=1}^{T} \min\Big(\rho_t(\theta)\,A_t,\ \mathrm{clip}\big(\rho_t(\theta),\,1-\varepsilon,\,1+\varepsilon\big)\,A_t\Big)\right],
$$

where $\mathrm{clip}(u, 1-\varepsilon, 1+\varepsilon)$ replaces $u$ by $1-\varepsilon$ if it is smaller and by $1+\varepsilon$ if it is larger ($\varepsilon$ is typically about 0.2).

Why the minimum of two terms? Consider the two signs of the advantage. If $A_t > 0$ (a good token), increasing $\rho_t$ increases the objective, but only until $\rho_t = 1 + \varepsilon$; beyond that the clipped term is smaller, the minimum selects it, and it is constant in $\theta$, so the gradient through this token is zero. The update stops pushing a good token once it is 20% more likely than before. If $A_t < 0$ (a bad token), decreasing $\rho_t$ increases the objective until $\rho_t = 1 - \varepsilon$, after which the push stops. The clip limits how far one batch can move the policy: the "proximal" in the name.

> **Worked example 9.10: four tokens through the clip**
>
> Take $\varepsilon = 0.2$, so the clip range is $[0.8, 1.2]$.
>
> (a) $A = 0.5$, $\rho = 1.1$: $\rho A = 0.55$; $\mathrm{clip}(1.1) = 1.1$, so the clipped term is also $0.55$. Minimum $0.55$, gradient flows.
>
> (b) $A = 0.5$, $\rho = 1.35$: $\rho A = 0.675$; clipped term $1.2 \times 0.5 = 0.6$. Minimum $0.6$, the clipped term, constant in $\theta$: zero gradient. The good token has already been boosted enough.
>
> (c) $A = -0.5$, $\rho = 0.7$: $\rho A = -0.35$; clipped term $0.8 \times (-0.5) = -0.4$. Minimum $-0.4$, the clipped term: zero gradient. The bad token has already been suppressed enough.
>
> (d) $A = -0.5$, $\rho = 1.4$: $\rho A = -0.7$; clipped term $1.2 \times (-0.5) = -0.6$. Minimum $-0.7$, the unclipped term: gradient flows. The bad token became *more* likely, and PPO keeps pushing it back down; the clip only ever stops movement in the helpful direction.

### The cost of PPO

The lecture counts PPO's costs in three steps. **Four models to keep in memory**: policy, reference, reward and value. **Two models to train every step**: the policy and the value model, each with gradients and optimizer state. **Several expensive per-token steps**: the KL term, the value predictions and the advantages are all computed token by token. For a large model this is a heavy machine. Exercise 15 puts numbers on the memory.

### GRPO: the group replaces the value model

**Group Relative Policy Optimization**, introduced in DeepSeekMath, removes the value model. For each question $q$ it samples a **group** of $G$ outputs $o_1, \ldots, o_G$ from $\pi_{\theta_{\text{old}}}$, scores each with the reward function to get $r_1, \ldots, r_G$ (*per-output rewards*), and computes a **group advantage** by standardizing them. The lecture's slide: compute the z-score for each output reward,

$$
\hat A_{i} = \frac{r_i - \mathrm{mean}(r_1, \ldots, r_G)}{\mathrm{std}(r_1, \ldots, r_G)} .
$$

Every token of output $i$ receives the same advantage $\hat A_{i,t} = \hat A_i$. (We use the population standard deviation, dividing by $G$; some implementations divide by $G - 1$, which scales all advantages by the same factor.)

Why does the group mean do the job of a value model? The value of a question is the expected reward of the policy's answers to it. The group mean is a Monte Carlo estimate of exactly that number, from $G$ samples. Subtracting it is subtracting a **baseline**; Exercise 17 of Chapter 2 proved that subtracting a baseline that does not depend on the sampled output leaves the expected gradient unchanged and reduces its variance. (Strictly, the group mean includes $r_i$ itself, so it is not quite independent of output $i$; the effect is small for moderate $G$.) Dividing by the standard deviation puts every question's advantages on the same scale, so an easy question and a hard one contribute comparably.

The GRPO objective, which the lecture annotates term by term, is

$$
\mathcal{J}_{\text{GRPO}}(\theta) = E_{q,\ \{o_i\}}\left[\frac{1}{G}\sum_{i=1}^{G}\frac{1}{|o_i|}\sum_{t=1}^{|o_i|}\Big\{\min\Big(\rho_{i,t}\hat A_{i,t},\ \mathrm{clip}(\rho_{i,t}, 1-\varepsilon, 1+\varepsilon)\hat A_{i,t}\Big) - \beta\, \mathbb{D}_{\text{KL}}\big[\pi_\theta \,\|\, \pi_{\text{ref}}\big]\Big\}\right] .
$$

The lecture's annotations, from outside in: the expectation is over a question pulled from the dataset and a group of outputs sampled for it; average over the group; average over the tokens of each response; the ratio $\rho_{i,t} = \pi_\theta(o_{i,t} \mid q, o_{i,<t}) / \pi_{\theta_{\text{old}}}(o_{i,t} \mid q, o_{i,<t})$ (the PPO ratio, now per output and token) says how important this token is under the new policy compared with the old; the clip says do not over-update on any one token; the KL term says do not deviate too far from the reference.

Notice where the KL went. In PPO it was folded into the per-token reward; in GRPO it is a separate term in the loss, so the advantage stays a clean, sequence-level number. The lecture summarizes GRPO's savings against PPO's three costs: **three models** in memory instead of four (and the "reward model" does not have to be a model: it can be a program, a verifier); **one model** to train each step instead of two; and **only the KL is per token**; everything else is sequence level.

The KL term per token uses an estimator from the DeepSeekMath paper. With $u = \pi_{\text{ref}}(o_t \mid \cdot)/\pi_\theta(o_t \mid \cdot)$,

$$
\hat{\mathbb{D}}_{\text{KL}} = u - \ln u - 1 .
$$

It is never negative (Exercise 14 proves $u - \ln u - 1 \ge 0$ with equality only at $u = 1$), and its expectation over tokens sampled from $\pi_\theta$ equals the true KL divergence (also Exercise 14). So it is a cheap, per-token, always non-negative penalty that is correct on average.

> **Worked example 9.11: one GRPO group**
>
> A question gets $G = 6$ sampled answers; the verifier gives rewards $1, 0, 0, 1, 0, 0$.
>
> Mean: $2/6 = 1/3$. Population variance: $\frac{1}{6}\big(2(1 - \frac13)^2 + 4(0 - \frac13)^2\big) = \frac16\big(\frac{8}{9} + \frac{4}{9}\big) = \frac{2}{9}$, so the standard deviation is $\sqrt{2}/3 = 0.4714$.
>
> Advantages: correct answers $\frac{2/3}{\sqrt2/3} = \sqrt2 = 1.4142$; wrong answers $\frac{-1/3}{\sqrt2/3} = -1/\sqrt2 = -0.7071$. Check: $2(1.4142) + 4(-0.7071) = 0$, as it must, since deviations from a mean sum to zero.
>
> Every token of the two correct answers is pushed up with weight 1.4142, every token of the four wrong ones pushed down with weight 0.7071. The rarer outcome gets the larger weight: when only a third of answers succeed, each success is more informative.
>
> KL penalty at one token where the reference gives probability 0.4 and the policy 0.5: $u = 0.8$, so $\hat{\mathbb{D}}_{\text{KL}} = 0.8 - \ln 0.8 - 1 = 0.8 + 0.2231 - 1 = 0.0231$.

One failure mode follows directly from the formula, and the course returns to it in the lecture on data selection (Chapter 12, on DAPO): if every output in a group gets the same reward, every advantage is zero (and the standard deviation is zero, so implementations add a small constant to avoid dividing by zero). A group that is all correct or all wrong teaches nothing. As the model improves, more questions become all-correct, and more of each batch is wasted. Choosing questions of the right difficulty is a data problem, not an algorithm problem.

The interactive below lets you set the rewards of a group and the importance ratio of one token, and see the advantages and the clipped objective update. Start from the default group of Worked example 9.11, then make all six rewards equal and watch every advantage collapse to zero.

<!-- visual:i9-2 -->

### PPO and GRPO side by side

The figure below redraws the DeepSeekMath comparison with the counts the lecture emphasizes.

<!-- visual:f9-4 -->

| | PPO | GRPO |
|---|---|---|
| Models in memory | 4: policy, reference, reward, value | 3: policy, reference, reward (may be a program) |
| Models trained each step | 2: policy and value | 1: policy |
| Advantage | per token, from GAE with a learned value | per output, z-score within the group |
| KL to reference | inside the per-token reward | separate per-token term in the loss |
| Samples per question | usually 1 | a group of $G$ |

The lecture then turns to a real-world example, DeepSeek-R1 (the R1 paper is credited on the slide), a reasoning model trained with GRPO, and shows a slide comparing GRPO and PPO for it; the chart itself is an image that we do not reproduce. The general lesson is the one the table makes: GRPO trades extra samples per question for one fewer large model, and when the reward is a cheap verifier that trade is usually worth it.

## 9.9 On-policy distillation

### Coaching on the game you played

The lecture's analogy for the last weight method comes from the Thinking Machines blog post on on-policy distillation: it is handy to get chess coaching on a game you actually played rather than a game you just observed. Watching a grandmaster's game (SFT) shows you good moves in positions you may never reach. Being told only "you lost" at the end of your own game (RL with an outcome reward) tells you that something went wrong but not which move. A coach who goes through *your* game and comments on every move combines the strengths of both.

The lecture's comparison slide sets the three methods side by side, and it is useful to read it along two axes:

| | Who generates the training sequences? | How dense is the signal? |
|---|---|---|
| SFT | the teacher (off-policy) | dense: every token has a target |
| RL | the student (on-policy) | sparse: one reward per episode |
| On-policy distillation | the student (on-policy) | dense: the teacher grades every token |

The figure below draws this two-by-two grid and, in a second panel, the per-token signal of Worked example 9.12.

<!-- visual:f9-5 -->

### The loss

The lecture's loss slide labels two parts: an expectation over a response sampled from the policy (the student), and the student's log-probabilities minus the teacher's log-probabilities for each token. That is the **reverse KL divergence** from student to teacher:

$$
\mathcal{L}_{\text{OPD}}(\theta) = E_{o \sim \pi_\theta(\cdot \mid q)}\left[\sum_{t=1}^{T}\Big(\ln \pi_\theta(o_t \mid q, o_{<t}) - \ln \pi_{\text{T}}(o_t \mid q, o_{<t})\Big)\right],
$$

where $\pi_{\text{T}}$ is the teacher. Why does a sum of per-token terms equal the KL divergence between whole responses? By the chain rule of probability, $\pi(o \mid q) = \prod_t \pi(o_t \mid q, o_{<t})$ for both models, so the log of the ratio of sequence probabilities is the sum of per-token log ratios:

$$
\ln\frac{\pi_\theta(o \mid q)}{\pi_{\text{T}}(o \mid q)} = \sum_{t=1}^{T}\ln\frac{\pi_\theta(o_t \mid q, o_{<t})}{\pi_{\text{T}}(o_t \mid q, o_{<t})},
$$

and the expectation of the left side under $\pi_\theta$ is, by definition, $\mathrm{KL}(\pi_\theta \,\|\, \pi_{\text{T}})$.

In practice, as the blog post describes it, this is trained with the RL machinery of Section 9.8: the student samples a response; the teacher computes its log-probabilities for the student's tokens (a single forward pass, no generation); and the negative per-token log ratio, $-(\ln \pi_\theta - \ln \pi_{\text{T}})$, is used as a per-token advantage. A token the teacher finds much less likely than the student did gets a strongly negative advantage. The basic method needs the teacher and the student to share a tokenizer, so that "the same token" means the same thing to both.

> **Worked example 9.12: grading a student's tokens**
>
> The student samples a 4-token step. Its own probabilities for the four tokens it chose are $0.5, 0.9, 0.4, 0.7$; the teacher's probabilities for the same tokens are $0.6, 0.85, 0.05, 0.7$.
>
> Per-token log ratios $\ln(\pi_\theta/\pi_{\text{T}})$: $\ln(0.5/0.6) = -0.1823$; $\ln(0.9/0.85) = 0.0572$; $\ln(0.4/0.05) = \ln 8 = 2.0794$; $\ln(0.7/0.7) = 0$. Sum: $1.9543$, the single-sample estimate of the reverse KL.
>
> The per-token advantages are the negatives: $0.1823, -0.0572, -2.0794, 0$. Token 3 is where the student went somewhere the teacher would almost never go; it gets nearly all the blame. Token 1 is one the teacher liked *more* than the student did, so it is encouraged.
>
> Compare RL: if this step led to a wrong final answer, all four tokens would share the same negative advantage, including the two that were fine.

### Results, and why reverse KL

The lecture's results slide states that on-policy distillation was more efficient and produced better models than RL, and it shows a real-model example from the blog post in which the teacher grades a student's reasoning token by token. The efficiency has a clear source: per episode, RL learns from one number, on-policy distillation from one number per token.

The choice of *reverse* KL (expectation under the student) matters. It is **mode-seeking**: it heavily penalizes the student for putting probability where the teacher puts almost none, and only lightly penalizes it for ignoring some of the teacher's options. A small student cannot reproduce every behaviour of a large teacher, and reverse KL lets it commit to one good behaviour rather than spreading thinly over all of them. Exercise 16 computes both directions of KL on a small example to show the difference.

> **Key idea: weight optimization**
>
> SFT imitates a teacher's rollouts: dense signal, but off-policy, so errors compound when the student leaves the teacher's states. RL learns from the student's own rollouts with a verifiable reward: on-policy, but sparse; PPO uses four models and per-token advantages, GRPO three models and group z-scores. On-policy distillation samples from the student and lets a teacher grade every token: on-policy and dense.

## 9.10 Agents as optimizers

Every optimizer so far had a fixed procedure: propose, score, keep. The proposal step was sometimes a language model (OPRO, MIPROv2, GEPA), but the loop around it was written by people and searched a fixed space, prompts or weights. The lecture's fourth part removes that limit. If an agent can read code, write code, run experiments and keep notes, then *the agent itself* can be the optimizer, and the space it searches is anything that runs as software, including its own code.

### Self-improvement: the Darwin Gödel Machine

The name joins two ideas. A *Gödel machine* is a theoretical design for a program that rewrites its own code whenever it can *prove* that the rewrite is an improvement; such proofs are almost never available in practice. The **Darwin Gödel Machine** (Zhang et al., cited in the lecture as 2026; arXiv 2505.22954) replaces proof with evidence and evolution: a coding agent modifies its own code, and the modification is kept if it measurably helps on a coding benchmark.

The loop keeps an **archive** of agents, starting with one. In each round:

1. **Select a parent** from the archive. The lecture's slide states the rule: select parents to self-modify proportionally to performance and inversely proportionally to the number of children they already have.
2. **Self-modify.** The parent agent reads its own code and its evaluation logs, proposes a change to itself (a new tool, a better editing strategy, a different way to handle long files) and implements it, producing a child.
3. **Evaluate** the child on the benchmark.
4. **Archive** the child, if it is a working agent, whether or not it beats its parent.

The parent rule balances two pulls. "Proportional to performance" exploits what works. "Inversely proportional to the number of children" explores: an agent that has already been expanded many times becomes less likely to be chosen, so neglected branches get their turn. Archiving children that did not improve is deliberate; a step that looks useless now may be the stepping stone for a later gain.

A simple version of the rule gives each archived agent $i$, with score $\alpha_i$ and $n_i$ children, the weight $w_i = \alpha_i/(1 + n_i)$, and selects it with probability $p_i = w_i / \sum_j w_j$. (The "+1" keeps an agent with no children from getting infinite weight. The paper first passes the score through a sigmoid to sharpen the preference for strong agents; we use the raw score so the arithmetic stays visible.)

> **Worked example 9.13: choosing a parent**
>
> An archive holds four agents with scores $0.20, 0.35, 0.40, 0.30$ and $3, 1, 4, 0$ children. Weights: $0.20/4 = 0.05$; $0.35/2 = 0.175$; $0.40/5 = 0.08$; $0.30/1 = 0.30$. Their sum is $0.605$.
>
> Probabilities: $0.05/0.605 = 0.0826$; $0.175/0.605 = 0.2893$; $0.08/0.605 = 0.1322$; $0.30/0.605 = 0.4959$.
>
> The best agent (0.40) is chosen only 13% of the time because it already has four children; the childless agent with 0.30 is chosen half the time. A purely greedy rule would always expand the 0.40 agent.

The lecture's ablation slide makes the point that both halves matter: the **self-improvement** (the parent modifies *itself*, rather than a fixed meta-agent modifying it) and the **exploration** (returning to earlier parents instead of always building on the latest) were both critical. Remove either and the gains shrink. The second finding is the same lesson as GEPA's Pareto frontier in Section 9.6: an optimizer that only ever extends the current leader gets stuck.

### Meta-Harness: an optimizer that reads everything

The lecture's next example, **Meta-Harness** (arXiv 2603.28052), moves the self-modification outside: a meta-agent improves the *harness* (Chapter 5) in which a task agent runs. Its distinctive choice, in the lecture's words, is to allow the meta-agent to see *all* prior experience and decide what to edit next. Where MIPROv2 compresses history into beliefs and GEPA into a frontier, Meta-Harness hands the meta-agent the raw record of earlier attempts and lets it decide what matters. Over time, the lecture's second slide says, the meta-agent can use that context to build better and better harnesses for agents to solve domain-targeted problems. The approach leans on the context-management techniques of Chapter 6, because "all prior experience" quickly outgrows any context window.

### Auto-research: optimize anything

The most general form the lecture shows is **auto-research**, from Andrej Karpathy's `autoresearch` repository. The recipe on the slide: give an agent access to a repository; let it brainstorm and write a change; run experiments to see whether the change was positive; if the metrics improve, build on it, otherwise reset; log the findings. As a loop:

```
best = evaluate(repository)
repeat:
    idea   = agent.brainstorm(repository, log)
    change = agent.implement(idea)          # edits files, commits
    score  = evaluate(repository)           # runs the experiment
    if score > best + threshold: best = score            # keep the commit
    else: reset repository to the last kept commit
    log.append(idea, score, kept or reset)
```

This is hill-climbing with an agent as the proposal step. The log is the agent's memory (Chapter 7): it stops the agent from retrying ideas that failed.

The slide's image credit is a blog post titled "How to stop your autoresearch loop from cheating", and the lecture's summary draws the conclusion: agents are relatively capable optimizers; set them up in an environment where they can log results, ideate and execute, and they are pretty good at optimizing anything that runs on software; and **the metric and evals become the most critical part to control**. An agent with write access to the repository can also, in principle, write to the evaluation: shrink the test set, cache answers, special-case the benchmark. The defence is structural (Chapter 15 on sandboxing): the evaluation code and data must be outside what the optimizing agent can change.

There is also a quieter way the loop can fool itself, even with an honest agent: noise. Each evaluation is a measurement with error. If the acceptance rule is "keep if the score went up", a change that does nothing is kept half the time.

> **Worked example 9.14: an acceptance threshold for a noisy metric**
>
> Suppose each evaluation measures the true score plus independent noise with standard deviation $\sigma = 0.01$. The difference of two evaluations then has standard deviation $\sigma\sqrt2 = 0.01414$ (variances add).
>
> A change with no real effect produces a difference with mean 0. With threshold 0 it is kept with probability $1/2$. With threshold $\tau = 0.02$ it is kept with probability $P(Z > 0.02/0.01414) = P(Z > 1.414) = 0.0786$, where $Z$ is a standard normal variable.
>
> A change that truly improves the score by $0.03$ is kept with probability $P(Z > (0.02 - 0.03)/0.01414) = P(Z > -0.707) = 0.760$.
>
> The threshold trades the two errors. Without one, a long run accumulates many neutral or slightly harmful changes, each "confirmed" by a lucky measurement, and the logged best score drifts above the truth: the winner's curse of Chapter 5, repeated at every step.

An analogy, and where it fails: an auto-research agent is like a tireless junior researcher who runs experiments overnight. The analogy breaks in two places. The agent runs far more comparisons than a person would, so multiple-testing errors pile up faster; and it has no independent sense of whether a result is plausible, so a bug that inflates the metric looks to it like a breakthrough. The human's job moves from running experiments to designing the evaluation.

> **Key idea: agents as optimizers**
>
> An agent that can edit, run and log can optimize prompts, harnesses, training code, or itself. The Darwin Gödel Machine shows that self-modification plus open-ended exploration of an archive works; auto-research shows the general loop. In every case the evaluation becomes the thing to protect: keep it out of the agent's reach, use thresholds that respect its noise, and confirm on held-out data.

## 9.11 Which strategy to use

The lecture ends with the practical question. Context optimization, weight optimization and agent-driven optimization all need the three pillars; which should you reach for?

### What the evidence says

The lecture cites three results that together frame the answer.

- **BetterTogether** (Soylu et al., 2024): sometimes it is best to optimize the prompts, then the weights, then the prompts again. The two kinds of optimization are not rivals; prompt optimization can produce better rollouts to fine-tune on, and a fine-tuned model may need its prompts re-tuned.
- **GEPA** (Section 9.6): prompt optimization is much more sample-efficient than RL.
- **OpenThoughts-Agent** (Section 9.7): weight optimization is more data hungry, but it can keep improving with thousands and thousands of examples.

The picture is of two curves of quality against the amount of data or rollouts. Context optimization rises quickly and flattens: a prompt can hold only so many rules and examples. Weight optimization starts slower and keeps climbing. Which side of the crossing you are on depends on how much data you can afford.

### Reasons to use context optimization

The lecture lists three.

1. **API-access models.** Some strong models do not offer fine-tuning access. For them, the prompt is the only parameter you control.
2. **You need to rerun optimization frequently and quickly.** Context optimization runs faster and on simpler infrastructure than weight optimization: no GPUs for training, no model hosting.
3. **Environment interactions are expensive.** Context optimization is more sample-efficient. If each rollout costs minutes of a real environment or real money, hundreds of rollouts may be affordable where tens of thousands are not.

### Reasons to use weight optimization

Again three.

1. **Context optimization fails.** Especially for small models, instruction-following skills may be minimal; no instruction helps a model that does not follow instructions.
2. **You have a capable teacher and want a cheaper model.** Distilling directly into a student is often effective (Sections 9.7 and 9.9).
3. **The context is getting too long.** Context optimization adds complexity to the prompt; weight optimization can avoid the context bloat it causes.

The third reason has a cost you can compute, because every token in an optimized prompt is paid for on every call.

> **Worked example 9.15: when does prompt bloat justify fine-tuning?**
>
> An optimized prompt includes five demonstrations of 300 tokens each: $5 \times 300 = 1500$ extra input tokens per call. The system makes 3 million calls a month, and input tokens cost \$0.40 per million (hypothetical prices throughout).
>
> Extra tokens per month: $1500 \times 3{,}000{,}000 = 4.5 \times 10^{9}$. Extra cost: $4500 \times 0.40 = \$1800$ per month.
>
> Alternative: fine-tune a model to behave as if it had seen the demonstrations, for a one-off \$4,000, after which the demonstrations are dropped. Suppose the fine-tuned model costs \$0.10 per million tokens more than the base model on the remaining 500-token prompt: $500 \times 3{,}000{,}000 = 1.5 \times 10^{9}$ tokens, so $1500 \times 0.10 = \$150$ per month.
>
> Net saving: $1800 - 150 = \$1650$ per month; the fine-tune pays for itself in $4000/1650 = 2.42$ months. Two caveats: the fine-tuned model must match the prompted one on the held-out test set, and if the base model is replaced every two months, the fine-tune never pays off; a context optimizer can simply be rerun.

### A decision table

| Situation | Lean towards |
|---|---|
| Model available only through an API | Context optimization |
| Small dataset, expensive rollouts | Context optimization (GEPA, MIPROv2) |
| Model or task changes often | Context optimization (cheap to rerun) |
| Small model that ignores instructions | Weight optimization (SFT, then RL) |
| Strong teacher, need a cheaper or faster model | Distillation: SFT on teacher rollouts, or on-policy distillation |
| Prompt has grown long and costly | Weight optimization to absorb the prompt |
| Verifiable reward and many cheap rollouts | RL (GRPO) |
| Large system, unclear which part to change | An agent as optimizer, with a protected eval |
| Plenty of budget and time | Alternate: prompts, then weights, then prompts (BetterTogether) |

No row overrides Section 9.2: if the three pillars are not in place, or the headroom is below what your evaluation can detect, none of these methods has anything reliable to optimize.

> **Key idea: choosing a strategy**
>
> Context optimization is fast, cheap, sample-efficient, readable and works on API-only models, but it saturates and lengthens the prompt. Weight optimization is data hungry and needs infrastructure, but it scales with data, rescues weak models, and turns a strong teacher's behaviour into a cheap student. The two compose, and the best results often come from alternating them.

## 9.12 Exercises

1. **(Concept)** For each case, name the missing pillar (data, system, metric) or the missing condition (headroom), and say whether optimization should run now. (a) A team has 2,000 logged customer conversations, a four-step agent, and no agreed definition of a good reply. (b) A classifier scores 0.97 on a 300-example dev set; the best model available scores 0.975. (c) An agent's behaviour is defined by a fixed vendor workflow with no editable prompts and no access to weights. (d) A coding agent passes 40% of 500 tasks with unit tests; a stronger agent passes 65%.
2. **(Computation)** An agent passes $p = 0.70$ of a dev set of $n = 150$. (a) Compute the minimum detectable gain $\Delta_{\min}$ at the 5% level for two independent evaluations. (b) A ceiling estimate is 0.76. Is the headroom detectable? (c) How many examples per evaluation are needed to detect a gain of 0.06?
3. **(Computation)** Two orderings of the same demonstrations give these probabilities of "positive" on five probes. Ordering C: $0.55, 0.45, 0.6, 0.4, 0.52$. Ordering D: $0.95, 0.9, 0.05, 0.97, 0.92$. (a) Compute GlobalE and LocalE for both (natural logarithms). (b) Which ordering does each criterion prefer? (c) Ordering C's LocalE is close to the maximum $\ln 2$. Explain why "maximize LocalE" can be a misleading rule taken to its extreme.
4. **(Computation)** Bootstrapping produced 20 candidate demonstrations, and the prompt holds 4. (a) How many ordered 4-demonstration prompts are there? How many unordered sets? (b) With 5 candidate instructions as well, how many (instruction, ordered demonstrations) configurations are there? (c) If each configuration were evaluated on 50 dev examples at one second per program run, how long would exhaustive search take? (d) How many runs do 30 minibatch trials of 25 examples need?
5. **(Computation)** A program is right on a training example with probability $p = 0.35$ per attempt. Bootstrapping allows up to $r = 3$ attempts per example and stops at the first success. For 40 training examples, find (a) the probability that an example yields a demonstration, (b) the expected number of demonstrations, (c) the expected number of program runs.
6. **(Concept)** In the iris example, a bootstrapped trace passed the metric while containing a doubtful comparison in its rationale. (a) Why does bootstrapping keep such traces? (b) Propose two different changes to the metric or the procedure that would reduce the problem, and state what each costs.
7. **(Computation)** OPRO scores instructions on 200 training problems and shows the best $k = 4$ in the meta-prompt, lowest first. The history: $I_1$ 0.52, $I_2$ 0.58, $I_3$ 0.64, $I_4$ 0.61, $I_5$ 0.69, $I_6$ 0.55. (a) Which instructions appear in the meta-prompt, in what order? (b) The optimizer proposes $I_7$ (0.66) and $I_8$ (0.60). What does the next meta-prompt show? (c) Compute $1.96\sqrt{2p(1-p)/n}$ at $p = 0.69$. Is $I_5$ reliably better than $I_7$? Than $I_2$?
8. **(Computation)** Continue Worked example 9.5 (independent Beta beliefs, starting from the state after four minibatches). Two more minibatches of 5 arrive: $(I_3, D_1)$ scores 5 of 5 and $(I_2, D_2)$ scores 1 of 5. (a) Give all six updated beliefs and their means. (b) Which instruction and which demonstration set have the highest means now? (c) Give the standard deviation of the leading instruction's belief.
9. **(Computation)** Four GEPA candidates are scored on four validation instances. A: $0.9, 0.2, 0.5, 0.5$. B: $0.6, 0.7, 0.5, 0.4$. C: $0.5, 0.7, 0.4, 0.4$. D: $0.3, 0.3, 0.9, 0.2$. (a) Find each instance's best score and the candidates achieving it. (b) Which candidates are dominated? (c) Give the Pareto frontier and the selection probabilities. (d) Which candidate would a greedy best-average rule pick, and which candidate survives in GEPA despite the lowest average?
10. **(Concept)** TextGrad calls its critiques "gradients". (a) Name two properties of a numerical gradient that a textual gradient lacks, and for each describe what can go wrong in practice. (b) Why does a TextGrad-based optimizer still need a numerical metric?
11. **(Computation)** A teacher trajectory has agent tokens with student probabilities $0.7, 0.4, 0.95, 0.6$ and two observation tokens with probabilities $0.2, 0.1$. (a) Compute the masked SFT loss (mean over agent tokens). (b) Compute the mean loss if the observation tokens were wrongly included. What would that extra term train the model to do? (c) With a per-step deviation probability $\varepsilon = 0.01$, compute the probability of an error-free trajectory for $T = 50$ and $T = 100$ steps.
12. **(Computation)** An output has $T = 4$ tokens with per-token rewards $0, 0, 0, 1$ and values $V(s_1), \ldots, V(s_4) = 0.4, 0.5, 0.3, 0.6$; take $\gamma = 1$. (a) Compute the residuals $\delta_t$. (b) Compute GAE advantages for $\lambda = 0.9$. (c) Show that for $\lambda = 1$, $A_1 = 1 - V(s_1)$. (d) For token 2, the ratio is $\rho = 1.3$ and $\varepsilon = 0.2$. Evaluate the clipped objective term and say whether the token contributes a gradient.
13. **(Computation and proof)** (a) Compute GRPO advantages (population standard deviation) for the rewards $0.2, 0.9, 0.5, 0.4$. (b) Prove that for any group with nonzero spread the advantages sum to 0 and their squares average to 1. (c) Prove that replacing every reward $r_i$ by $a r_i + b$ with $a > 0$ leaves the advantages unchanged. What happens if $a < 0$?
14. **(Proof)** Let $u > 0$. (a) Prove $u - \ln u - 1 \ge 0$, with equality only at $u = 1$. (b) Let $\pi_\theta$ and $\pi_{\text{ref}}$ be distributions over tokens that are positive on exactly the same set of tokens (so $\pi_{\text{ref}}(v) > 0$ if and only if $\pi_\theta(v) > 0$), and let $u(v) = \pi_{\text{ref}}(v)/\pi_\theta(v)$. Prove that $E_{v \sim \pi_\theta}[u - \ln u - 1] = \mathrm{KL}(\pi_\theta \,\|\, \pi_{\text{ref}})$. (c) Evaluate the estimator at $u = 0.5$ and $u = 2$.
15. **(Application)** RL-train a 7-billion-parameter model. Assume a frozen model in bf16 needs 2 bytes per parameter and a trained model needs about 16 bytes per parameter (weights, gradients and Adam optimizer state in mixed precision), and that every model in the pipeline has 7 billion parameters. Ignore activations and generation caches. Estimate the memory for (a) PPO, (b) GRPO with a reward model, (c) GRPO with a programmatic verifier.
16. **(Computation)** A teacher's distribution over three next tokens is $T = (0.49, 0.49, 0.02)$. Compare two students, $S_1 = (0.96, 0.02, 0.02)$ and $S_2 = (0.34, 0.33, 0.33)$. (a) Compute the reverse KL $\mathrm{KL}(S \,\|\, T)$ for both. (b) Compute the forward KL $\mathrm{KL}(T \,\|\, S)$ for both. (c) Which student does each direction prefer? Relate the answer to on-policy distillation.
17. **(Application)** (a) A Darwin Gödel Machine archive has agents with scores $0.5, 0.3, 0.45$ and $5, 0, 2$ children. Compute the selection probabilities with $w_i = \alpha_i/(1 + n_i)$. (b) An auto-research loop's evaluation has noise $\sigma = 0.005$ per run. Find the threshold $\tau$ that keeps a change with no effect with probability 5%. (c) With that threshold, how likely is a true improvement of 0.01 to be kept? (d) How many of 100 neutral changes would be kept with threshold 0?
18. **(Application)** A team uses an API model. Its optimized prompt adds 800 tokens of demonstrations per call; it makes 200,000 calls a month; input tokens cost \$2 per million (hypothetical). A fine-tuning service would charge \$5,000 to absorb the demonstrations into the weights. The vendor replaces the model every 6 months. (a) What do the demonstrations cost per month, and how long would the fine-tune take to pay off? (b) Recommend a strategy. (c) Redo (a) for 20 million calls a month, and say what changes in the recommendation.

### Solutions

> **Solution 9.1**
>
> (a) Missing pillar: the **metric**. There is data and a system, but no definition of a good reply, so $S(\theta)$ cannot be computed. First build a metric (for example, label a few hundred replies and fit a judge to the labels), then optimize.
>
> (b) Missing condition: **headroom**. The headroom is $0.975 - 0.97 = 0.005$. With $n = 300$ and $p = 0.97$ the minimum detectable gain is $1.96\sqrt{2 \cdot 0.97 \cdot 0.03/300} = 1.96 \times 0.01393 = 0.0273$, more than five times the headroom. Do not optimize.
>
> (c) Missing pillar: the **system** has no tunable parts; there is no $\theta$ to change. Optimization is impossible until a prompt, a model choice or a workflow becomes editable.
>
> (d) All three pillars are present (500 tasks, an agent, unit tests) and the headroom of 0.25 is far above the detectable gain ($1.96\sqrt{2 \cdot 0.4 \cdot 0.6/500} = 0.0607$). Optimize.

> **Solution 9.2**
>
> (a) $\Delta_{\min} = 1.96\sqrt{2 \cdot 0.70 \cdot 0.30/150} = 1.96\sqrt{0.42/150} = 1.96\sqrt{0.0028} = 1.96 \times 0.05292 = 0.1037$.
>
> (b) The headroom is $0.76 - 0.70 = 0.06 < 0.1037$: even closing the gap fully would not be detectable on 150 examples.
>
> (c) $n = 2p(1-p)(1.96/\Delta)^2 = 0.42 \times (1.96/0.06)^2 = 0.42 \times 1067.1 = 448.2$, so at least 449 examples per evaluation. Check: $1.96\sqrt{0.42/449} = 1.96 \times 0.03058 = 0.0599 \le 0.06$.

> **Solution 9.3**
>
> (a) Ordering C predicts positive, negative, positive, negative, positive (threshold 0.5), so $\hat p = (0.6, 0.4)$ and $\mathrm{GlobalE} = -(0.6\ln 0.6 + 0.4\ln 0.4) = 0.3065 + 0.3665 = 0.6730$. Binary entropies: $0.6881, 0.6881, 0.6730, 0.6730, 0.6923$; LocalE $= 3.4146/5 = 0.6829$.
>
> Ordering D predicts positive, positive, negative, positive, positive: $\hat p = (0.8, 0.2)$, $\mathrm{GlobalE} = 0.1785 + 0.3219 = 0.5004$. Binary entropies: $0.1985, 0.3251, 0.1985, 0.1347, 0.2788$; LocalE $= 1.1356/5 = 0.2271$.
>
> (b) Both criteria prefer C (0.6730 > 0.5004 and 0.6829 > 0.2271).
>
> (c) A LocalE near $\ln 2 = 0.6931$ means every probe gets a probability near 0.5: the model is close to flipping a coin. High local entropy was meant to rule out *overconfident* orderings, not to reward *uninformative* ones. Taken to its extreme the rule would prefer an ordering under which the model has no opinion at all. Lu et al. use entropy to rank orderings of demonstrations that all make the model do the task; it is a filter against degenerate prompts, and the final choice should still be checked on labelled data when any is available.

> **Solution 9.4**
>
> (a) Ordered: $20 \times 19 \times 18 \times 17 = 116{,}280$. Unordered: $\binom{20}{4} = 116{,}280/4! = 116{,}280/24 = 4{,}845$.
>
> (b) $5 \times 116{,}280 = 581{,}400$ configurations.
>
> (c) $581{,}400 \times 50 = 29{,}070{,}000$ runs, that is $29{,}070{,}000$ seconds $= 29{,}070{,}000/86{,}400 = 336.5$ days.
>
> (d) $30 \times 25 = 750$ runs, about 12.5 minutes at one second per run. This gap, roughly 39,000 times fewer runs, is why MIPROv2 searches with minibatches and a surrogate instead of exhaustively.

> **Solution 9.5**
>
> (a) $1 - (1 - 0.35)^3 = 1 - 0.65^3 = 1 - 0.274625 = 0.725375$.
>
> (b) Each example independently yields a demonstration with probability 0.725375, so the expected number is $40 \times 0.725375 = 29.015$, about 29.
>
> (c) Expected runs per example: $1 + 0.65 + 0.65^2 = 1 + 0.65 + 0.4225 = 2.0725$, equal to $0.725375/0.35$ as the formula says. For 40 examples: $40 \times 2.0725 = 82.9$ runs.

> **Solution 9.6**
>
> (a) Bootstrapping is rejection sampling against the metric. If the metric only compares the predicted species with the label, any trace with the right answer passes, whatever its rationale. A doubtful rationale that happens to end at the right species is indistinguishable from a sound one.
>
> (b) Option 1: extend the metric with a check of the rationale, for example an LLM judge asked whether every comparison in the rationale is consistent with the measurements. Cost: an extra model call per trace, and the judge itself can err (Chapter 14). Option 2: require agreement across several samples, keeping a trace only if, say, two of three independently sampled rationales reach the same answer by similar reasoning, or keep several traces per example and let the search in the next stage choose. Cost: more program runs during bootstrapping. A third option is a human review of the few demonstrations that end up in the final prompt: cheap, because there are few, but it does not scale to weight optimization datasets.

> **Solution 9.7**
>
> (a) The four best are $I_5$ 0.69, $I_3$ 0.64, $I_4$ 0.61, $I_2$ 0.58. Lowest first: $I_2$ (0.58), $I_4$ (0.61), $I_3$ (0.64), $I_5$ (0.69).
>
> (b) Add $I_7$ 0.66 and $I_8$ 0.60. The four best are now 0.69, 0.66, 0.64, 0.61 ($I_8$'s 0.60 is just below $I_4$'s 0.61). Shown: $I_4$ (0.61), $I_3$ (0.64), $I_7$ (0.66), $I_5$ (0.69).
>
> (c) $1.96\sqrt{2 \cdot 0.69 \cdot 0.31/200} = 1.96\sqrt{0.002139} = 1.96 \times 0.04625 = 0.0906$. $I_5$ versus $I_7$: a gap of 0.03, far below 0.0906; not reliably different. $I_5$ versus $I_2$: a gap of 0.11 > 0.0906; this difference is distinguishable from noise (treating the two scores as independent, and before any correction for having made many comparisons).

> **Solution 9.8**
>
> (a) From Worked example 9.5: $I_1$ $\mathrm{Beta}(8, 4)$, $I_2$ $\mathrm{Beta}(3, 4)$, $I_3$ $\mathrm{Beta}(4, 3)$, $D_1$ $\mathrm{Beta}(3, 4)$, $D_2$ $\mathrm{Beta}(8, 4)$, $D_3$ $\mathrm{Beta}(4, 3)$.
>
> $(I_3, D_1)$ with 5 of 5 adds 5 successes and 0 failures to both: $I_3 \to \mathrm{Beta}(9, 3)$, mean $9/12 = 0.75$; $D_1 \to \mathrm{Beta}(8, 4)$, mean $0.6667$.
>
> $(I_2, D_2)$ with 1 of 5 adds 1 success and 4 failures: $I_2 \to \mathrm{Beta}(4, 8)$, mean $4/12 = 0.3333$; $D_2 \to \mathrm{Beta}(9, 8)$, mean $9/17 = 0.5294$.
>
> Unchanged: $I_1$ $\mathrm{Beta}(8, 4)$, mean 0.6667; $D_3$ $\mathrm{Beta}(4, 3)$, mean 0.5714.
>
> (b) Instruction $I_3$ (0.75) and demonstration set $D_1$ (0.6667).
>
> (c) $\mathrm{Var} = \frac{9 \cdot 3}{12^2 \cdot 13} = \frac{27}{1872} = 0.014423$, standard deviation $0.1201$. With beliefs this wide, $I_1$ (mean 0.667) is still a serious contender; a full evaluation of the top pairs should decide.

> **Solution 9.9**
>
> (a) Instance 1: 0.9 by A. Instance 2: 0.7 by B and C. Instance 3: 0.9 by D. Instance 4: 0.5 by A.
>
> (b) B dominates C: $0.6 \ge 0.5$, $0.7 \ge 0.7$, $0.5 \ge 0.4$, $0.4 \ge 0.4$, with strict inequality twice. No other pair is a domination: A beats B on instance 1, B beats A on instance 2; D beats everyone on instance 3; A beats D on instance 1, and so on.
>
> (c) Frontier $\{A, B, D\}$. Counts among survivors: A is best on instances 1 and 4 (two), B on instance 2 (one, C having been removed), D on instance 3 (one). Probabilities $2/4 = 0.5$, $1/4 = 0.25$, $1/4 = 0.25$.
>
> (d) Averages: A 0.525, B 0.55, C 0.50, D 0.425. Greedy picks B. D has the lowest average but is the only candidate that solves instance 3 well, so GEPA keeps it and will mutate it a quarter of the time.

> **Solution 9.10**
>
> (a) *Magnitude and step size.* A numerical gradient says how much the loss changes per unit change of a parameter, and a small enough step along it is guaranteed to reduce the loss. A textual critique has no magnitude, so the rewrite can overshoot: told "be more concise", the updated prompt may cut necessary content and score worse. *Additivity.* Numerical gradients from many examples are averaged exactly. Textual feedback from many examples must be summarized by a model; rare but important feedback can be dropped, and contradictory feedback ("too long" from one example, "missing detail" from another) has no well-defined average.
>
> (b) Because nothing in the textual update guarantees improvement, a candidate must be *accepted* by a measurement: score the updated prompt on data and keep it only if it is better. The text proposes, the number disposes.

> **Solution 9.11**
>
> (a) Losses: $-\ln 0.7 = 0.3567$, $-\ln 0.4 = 0.9163$, $-\ln 0.95 = 0.0513$, $-\ln 0.6 = 0.5108$. Sum $1.8351$; mean over 4 agent tokens $0.4588$.
>
> (b) Adding $-\ln 0.2 = 1.6094$ and $-\ln 0.1 = 2.3026$ gives a sum of $5.7471$ over 6 tokens, mean $0.9579$. The extra terms would train the model to *predict tool outputs*, so at test time it would be more inclined to imagine an observation instead of waiting for the tool. They also dominate the loss, more than doubling it, so most of the gradient would go into learning the environment rather than the behaviour.
>
> (c) $0.99^{50} = 0.6050$ and $0.99^{100} = 0.3660$. Doubling the length of the task takes the chance of a clean run from about 61% to about 37%: long-horizon agents are where off-policy imitation hurts most.

> **Solution 9.12**
>
> (a) With $V(s_5) = 0$: $\delta_1 = 0 + 0.5 - 0.4 = 0.1$; $\delta_2 = 0 + 0.3 - 0.5 = -0.2$; $\delta_3 = 0 + 0.6 - 0.3 = 0.3$; $\delta_4 = 1 + 0 - 0.6 = 0.4$.
>
> (b) $A_4 = 0.4$; $A_3 = 0.3 + 0.9 \times 0.4 = 0.66$; $A_2 = -0.2 + 0.9 \times 0.66 = 0.394$; $A_1 = 0.1 + 0.9 \times 0.394 = 0.4546$.
>
> (c) For $\lambda = \gamma = 1$, $A_1 = \delta_1 + \delta_2 + \delta_3 + \delta_4$. The sum telescopes: $\sum_t (r_t + V(s_{t+1}) - V(s_t)) = \sum_t r_t + V(s_5) - V(s_1) = 1 + 0 - 0.4 = 0.6$. Directly: $0.1 - 0.2 + 0.3 + 0.4 = 0.6$.
>
> (d) $\rho A_2 = 1.3 \times 0.394 = 0.5122$; $\mathrm{clip}(1.3, 0.8, 1.2) = 1.2$, so the clipped term is $1.2 \times 0.394 = 0.4728$. The minimum is $0.4728$, the clipped term, which does not depend on $\theta$: this token contributes no gradient.

> **Solution 9.13**
>
> (a) Mean $= 2.0/4 = 0.5$. Deviations: $-0.3, 0.4, 0, -0.1$. Population variance: $(0.09 + 0.16 + 0 + 0.01)/4 = 0.065$; standard deviation $\sqrt{0.065} = 0.25495$. Advantages: $-0.3/0.25495 = -1.1767$, $0.4/0.25495 = 1.5689$, $0$, $-0.1/0.25495 = -0.3922$.
>
> (b) Let $\bar r = \frac1G\sum_i r_i$ and $s^2 = \frac1G\sum_i (r_i - \bar r)^2 > 0$. Then $\sum_i \hat A_i = \frac1s\sum_i (r_i - \bar r) = \frac1s\big(\sum_i r_i - G\bar r\big) = 0$, because $G\bar r = \sum_i r_i$. And $\frac1G\sum_i \hat A_i^2 = \frac{1}{s^2}\cdot\frac1G\sum_i (r_i - \bar r)^2 = \frac{s^2}{s^2} = 1$. Check with (a): $-1.1767 + 1.5689 + 0 - 0.3922 = 0$, and $(1.3846 + 2.4615 + 0 + 0.1538)/4 = 1.0000$.
>
> (c) Let $r_i' = a r_i + b$. Then $\bar r' = a\bar r + b$, so $r_i' - \bar r' = a(r_i - \bar r)$, and $s'^2 = \frac1G\sum_i a^2(r_i - \bar r)^2 = a^2 s^2$, so $s' = |a|\,s$. Hence $\hat A_i' = \frac{a(r_i - \bar r)}{|a|\,s} = \frac{a}{|a|}\hat A_i$. For $a > 0$ this is $\hat A_i$: rescaling or shifting the reward does not change GRPO's update. For $a < 0$ every advantage flips sign, and the model would be trained towards the worst outputs.

> **Solution 9.14**
>
> (a) Let $f(u) = u - \ln u - 1$ for $u > 0$. Then $f'(u) = 1 - 1/u$, which is negative for $u < 1$, zero at $u = 1$ and positive for $u > 1$. So $f$ decreases to $u = 1$ and increases after it, and its minimum is $f(1) = 1 - 0 - 1 = 0$. Hence $f(u) \ge 0$, with equality only at $u = 1$.
>
> (b) $E_{\pi_\theta}[u] = \sum_v \pi_\theta(v)\frac{\pi_{\text{ref}}(v)}{\pi_\theta(v)} = \sum_{v:\,\pi_\theta(v) > 0} \pi_{\text{ref}}(v)$. Because the two distributions are positive on the same tokens (as softmax outputs are, everywhere), this sum is $\sum_v \pi_{\text{ref}}(v) = 1$. (If $\pi_{\text{ref}}$ put mass on a token where $\pi_\theta$ is zero, that mass would be missing from the sum and the identity would fail.) Then $E[u - \ln u - 1] = 1 - E[\ln u] - 1 = -E_{\pi_\theta}\big[\ln\frac{\pi_{\text{ref}}}{\pi_\theta}\big] = E_{\pi_\theta}\big[\ln\frac{\pi_\theta}{\pi_{\text{ref}}}\big] = \mathrm{KL}(\pi_\theta \,\|\, \pi_{\text{ref}})$.
>
> (c) $u = 0.5$: $0.5 - \ln 0.5 - 1 = 0.5 + 0.6931 - 1 = 0.1931$. $u = 2$: $2 - 0.6931 - 1 = 0.3069$. Both positive, as (a) requires, and not symmetric: the estimator penalizes the two directions of disagreement differently.

> **Solution 9.15**
>
> A frozen model: $7 \times 10^9 \times 2$ bytes $= 14$ GB. A trained model: $7 \times 10^9 \times 16$ bytes $= 112$ GB.
>
> (a) PPO trains two models (policy and value) and keeps two frozen (reference and reward): $2 \times 112 + 2 \times 14 = 224 + 28 = 252$ GB.
>
> (b) GRPO trains one model and keeps two frozen (reference and reward model): $112 + 28 = 140$ GB.
>
> (c) With a program as verifier: $112 + 14 = 126$ GB, half of PPO's 252 GB. This is the arithmetic behind the lecture's counts "four models, two trained" against "three models, one trained", and behind its remark that the reward model does not have to be a model.

> **Solution 9.16**
>
> (a) $\mathrm{KL}(S_1 \| T) = 0.96\ln\frac{0.96}{0.49} + 0.02\ln\frac{0.02}{0.49} + 0.02\ln\frac{0.02}{0.02} = 0.96(0.67253) + 0.02(-3.19867) + 0 = 0.64563 - 0.06397 = 0.5817$.
>
> $\mathrm{KL}(S_2 \| T) = 0.34\ln\frac{0.34}{0.49} + 0.33\ln\frac{0.33}{0.49} + 0.33\ln\frac{0.33}{0.02} = -0.12426 - 0.13045 + 0.92511 = 0.6704$.
>
> (b) $\mathrm{KL}(T \| S_1) = 0.49\ln\frac{0.49}{0.96} + 0.49\ln\frac{0.49}{0.02} + 0.02\ln 1 = -0.32954 + 1.56735 = 1.2378$.
>
> $\mathrm{KL}(T \| S_2) = 0.49\ln\frac{0.49}{0.34} + 0.49\ln\frac{0.49}{0.33} + 0.02\ln\frac{0.02}{0.33} = 0.1791 + 0.1937 - 0.0561 = 0.3167$.
>
> (c) Reverse KL prefers $S_1$ (0.5817 < 0.6704): commit to one of the teacher's two good tokens and put little mass where the teacher puts little. Forward KL prefers $S_2$ (0.3167 < 1.2378): cover everything the teacher might do, even at the cost of putting a third of the mass on a token the teacher almost never chooses. On-policy distillation minimizes the reverse KL, so the student is pushed to avoid tokens the teacher finds unlikely, the mode-seeking behaviour that suits a small student.

> **Solution 9.17**
>
> (a) Weights: $0.5/6 = 0.08333$, $0.3/1 = 0.3$, $0.45/3 = 0.15$. Sum $0.53333$. Probabilities $0.1563$, $0.5625$, $0.2813$.
>
> (b) The difference of two runs has standard deviation $0.005\sqrt2 = 0.007071$. A neutral change is kept when this difference exceeds $\tau$; for probability 5% we need $\tau/0.007071 = 1.645$, so $\tau = 0.01163$.
>
> (c) $P\big(Z > (0.01163 - 0.01)/0.007071\big) = P(Z > 0.2308) = 0.409$. Fewer than half of real 0.01 improvements survive: the threshold is about as large as the effect, so the evaluation needs less noise (more examples per run) to find gains this small.
>
> (d) With threshold 0, each neutral change is kept with probability 1/2, so about 50 of 100.

> **Solution 9.18**
>
> (a) Extra tokens per month: $800 \times 200{,}000 = 1.6 \times 10^8$; cost $160 \times \$2 = \$320$ per month. Pay-off time: $5000/320 = 15.6$ months.
>
> (b) The model is replaced every 6 months, and the fine-tune would need 15.6 months to pay for itself, so it never would. Stay with context optimization and plan to rerun the optimizer whenever the model changes, which is cheap.
>
> (c) At 20 million calls: $800 \times 2 \times 10^7 = 1.6 \times 10^{10}$ tokens, $\$32{,}000$ per month; pay-off in $5000/32000 = 0.156$ months, about 5 days. Even if the fine-tune must be redone every 6 months, it pays for itself many times over; also prompts would be shorter and latency lower. Fine-tuning becomes attractive, provided the fine-tuned model matches the prompted one on the held-out test set. If the vendor offers no fine-tuning, the comparison is with distilling into an open model that the team can fine-tune.

## 9.13 Summary

Optimization turns intent, expressed as data and a metric, into a better system. It needs all three pillars (a system with tunable parts, representative data, a metric) and enough headroom that the gain can be told apart from noise; small dev sets detect only large gains, and selection inflates every winning score, so a held-out test set is not optional.

*Context optimization* changes the prompt and leaves the weights frozen. Demonstrations can be ordered without labels by entropy on a probing set, mined by rejection sampling against the metric (bootstrapping), and chosen by search. Instructions can be proposed from a scored history (OPRO), proposed with grounding in the program, the data and successful traces and then searched together with demonstrations by a Bayesian surrogate on minibatches (MIPROv2), corrected by critiques routed backwards through a pipeline (TextGrad), or evolved by reflection on traces and textual feedback while keeping a Pareto frontier of candidates (GEPA). The result is readable and reversible, and it is a fitted parameter for one model on one dataset.

*Weight optimization* changes the model. SFT on teacher rollouts teaches task execution with a masked cross-entropy loss, but it is off-policy. RL trains on the student's own rollouts with a verifiable reward: PPO uses four models, a per-token KL inside the reward, a value model and GAE; GRPO drops the value model and standardizes rewards within a group of samples, leaving only the KL per token. On-policy distillation samples from the student and lets a teacher grade every token through the reverse KL, combining on-policy data with a dense signal.

*Agents as optimizers* search anything that runs as software, including themselves. The Darwin Gödel Machine shows that self-modification plus exploration of an archive works; auto-research shows the general edit-run-keep loop. The evaluation becomes the thing to protect.

*Choosing* comes down to access, data and cost: context optimization for API models, frequent reruns and expensive rollouts; weight optimization when prompts fail, when a teacher can be distilled, or when prompts grow too long; and often both, alternately.

- Optimize only with a metric, data and detectable headroom; report on held-out data.
- Demonstrations and instructions are parameters; bootstrap, propose and search them.
- Reflection on textual feedback is far more sample-efficient than scalar rewards.
- SFT imitates (off-policy, dense), RL explores (on-policy, sparse), on-policy distillation does both (on-policy, dense).
- GRPO's advantage is a z-score within a group; equal rewards in a group teach nothing.
- When an agent optimizes, the evaluation must be outside its reach.
- Prompts first when data or access is scarce; weights when data is plentiful or prompts bloat; alternate when you can.

## Sources

Course materials (Stanford CS329Z, Engineering AI Agents, [cs329z.stanford.edu](https://cs329z.stanford.edu/)):

- Lecture 9, "Optimization" (Diyi Yang, Michael Ryan, John Yang): slides on conditions for optimization, context optimization, weight optimization, optimization with agents, and which strategy to use. The source of the chapter's sequence, examples (the prompt poll, the iris program, PAPILLON, the PPO and GRPO diagrams, the on-policy distillation comparison) and the lists of reasons and benefits.
- Course schedule entry for the Optimization lecture, with its readings: Agrawal et al., "GEPA: Reflective Prompt Evolution Can Outperform Reinforcement Learning" (ICLR 2026); Opsahl-Ong et al., "Optimizing Instructions and Demonstrations for Multi-Stage Language Model Programs" (EMNLP 2024); Shao et al., "DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models" (2024).
- Lecture 11, "Data Selection and Quality": the DAPO observation that a group with identical rewards gives no gradient (used in Section 9.8).
- Lecture 5, "Frameworks and Orchestration" (via Chapter 5): the optimizer formulation and the winner's curse.

Works presented in the lecture and described here at the depth of the slides (links as credited on the slides):

- Brown et al. (2020), "Language Models are Few-Shot Learners", [arXiv 2005.14165](https://arxiv.org/abs/2005.14165).
- Lu et al. (2022), "Fantastically Ordered Prompts and Where to Find Them".
- Wei et al. (2022), chain-of-thought prompting, [arXiv 2201.11903](https://arxiv.org/abs/2201.11903); Zelikman et al. (2022), STaR, [arXiv 2203.14465](https://arxiv.org/abs/2203.14465).
- Khattab et al. (2023), DSPy, [arXiv 2310.03714](https://arxiv.org/abs/2310.03714); Opsahl-Ong et al. (2024), MIPROv2, [ACL Anthology](https://aclanthology.org/2024.emnlp-main.525.pdf).
- Yang et al. (2024), "Large Language Models as Optimizers" (OPRO), [arXiv 2309.03409](https://arxiv.org/abs/2309.03409).
- Yuksekgonul et al. (2024), TextGrad, [arXiv 2406.07496](https://arxiv.org/abs/2406.07496).
- Agrawal et al., GEPA, [arXiv 2507.19457](https://arxiv.org/abs/2507.19457); Siyan et al. (2025), PAPILLON, [arXiv 2410.17127](https://arxiv.org/abs/2410.17127).
- Chung et al. (2022), "Scaling Instruction-Finetuned Language Models", [arXiv 2210.11416](https://arxiv.org/abs/2210.11416).
- Raoof et al. (2026), OpenThoughts-Agent, [arXiv 2606.24855](https://arxiv.org/abs/2606.24855); Chen et al. (2023), FireAct, [arXiv 2310.05915](https://arxiv.org/abs/2310.05915).
- Shao et al. (2024), DeepSeekMath (PPO and GRPO), [arXiv 2402.03300](https://arxiv.org/abs/2402.03300); DeepSeek-R1, [arXiv 2501.12948](https://arxiv.org/abs/2501.12948).
- Thinking Machines, "On-Policy Distillation", [blog post](https://thinkingmachines.ai/blog/on-policy-distillation/).
- Zhang et al., Darwin Gödel Machine, [arXiv 2505.22954](https://arxiv.org/abs/2505.22954); Meta-Harness, [arXiv 2603.28052](https://arxiv.org/abs/2603.28052).
- Karpathy, [autoresearch](https://github.com/karpathy/autoresearch); Cerebras, [How to stop your autoresearch loop from cheating](https://www.cerebras.ai/blog/how-to-stop-your-autoresearch-loop-from-cheating).
- Soylu et al. (2024), BetterTogether, [ACL Anthology](https://aclanthology.org/2024.emnlp-main.597.pdf).

Supplementary (beyond the course): the formulas for the clipped PPO objective, GAE, the GRPO objective and the KL estimator follow the DeepSeekMath paper; GAE and PPO originate in Schulman et al. (2016, 2017). The headroom-versus-detectability analysis, the Beta-Bernoulli surrogate, the noise threshold for auto-research, the memory and cost estimates, and all numerical examples and exercises are the author's own illustrations, not course material.
