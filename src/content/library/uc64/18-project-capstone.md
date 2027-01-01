## 18.1 Why a course about agents ends with something you build, record and defend

You can read about retrieval, tool calling, memory and evaluation for ten weeks and still be unable to say whether *your* agent works. The reason is that every earlier chapter taught one component in isolation. A real agent is a pile of decisions that interact: a retriever that returns slightly worse snippets makes the model call the wrong tool, a terminal tool that dumps too much output pushes the useful context out of the window, and an approval rule that is too loose turns a harmless bug into a destructive one. Nothing in a lecture forces you to live with the consequences of your own choices.

CS329Z (Stanford, Fall 2026) closes the loop with four linked pieces of coursework, and this chapter is about how they fit together:

- The **course project**, done in a team, which is the main assignment of the course and carries 40% of the grade.
- The **harness design memo**, the last problem of Homework 1, in which you must justify each judgment call you made while building an agent harness from scratch.
- The **paper video**, in which you present a research paper on agents, criticise it and extend it with a small experiment of your own.
- **Peer review**, in which you give structured feedback on classmates' videos, midway demos, evaluations and final demos, and in turn receive it.

All four exercise the same skill, one that no single component chapter could teach: *saying what you built, why you built it that way, and what evidence supports the claim*. A system that "works on my example" is not an engineering result. A system whose success rate comes with an interval, a baseline, an error analysis, a README that a stranger can run, and a short document admitting what it cannot do, is.

This chapter does not add new agent mathematics. Its mathematics is the mathematics of *evidence*: how many tasks make a claim believable (Section 18.3), how points translate into course grade (Section 18.4), and how to reason quantitatively about a design decision in a memo (Section 18.6). The administrative facts (dates, weights, page limits) are taken from the course's public pages and handouts for the Fall 2026 offering; they may change in other quarters, so treat the numbers as a worked case study, not a permanent rulebook.

> **Key idea: the capstone grades reasoning, not complexity**
>
> The Homework 1 handout says there are "no points for complexity": a policy that passes the tests and is defended in the memo earns full credit whether it is three lines or three hundred. The project handout says the same thing about evaluation: building a tool and showing it works in one instance "will not score highly". In both, the thing being marked is the quality of the argument connecting your decisions to your evidence.

## 18.2 The course project: what you are asked to deliver

### Scope and teams

The project is described as the main assignment of the course. Working in a team, you design, build and evaluate an agentic system of your own choosing during the quarter. The only constraint on the topic is that it relate "in a reasonable way" to at least one of the central topics of the course: building agents (retrieval, tool use, memory, multi-agent systems, optimization), the data that agents need, or evaluating agents and making them safe. The handout's example ideas show how wide that is: a syllabus reader that extracts deadlines into a calendar, a course-schedule optimizer, a research-paper discovery and summarization agent, a campus-event aggregator and recommender, a coding agent specialized for one codebase, or a rigorous evaluation of an existing agent that surfaces its failure modes.

Teams have 1 to 3 members. The staff report that teams of three lead to the best outcomes and encourage that size. Each team is assigned a mentor from the teaching team, who gives feedback on all project work. The mentor also uses your repository's README when grading reproducibility (Section 18.5).

Notice what the last example idea says: a project whose product is an *evaluation* of someone else's agent is explicitly allowed. That is deliberate. Chapters 13 and 14 argue that evaluation is where agent engineering is hardest, so a project that builds no new agent but measures an existing one carefully can be a strong project.

### The standard: evaluation rigor

The handout is unusually direct about the bar. It does not say "build something impressive"; it says "we expect rigor in how you evaluate it", and it lists what strong projects settle early:

1. **Tasks.** What the agent is expected to handle.
2. **Data.** Where the data for those tasks comes from and how it was collected.
3. **Success.** What counts as success.
4. **Measurement.** How success is measured: code-based graders, an LLM acting as judge, human ratings, or a combination.

After that, three obligations: evaluate over a *meaningful set* of tasks, report results *with baselines or comparisons*, and analyze *where and why* the agent fails. The final-report rubric puts a number on this: the Results section is worth 10 of the report's 20 points, and its description ends with the sentence "A single working example is not an evaluation."

If you have read Chapter 13, the first four items are the 4-tuple of an evaluation task (request, environment, stopping criteria, scorer) seen from the project side. Chapter 14 supplies the three grader types. The project is where you must choose among them and defend the choice.

### Submission format and the AI-use disclosure statement

The proposal, midway report and final report all use the ICLR submission format and follow the ICLR requirements, with page limits that exclude references. This is a deliberate piece of training: you write like a researcher, with a template, an abstract and a reference list.

Every stage also carries an **AI-Use Disclosure Statement**, modeled on the ICLR policy on large language models. ICLR requires a separate section on the precise role of LLMs only when they played a significant part in ideation or writing. The course requires the statement at every stage *even if your use was light or nonexistent*, in which case you say so. The statement describes the precise role of any generative AI tool in ideation, in writing and, because this is a systems course, in the code and experiments: writing or debugging code, generating or labeling data, analyzing results. The handout lists these further properties:

- The statement may appear in the appendix and does not count toward the page limit.
- AI tools are not eligible for authorship.
- You take full responsibility for everything submitted under your name, including AI-generated content that could be construed as plagiarism or fabrication.
- The statement is not graded on its own, but omitting it, or failing to disclose significant AI use, costs points.

How does this fit with the course's general policy? The logistics page says that generative AI is a collaborator you are expected to use, and that AI-generated *code* is permitted on the project and the homework provided you can validate and explain it; this is verified through oral examinations. It also says AI may not be used to *write* the project reports, though you may use it for brainstorming and feedback on your writing. Read together, the policy is: use AI as a thinking and coding partner, write the report yourself, and state exactly what you did. If a case is unclear, the course says to ask the staff. (Do not infer a rule the pages do not state: for instance, nothing there says how many words of AI feedback is "too much", which is why asking is the right move.)

Why require a statement even when the answer is "none"? Because an empty field tells the reader something, and an omitted field tells them nothing. The same reasoning is behind the authorship statement in Section 18.4.

<!-- visual:f18-2 -->

The figure above shows where the 100 points of the course grade sit. The project is the largest single block, but not the majority: the paper video and the four peer-review activities together are worth 30%, and the two homeworks plus their oral quizzes are worth another 30%. Notice that peer review (20%) is worth more than the paper video (10%) and more than either homework. Section 18.8 returns to why.

## 18.3 What "rigorous evaluation" means in numbers

The project handout asks for a "meaningful set of tasks". How many is meaningful? The handout does not give a number, and a single number would be wrong anyway, because the answer depends on how large a difference you want to detect. But you can compute what a given number of tasks *can* and *cannot* tell you. This section gives the minimum statistical toolkit. Everything is elementary: a success rate is a binomial proportion.

### The real problem: one success proves almost nothing

Suppose you run your agent on $n$ tasks, each scored success or failure, and it succeeds on $k$ of them. Write $\hat p = k/n$ for the observed success rate (the hat reminds you this is an *estimate* from data, not the true rate $p$ you would see on infinitely many similar tasks). Intuitively, if you ran one task and it worked, $\hat p = 1$, but you would not claim the agent is perfect. The question is how much you *are* entitled to claim.

### A lower bound when everything succeeds

Assume tasks are independent and each succeeds with the same unknown probability $p$. Then the chance that all $n$ tasks succeed is $p^n$. Ask: how small could $p$ be, and still make "all $n$ succeed" not-too-surprising? Pick a surprise threshold, say $0.025$ (one tail of a 95% two-sided interval). Values of $p$ for which $p^n < 0.025$ would produce your all-success outcome less than 2.5% of the time, so we reject them. The smallest value that survives solves $L^n = 0.025$, which gives

$$
L = 0.025^{1/n}.
$$

This $L$ is the lower end of the exact (Clopper–Pearson) 95% interval for the case $k = n$. Evaluate it:

$$
\begin{aligned}
n = 1 &:\quad L = 0.025^{1} = 0.025,\\
n = 5 &:\quad L = 0.025^{1/5} = e^{\ln(0.025)/5} = e^{-0.7378} \approx 0.478,\\
n = 20 &:\quad L = 0.025^{1/20} = e^{-0.1844} \approx 0.832.
\end{aligned}
$$

So a single success is compatible with a true success rate as low as 2.5%. Twenty successes out of twenty still only support "at least about 83%". Numerical sanity check: $0.832^{20}$ should be close to $0.025$; $\ln 0.832 = -0.1839$, times 20 is $-3.678$, and $e^{-3.678} = 0.0253$. Good.

How many perfect trials do you need before you can claim 90%? Solve $0.025^{1/n} \ge 0.9$, i.e. $\frac{\ln 0.025}{n} \ge \ln 0.9$. Both logs are negative, so dividing flips the inequality:

$$
n \ge \frac{\ln 0.025}{\ln 0.9} = \frac{-3.6889}{-0.10536} = 35.01,
$$

so $n = 36$ tasks, all successful. At $n = 35$ the bound is $0.025^{1/35} \approx 0.8999$, which just misses. This is the arithmetic content of the sentence "a single working example is not an evaluation".

> **Warning: independence is an assumption**
>
> The calculation treats tasks as independent draws from one population. If your 30 tasks are ten variations of three templates, you effectively have fewer than 30 tasks, and the interval is too optimistic. This is why the handout asks where the task data comes from and how it was collected.

### An interval for any $k$: the Wilson interval

When $k < n$, the exact interval requires inverting binomial tail probabilities. A widely used closed-form approximation is the **Wilson score interval**. With $z = 1.96$ (the 97.5th percentile of the standard normal distribution; it leaves 2.5% in each tail),

$$
\text{center} = \frac{\hat p + \dfrac{z^2}{2n}}{1 + \dfrac{z^2}{n}}, \qquad
\text{half-width} = \frac{z}{1 + \dfrac{z^2}{n}}\sqrt{\frac{\hat p(1 - \hat p)}{n} + \frac{z^2}{4n^2}},
$$

and the interval is center $\pm$ half-width, clipped to $[0, 1]$. Unlike the naive "$\hat p \pm z\sqrt{\hat p(1-\hat p)/n}$" interval, it never collapses to zero width when $\hat p = 0$ or $1$ and behaves sensibly for small $n$.

> **Worked example 18.1: an agent and a baseline on 30 tasks**
>
> A team evaluates its agent and a no-tools baseline on the same 30 tasks. The agent succeeds on $k_1 = 24$ (so $\hat p_1 = 0.80$) and the baseline on $k_2 = 18$ ($\hat p_2 = 0.60$).
>
> Agent, Wilson interval. $z^2 = 3.8415$, $z^2/n = 0.12805$, $1 + z^2/n = 1.12805$. Numerator of the center: $0.8 + 3.8415/60 = 0.8 + 0.06403 = 0.86403$, so the center is $0.86403/1.12805 = 0.7659$. Under the root: $0.8 \cdot 0.2/30 + 3.8415/3600 = 0.005333 + 0.001067 = 0.006400$, root $= 0.08$. Half-width $= 1.96 \cdot 0.08/1.12805 = 0.1390$. The interval is $[0.627, 0.905]$.
>
> Baseline, same method with $\hat p_2 = 0.6$: the interval is $[0.423, 0.754]$.
>
> The intervals overlap on $[0.627, 0.754]$. Does overlap mean "no significant difference"? Not exactly: overlapping intervals can still hide a significant difference, so the proper test works with the difference itself. With independent samples the standard error of $\hat p_1 - \hat p_2$ is $\mathrm{SE} = \sqrt{\hat p_1(1-\hat p_1)/n + \hat p_2(1-\hat p_2)/n}$, which here equals $\sqrt{0.16/30 + 0.24/30} = \sqrt{0.013333} = 0.1155$.
>
> The z statistic is $0.20/0.1155 = 1.73$. The two-sided p-value is $2\,(1 - \Phi(1.73)) = 0.083$, where $\Phi$ is the standard normal cumulative distribution function. At the usual 5% level, a 20-point gain on 30 tasks is *not* convincing. It is suggestive, and it is what you would report honestly as "the agent improved over the baseline by 20 points; with 30 tasks the evidence is moderate".

The project handout does not prescribe a statistical test; this section is an *author-created* illustration of what "a meaningful set of tasks, with baselines" implies quantitatively. Use it as a calibration, not as a course requirement.

### How many tasks do you need to see a gap?

Planning backwards is more useful than testing afterwards. Suppose the true success rates are $p_1$ and $p_2$, and you want a test at significance level 5% (two-sided) to detect the gap $\Delta = p_1 - p_2$ with probability $1 - \beta = 0.80$ (the *power*). Use $n$ tasks per system, independent samples. The derivation takes three steps.

1. The variance of $\hat p_1 - \hat p_2$ is $V/n$, where $V = p_1(1-p_1) + p_2(1-p_2)$. Variances of independent quantities add, and each sample proportion has variance $p(1-p)/n$.
2. The test rejects when the statistic $(\hat p_1 - \hat p_2)/\sqrt{V/n}$ exceeds $z_{\alpha/2} = 1.96$ in absolute value.
3. When the true gap is $\Delta$, the statistic is centered at $\Delta/\sqrt{V/n}$. To exceed $1.96$ with probability $0.80$, its center must sit $z_{\beta} = 0.8416$ standard deviations above $1.96$ (the 80th percentile of the standard normal is $0.8416$). So $\Delta/\sqrt{V/n} \ge 1.96 + 0.8416$. (This is the standard planning approximation: it uses the same $V$ under the null and the alternative and ignores the tiny chance of rejecting in the wrong direction. It is good enough to size an evaluation, not to prove a result.)

Squaring and solving for $n$:

$$
n \ge \frac{(z_{\alpha/2} + z_{\beta})^2\, V}{\Delta^2}.
$$

For the example above, $V = 0.16 + 0.24 = 0.40$, $\Delta = 0.20$, so $n \ge (2.8016)^2 \cdot 0.40/0.04 = 7.849 \cdot 10 = 78.5$, which rounds up to **79 tasks per system**. The team's 30 tasks were less than half of what it needed. Halving the gap you want to detect multiplies $n$ by four, because $\Delta$ appears squared.

<!-- visual:i18-1 -->

In the interactive, set the agent to 24 of 30 and the baseline to 18 of 30 and watch the readouts reproduce Worked example 18.1. Then raise $n$ while keeping the success *rates* the same (for instance 48 of 60 versus 36 of 60) and notice that the z statistic grows by $\sqrt{2}$ while nothing about the agent changed. The lesson is that statistical confidence is something you buy with tasks.

### Error analysis: the other half of the Results section

A success rate says *that* the agent fails, not *why*. The handout asks for "an error analysis of its failure modes". The simplest useful form is a table that assigns every failed task to exactly one category and reports counts. If the 24 failures of a 60-task evaluation split as 10 retrieval misses, 7 wrong tool arguments, 4 loops that never terminate and 3 others, then fixing retrieval, if it rescued 70% of its failures, would add $0.7 \cdot 10 = 7$ successes: from $36/60 = 0.60$ to $43/60 = 0.717$. Fixing the loop category in the same way would add only $0.7 \cdot 4 = 2.8$. The table tells you where engineering effort pays, which is the real purpose of an evaluation.

## 18.4 Milestones: from proposal to demo day

### The five graded project artifacts

| Artifact | When (Fall 2026) | Format | Weight |
|---|---|---|---|
| Proposal | Week 3, Fri Oct 9 | 1 to 2 pages, ICLR format | 5% |
| Midway report | Week 7, Fri Nov 6 | 3 to 4 pages, ICLR format | 5% |
| Midpoint demo | Week 7, Fri Nov 6 | recorded video plus repository link | 5% |
| Final submission | Fri Dec 11 | 8-page report plus repository, 25 points | 15% |
| Final system demo | Wed Dec 9, 3:30 to 6:30 p.m. | live, on Demo Day | 10% |

All deadline times are Pacific, 11:59 p.m. for written work, and the course states that deadlines are subject to change. (One lecture slide gives November 4 for the midpoint demo and November 6 for the report; this chapter uses Nov 6 for both, as the project page does, so confirm the demo date in your own offering.) The weights sum to 40%. Demo Day (Dec 9) comes *before* the final report is due (Dec 11), so what you learn from explaining the system live can go straight into the report.

<!-- visual:f18-1 -->

Counting days from the proposal deadline (day 0), the figure places HW1 due at day 21, the midpoint demo and midway report at day 28, the paper video at day 35, the paper-video peer reviews at day 52, the HW2 peer reviews at day 57, Demo Day at day 61 and the final report at day 63. Notice how the second half is crowded: between day 28 and day 63 there are four other deadlines that are not the project. A team that waits for the midpoint to start building will collide with the video, the HW2 task submission and the peer reviews.

### Milestone 1: the proposal

A short paper of 1 to 2 pages that defines the problem your agent will address, why it matters, and how it fits the scope of the course. It is *not* a literature review but a focused justification. The suggested structure has four parts plus the disclosure:

- **Problem definition and motivation.** What is the core problem, who cares, and why is an agentic system a better fit than a simpler solution? That last question is the one students skip. If a regular expression solves it, a proposal built on an agent has not explained why.
- **Comparison with existing work.** What past systems or papers tried, and where they fall short: model capability, missing tools or data, poor reliability, or lack of evaluation.
- **Next steps and direction.** A possible approach, and how you would know it works. Note that this is where the evaluation plan starts, long before any code.
- **References**, alphabetical, with at least full author names, year, title and outlet.

The proposal is graded on its own merits regardless of what you finally build, and changing direction later is fine, though staying on one topic is the ideal.

### Milestone 2: the midpoint demo and the midway report

The demo is a *recorded video of your system*, submitted rather than presented in class; a working prototype is expected. It comes with a link to a GitHub repository whose README lets someone run the prototype. The midway report is 3 to 4 pages and, unlike the proposal, needs no prior-work discussion. Its purpose, in the handout's words, is to help establish the core system and evaluation framework. The required sections are:

1. Research questions or problem specification (one paragraph; for application projects, what problem the agent solves and for whom).
2. Environment and data: the environment, tools and datasets the agent operates on, and the data used to evaluate it, including how that evaluation data is collected or constructed, the success criteria and the metrics.
3. Methods: the architecture and approaches, with a preliminary description of what you will investigate. Preliminary is acceptable.
4. Summary of progress: what is done, what remains, and obstacles that might prevent completion.
5. References and the AI-use disclosure statement.

The grading emphasis is stated: mainly the Environment and Data, Methods and Summary of Progress sections. Look at what that implies. By week 7 you are expected to have *defined how you will evaluate*, not to have finished evaluating. A team that has a clever agent and no evaluation data has missed the point of the milestone.

### Milestone 3: the final report and the live demo

The final report is an 8-page paper in ICLR format, submitted with the final repository link. The submission is graded out of 25 points, and the breakdown is exact:

$$
\underbrace{2 + 1 + 1 + 5 + 10 + 1}_{\text{report} \,=\, 20} + \underbrace{5}_{\text{reproducibility}} = 25.
$$

The terms are Introduction (2), Related Work (1), Environment and Data (1), Methods (5), Results (10) and Discussion/Conclusion (1). Results alone is worth half the report. Methods covers the architecture, the components and *the design decisions*. Four further sections are required but not scored separately; a missing one costs points: Safety and Ethical Considerations, Authorship Statement, References, and the AI-Use Disclosure Statement (placed after the authorship statement).

Since the final submission is worth 15% of the course for 25 points, each point is worth $15/25 = 0.6$ percentage points of the course grade. The Results section is therefore worth $10 \cdot 0.6 = 6\%$ of the course, more than the proposal (5%) and more than the midway report (5%). The whole 20-point report is worth $20 \cdot 0.6 = 12\%$ and the 5 reproducibility points are worth $3\%$. A missing or thin Results analysis costs you ten times as much as a thin Related Work section: the Results section is worth $6\%$ of the course and the whole Related Work section only $0.6\%$ (10 points against 1).

The **Safety and Ethical Considerations** section asks for an explicit discussion of the implications of the project, the use of the data, the actions the agent is permitted to take, and potential applications of the work, quoting ACL's ethics guidelines about data collection, inferences about individuals, real-world deployment and environmental cost. Chapter 15 gives you the vocabulary (permissions, sandboxing, injection). Here you must apply it to *your* system and say what it is allowed to do and what could go wrong.

The **Authorship Statement** explains how the individual authors contributed. It is required even for single-author papers, because the staff want to know whether the work is a collaboration with people outside the class. Separate grades for team members are considered only in extreme cases and after discussion with the team.

### Milestone 4: demo day

The final system demo is presented live on Demo Day, Wednesday, December 9, 3:30 to 6:30 p.m. The course schedule lists it as "Open Problems and Final Demos", held in the end-of-quarter examination period (location to be announced in the source). It is worth 10% of the course and is also the subject of the fourth peer-review activity (Section 18.8). Section 18.9 discusses what to show.

## 18.5 Reproducibility and code submission

### The real problem

A result nobody else can regenerate is an anecdote. The project handout turns that principle into rules. With the midpoint demo and the final report you submit a link to a GitHub repository, and the repository must contain a README that walks a reader through:

1. installing dependencies,
2. configuring any API keys or credentials,
3. running the agent, and
4. reproducing the evaluation reported in the paper.

The standard of clarity is stated as a person: write it so that a classmate who has never seen your code can get the system running. Your mentor uses the README when grading reproducibility, and it also helps the peer reviewers of your project.

### What is graded, exactly

Five of the 25 final-submission points are for reproducibility. The staff follow your README and run your code on a *simple instance*, such as one task or example from your evaluation, to check that the system runs and behaves as the paper describes. They explicitly do not rerun the full evaluation, and the handout's advice follows from that: make sure the quick-start path works out of the box.

This design is a sensible compromise, and it is worth understanding why. Rerunning every evaluation is expensive and noisy: model calls cost money and are not perfectly deterministic. Checking one instance catches the failures that actually happen (missing dependency, hard-coded path, undocumented key) at a tiny fraction of the cost.

> **Worked example 18.2: why the quick-start path matters (author-created numbers)**
>
> Suppose a team's full evaluation has 400 tasks and each takes about 45 seconds of agent time. A full rerun costs $400 \times 45 = 18{,}000$ seconds $= 5$ hours of sequential compute, plus the API bill. The quick-start instance costs 45 seconds, which is $1/400 = 0.25\%$ of the full run. A grader checking one instance for each of many teams can afford the second but not the first. The consequence for you: the one command in the README that runs a single task must work from a clean checkout, because it is the *only* path the grader is certain to exercise. The numbers are invented for illustration; the course does not state a task count or a run time.

### A checklist built from the course's own habits

The Homework 1 handout shows the habits the course expects, and they carry over to the project:

- **Dependencies are declared and locked.** HW1 uses a project manager with a lockfile, and a submission may not add dependencies beyond those provided. Commit your lockfile so the grader gets the versions you used.
- **Secrets stay out of the repository.** The HW1 submission rules say to ship the repository without the `.env` file, the call cache, and the private data directory. Your README should say *which* variables to set, never contain their values.
- **Cached calls make reruns cheap.** The HW1 language-model wrapper caches every call to disk, so repeating a call with the same model and messages costs nothing. A cache that you can ship, or a small recorded fixture, lets a grader see the same behavior without paying for it.
- **Test from a clean copy.** The HW1 grader copies your package into a fresh copy of the starter and runs the test suites there; anything else in your zip is absent at grading. Do the same for your README: clone to a new directory and follow your own instructions literally.

Reproducibility also protects *you*. When a reviewer asks "how did you get this number?", a rerunnable path is the best answer, and when you change the system the night before Demo Day, the quick-start tells you immediately whether you broke it.

## 18.6 The harness design memo

### The real problem it solves

Homework 1 asks you to build an agent harness from scratch: no agent frameworks, no added dependencies, and a single primitive supplied by the course, a chat-completion call that takes a list of messages and returns a string, with no tool-calling and no structured-output features. Everything else is yours: how the model is told about tools, how replies are parsed, how a long conversation is summarized, which actions need approval. These are the *judgment calls*, and a test suite cannot grade them. A test can reject a policy that clearly fails (a loop that never ends) but cannot say whether a surviving policy is *good*, or whether you understood why you picked it.

So the handout separates two kinds of choice. *Structural* choices (which functions exist, their inputs and outputs, what every correct implementation shares) are made for you and enforced by tests. *Judgment* choices are left to you, and each is marked in the handout by a "Design decision" line. The memo, which is Problem 17 and worth 20 points, "asks one question per design decision". The handout advises you to read the list before starting Part 2 and keep notes as you make each choice. That advice is the most valuable sentence in the assignment: the decision you do not write down at the moment you make it is the one you will not be able to defend a week later.

### Where the memo sits in the grade

Homework 1 is worth 7.5% of the course, and its 118 points divide as follows: 88 autograded points (48 from deterministic tests that never call a model and 40 from live tests that do), 10 points for the field notes (Problem 16) and 20 points for the memo. The memo is therefore 20/118 of the assignment, about 17%. If the 7.5% is spread in proportion to points (an assumption: the pages do not say how the homework weight is split), the memo is worth $7.5 \cdot 20/118 = 1.27\%$ of the whole course. Separately, a 10-minute quiz after HW1 (7.5% of the course) has you explain design decisions and tradeoffs orally, and the memo is the written rehearsal for it. One caution: the logistics page says the quiz lasts 10 minutes while an early lecture slide says 15, so plan for the longer one.

<!-- visual:f18-3 -->

### The ten questions

The deliverable is design_memo.pdf, at most two pages in 11-point type. Its ten questions, each tied to a problem you solved (the handout's wording is paraphrased here):

1. **Retriever.** Run a few queries of your own with the provided show tool. What did the BM25 ranking get wrong, and why? (Problem 3; see Chapter 3.)
2. **Tool-call protocol.** What format did you settle on, and what led you to it? (Problem 6; Chapter 4.)
3. **Termination rule.** What does the loop do when the model says it will call a tool ("I'll look that up") but writes no call? (Problem 7; Chapter 1.)
4. **Search tool.** How do you choose the snippet a search result shows, and the window a read returns? (Problem 9; Chapter 3.)
5. **Terminal observation policy.** What does the model see when a command prints far more than fits? (Problem 10; Chapter 5.)
6. **Compaction policy.** How does it work, what goes first, and what do you never let go of? (Problem 11; Chapter 6.)
7. **Memory policy.** Inspect the memory stores after the evaluation run. What is there, does it make sense to store, and is anything missing that would have been useful? (Problem 12; Chapter 7.)
8. **Approval policy.** Which calls run without approval in confirm mode, and why is that safe? (Problem 13.)
9. **The sandbox.** On your machine, what does the provided sandbox stop a command from doing, and what could a command still do?
10. **Limitations.** What limitations do you see in your harness as a whole?

The grading rule is two clauses: whether your answers describe decisions *visible in your code and in your saved evaluation conversations*, and whether *the reasoning holds up*. Read the first clause as a constraint on style. "We use a robust truncation strategy" is a claim about nothing; "we keep the first 1,500 and last 1,500 characters and insert a marker with the omitted count, as in line N of the saved run" is a claim a grader can check.

A good answer has four ingredients, which you can use as a template for each of the ten:

1. **The decision**, in one sentence, precisely enough to find in the code.
2. **The alternatives** you rejected, so the grader sees a choice and not an accident.
3. **The evidence**: a number, a failure you observed, or a line in a saved conversation.
4. **The limit**: the case where the decision breaks.

With a two-page limit and ten questions, budget words. Assume roughly 500 words per page at 11-point type (an estimate; it varies with layout): about 1,000 words for the whole memo, or about 100 words per question. That is enough for the four ingredients if you write in short, concrete sentences. It is not enough for a tour of your code.

### Worked example: the termination rule, with arithmetic

Question 3 is the sharpest of the ten because it is about a failure that really occurs. A language model sometimes ends its turn with a sentence of *intent* ("Let me search the archive for that") and no actual tool call. The loop must decide what that means. Three policies come to mind:

- **Accept it as final.** No call means the model is done, so return the text. Simple, but the user receives "Let me search" as the answer.
- **Nudge once.** Send a message reminding the model to either call a tool or give a final answer, and run another turn.
- **Nudge with a cap.** Nudge up to $m$ times, then give up and return the text with a clear flag.

Compare them quantitatively. Let $q$ be the probability that a nudged turn stalls *again*, independently each time. (The value of $q$ is an assumption for illustration; in your memo you would estimate it from your saved runs.) With a cap of $m$ nudges:

- The number of nudges used is 1 (the first nudge always happens), plus 1 more if the first stalled (probability $q$), plus 1 more if the second stalled too (probability $q^2$), and so on:

$$
\mathbb{E}[N] = 1 + q + q^2 + \cdots + q^{m-1} = \frac{1 - q^m}{1 - q}.
$$

  This is a finite geometric series: multiply the sum by $(1 - q)$ and all middle terms cancel, leaving $1 - q^m$.
- The probability that the loop *still* has no call or answer after the cap is $q^m$.

> **Worked example 18.3: choosing the nudge cap**
>
> Take $q = 0.3$.
>
> Cap $m = 1$: expected nudges $(1 - 0.3)/(0.7) = 1.00$; unresolved probability $0.3$.
>
> Cap $m = 2$: expected nudges $(1 - 0.09)/0.7 = 1.30$; unresolved probability $0.09$.
>
> Cap $m = 3$: expected nudges $(1 - 0.027)/0.7 = 1.39$; unresolved probability $0.027$.
>
> Going from $m = 1$ to $m = 2$ costs 0.30 extra model calls on average and removes $0.3 - 0.09 = 0.21$ of failure probability. Going from 2 to 3 costs only 0.09 extra calls and removes $0.063$. The expected cost saturates at $1/(1-q) = 1.43$ calls, while failure keeps shrinking geometrically, so a cap of 2 or 3 is a good defended choice. If $q$ were $0.9$ instead (the model ignores reminders), the series gives $E[N] = (1 - 0.81)/0.1 = 1.9$ for $m = 2$ and an unresolved probability of $0.81$: nudging barely helps, and the memo should say that the real fix is the prompt that tells the model how to call tools, not a bigger cap.

Notice what makes this a *good* memo answer: it names the decision (cap of $m$), shows the alternatives (accept as final, no cap), quantifies the cost and the benefit, and states a limit (it fails when $q$ is high). Your own evidence would be the number of times the situation occurred in your saved evaluation conversations.

### Worked example: the observation policy

Question 5 asks what the model sees when a command prints far more than fits. Any policy must trade completeness against context space. A common design keeps the beginning (where errors and headers appear) and the end (where summaries and final errors appear) and drops the middle with an honest marker.

> **Worked example 18.4: a head-and-tail observation policy**
>
> A command prints 60,000 characters. The policy keeps the first 1,500, the last 1,500 and inserts a marker of about 100 characters, such as "[57,000 characters omitted]". The model sees $1{,}500 + 1{,}500 + 100 = 3{,}100$ characters, which is $3{,}100/60{,}000 = 5.2\%$ of the output. The omitted amount is $60{,}000 - 3{,}000 = 57{,}000$, which is what the marker reports.
>
> At an assumed rule of thumb of 4 characters per token, the raw output would cost $15{,}000$ tokens and the truncated one about $775$, saving about $14{,}225$ tokens. The saving is the benefit; the cost is that anything in the middle is invisible. A complete answer says what the agent can do about that: for example, run the command again with a filter such as a search for the word "error", or read the saved full output in pieces. If the policy offers no such route, say so in Question 10.

The 4-characters-per-token figure is a common approximation for English text, not a property of the course's models; in the memo, state the measured token counts if you have them.

### Questions 7 to 10: policies you must inspect rather than recall

The first six questions ask what you designed. The last four ask you to *look* at something. For Question 7 you run the course's show command on the memory stores after the evaluation and write what you find: what is stored, whether it is worth storing, and what is missing. A memory full of one-time facts ("the user asked about invoice 41 on Tuesday") and empty of durable ones ("the user prefers short digests") is a diagnosable result. This is Chapter 7's distinction between episodic and durable memory applied to your own data.

For Question 8, list the calls that run without approval in confirm mode and justify each as safe *for a stated reason*, for example "reads that cannot change anything". The mistake to avoid is a justification of the form "the model would not do that". Question 9 asks for an honest two-column answer on the sandbox: what it prevents on your machine, and what a command can still do. Whatever you learn from reading the sandbox code, the structure of a good answer is a threat model: name an action (write outside the workspace, run for too long, read an environment variable, open a network connection) and say whether it is blocked, limited or unrestricted on your platform. Chapter 15 supplies the framework. Question 10 is a limitations statement for the entire harness, and the best answers connect it to a specific failure the evaluation showed.

> **Warning: the memo is not a place for confidence**
>
> The handout says what is graded: whether the descriptions match the code and conversations, and whether the reasoning holds. A memo that says everything works and lists no limits invites the grader to find one. Questions 1, 7 and 10 each explicitly ask where you fell short. Answer them with specifics.

### From memo to project

The ten questions are a template for the Methods section of your final report (5 points, covering "the agent's architecture, components, and design decisions") and for the Limitations that belong in its Discussion. A team that kept decision notes during the harness homework can reuse the habit on the project. A good test of whether you wrote the memo well: could a teammate who did not write the code predict, from the memo alone, what the system does when a tool prints 60,000 characters?

## 18.7 The paper video

### The real problem

Reading a paper is passive, and summarizing one is something a language model does well. The assignment asks for what a model cannot easily provide on your behalf: a judgment, and a small piece of evidence you generated. The handout asks for a 10 to 15 minute video presenting a recent paper on AI agents of your choice. It states that you "explain the problem the paper tackles, how the system works, and what evidence supports it, then give your own critical take", and also that you "go beyond the paper": run the code, walk through an example, or try a small experiment.

### Logistics

- **Due** Friday, November 13, 11:59 p.m. Pacific (Week 8).
- **Weight** 10% of the course for the video, plus 5% for peer reviews of two classmates' videos.
- **Submission** through Gradescope: an unlisted YouTube link plus your materials (slides, preferably as a PDF, and any script, notes, code or demo files). "Unlisted" matters: Private blocks viewers, Public is not requested. Open the link logged out in a private window to confirm it plays. You may resubmit until the deadline and the last submission is graded. Students uncomfortable with YouTube should contact the staff before the deadline.
- **Length.** The handout says 10 to 15 minutes, and that staff may stop watching after 15. The logistics page's grading list says "10-minute", and an early lecture slide says 10 minutes. The handout is the detailed source, so plan for the 10 to 15 minute range and treat 15 as the hard limit.

### Choosing the paper

The paper must satisfy all four conditions: it is about AI agents (architectures or harnesses, tool use, retrieval, memory, multi-agent systems, prompt or program optimization, evaluation, safety and privacy, coding agents, computer-use or web agents, proactive agents); it is recent (no strict cutoff; ask a TA if unsure); it is a reputable research paper with a method and an evaluation (blog posts, product announcements and surveys do not count without staff approval); and it was not already covered, meaning not a reading, required or additional, for lectures through Monday, October 19 and not discussed by name in them. An ineligible paper without approval earns 0 points for the paper-selection part (20 of 70 points). arXiv preprints are acceptable with discretion: choose one that people actually use and build on, with GitHub stars or citations as indicators.

The course's public page of student videos shows the range students chose. The papers listed there include work on prompt-evolution optimization, defenses against prompt injection, long-term memory benchmarks, a memory agent trained with reinforcement learning, a simulated clinical-environment benchmark, a self-referential self-improving agent framework, and a library for provable inference. One paper appears twice, chosen by two different students: the same paper can support two different critiques and two different extensions. (Fourteen entries, thirteen distinct papers.) The page lists only those students who agreed to share.

### The rubric: 70 points in four parts

| Part | Points | What earns it |
|---|---|---|
| Paper selection and explanation | 20 | Eligible paper; citation shown at start; problem and motivation; how the system works; evidence |
| Critique and insight | 20 | Your own critical analysis; connection to a course topic; takeaways and an open question |
| Added value | 20 | At least one extension that goes beyond reading |
| Clear and engaging presentation | 10 | Length, organization and pacing, audio and visuals, submission requirements |

The handout is explicit about what to prioritize: "keep the summary short", because critique plus added value together are worth 40 of the 70 points, which is $40/70 = 57\%$. Each point of the video is worth $10/70 = 0.143$ percentage points of the course grade, so the 40 points are worth $5.7\%$ of the course.

**Explanation (20).** Show the full title, authors, venue and year, and a link at the start. Explain the problem and what people did before. Explain the method well enough that a classmate could *sketch the agent*: the models, tools, memory and context, environment, and control loop. Explain the evidence: benchmarks and tasks, metrics, baselines, key results, and what those results actually show. You do not have to cover every component or result.

**Critique (20).** Say what you agree and disagree with: limitations, threats to evaluation validity, likely failure modes, cost and latency, safety or privacy concerns, claims the evidence does not fully support, and go beyond the limitations the authors list themselves. Connect to at least one course topic, naming it (context engineering, RAG, tool use and the Model Context Protocol, memory, multi-agent systems, optimization, evaluation, safety), and say whether the paper supports, extends or challenges what the course covered. End with one or two lessons for agent builders and an open question or follow-up experiment. The ideas of Section 18.3 are directly usable here: ask how many tasks the paper's headline comparison used and whether the reported gap would survive a difference test.

**Added value (20).** Pick at least one extension and spend a meaningful part of the video on it: run the released code and report what worked and surprised you; walk one evaluation example or trajectory end to end; reproduce one number or figure even at smaller scale; run a small experiment by changing a prompt, model, tool or setting; compare with another method on the same example; or build a minimal version of the key idea. Explain what you found and whether it confirms, complicates or contradicts the paper's claims, and include your code or outputs in the Gradescope materials. The handout says "small and honest is fine: a failed reproduction with a clear explanation of why is a good extension". If there is no public code, choose an extension that needs none, such as a minimal implementation, a hand-traced example, or a comparison with a similar open-source agent.

**Presentation (10).** Logical flow with time in proportion to importance (do not rush the critique or extension), clear audio (do a test recording), on-screen text readable at normal playback size. Style is open: slides you made yourself, a whiteboard, a screen-shared demo or talking to the camera; showing your face is optional; you may reuse the paper's figures if you cite them.

> **Worked example 18.5: allocating 15 minutes by points**
>
> A first allocation proportional to points gives each of the three 20-point parts $15 \cdot 20/70 = 4.29$ minutes and the presentation part $15 \cdot 10/70 = 2.14$ minutes. But presentation points are earned *by how you present the other three*, not by separate minutes, so a better plan spends nothing extra on it. Reallocating those 2.14 minutes in proportion to the other three gives $15/3 = 5$ minutes each. The handout's advice to keep the summary short and not rush the critique and extension suggests shading further toward the last two: for example 4 minutes for explanation, 5 for critique and 6 for the extension, which totals 15 and gives the critique and extension $11/15 = 73\%$ of the time for 57% of the points. Whatever split you choose, rehearse it with a clock.

### AI assistance on the video

You may use AI to understand the paper, brainstorm, debug the code for your extension, and get feedback on drafts. You may *not* use AI to make your slides, and the slides, script, analysis and narration must be your own. You must be able to answer questions about anything in the video. The pre-submission checklist in the handout covers all of this, and in addition requires that the video is between 10 and 15 minutes, shows the full citation near the start, covers each main topic including your critique, names at least one specific course topic, includes an extension, has readable text, is unlisted and tested logged out, and is submitted with its materials.

## 18.8 Peer review

### Why a course makes you review

The course has four peer-review activities, each worth 5% of the grade, giving 20% in total: reviews of paper videos, of midway demos, of agent evaluations from Homework 2, and of final system demos. In each, you review two peers' work (2.5% per review) using forms provided by the course. That is $4 \times 2 = 8$ reviews, and $8 \times 2.5\% = 20\%$. The weight tells you the course's view: reviewing is a core skill of research and engineering, not a courtesy.

An early lecture slide says peer review is graded "on usefulness and on whether authors adopt it", and that feedback should be constructive and specific (the slide notes that details were still to come, so confirm the current rule in the review forms). That is an unusual and demanding standard: a review is judged by its effect on the work, not by its length or tone.

| Activity | Reviews | Weight | Deadline in the Fall 2026 table |
|---|---|---|---|
| Paper videos | 2 | 5% | Mon Nov 30, 11:59 p.m. |
| Midway demos | 2 | 5% | not listed in the table |
| Homework 2 agent evaluations | 2 (the HW2 deadline row says 3 tasks) | 5% | Sat Dec 5, 11:59 p.m. |
| Final system demos | 2 | 5% | not listed in the table |

The sources disagree slightly on HW2: the logistics page says two evaluations while the deadlines table and the HW2 handout speak of three tasks (and the HW2 handout gives its peer review 15 points). Follow the instructions in your own assignment.

### What a useful review looks like

The course supplies the forms, so this subsection is *author-created guidance* on how to meet the "usefulness and adoption" standard, not course text. Authors adopt feedback that is (1) specific enough to act on, (2) backed by evidence from the work, and (3) small enough to do before the deadline. A three-part pattern works:

1. **Observation.** What you saw, precisely: "The demo shows one task succeeding; the report cites 12 test tasks but gives no per-task results."
2. **Why it matters.** Tie it to a criterion: "A reader cannot tell whether 9/12 differs from the baseline's 7/12."
3. **A concrete suggestion.** What to do: "Report both with intervals and add the failure categories for the 3 failures."

A review that says "nice project, maybe more evaluation" has observation, reason and suggestion all missing. Reviewing also trains you for your own submission: after reading eight projects against the rubric, you will see your own report as a reviewer would.

## 18.9 Demo day and open problems

### What the demo is

The final system demo is live, on Wednesday, December 9, 3:30 to 6:30 p.m., during the end-of-quarter examination period, and it carries 10% of the course plus the fourth peer-review activity for the people watching. The schedule lists the session as "Open Problems and Final Demos", so the day is both a showcase and a place where the class's unsolved questions become visible. The handout does not specify the demo format beyond "live" (the location was to be announced), so this subsection is guidance for using the time well, drawn from the rest of the chapter.

- **Show the failure you understand, not only the success.** A demo that only runs the happy path cannot be distinguished from a lucky run. Showing one failure and what you learned from the error analysis demonstrates the rigor the project page asks for.
- **Show the evidence.** One slide with the headline number, its interval, the baseline and the sample size answers the first question every reviewer has.
- **Have the quick-start ready.** If something fails on stage, the one-instance path from Section 18.5 is your fallback, and the same path the grader uses.
- **Tell the reviewers what to look at.** Reviews are judged on usefulness, and a reviewer given a specific question gives a more useful answer.

### Open problems

The course sources retained for this textbook name the final session "Open Problems" but give no further content for it, so this section does not attribute a specific list to the course. What the sources do show are the places where the course itself says things are unfinished: the paper-video rubric asks for "an interesting open question or follow-up experiment"; the memo asks you to state your harness's limitations; the project requires an explicit safety and ethics discussion; and the final report carries a Discussion/Conclusion. Collecting those across the quarter gives each team a natural list of open problems of its own. Chapter 17 treats the course's closing topic of privacy, trust and proactive agents, and Chapters 13 to 15 treat evaluation and safety questions that are still open.

> **Beyond the course: turning a limitation into a problem statement**
>
> Take a limitation from your memo, such as "when a tool prints too much, the middle is dropped". To make it an open problem, write it as a measurable question: "On what fraction of terminal tasks does the dropped middle contain the decisive line, and does a filter-and-rerun tool recover them?" That sentence has a population (terminal tasks), a measurement (the fraction), and an intervention (the tool). It could be a project, a paper-video extension or a Homework 2 task.

## 18.10 Exercises

Numbers in these exercises are the author's own unless stated. Where an exercise uses a course rule (a weight, a rubric, a deadline) it is the Fall 2026 rule described in this chapter. Use $z = 1.96$ and $z_\beta = 0.8416$ where needed.

1. **(Concept)** A team runs its agent on 20 tasks and it succeeds on all 20. A teammate writes "so the success rate is at least 90%". Explain, using the lower bound $L = 0.025^{1/n}$, why that conclusion is not supported, and find the smallest number of tasks, all successful, that would support it.
2. **(Computation)** A team's final submission scores: Introduction 2, Related Work 0.5, Environment and Data 1, Methods 4, Results 6, Discussion 1, reproducibility 3. Compute the total out of 25, the contribution to the course grade (the final submission is worth 15%), and the single largest loss in course-grade percentage points.
3. **(Computation)** Using the Fall 2026 deadlines (proposal Fri Oct 9; HW1 due Fri Oct 30; midpoint demo and midway report Fri Nov 6; final report Fri Dec 11; Demo Day Wed Dec 9), find the number of days from HW1 due to the midpoint, from the midpoint to Demo Day, and what fraction of the 63-day span from the proposal to the final report lies after the midpoint.
4. **(Computation)** A demo claims 9 of 12 tasks solved for the agent and 7 of 12 for a baseline. Compute the Wilson 95% interval for the agent, the standard error and z statistic of the difference, and say whether the claim of improvement is supported.
5. **(Computation)** How many tasks per system are needed to detect, with 80% power at the 5% two-sided level, a true gap of 0.7 versus 0.5? What if the gap is 0.7 versus 0.6?
6. **(Computation)** In the nudge-cap model with $q = 0.5$, compute the expected number of nudges and the unresolved probability for $m = 3$. What is the smallest $m$ that makes the unresolved probability at most 1%, and what is the expected number of nudges then?
7. **(Computation)** A terminal command prints 90,000 characters. The observation policy keeps the first 2,000 and the last 1,000 characters and inserts a 120-character marker. What fraction of the output does the model see, how many characters does the marker say were omitted, and what are the token counts before and after at 4 characters per token?
8. **(Computation)** A paper video receives 16 (selection and explanation), 14 (critique), 12 (added value) and 8 (presentation). Find the total out of 70 and the video's contribution to the course grade out of 10%. Then find the contribution if the paper had been ineligible without approval.
9. **(Concept)** Decide whether each of the following may be chosen for the paper video, and say why. (a) A required reading for the lecture on Monday, October 19. (b) An additional reading for a lecture after October 19, about a coding agent, published at a peer-reviewed venue. (c) A survey paper on agent memory. (d) A company blog post announcing a computer-use agent. (e) An arXiv preprint about a tool-use benchmark, with no public code and few citations.
10. **(Application)** A memo answer to Question 8 reads: "Our approval policy is safe because we only auto-approve calls that are low risk." Say what is wrong with it against the stated grading criterion, and rewrite it using the four ingredients of Section 18.6 for a harness that auto-approves reads and requires approval for anything that writes, deletes or executes (invent plausible specifics and mark them as invented).
11. **(Proof)** Show that for $k = n$ successes the set of values $p$ that are not rejected at one-tail level $\alpha/2$ is $[(\alpha/2)^{1/n}, 1]$, and that this lower end increases with $n$ and tends to 1.
12. **(Proof)** Derive the sample-size formula $n \ge (z_{\alpha/2} + z_\beta)^2 V/\Delta^2$ and use it to show that halving the gap $\Delta$ to be detected multiplies the required $n$ by 4 (holding $V$ fixed).
13. **(Computation)** The agent and baseline of Worked example 18.1 are run on the same 30 tasks, giving: both succeed on 14, only the agent on 10, only the baseline on 4, neither on 2. Check that the totals are 24 and 18. Using only the 14 tasks on which they differ, compute the paired statistic $z = (b - c)/\sqrt{b + c}$, where $b$ and $c$ are the counts of the two kinds of disagreement, and its two-sided p-value. Compare with the unpaired value 0.083 and explain the difference.
14. **(Computation)** An evaluation of 60 tasks has 36 successes. The 24 failures fall into retrieval misses (10), wrong tool arguments (7), non-terminating loops (4) and other (3). Suppose that fixing a category rescues 70% of its failures. Compute the new success rate after fixing each single category, and find whether fixing the two largest categories reaches an 80% success rate (48 of 60). If not, how many categories are needed?
15. **(Application)** A team's evaluation has 250 tasks at 30 seconds each and costs about \$0.04 per task in API calls. Compare the time and cost of a full rerun with a one-task quick-start, and say what that implies for what the README must guarantee.
16. **(Application)** The final report's rubric gives Methods 5 points and Results 10 points. A team has one weekend left and can either add a second baseline to the evaluation or polish the architecture diagram. Using only the rubric and the course's stated evaluation standard, argue which is better. Then compute the course-grade value of one extra point in each section.
17. **(Application)** Draft the AI-Use Disclosure Statement for a proposal where the team used a chat assistant to brainstorm project ideas and to find related papers, wrote all the text itself, and did not yet write code. Then say what the statement would additionally have to cover at the midway stage if the team also used an assistant to debug the code and to label 50 evaluation examples.

### Solutions

> **Solution 18.1**
>
> The bound is $L = 0.025^{1/20}$. Since $\ln 0.025 = -3.6889$, $\ln L = -3.6889/20 = -0.18444$, so $L = e^{-0.18444} = 0.8316$. Twenty out of twenty is compatible with a true success rate as low as about 83%, so the data do not support "at least 90%".
>
> To support 90% we need $0.025^{1/n} \ge 0.9$, that is $-3.6889/n \ge \ln 0.9 = -0.10536$. Dividing by the negative number $-0.10536$ reverses the inequality: $3.6889/n \le 0.10536$, so $n \ge 35.01$, i.e. $n = 36$. Check: at $n = 35$, $L = 0.025^{1/35} = 0.89997 < 0.9$; at $n = 36$, $L = 0.9026 \ge 0.9$.

> **Solution 18.2**
>
> Total: $2 + 0.5 + 1 + 4 + 6 + 1 + 3 = 17.5$ out of 25. The report part is $14.5/20$ and reproducibility $3/5$.
>
> Each point is worth $15/25 = 0.6$ percentage points, so the contribution is $17.5 \cdot 0.6 = 10.5$ of the 15%.
>
> Losses: Introduction 0, Related Work $0.5$ points, Environment 0, Methods 1 point, Results 4 points, Discussion 0, reproducibility 2 points. The largest is Results: $4 \cdot 0.6 = 2.4$ percentage points. Check: the total loss is $7.5$ points $= 4.5$ percentage points, and $15 - 10.5 = 4.5$.

> **Solution 18.3**
>
> HW1 due Oct 30 to the midpoint Nov 6: 7 days. Midpoint Nov 6 to Demo Day Dec 9: Nov 6 to Dec 6 is 30 days, plus 3 more, so 33 days. The proposal (Oct 9) to the final report (Dec 11): Oct 9 to Nov 9 is 31 days, Nov 9 to Dec 9 is 30 days, plus 2, so 63 days. The midpoint is day 28, so the part after it is $63 - 28 = 35$ days, a fraction $35/63 = 5/9 = 55.6\%$. More than half of the schedule remains after the midpoint, but the midpoint is also the point at which the system and its evaluation framework should already exist.

> **Solution 18.4**
>
> Agent: $\hat p = 0.75$, $n = 12$. $z^2 = 3.8415$, $z^2/n = 0.32013$, denominator $1.32013$. Center: $(0.75 + 3.8415/24)/1.32013 = (0.75 + 0.16006)/1.32013 = 0.6893$. Root: $\sqrt{0.75 \cdot 0.25/12 + 3.8415/576} = \sqrt{0.015625 + 0.006669} = \sqrt{0.022294} = 0.14931$. Half-width $= 1.96 \cdot 0.14931/1.32013 = 0.2217$. Interval $[0.468, 0.911]$.
>
> Difference: $\hat p_1 - \hat p_2 = 0.75 - 0.5833 = 0.1667$. $\mathrm{SE} = \sqrt{0.1875/12 + 0.24306/12} = \sqrt{0.015625 + 0.020255} = \sqrt{0.03588} = 0.1894$. $z = 0.1667/0.1894 = 0.88$, two-sided $p = 0.379$. The claim of improvement is not supported: 12 tasks are far too few to separate rates this close.

> **Solution 18.5**
>
> For 0.7 versus 0.5: $V = 0.7 \cdot 0.3 + 0.5 \cdot 0.5 = 0.21 + 0.25 = 0.46$, $\Delta = 0.2$, $\Delta^2 = 0.04$. $(1.96 + 0.8416)^2 = 2.8016^2 = 7.849$. $n \ge 7.849 \cdot 0.46/0.04 = 90.26$, so 91 tasks per system.
>
> For 0.7 versus 0.6: $V = 0.21 + 0.24 = 0.45$, $\Delta^2 = 0.01$, $n \ge 7.849 \cdot 0.45/0.01 = 353.2$, so 354 tasks per system. The gap is half as large, and the required $n$ is about four times larger ($354/91 \approx 3.9$; it is not exactly 4 because $V$ also changed).

> **Solution 18.6**
>
> With $q = 0.5$ and $m = 3$: $E[N] = (1 - 0.125)/0.5 = 1.75$, unresolved probability $q^3 = 0.125$.
>
> For the unresolved probability at most 0.01 we need $0.5^m \le 0.01$, i.e. $m \ge \ln 0.01/\ln 0.5 = (-4.6052)/(-0.6931) = 6.64$, so $m = 7$ (check: $0.5^7 = 0.0078$; $0.5^6 = 0.0156$ is too big). Then $E[N] = (1 - 0.5^7)/0.5 = (1 - 0.0078125)/0.5 = 1.984$, close to the limit of $1/(1 - q) = 2$.

> **Solution 18.7**
>
> The model sees $2{,}000 + 1{,}000 + 120 = 3{,}120$ characters, which is $3{,}120/90{,}000 = 3.47\%$. The marker should report $90{,}000 - 3{,}000 = 87{,}000$ omitted characters. At 4 characters per token the raw output is $22{,}500$ tokens and the truncated version $780$ tokens.

> **Solution 18.8**
>
> Total $16 + 14 + 12 + 8 = 50$ of 70. Contribution: $10\% \cdot 50/70 = 7.14\%$. If the paper were ineligible, the selection and explanation part is 0, so the total is $0 + 14 + 12 + 8 = 34$ and the contribution is $10 \cdot 34/70 = 4.86\%$, a loss of $2.29$ percentage points. (The handout says the paper-selection part earns 0 points; whether staff would adjust the other parts is not stated, so the calculation keeps them.)

> **Solution 18.9**
>
> (a) Not allowed: readings through October 19 are excluded. (b) Allowed if it is a reputable paper with a method and an evaluation and is not discussed by name in a lecture through October 19; later-lecture readings are fine, and it fits the topic "coding agents". (c) Not allowed without staff approval: survey papers do not count. (d) Not allowed without staff approval: blog posts and product announcements do not count. (e) Allowed in principle (arXiv is acceptable) but use discretion: the handout asks for a paper people use and build on, with stars or citations as indicators, so ask a TA if unsure. The lack of public code is not a problem because an extension that needs no code (a hand-traced example, a minimal implementation) is allowed.

> **Solution 18.10**
>
> The answer names no decision visible in the code, gives no alternative and no evidence, and "low risk" is the thing to be justified, not a justification. A grader cannot check it against the saved conversations, which is the stated criterion.
>
> A rewrite (specifics invented for illustration): "In confirm mode the harness runs without approval only calls to the tools read_doc and search_docs (see the tool table in tools.py). Everything that writes a file, deletes, or runs a shell command pauses for approval. We rejected auto-approving the terminal for 'safe-looking' commands because the saved run chat-04 shows the model chaining a harmless listing with a write using a semicolon, which a command-name allow-list would have passed. Auto-approved calls are safe because they cannot change state: the worst case is wasted context. Limit: search results can contain injected text that steers later calls, so the approval gate on writes, not the read policy, is the real protection."

> **Solution 18.11**
>
> Given $p$, the probability that all $n$ independent trials succeed is $p^n$. A value $p$ is rejected at one-tail level $\alpha/2$ if observing "all successes" would have probability below $\alpha/2$ under it, i.e. $p^n < \alpha/2$. The map $p \mapsto p^n$ is strictly increasing on $[0, 1]$ because $n \ge 1$, so $p^n < \alpha/2$ exactly when $p < (\alpha/2)^{1/n}$. The values not rejected are therefore $p \ge (\alpha/2)^{1/n}$, i.e. $[(\alpha/2)^{1/n}, 1]$.
>
> Write $L_n = e^{\ln(\alpha/2)/n}$. Since $\ln(\alpha/2) < 0$, the exponent $\ln(\alpha/2)/n$ is negative and increases toward 0 as $n$ grows, so $L_n$ increases toward $e^0 = 1$. Numerically with $\alpha/2 = 0.025$: $L_1 = 0.025$, $L_5 = 0.478$, $L_{20} = 0.832$, $L_{36} = 0.903$.

> **Solution 18.12**
>
> With independent samples of size $n$ per system, $\mathrm{Var}(\hat p_1 - \hat p_2) = p_1(1-p_1)/n + p_2(1-p_2)/n = V/n$. The test statistic is $T = (\hat p_1 - \hat p_2)/\sqrt{V/n}$, approximately standard normal when the true gap is 0 and approximately normal with unit variance and mean $\mu = \Delta/\sqrt{V/n}$ when the true gap is $\Delta > 0$. The test rejects when $T > z_{\alpha/2}$ (ignoring the negligible opposite tail). Power is $P(T > z_{\alpha/2}) = P(T - \mu > z_{\alpha/2} - \mu) = 1 - \Phi(z_{\alpha/2} - \mu)$, which equals $1 - \beta$ when $z_{\alpha/2} - \mu = -z_\beta$, i.e. $\mu = z_{\alpha/2} + z_\beta$. Substituting $\mu$ and solving, $\Delta\sqrt{n}/\sqrt{V} = z_{\alpha/2} + z_\beta$, so $n = (z_{\alpha/2} + z_\beta)^2 V/\Delta^2$ (rounded up).
>
> If $\Delta$ becomes $\Delta/2$ with $V$ fixed, the denominator becomes $\Delta^2/4$ and $n$ becomes $4n$. Check with Exercise 5 numbers if $V$ were held at 0.45: for $\Delta = 0.2$, $n = 7.849 \cdot 0.45/0.04 = 88.3$; for $\Delta = 0.1$, $n = 353.2$, and $353.2/88.3 = 4.0$.

> **Solution 18.13**
>
> Agent successes: $14 + 10 = 24$. Baseline successes: $14 + 4 = 18$. Total tasks $14 + 10 + 4 + 2 = 30$. Good.
>
> The two systems differ on $b + c = 10 + 4 = 14$ tasks. If there were no true difference, each disagreement would favor the agent with probability 1/2, so $b - c$ has mean 0 and variance $b + c$ (a sum of $b + c$ independent $\pm 1$ steps). Hence $z = (10 - 4)/\sqrt{14} = 6/3.742 = 1.604$, two-sided $p = 0.109$. (An exact sign test gives $p = 0.180$.)
>
> The unpaired test gave $z = 1.73$, $p = 0.083$, so the paired version is slightly *less* favorable here. The paired test discards the 16 tasks on which the systems agree and asks only whether the 14 disagreements lean one way. Pairing gains power when the systems agree on most tasks, because shared difficulty then cancels. Here they disagree on almost half the tasks (14 of 30), so there is little shared difficulty to cancel, and the paired test has no advantage. Neither test supports a claim at the 5% level. The lesson is to decide on the test before looking at the data, and to report the number of tasks and the number of disagreements.

> **Solution 18.14**
>
> Rescued failures: retrieval $0.7 \cdot 10 = 7$, tool arguments $4.9$, loops $2.8$, other $2.1$. New success rates: $(36 + 7)/60 = 0.717$; $(36 + 4.9)/60 = 0.682$; $(36 + 2.8)/60 = 0.647$; $(36 + 2.1)/60 = 0.635$.
>
> Two largest categories: $36 + 7 + 4.9 = 47.9$, so $47.9/60 = 0.798$, just short of 48 (0.80). Three categories (adding loops) give $36 + 14.7 = 50.7$, so $0.845 \ge 0.80$. Three categories are needed. (Even fixing all four gives $36 + 16.8 = 52.8$, i.e. $0.88$, so 70% recovery cannot exceed 88% here.) Because the quantities are expected values, in practice you would also state the uncertainty.

> **Solution 18.15**
>
> Full rerun: $250 \cdot 30 = 7{,}500$ seconds $= 2.08$ hours and $250 \cdot 0.04 = \$10.00$. One task: 30 seconds and \$0.04, which is $1/250 = 0.4\%$ of the full run. The README must therefore guarantee that the single-task path works from a clean checkout with documented keys and a locked environment; that is the one path a grader can afford to run, and the one on which the 5 reproducibility points are decided. It must also say how to run the full evaluation, because the reader (and your reviewers) will want to reproduce the reported numbers; the grader just will not do it.

> **Solution 18.16**
>
> The course standard says that evaluation with baselines and comparisons, and error analysis, is what scores. Results is worth 10 points versus 5 for Methods, and the Results description explicitly includes "baselines or comparisons". A second baseline directly strengthens the 10-point section; an architecture diagram adds clarity to a section that is graded on the architecture, components and design decisions, not on figures, and it can be reused from the demo. Therefore add the baseline, unless the existing diagram is actually confusing the reader.
>
> One point of Methods is worth $0.6$ percentage points of the course and one point of Results is also $0.6$ (each of the 25 final-submission points is worth $15/25 = 0.6$). The *rate of exchange* is the same per point; the difference is that Results has twice as many points at stake and is where a single missing element (no baseline) can cost several points at once.

> **Solution 18.17**
>
> A model statement: "AI-Use Disclosure Statement (proposal). We used a general-purpose chat assistant to brainstorm candidate project topics and to suggest related papers; we read each suggested paper ourselves before citing it, and we discarded suggestions that we could not locate. All text in this proposal was written by the team members. No code has been written at this stage, and no AI tool was used to generate data or analyze results."
>
> At the midway stage the statement must add the code and experiments: the tool used and how it assisted debugging (for example, explaining error messages or suggesting fixes that the team reviewed and tested), and that an assistant labeled 50 evaluation examples, with how those labels were checked (for instance a human spot-check of a sample, with the agreement observed). It remains true that the report text must be written by the team and that the team is responsible for all content. The statement also covers any later change: if no AI was used in some area, saying so is part of the statement.

## 18.11 Summary

The capstone of CS329Z is not a new technique but a test of whether you can connect decisions to evidence. The project carries 40% of the course grade in five graded pieces (proposal 5%, midway report 5%, midpoint demo 5%, final submission 15%, live final demo 10%). Its standard is evaluation rigor: a meaningful set of tasks, baselines, and an analysis of failures. The final submission is 25 points: a 20-point report (Introduction 2, Related Work 1, Environment and Data 1, Methods 5, Results 10, Discussion 1) and 5 reproducibility points, awarded by running one simple instance from your README. Every stage carries an AI-Use Disclosure Statement, and the report is written by you.

The HW1 design memo (20 of 118 points) asks one question per judgment call in the harness, and is graded on whether answers match your code and saved conversations and whether the reasoning holds. The paper video (70 points, 10% of the course) rewards critique and an extension beyond reading more than summary. Peer review (four activities, eight reviews, 20%) is graded on usefulness and adoption.

- A single success is compatible with a low true rate: all $n$ successes give a 95% lower bound of $0.025^{1/n}$, which needs 36 tasks to reach 90%.
- Compare systems through the difference of rates, not by whether intervals overlap; the number of tasks per system needed grows as $(z_{\alpha/2} + z_\beta)^2 V/\Delta^2$.
- A memo answer states the decision, the alternatives, the evidence and the limit, in roughly 100 words each.
- Make the one-task quick-start work from a clean checkout: it is what is actually graded for reproducibility.
- The video should spend most of its time on critique and your own extension; the summary is short.
- Dates and weights here are Fall 2026 values and may change; follow the current course pages.

## Sources

Course materials used (CS329Z, Engineering AI Agents, Stanford, Fall 2026; course site https://cs329z.stanford.edu/):

- Course Project page (project scope, teams and mentors, ICLR format, AI-Use Disclosure Statement, code submission, milestones, final report rubric, reproducibility): https://cs329z.stanford.edu/project.html
- Logistics page (honor code and AI tools, coursework, grading weights, peer-review activities): https://cs329z.stanford.edu/logistics.html
- Course home page (schedule entry for the final demo session and the deadlines table): https://cs329z.stanford.edu/
- Student Paper Videos page: https://cs329z.stanford.edu/paper-videos.html
- Paper Video assignment handout, "CS329Z Paper Video: Presenting an Agent Paper" (rubric, eligibility, submission, checklist).
- Assignment 1 handout, "Building an Agent Harness": the Decisions section, Problem 17 (design memo), and the submission and scoring section.
- Lecture 1 slides (class activities and peer-review clarification), used for the review-grading description.
- Assignment 2 handout, "Building an Evaluation Task", peer review section, used only to note the stated three-task review count.

Exercises 1, 2, 3, 8 and 9 apply rules from the sources above to original numbers; Exercises 4 to 7 and 10 to 17 are original. The statistical material in Section 18.3 (Wilson interval, the all-success lower bound, the two-proportion test and the sample-size formula) is standard and is *supplementary to the course*: it is author-created to make the project's evaluation requirement quantitative. Any reference text on binomial proportions covers it; for example, Brown, Cai and DasGupta, "Interval Estimation for a Binomial Proportion", Statistical Science 16(2), 2001.
