## 17.1 The assistant that waits to be asked

Open any chat assistant and notice what has to happen before it does anything: you must type. You must know that you need help, know what to ask, and spell out the context it cannot see. A deadline you forgot, a message that needs a reply, a spreadsheet you have been fixing by hand for twenty minutes: the assistant can help with none of these until you notice them yourself and turn them into a prompt. The intelligence is available, but the *initiative* is entirely yours.

A **proactive agent** removes that bottleneck. It watches what you do, builds a running picture of who you are and what you are trying to get done, guesses what you will need next, and decides whether and when to speak up. The last verb is where the engineering difficulty hides. An agent that helps at the wrong moment, with the wrong content, or with information it should never have used is worse than an agent that never helps at all.

The CS329Z lecture on proactive agents (Diyi Yang, the final lecture of the course) frames the topic as a four-step loop: *perceive*, *model*, *predict*, *act*. This chapter follows that loop, and it adds the machinery the slides only point at. Four questions organise it:

- Why are proactive agents becoming practical now, and what separates them from reactive ones?
- What does the always-on perception loop physically consist of (events, timers, memory, permissions)?
- How can an agent learn a *model of the user* from raw computer use (General User Models), and how can it predict the user's next action?
- Given a prediction with some confidence, when should the agent interrupt, and how do we measure whether that decision was good?

The learning objective printed on the lecture's opening slide is exactly the last question: *explain how a proactive agent uses context to decide when to help, and evaluate that decision*. We will make that sentence precise with a small piece of decision theory, the expected-utility threshold of Section 17.6, and then spend Section 17.7 on how decisions of this kind are scored.

> **A note on sources.** The lecture is a slide deck. Many slides are diagrams or screenshots whose content did not survive text extraction, so this chapter reports only what the text of the slides and the course schedule support. Where we add mathematics, worked numbers or interpretation beyond the slides, the text says "Beyond the course" or "author illustration". All example numbers in worked examples and exercises are invented for teaching unless they are explicitly attributed to the lecture.

## 17.2 Reactive versus proactive, and why now

### Two kinds of assistant

The lecture contrasts the two designs in three lines each. A **reactive agent** waits for an explicit instruction, needs the user to specify everything, and has only a limited model of the user. A **proactive agent** anticipates what you need and acts before you ask, fills in unstated goals, contexts and preferences, and keeps an evolving model of you.

Think of a restaurant. A reactive waiter stands by the kitchen door until you wave. A proactive waiter notices your glass is empty, remembers you asked for no onions last time, and also knows when *not* to approach because you are deep in an argument with your friend. The analogy is useful for the last point: good proactivity is as much about restraint as about action. It breaks down in one important way. A waiter is observed by everyone in the restaurant and has no access to your messages, your bank statements or your calendar. A software agent that watches your screen sees all of it, which is why Section 17.8 devotes real attention to privacy.

The lecture lists three benefits: higher productivity (it cites Chen et al., 2025), lower prompting burden, and asynchronous work, where the agent does something while you are away (it cites ChatGPT Pulse from OpenAI, 2025). The deck also cites Lu et al. (2024) for a comparison between reactive and proactive agents; the content of that slide is a figure we cannot read, so we make no claim about its numbers.

### Why now

The deck gives five reasons that proactive agents are becoming practical:

1. Models are getting better at understanding user intent.
2. Long-horizon tasks become possible.
3. Running a model in the background gets cheaper.
4. Agents can reach email, calendar and files through tools and MCP servers (Chapter 4).
5. Memory carries context across sessions (Chapter 7).

Notice that every item is something earlier chapters built. Intent understanding is the language-model capability of Chapter 2. Long-horizon execution is the loop of Chapter 1 and the harness of Chapter 16. Tool access is Chapter 4. Memory is Chapter 7. A proactive agent is not a new kind of model; it is the same compound system plugged into a different *trigger*: instead of a human message starting each run, an event or a clock does.

The third reason is a matter of arithmetic, and it deserves a number, because it decides which designs are even possible. We return to it in Worked Example 17.8 in Section 17.7, where we price an always-on observer.

The same slide lists the products the lecture names as examples of personal and proactive agents, in the order shown:

| Date (2026) | Agent | Maker |
|---|---|---|
| Jan | OpenClaw | open source |
| Feb | Computer | Perplexity |
| May | Gemini Spark | Google |
| Jun | Siri AI | Apple |
| Aug | Grok Bot | xAI |
| Sep | Muse | Meta |
| Sep | dots | OpenAI |
| Oct | Claude Duet | Anthropic |

The table is the lecture's list as it appears on the slide; we have not verified or described any of these products beyond their names and the stated month.

### A short history: this problem is old

The deck places proactive agents in a lineage that starts decades before language models. Reading it as a history of one idea is helpful: *to act well on someone's behalf, build a model of them and decide under uncertainty.*

| Decade | Idea | What it contributed |
|---|---|---|
| 1970s | User models (Finin's GUMS, 1979) | Systems keep an explicit model of the user. The deck pairs this with the Good Regulator theorem. |
| 1980s | GOMS and KLM (Card, Moran and Newell, 1983) | Model how an *expert* reaches a goal through goals, operators, methods and selection rules, and the keystroke-level timing of the steps. |
| 1990s | Interface agents (Maes and Kozierok, 1993) | Learn from past user actions and use *confidence* to decide when to suggest or act. |
| 1990s | Mixed-initiative systems (Horvitz, 1999) | Principles for combining the user's and the agent's initiative, built on the probability that the user has a goal. |

The **Good Regulator theorem** (Conant and Ashby, 1970), as the deck states it, says that any system that regulates another must contain a model of it. Read for our purposes: an agent that is supposed to steer a part of your life well must carry some model of you. A reactive agent has only the thin model implicit in your latest prompt; a proactive agent keeps a standing one. The theorem, read informally, says a model is *necessary*. (The formal result of Conant and Ashby has precise hypotheses about what counts as a good, simple regulator in a cybernetic setting; the deck's one-sentence version is a slogan, and we use it only as motivation, not as a theorem about LLM agents.) It does not tell us how to learn one, how accurate it must be, or whether the user consents to it being built. Those are the topics of the rest of the chapter. (The deck states the theorem in one sentence; we do not prove it here.)

Horvitz's twelve principles (Section 17.6) are the direct ancestor of the decision rule at the centre of this chapter. Maes and Kozierok's idea, learn from the user's past actions and use confidence to decide between *suggesting* and *acting*, is the ancestor of the confidence-thresholded interruption of Section 17.6.

## 17.3 Perceive: the always-on loop

### The four steps

The deck's central diagram has four verbs.

| Step | What the agent does |
|---|---|
| Perceive | Observe the user: interactions and everyday computer use. |
| Model | Infer latent structure: preferences, knowledge, goals, habits. |
| Predict | Anticipate what the user will do and need next. |
| Act | Decide whether, when and how to help. |

"Latent" means *not directly observed*. You never see "this user prefers short emails"; you see a hundred emails the user wrote, and the preference is a hidden variable that explains them. The model step turns observations into beliefs about such variables. Prediction uses the beliefs to forecast the future, and action turns the forecast into a decision with a cost.

The figure shows the loop with the components of the next subsection attached to each step. Look for the arrow that closes the loop from *act* back to *perceive*: the user's reaction to a suggestion is itself a new observation, and it updates the model.

<!-- visual:f17-1 -->

### The components

The lecture lists the key components of a proactive agent. We give each one a job description:

| Component | Role |
|---|---|
| Trigger | Events or a schedule wake the agent. |
| Environment | Continuous perception: screen, apps, calendar. |
| Memory | The user model across sessions: preferences, goals, habits. |
| Planning and reasoning | Predicts the next suggestion and drafts the help. |
| Interrupt gate | Decides whether and when to speak up. |
| LLM core | The language model that reasons over all of the above. |
| Tools | Retrieval, coding or computer use in the user's apps. |
| Agent actions | Often self-initiated: suggestions, notifications, daily briefs. |
| Feedback | Accepted and rejected suggestions update memory. |

Two of these have no counterpart in a reactive agent. The **trigger** exists because nobody typed a message; something else must start a run. The **interrupt gate** exists because the agent, not the user, chooses the moment. The gate is the subject of Section 17.6, and it is the component the lecture calls the hard part.

### Three always-on designs

The lecture compares three concrete designs side by side: OpenClaw, an Anthropic always-on agent design (Anthropic 2026, "building always-on agents"), and a General User Model system. In the lecture's table:

| | OpenClaw | Anthropic design | General User Model |
|---|---|---|---|
| Wakes on | messages and scheduled automations | events and timers | what the user does on screen |
| Remembers in | Markdown files | memory files | propositions about the user, with confidence |
| Acts through | skills, MCP servers | tools, within permissions | suggestions |

The Anthropic slide summarises its loop as five parts: an event inbox, timers, memory, permissions and an outbox. Here is that loop as pseudo-code. The code is our illustration of the five parts, not code from the lecture.

```
loop forever:
    wait until the inbox has an event OR a timer fires
    event = next item from inbox (message, calendar change, file edit, timer tick)
    context = read memory files relevant to event
    plan = LLM(context, event)                  # brief run: minutes or less
    for each action in plan:
        if action is allowed by permissions:
            perform it (tool call) or put a message in the outbox
        else:
            put a request for approval in the outbox
    write what was learned back to memory
```

The slide titled "How these components fit together" says the essential thing about the shape: *always on, but each run is brief; the cycle never stops.* There is no single long conversation. The agent is a sequence of short episodes joined by memory. This is why the memory chapter matters so much here: everything the agent knows between runs lives in files or a store.

### OpenClaw as a reference design

The lecture presents OpenClaw, an open-source proactive personal agent (the course schedule credits Steinberger), through two diagrams. The first is a deployment: your phone runs a chat app (Telegram, WhatsApp or iMessage); messages travel to an **OpenClaw Gateway** on a machine at home (the slide shows a Mac mini) which is always on, reads files and controls apps; the gateway sends chat requests to a cloud model API that runs the model and is paid per use, returning a token stream. So the model runs in the cloud, while the *agent* (its inbox, memory, permissions and tools) lives on hardware the user owns.

The second diagram describes an agent as a bundle of four things plus a scheduler:

- **Instructions**: what the job is and where it stops.
- **Skills**: the steps to follow each time.
- **Plugins and MCP**: tools and services, shared across agents.
- **Automations**: runs without being asked, for example on a schedule.

Compare this with the harness you built in Homework 1: instructions are the system prompt, skills are saved procedures, plugins are the tool registry, and *automations* are the new part. An automation is a trigger bound to a task, which is exactly the "wake without a human message" capability of the loop above.

> **Key idea: what makes an agent proactive**
>
> A proactive agent is an ordinary tool-using agent with three additions: a trigger that wakes it without a user message, a standing model of the user in memory, and an interrupt gate that decides whether a prediction is worth the user's attention. The rest of the chapter is about the last two.

## 17.4 Model: General User Models

### The real problem

An always-on agent that sees your screen has a flood of raw material: screenshots, window titles, keystrokes, messages. Raw observations are the wrong thing to store and the wrong thing to reason over. A week of screenshots is huge, mostly irrelevant, and contains sensitive pixels. What the agent needs is a compact, *editable*, human-readable summary of what is true about you that is also quantified by how sure the agent is.

The lecture's answer is the **General User Model (GUM)**, from Shaikh, Sapkota, Rizvi, Horvitz, Park, Yang and Bernstein, "Creating General User Models from Computer Use" (UIST 2025; the deck notes a Best Paper Honorable Mention). In the lecture's phrase, the user model turns observations into **propositions about the user, with confidence**.

### The pipeline

The slides run one example through the pipeline. On the screen the agent sees a message: someone asks where the talk slides are. A bank statement is also visible. The agent forms propositions such as *procrastinated on slides for the talk*, *works with a collaborator on GUMs*, *likes making funny slide decks*, *excited about speaking at a conference*. Each proposition carries a number; the lecture shows a confidence scale running through 0.6, 0.8 and 1.0.

The caption on the pipeline slide says that each step in GUM is *parameterized by LLMs*, meaning each step is a language-model call, not a hand-written rule. The steps are:

| Step | What it does | Example from the lecture |
|---|---|---|
| Observe and audit | Transcribe screenshots in detail, and assess privacy via contextual integrity. | The bank statement appears on screen; the audit decides what may be used. |
| Propose | Propose new propositions about the user. | A new belief about procrastination appears. |
| Retrieve | Fetch similar propositions already in the model. | Existing propositions about the talk and the collaborator are found. |
| Revise | Skip, merge or update propositions. | Duplicates are merged; confidence moves. |

Notice the order. *Audit comes first.* The model is built from observations only after a privacy check, and the lecture names the standard it uses for that check: **contextual integrity**, the idea that an information flow is appropriate when it fits the norms of the context in which it arose. We return to it in Section 17.8.

*Retrieve* before *revise* is what stops the model from becoming a pile of near-duplicates. Without retrieval, "likes funny slides" would be proposed afresh every time a slide deck appeared. With it, the new observation is compared with what is already believed, and the system decides whether to ignore it, merge it, or update the belief.

<!-- visual:f17-2 -->

### What "confidence" can mean

The slides attach a confidence to each proposition but do not give the update rule. A principled reading, which is our own, is Bayesian. Let $H$ be a proposition ("the user is behind on the slides") and let the current confidence be $c = P(H)$. A new observation $O$ arrives. Bayes' rule in odds form says

$$
\frac{P(H \mid O)}{P(\neg H \mid O)} \;=\; \frac{P(O \mid H)}{P(O \mid \neg H)} \cdot \frac{P(H)}{P(\neg H)} .
$$

Here $P(H \mid O)$ is the confidence after seeing $O$, $\neg H$ means "H is false", and the fraction $\Lambda = P(O \mid H)/P(O \mid \neg H)$ is the **likelihood ratio**: how many times more likely the observation is when $H$ is true than when it is false. In words: posterior odds equal likelihood ratio times prior odds. Odds are $c/(1-c)$. To turn odds $\omega$ back into a confidence use $c = \omega/(1+\omega)$.

Why is this the right rule? It follows from two applications of the definition of conditional probability. We have $P(H \mid O) = P(O \mid H)P(H)/P(O)$ and $P(\neg H \mid O) = P(O \mid \neg H)P(\neg H)/P(O)$. Dividing the first by the second cancels the unknown $P(O)$, which is the whole point of working with odds. ∎

> **Worked example 17.1: one proposition, two observations**
>
> Beyond the course. Suppose the model holds the proposition $H$: "the user is behind on the talk slides" with confidence $c = 0.6$. The prior odds are $0.6/0.4 = 1.5$.
>
> Observation 1: the user opens the slide deck and then immediately switches to a chat window, three times in ten minutes. Suppose a calibrated judge estimates this behaviour is 3 times as likely if the user is behind: $\Lambda_1 = 3$. Posterior odds $= 3 \times 1.5 = 4.5$, so the confidence is $4.5/5.5 = 0.8182$.
>
> Observation 2: the user then types in the deck steadily for half an hour. This is one third as likely if the user is behind: $\Lambda_2 = 1/3$. Posterior odds $= (1/3) \times 4.5 = 1.5$, so the confidence returns to $1.5/2.5 = 0.6$.
>
> Sanity check: $\Lambda_1 \Lambda_2 = 1$, so the two observations cancel exactly and the confidence must return to its starting value, as it does. Treating the two observations as independent given $H$ is an assumption; real screen events are strongly correlated.

The example shows two properties that any confidence update should have: evidence for a belief raises it, evidence against lowers it, and opposite evidence of equal strength cancels. It also shows why *confidence* is not a decoration: the next section uses it as the number that gates action.

### Propositions versus raw logs, and limits

Why represent beliefs as natural-language propositions rather than, say, an embedding vector? Three reasons follow from the design: propositions are readable by the user, so they can be audited and corrected; they can be retrieved and merged by an LLM using ordinary language; and they are easy to delete, which matters for privacy. The cost is that a sentence is a lossy and sometimes wrong compression, and the confidence attached to it is only as good as the LLM that produced it. A GUM that says 0.8 is useful only if, among beliefs it labels 0.8, about four in five turn out to be true. That property is called **calibration**, and Exercise 16 tests it on a toy data set.

### GUMBO: an assistant on top of a GUM

The lecture's demonstration of the idea is GUMBO, a *proactive and private assistant built on top of a GUM*. In the running example the GUM believes the user procrastinated on the talk slides; GUMBO then drafts a message to the student collaborator saying that if the user sends it, the collaborator will finish the slides. Its decision of *whether to show such a suggestion now* is the topic of Section 17.6. We first need the other predictive ingredient, forecasting actions directly.

## 17.5 Predict: next action prediction

### The real problem

A user model says what is *true* about you: you procrastinate, you work with a given collaborator. It does not by itself say what you will *do in the next minute*. To help before being asked, the agent has to forecast. The lecture's second paper, Shaikh et al., "Learning Next Action Predictors from Human-Computer Interaction" (COLM 2026; the schedule lists it as an arXiv paper), formulates the forecasting task directly on interaction data and calls it **Next Action Prediction (NAP)**.

### Definition and notation

NAP works on an **event sequence**

$$
\mathcal{E} = (e_1, e_2, \ldots, e_T),
$$

an ordered sequence in which $e_i$ is the $i$-th recorded event of human-computer interaction (a click, a keystroke burst, a window change; the pipeline that produces events is described below) and $T$ is the total number of events. The lecture's formulation is

$$
\mathcal{E}_{t+1:t+h} \;\sim\; \pi_\theta\!\left(\,\cdot \mid \mathcal{E}_{t-k:t}\right).
$$

Every symbol in turn:

- $\mathcal{E}_{a:b}$ means the events $e_a, e_{a+1}, \ldots, e_b$, a contiguous slice of the sequence.
- $\mathcal{E}_{t-k:t}$ is the **context**: the most recent events up to time $t$, reaching back $k$ steps. The slide calls $k$ the past context window size.
- $\mathcal{E}_{t+1:t+h}$ is the **target**: the next $h$ events. The slide calls $h$ the future context window size.
- $\pi_\theta$ is the policy: a vision-language model (VLM, because the events include screenshots) with parameters $\theta$.
- The tilde means "is drawn from": the model defines a *probability distribution* over possible futures, and a prediction is a sample from it (or the most likely sample).

Because it is a distribution over events, the same model can be used in two ways: to *sample* a likely next action, or to *score* how surprised it is by what the user actually did.

Why call this learning from "human-computer interaction" rather than labelled data? Because no human labelling is required beyond turning raw recordings into events. The training pair $(\mathcal{E}_{t-k:t}, \mathcal{E}_{t+1:t+h})$ is cut out of a recording you already have. The future always arrives. The lecture puts it as: *you get reward by just watching and waiting.*

### How many training examples does a recording hold?

A tidy fact about the formulation is that one recording of $T$ events yields many $(\text{context}, \text{target})$ pairs, one per position $t$, as long as the slices stay inside the recording. For the context to have $k+1$ events we need $t - k \ge 1$, that is $t \ge k+1$. For the target to fit we need $t + h \le T$, that is $t \le T - h$. So $t$ ranges over the integers from $k+1$ to $T-h$, and their count is

$$
N_{\text{pairs}} = (T - h) - (k + 1) + 1 = T - h - k .
$$

Sanity check on a tiny case: $T = 10$, $k = 2$, $h = 1$. The context has 3 events and the target 1. Allowed $t$ are $3, 4, \ldots, 9$, which is 7 values, and $T - h - k = 10 - 1 - 2 = 7$. ✓.

<!-- visual:f17-3 -->

> **Worked example 17.2: counting training windows**
>
> A recording has $T = 1000$ events. We use $k = 19$ (so each context holds $k + 1 = 20$ events) and $h = 5$. Allowed positions: $t = 20, 21, \ldots, 995$. Count: $995 - 20 + 1 = 976 = 1000 - 5 - 19$.
>
> If each event is one annotated action and a user generates about 200 annotated actions per hour (the rate implied by the lecture's data set, computed below), then 1000 events is about 5 hours of use and the window above yields 976 overlapping training pairs from 5 hours of work. They overlap heavily (consecutive pairs share 19 of their 20 context events), so they are far from 976 independent examples. That is a statistical caveat the lecture does not discuss, but it matters when you estimate how much data a single user contributes.

### Where the events come from: NAPsack

Raw screen recordings are not events. The lecture's **NAPsack** step labels interaction data at scale. The data set it reports is 1800 hours of screen use, 1.9 million screenshots and 360 thousand annotated actions. A few ratios put those totals in human terms:

$$
\frac{1.9 \times 10^{6}}{1800} \approx 1056 \text{ screenshots per hour} \approx 1 \text{ every } 3.4 \text{ s},\qquad
\frac{360{,}000}{1800} = 200 \text{ actions per hour},\qquad
\frac{1.9 \times 10^{6}}{3.6 \times 10^{5}} \approx 5.3 \text{ screenshots per action}.
$$

The sampling interval is $3600 / 1056 \approx 3.41$ seconds. The pipeline therefore stores a screenshot every few seconds and compresses about five of them into each annotated action. The annotation of an action is itself a VLM description of what changed on screen. We have no more detail than this on the slide, so we cannot say how accurate the annotation is.

### LongNAP: retrieving from the long past

A context window of the last $k$ events cannot capture a habit that shows up every Monday. **LongNAP** (long-context NAP) addresses that by letting the model look back over the user's whole history. The lecture's equations describe four stages:

$$
\begin{aligned}
z_{\text{retrieve}} &\sim p_\theta(\cdot \mid \mathcal{E}_{t-k:t}) \\
D &= \mathcal{R}(z_{\text{retrieve}}) \\
z_{\text{predict}} &\sim p_\theta(\cdot \mid \mathcal{E}_{t-k:t},\, z_{\text{retrieve}},\, D) \\
\mathcal{E}_{t+1:t+h} &\sim \pi_\theta(\cdot \mid \mathcal{E}_{t-k:t},\, D,\, z_{\text{predict}}) .
\end{aligned}
$$

Reading from top to bottom:

1. The model reads the recent context and *writes a retrieval query* $z_{\text{retrieve}}$, a piece of text describing which past episodes would be relevant.
2. A retrieval operator $\mathcal{R}$ turns the query into a set of past episodes $D$. The slide writes it as a deterministic function of $z_{\text{retrieve}}$ (no $\sim$), and we read it as a lookup over the user's history rather than a sample from the model; the slide does not say how it is implemented.
3. The model reads the context *and* $D$ and writes an explicit reasoning step $z_{\text{predict}}$, for example "this user habitually finishes surveys in order".
4. The policy $\pi_\theta$ produces the predicted future events given the context, the retrieved episodes and the reasoning.

The $z$ variables are *latent text*: intermediate reasoning that is sampled rather than observed. To get the probability the model assigns to a particular future, one must sum over the possible $z$ values, which is what Exercise 18 asks you to do on a toy case. The slides do not say how the model is trained beyond the sentence quoted above; our reading is that the true future event serves as the reward signal and no human feedback is needed, but the extractable text does not specify the reward function.

The lecture reports two results. First, LongNAP outperforms baselines by 39.4% (the metric and baselines are in a figure we cannot read, so we quote the headline only). Second, *some users are more predictable than others*. A further slide shows that LongNAP is likely to retrieve over a substantial part of its past context to predict what a user will do next, and gives two paraphrased model explanations: one user's actions suggest a habitual pattern of completing surveys and managing a webmail inbox, and another user systematically goes through an interactive map and then the detail photos of house listings.

### Why habit makes prediction easier

The remark "more predictable for habitual users" can be made quantitative with **entropy**, the average surprise of a distribution. If the next action takes value $a$ with probability $p_a$, its entropy in bits is

$$
H = -\sum_a p_a \log_2 p_a .
$$

A distribution concentrated on one action has low entropy; a uniform one has the highest. Entropy matters because it limits how well *any* predictor can do: if the user's next action is genuinely drawn from $p$, the best possible top-1 accuracy is $\max_a p_a$, no matter how large the model. Here is a worked comparison.

> **Worked example 17.3: a habitual user and an erratic user**
>
> Beyond the course. In a given situation (say, just after opening a mail client), suppose user A chooses among three next actions with probabilities $(0.8, 0.1, 0.1)$ and user B chooses uniformly among the same three, $(1/3, 1/3, 1/3)$.
>
> Entropy of A: $-(0.8 \log_2 0.8 + 2 \cdot 0.1 \log_2 0.1)$. Using $\log_2 0.8 = -0.3219$ and $\log_2 0.1 = -3.3219$, this is $0.8 \times 0.3219 + 0.2 \times 3.3219 = 0.2575 + 0.6644 = 0.9219$ bits.
>
> Entropy of B: $\log_2 3 = 1.5850$ bits.
>
> The best possible top-1 accuracy is $0.8$ for A and $1/3 \approx 0.333$ for B. The habitual user is more than twice as predictable, even though the *model* is identical.
>
> Sanity check on the bound: the entropy of A is lower than that of B, and its best accuracy is higher, as the story requires. If a model measured 0.5 top-1 accuracy on user B, that would exceed the 0.333 ceiling for a uniform user, so it would tell us B's actions are not uniform after all.

One more caution. These ceilings concern a *fixed* situation. In practice the model sees a rich context, which splits one situation into many narrower ones, and the conditional entropy given the context is, on average, never higher and usually lower than the entropy without it. That is the real reason a long retrieved history helps: it sharpens the conditional distribution.

## 17.6 Act: when to help

### Why timing is the hard part

Suppose the agent has a good belief that the user needs help. There are still three decisions: *whether* to speak, *when*, and *how*. The lecture's summary slide puts the lesson in six words: timing is the hard part. A correct suggestion at the wrong time (during a presentation, mid-sentence, thirty seconds after the user solved the problem) is a failure, and repeated failures teach the user to switch the agent off.

### Horvitz's principles of mixed initiative

The lecture's historical anchor is Horvitz (1999), *Principles of Mixed-Initiative User Interfaces*. A **mixed-initiative** system is one where the user and the agent can each take the initiative, and the system decides how to share it. The slide's key quantity is

$$
p = p(G \mid E),
$$

where $G$ is the event "the user has a particular goal" and $E$ is the evidence the system has observed. The agent's decision to act is built on $p$: *the goal is real, given the evidence*. The slide lists twelve principles, which we reproduce in the lecture's wording with a one-line gloss.

| No. | Principle | Gloss |
|---|---|---|
| 1 | Value-added automation | Only automate where it adds value. |
| 2 | Uncertainty about user goals | Keep and reason about the uncertainty explicitly. |
| 3 | User's attention and timing | Consider when the user can be interrupted. |
| 4 | Costs, benefits, uncertainty to ideal action | Choose the action by weighing costs, benefits and uncertainty together. |
| 5 | Dialog to resolve key uncertainties | Ask when a question would settle what matters. |
| 6 | Direct invocation and termination | The user can always start or stop the agent. |
| 7 | Minimize cost of poor guesses | Make wrong guesses cheap to undo or ignore. |
| 8 | Scope precision to uncertainty | Do less when you are less sure. |
| 9 | Refine results together | Let user and agent iterate. |
| 10 | Socially appropriate behavior | Respect norms about interruptions and information. |
| 11 | Memory of recent interactions | Remember what just happened. |
| 12 | Learn by observing | Improve from watching the user. |

The gloss column is ours. Principles 2, 4, 5, 7 and 8 together are decision theory in plain words: have a probability, weigh costs against benefits, and when uncertainty is high either ask or do something small. The next subsection turns principle 4 into one inequality.

### The GUMBO trigger: expected utility of interrupting

GUMBO uses the following trigger rule. Interrupt when the expected utility of interrupting exceeds the expected utility of not interrupting:

$$
\mathbb{E}[U_{\text{interrupt}}] > \mathbb{E}[U_{\neg\text{interrupt}}] .
$$

The two sides are, in the lecture's notation (with $P_\tau$ written as $P$ for brevity),

$$
\begin{aligned}
\mathbb{E}[U_{\text{interrupt}}] &= P \cdot B + (1 - P)\cdot(-C_{FP}) \\
\mathbb{E}[U_{\neg\text{interrupt}}] &= P \cdot (-C_{FN}) + (1 - P)\cdot 0 .
\end{aligned}
$$

The symbols:

- $P$ is the *confidence that the suggestion is useful*, a probability between 0 and 1.
- $B$ is the *benefit* of completing a useful suggestion, in whatever units we choose for utility (minutes saved, say).
- $C_{FP}$ is the *cost of a false positive*: an unhelpful suggestion that interrupted the user.
- $C_{FN}$ is the *cost of a false negative*: a helpful suggestion that the agent withheld.

Each line is an expectation over two cases. If the agent interrupts, the suggestion is useful with probability $P$ (gain $B$) and not useful with probability $1-P$ (lose $C_{FP}$). If the agent stays quiet and the suggestion would have been useful (probability $P$), it loses $C_{FN}$; if it would not have been useful, nothing happens, so the payoff is 0.

### Deriving the threshold

The rule looks like it needs a table of numbers, but it reduces to a single threshold on $P$. Start from the inequality and substitute:

$$
P B - (1-P) C_{FP} \;>\; -P\, C_{FN}.
$$

Expand $(1-P)C_{FP} = C_{FP} - P\,C_{FP}$ and move every term containing $P$ to the left and the rest to the right:

$$
P B + P\, C_{FP} + P\, C_{FN} \;>\; C_{FP}.
$$

Factor $P$ out:

$$
P\,(B + C_{FP} + C_{FN}) \;>\; C_{FP}.
$$

Because $B + C_{FP} + C_{FN} > 0$ whenever $B > 0$ and the costs are non-negative, we may divide both sides by it without reversing the inequality:

$$
\boxed{\,P \;>\; p^{\ast} \;=\; \frac{C_{FP}}{B + C_{FP} + C_{FN}}\,}
$$

The agent should interrupt exactly when its confidence $P$ exceeds the threshold $p^\ast$. At $P = p^\ast$ the two expected utilities are equal, so the agent is indifferent.

Read the formula as a story. The numerator is the price of a wrong interruption. The denominator is the *total stake*: what you gain by being right to interrupt, plus what you lose by being wrong to interrupt, plus what you lose by being wrong to stay silent. The threshold is the fraction of that stake that rides on the false-positive side. If interruptions are cheap (small $C_{FP}$), $p^\ast$ is small and the agent speaks readily. If missing a helpful moment is very costly, $C_{FN}$ in the denominator grows, $p^\ast$ falls, and again the agent speaks readily. If interruptions are expensive, $p^\ast$ rises towards 1.

Three properties follow immediately, and Exercises 5 and 6 ask you to prove them: $0 < p^\ast < 1$ when $C_{FP} > 0$ and $B > 0$; $p^\ast$ is increasing in $C_{FP}$ and decreasing in $B$ and in $C_{FN}$; and $p^\ast$ does not change when $B$, $C_{FP}$ and $C_{FN}$ are all multiplied by the same positive constant. The last property says only the *ratios* of the three costs matter, not the unit in which utility is measured.

<!-- visual:f17-4 -->

The figure draws the two expected utilities as functions of $P$. Both are straight lines in $P$ (each expression is linear in $P$). The line for interrupting starts at $-C_{FP}$ when $P=0$ and rises to $B$ at $P = 1$. The line for staying quiet starts at $0$ and falls to $-C_{FN}$. They cross at $p^\ast$. Notice that the rule is not "interrupt when it is more likely than not that the suggestion is useful": the crossing point is at $0.5$ only when $C_{FP} = B + C_{FN}$.

> **Worked example 17.4: one threshold, two moods**
>
> Beyond the course (the formula is the lecture's; the numbers are ours). Take $B = 1$, $C_{FP} = 0.5$, $C_{FN} = 0.25$, in units of "minutes of the user's time". Then
>
> $p^\ast = \frac{0.5}{1 + 0.5 + 0.25} = \frac{0.5}{1.75} = \frac{2}{7} \approx 0.2857$.
>
> At $P = 0.4$: $\mathbb{E}[U_{\text{interrupt}}] = 0.4 \cdot 1 - 0.6 \cdot 0.5 = 0.1$ and $\mathbb{E}[U_{\neg\text{interrupt}}] = -0.4 \cdot 0.25 = -0.1$. Interrupting wins by $0.2$. ✓ since $0.4 > 2/7$.
>
> At $P = 0.2$: $\mathbb{E}[U_{\text{interrupt}}] = 0.2 - 0.8 \cdot 0.5 = -0.2$ and $\mathbb{E}[U_{\neg\text{interrupt}}] = -0.2 \cdot 0.25 = -0.05$. Staying quiet wins. ✓ since $0.2 < 2/7$.
>
> At $P = 2/7$: $\mathbb{E}[U_{\text{interrupt}}] = 2/7 - (5/7)(1/2) = 2/7 - 5/14 = -1/14$ and $\mathbb{E}[U_{\neg\text{interrupt}}] = -(2/7)(1/4) = -1/14$. They are equal, confirming the threshold.
>
> Now the user enters a "do not disturb" mood, so a wrong interruption costs six times as much: $C_{FP} = 3$. Then $p^\ast = 3/(1 + 3 + 0.25) = 3/4.25 = 0.7059$. The *same* belief $P = 0.4$ now means stay quiet.

An interactive version follows. Move the four sliders and watch the lines, the crossing point and the decision.

<!-- visual:i17-1 -->

### Where does $P$ come from?

The rule takes $P$ as given. In GUMBO the confidence comes from the GUM: its propositions carry confidence values. In Horvitz's version, it is the posterior $p(G \mid E)$ of the user goal. The next example connects the two and shows that the decision depends on *both* the belief and the cost context.

> **Worked example 17.5: from evidence to decision**
>
> Beyond the course. The agent's prior that the user wants a meeting summary right now is $P(G) = 0.2$, so prior odds are $0.25$. The user has just closed a video call. Suppose closing a call is 3.5 times as likely when a summary is wanted as when it is not: $\Lambda = 0.7/0.2 = 3.5$. Posterior odds $= 0.25 \times 3.5 = 0.875$, so
>
> $P(G \mid E) = \frac{0.875}{1.875} = 0.4667 = \frac{7}{15}$.
>
> Using the thresholds from Worked Example 17.4: with $p^\ast = 0.2857$ the agent offers the summary, since $0.4667 > 0.2857$. With the "do not disturb" threshold $p^\ast = 0.7059$ it stays quiet.
>
> A second piece of evidence arrives: the user opens the notes document. Suppose it has likelihood ratio $3$. Odds become $0.875 \times 3 = 2.625$ and $P = 2.625/3.625 = 0.7241$. This now exceeds $0.7059$, so even the do-not-disturb threshold is crossed. Two weak signals together can justify an interruption that neither would justify alone. (This calculation assumes the two observations are conditionally independent given the goal, which real signals rarely are exactly; correlated evidence must not be multiplied twice.)

### Three actions: stay quiet, ask, or act

The two-way rule treats a suggestion as a single event. Horvitz's principles add a third choice: *ask a question* (principle 5) or *scope the action to the uncertainty* (principle 8). The following illustration is ours; it extends the two-way rule to three options and shows how the regions on the $P$-axis arise.

Let the options be *stay quiet*, *ask* (a small dialog that costs the user $d$ in attention) and *act* (do the thing autonomously, and if the goal was not real, pay a larger undo cost $C_{act}$). With benefit $B$ for a correct help and $C_{FN}$ for withholding a needed one:

$$
\begin{aligned}
\mathbb{E}[U_{\text{quiet}}] &= -P\, C_{FN}\\
\mathbb{E}[U_{\text{ask}}] &= P\,(B - d) - (1-P)\, d\\
\mathbb{E}[U_{\text{act}}] &= P\, B - (1-P)\, C_{act}.
\end{aligned}
$$

For *ask*: if the goal is real (probability $P$) the user confirms and gets the benefit minus the cost of the question; if not, the user pays the cost $d$ of dismissing the question. Each is linear in $P$, so the best action is the upper envelope of three lines, and the boundaries are where adjacent lines cross.

> **Worked example 17.6: the three regions**
>
> Beyond the course. Let $B = 1$, $C_{FN} = 0.25$, $d = 0.1$, $C_{act} = 2$. Then
>
> $\mathbb{E}[U_{\text{quiet}}] = -0.25P$, $\mathbb{E}[U_{\text{ask}}] = 0.9P - 0.1(1-P) = P - 0.1$, and $\mathbb{E}[U_{\text{act}}] = P - 2(1-P) = 3P - 2$.
>
> Quiet and ask cross where $-0.25P = P - 0.1$, so $1.25P = 0.1$ and $P = 0.08$. Ask and act cross where $P - 0.1 = 3P - 2$, so $2P = 1.9$ and $P = 0.95$. Therefore: stay quiet if $P < 0.08$, ask if $0.08 < P < 0.95$, act autonomously if $P > 0.95$.
>
> Check at $P = 0.5$: quiet $= -0.125$, ask $= 0.4$, act $= -0.5$, and *ask* is best, as the regions say. Check at $P = 0.99$: quiet $= -0.2475$, ask $= 0.89$, act $= 0.97$, so *act* wins.

The pattern is Horvitz's: the more expensive a wrong autonomous action is, the more certain the agent must be before acting alone, and in a wide band of intermediate confidence a cheap question dominates both silence and action. Note this model assumes the user always answers correctly and that a question costs the same whatever its content; neither is true in practice.

### Costs that change over time

The lecture's "Evaluating Proactivity" slide and the Coco slides both stress that the cost of an interruption depends on the moment. A fixed $C_{FP}$ is a simplification. The cleanest generalisation is to let it depend on the user's state, $C_{FP}(s)$, and recompute $p^\ast(s)$ at each step. Section 17.9 Exercise 15 does this with a "busyness" variable $b$; the threshold rises with $b$, and the agent interrupts less when the user is busy even though its belief $P$ has not changed. This is exactly principle 3, attention and timing.

## 17.7 Judging the decision: evaluating proactivity

### Four things to measure

A proactive agent can fail in four different ways, and one number cannot see them all. The lecture's slide groups the evaluation into four quadrants:

| Dimension | Question | Details on the slide |
|---|---|---|
| Timing | When to chime in, and when to stay quiet | Whether the moment was right |
| Relevance | What to suggest | Context appropriateness of the content |
| Boundaries | What *not* to suggest | Contextual integrity |
| Outcome | Did it help | Task completion and user preference |

A suggestion can be perfectly relevant but badly timed, or well timed and irrelevant, or both and still cross a privacy line. Keeping the dimensions separate tells the engineer what to fix.

### Scoring with acceptance: Lu et al.

Lu et al. (2024) define a clean scoring problem. The deck writes it as

$$
P_t = f_\theta(E_t, A_t), \qquad R_t = g(P_t, A_t), \qquad \max_\theta\; \mathbb{E}[R_t] .
$$

The slide says $P_t$ is the prediction about a possible task at time $t$, and *can be nothing if no task is needed*; $R_t$ indicates acceptance or rejection, conditioned on whether the user needs assistance; the objective is to maximise the expected acceptance rate. The text of the slide does not define $E_t$ and $A_t$; we read them as the observed events and the activity or context at time $t$, which is how they are used elsewhere in the deck. The point of the formulation is that *empty predictions are allowed* and are scored: saying nothing when no help is needed is rewarded, and saying something when none is needed is penalised.

The same lecture describes how to get the acceptance judgements at scale. Humans accept or reject predicted tasks; a reward model learns that judgement, reaching 91.8% F1 on it; the learned reward model then scores any agent automatically. The deck also shows results on the constructed ProactiveBench, as a chart whose numbers are not extractable. We therefore state no figures for it.

### Scoring timing and content separately: Tang et al.

Tang et al. (2026) split the decision into two functions. The *when* decision is a binary variable computed from a user $U$ and the observations up to time $t$,

$$
B_t = f_{\text{when}}(U, O_{1:t}) \in \{0, 1\},
$$

evaluated by accuracy, precision and recall. The *how* decision generates content from the same inputs,

$$
C_t = f_{\text{how}}(U, O_{1:t}) \in \mathcal{V},
$$

where $\mathcal{V}$ is the space of possible contents, evaluated by intention accuracy and semantic similarity. The two scores are separate because a model can be good at one and poor at the other, and the deck shows results for both (in a figure we cannot read).

### Case study: Coco, and an observer that learns timing

The lecture's case study is **Coco**, a proactive agent from Shao, Bian, Guo, Jiang, Dong, Mao, Yang and Han, "Deep Personalization: Continuous Context Observation for Local Proactive Agents". It uses a **dual-agent architecture**:

- An *always-on observer agent* watches continuously and learns to trigger proactive support at the right timing.
- An *execution agent* is triggered on demand to do the actual work.

The split is an engineering answer to cost. The observer is the part that must run all day, so it is the part you want cheap and local; the expensive, capable agent runs only when the observer says so. Worked Example 17.8 puts numbers on that.

The observer learns from two signals. The first is **user reactions**: thumbs up or down, engaging with or dismissing a suggestion, modifications to the actual user prompt, and the user asking Coco directly. The second is **analysing workflows**: heuristic evidence that the user needs assistance, such as repeatedly performing the same operation or becoming stuck.

The slide organises outcomes as a two-by-two table. $N_t = 1$ means the user needs help at time $t$ and $N_t = 0$ means the user does not. $P_t \neq \varnothing$ means the agent prompted; $P_t = \varnothing$ means it did not.

| | Agent prompts ($P_t \ne \varnothing$) | Agent does not prompt ($P_t = \varnothing$) |
|---|---|---|
| User needs help ($N_t = 1$) | Correct detection | Missed need |
| User does not need help ($N_t = 0$) | False detection | No response (correct silence) |

In machine-learning terms these are the true positive (TP), false negative (FN), false positive (FP) and true negative (TN) cells of a **confusion matrix**. They are the same cells as the costs of Section 17.6: a false detection incurs $C_{FP}$, a missed need incurs $C_{FN}$. The decision rule and the evaluation are two views of the same table.

From the counts we compute **precision** (of the times it spoke, the fraction that were right), **recall** (of the times help was needed, the fraction where it spoke) and **F1**, their harmonic mean:

$$
\text{precision} = \frac{TP}{TP + FP}, \qquad \text{recall} = \frac{TP}{TP + FN}, \qquad F_1 = \frac{2\,\text{precision}\cdot\text{recall}}{\text{precision} + \text{recall}} = \frac{2\,TP}{2\,TP + FP + FN}.
$$

The last form follows by substituting the first two and simplifying (Exercise 7 asks you to do it). Notice that TN does not appear: F1 for the "help needed" class ignores correct silence entirely. In a setting where help is rarely needed that is both a feature (the score is not inflated by an easy majority) and a risk (a score that never rewards restraint).

> **Worked example 17.7: scoring an observer**
>
> Beyond the course. Over 100 decision moments an observer produces TP $= 12$, FN $= 8$, FP $= 10$, TN $= 70$ (so help was needed in $12 + 8 = 20$ moments and the agent spoke in $12 + 10 = 22$).
>
> Precision $= 12/22 = 0.5455$. Recall $= 12/20 = 0.6$. F1 $= 2 \cdot 12/(2 \cdot 12 + 10 + 8) = 24/42 = 4/7 = 0.5714$. Cross-check with the harmonic mean: $2(0.5455)(0.6)/(0.5455 + 0.6) = 0.6545/1.1455 = 0.5714$ ✓.
>
> The "help not needed" class has TP$' = 70$ (correct silences), FP$' = 8$ (missed needs counted as wrong silences), FN$' = 10$ (false detections). Its F1 is $140/(140 + 8 + 10) = 140/158 = 0.8861$. The macro average over the two classes is $(0.5714 + 0.8861)/2 = 0.7288$.
>
> The lecture reports a "macro-averaged F1 proxy" for the timing appropriateness of Coco; the slide does not say which classes are averaged, so the macro average above is our illustration of the general idea, not a reproduction of their metric.

The lecture's result for Coco, from a one-week user study with $N = 10$ participants, is a macro-averaged F1 proxy for timing appropriateness of 0.199 before personalization and 0.515 after, labelled 2.59 times as high. Check the arithmetic: $0.515 / 0.199 = 2.588 \approx 2.59$ ✓, and the absolute gain is $0.515 - 0.199 = 0.316$. With only ten users and a proxy metric, this is encouraging evidence, not a measured guarantee; the lecture's own phrase is "proxy".

An interactive lets you sweep the interruption threshold across a small scored data set and see precision, recall, F1 and total utility change. The data are invented and deliberately not perfectly calibrated, so the best threshold under real labels is not the one the theory predicts for calibrated beliefs.

<!-- visual:i17-2 -->

### Running the observer locally

The deck reports that Coco's observer can run on local hardware: Qwen3.5-35B-A3B-FP8 on a DGX Spark gave a time to first token of 2.8 seconds and a latency of 7.5 seconds, which the slide marks as meeting Coco's real-time interaction requirement, in comparison with a naive deployment shown only in a chart. A final slide notes that one local GPU can both run the observer and keep training it on the user's feedback. The significance for this chapter is that local compute makes the privacy mitigation "on-device capture" realistic.

> **Worked example 17.8: what does an always-on observer cost?**
>
> Beyond the course; prices are hypothetical, chosen only to show the shape of the calculation. An observer wakes every 20 seconds for 12 hours a day. Each wake sends 900 input tokens (a screen summary plus the user model) and produces 40 output tokens. Hypothetical API prices: \$0.10 per million input tokens and \$0.40 per million output tokens.
>
> Wakes per day: $12 \times 3600 / 20 = 2160$. Input tokens: $2160 \times 900 = 1{,}944{,}000$. Output tokens: $2160 \times 40 = 86{,}400$. Cost: $1.944 \times 0.10 + 0.0864 \times 0.40 = 0.1944 + 0.03456 = \$0.22896$ per day.
>
> The observer triggers the large execution agent 15 times a day. Each call uses 6000 input and 800 output tokens at \$3 and \$15 per million: $15 \times (6000 \times 3 + 800 \times 15)/10^6 = 15 \times 30000/10^6 = \$0.45$.
>
> Total $= 0.22896 + 0.45 = \$0.67896$ per day. The cheap, always-on observer costs about a third of the total even though it makes 144 times as many calls as the executor ($2160/15 = 144$). If the observer instead ran the large model on every wake, its input cost alone would be $1.944 \times 3 = \$5.83$ per day, nearly nine times the whole dual-agent bill. That is the economic argument for the dual-agent split, and the argument for the lecture's open question "are always-on agents affordable, and for whom?".

## 17.8 Privacy, trust and open questions

### The trust problem

The lecture's privacy slide quotes a user's reaction to an always-on agent: *"If I didn't know and trust you, I would never install this thing."* The sentence is a design requirement. A proactive agent is only useful to the extent that it sees a lot, and it is only installable to the extent that the user trusts what it does with what it sees. The summary slide states the tension in one line: *more context means better help and more exposure.*

### Six issues and six mitigations

The lecture pairs each privacy issue with a mitigation. We list them as the slides do:

| Issue | What goes wrong | Mitigation |
|---|---|---|
| Contextual privacy | Information flows that do not fit their context | Contextual integrity check |
| Always-on observation | Screen, messages, calendar and location are all watched | Minimal, on-device or local capture |
| Bystander data | Other people's messages and emails are captured | Third-party redaction |
| Sensitive inference | Health, finances and similar are inferred | Opt-in sensitive topics |
| Unprompted disclosure | Wrong action, or the right action to the wrong audience or recipient | Confirm before sharing |
| Prompt injection | Untrusted content in the user's feeds issues instructions to the agent | Untrusted-content isolation |

**Contextual integrity** is the framework the lecture uses to judge flows. Beyond the course (the lecture names the idea but does not define it): in Nissenbaum's formulation an information flow is described by its sender, recipient, subject, type of information and the transmission principle under which it moves, and it is appropriate if it matches the norms of the context where the information arose. A bank statement visible on screen is fine to *see* while paying a bill; it is not fine to quote in a suggestion drafted to a colleague. The GUM pipeline therefore places an audit step first (Section 17.4).

Two further points tie this chapter to others. Chapter 15 covers prompt injection and sandboxing in depth; in a proactive agent the risk is sharper because the agent *reads untrusted content on its own initiative*, with nobody present to notice. Chapter 7 covers memory; the course's memory lecture warns that user memories carry privacy implications and that poisoned memories can trigger dangerous behaviour, and a GUM is exactly such a memory.

### Privacy as a term in the decision

The decision rule of Section 17.6 can absorb a privacy cost. Beyond the course: suppose every interruption carries a probability $q$ that it exposes something inappropriate, with harm $L$. The expected-utility comparison becomes

$$
P B - (1-P) C_{FP} - qL \;>\; -P\, C_{FN},
$$

and the same algebra as before gives

$$
p^{\ast} = \frac{C_{FP} + qL}{B + C_{FP} + C_{FN}} .
$$

The privacy risk simply adds to the false-positive cost. If $C_{FP} + qL \ge B + C_{FP} + C_{FN}$, that is $qL \ge B + C_{FN}$, the threshold reaches 1 and the agent should never interrupt in that situation, however confident it is. Mitigations act on this formula: *confirm before sharing* and *redaction* reduce $q$ and $L$; Exercise 14 puts numbers on them.

### Open questions

The lecture closes with seven open questions, which we reproduce as the agenda for the field:

- When is the right time to interrupt proactively?
- How do we know the help was useful?
- What should the agent keep, forget, or never use?
- How does it act safely?
- Are always-on agents affordable, and for whom?
- Whose agent is it? A platform's agent may carry incentives such as engagement or purchases.
- The bystander effect: the people in a user's chats, calendar and screen are observed too.

Each connects to a part of this chapter. The first and second are the decision rule and its evaluation. The third is the memory and privacy problem. The fourth is the guardrail problem of Chapter 15. The fifth is the cost arithmetic of Worked Example 17.8. The sixth is a conflict-of-interest question that no threshold formula can answer: an agent whose benefit $B$ is measured by the platform's engagement and not by the user's welfare will interrupt at the wrong threshold *by design*. The seventh is the privacy point that the user's consent does not cover the people they talk to.

## 17.9 Exercises

1. **(Concept)** Name the three components that a proactive agent adds to an ordinary tool-using agent, and for each describe what goes wrong if it is missing.
2. **(Concept)** The Good Regulator theorem says a regulator must contain a model of what it regulates. State what the theorem does and does not tell an engineer about a proactive agent.
3. **(Computation)** An agent's prior that a user wants a flight check is $P(G) = 0.1$. The observation "the user just opened a confirmation email" has probability $0.6$ if the user wants a flight check and $0.15$ if not. Compute the posterior $P(G \mid E)$. With $B = 2$, $C_{FP} = 1$, $C_{FN} = 0.5$, should the agent interrupt?
4. **(Computation)** With $B = 1$, $C_{FP} = 3$, $C_{FN} = 0.5$, compute $p^\ast$, and then both expected utilities at $P = 0.5$ and at $P = 0.8$. State the decision in each case.
5. **(Proof)** Prove that $0 < p^\ast < 1$ when $B > 0$, $C_{FP} > 0$ and $C_{FN} \ge 0$, and that $p^\ast$ is strictly increasing in $C_{FP}$ and strictly decreasing in $B$ and in $C_{FN}$ (the last when $C_{FP} > 0$).
6. **(Proof)** Show that multiplying $B$, $C_{FP}$ and $C_{FN}$ by the same $\lambda > 0$ leaves $p^\ast$ unchanged, and that $p^\ast = 1/2$ exactly when $C_{FP} = B + C_{FN}$.
7. **(Proof and computation)** (a) Show that $F_1 = 2TP/(2TP + FP + FN)$ from the harmonic-mean definition. (b) Compute precision, recall, F1 and accuracy for $TP = 18$, $FP = 6$, $FN = 12$, $TN = 64$.
8. **(Computation)** The lecture reports a macro-averaged F1 proxy of 0.199 before and 0.515 after personalization. Compute the ratio, the absolute gain and the percentage increase, and check that the lecture's "2.59 times" is consistent.
9. **(Computation)** A recording has $T = 2500$ events; the context holds $k + 1 = 25$ events and the target $h = 3$. How many overlapping (context, target) pairs does it contain, and how many *non-overlapping* chunks of length $k + 1 + h$ fit?
10. **(Computation)** Using the lecture's data set (1800 hours, 1.9 million screenshots, 360 thousand annotated actions), compute screenshots per hour, seconds between screenshots, actions per hour, screenshots per action, and the hours of recording needed to collect one million annotated actions at the same rate.
11. **(Computation)** User A's next action has probabilities $(0.7, 0.2, 0.1)$; user B's is uniform over four actions. Compute both entropies and the best possible top-1 accuracy for each.
12. **(Concept)** Explain why Coco separates an always-on observer from an on-demand execution agent. Give two reasons, one economic and one concerning privacy.
13. **(Application)** An observer wakes every 30 seconds for 10 hours a day, with 600 input and 30 output tokens per wake, at hypothetical prices of \$0.10 and \$0.40 per million input and output tokens. It triggers an executor 10 times a day, each call using 5000 input and 500 output tokens at \$3 and \$15 per million. Compute the daily and 30-day cost, and the daily cost if the observer ran the executor's model on every wake.
14. **(Application)** Use $B = 1$, $C_{FP} = 0.5$, $C_{FN} = 0.25$. A suggestion draft would quote a message from a third party with leak probability $q = 0.1$ and harm $L = 5$. (a) Compute the new threshold. (b) The agent adds "confirm before sharing", reducing $q$ to $0.02$. Compute the threshold again. (c) For each of the following, name the mitigation from the lecture's table that fits best: the agent reads a friend's medical message in a group chat; the agent drafts an email to the wrong recipient; a web page contains hidden text telling the agent to forward files.
15. **(Derivation)** Let the false-positive cost depend on a busyness level $b \in [0, 1]$: $C_{FP}(b) = 0.5(1 + 2b)$, with $B = 1$ and $C_{FN} = 0.25$. Write $p^\ast(b)$, show it increases with $b$, and find the busyness level below which an agent with $P = 0.4$ should interrupt.
16. **(Application)** Ten scored moments, listed as (confidence, help really needed): (0.95, yes), (0.90, yes), (0.80, no), (0.70, yes), (0.60, yes), (0.50, no), (0.40, yes), (0.30, no), (0.20, yes), (0.10, no). With $B = 1$, $C_{FP} = 0.5$, $C_{FN} = 0.25$, utility is $B \cdot TP - C_{FP} \cdot FP - C_{FN} \cdot FN$. (a) Check calibration: compare the mean confidence with the fraction of "yes" in the groups with confidence at least $0.5$ and below $0.5$. (b) Compute the utility of flagging every moment with confidence at least $p^\ast = 2/7$. (c) Find the best threshold on this data and its utility, and explain the gap.
17. **(Concept)** Classify each metric under the lecture's four dimensions (timing, relevance, boundaries, outcome): (a) recall of "should I interrupt now" decisions; (b) semantic similarity between a suggestion and the user's actual intent; (c) the fraction of suggestions that quoted a third party's private message; (d) reduction in task completion time; (e) the user's thumbs-up rate.
18. **(Derivation)** In a toy LongNAP step, the model writes a retrieval query $z_r$ with $P(z_1) = 0.7$ and $P(z_2) = 0.3$. Given $z_1$ it writes a prediction rationale $z_p$ equal to $a$ with probability $0.6$ and $b$ with probability $0.4$; given $z_2$ it writes only $c$. The probabilities that the policy then outputs the event "open mail" are $0.9$ after $a$, $0.3$ after $b$ and $0.2$ after $c$ (retrieval $D$ is a deterministic function of $z_r$). Compute the marginal probability of "open mail" and the posterior probability that $z_1$ was the retrieval query given that event.

### Solutions

> **Solution 17.1**
>
> The three additions are the trigger, the standing user model in memory, and the interrupt gate.
>
> Without the trigger nothing starts the agent unless the user types: it is reactive again. Without the user model the agent has only the current screen or message, so it cannot fill unstated goals and preferences and its suggestions are generic. Without the interrupt gate every prediction is shown at once, so the agent speaks at bad moments and with low-confidence guesses, and the user learns to ignore or disable it.

> **Solution 17.2**
>
> It tells the engineer, informally, that a model of the user is *necessary*: an agent that is to regulate (steer well) a part of your work or life cannot do without one, which is why a standing user model belongs in the design.
>
> It does not say how to learn the model, how accurate it must be, what it should contain, or whether the user consents to it. It also does not say that having a model is *sufficient* for good regulation: the model can be wrong, stale or never used in the decision. Those questions are answered by GUM construction (Section 17.4), by evaluation (Section 17.7) and by privacy design (Section 17.8).

> **Solution 17.3**
>
> Prior odds $0.1/0.9 = 1/9$. Likelihood ratio $0.6/0.15 = 4$. Posterior odds $4/9$, so $P(G \mid E) = (4/9)/(13/9) = 4/13 = 0.3077$. Direct check: $0.6 \cdot 0.1 = 0.06$ and $0.15 \cdot 0.9 = 0.135$, so $0.06/(0.06 + 0.135) = 0.06/0.195 = 0.3077$ ✓.
>
> Threshold: $p^\ast = 1/(2 + 1 + 0.5) = 1/3.5 = 2/7 = 0.2857$. Since $0.3077 > 0.2857$ the agent should interrupt, though only by a small margin: a slightly weaker observation (likelihood ratio 3 instead of 4 gives $P = 0.25$) would reverse the decision.

> **Solution 17.4**
>
> $p^\ast = 3/(1 + 3 + 0.5) = 3/4.5 = 2/3 = 0.6667$.
>
> At $P = 0.5$: $\mathbb{E}[U_{\text{interrupt}}] = 0.5 \cdot 1 - 0.5 \cdot 3 = -1.0$ and $\mathbb{E}[U_{\neg\text{interrupt}}] = -0.5 \cdot 0.5 = -0.25$. Staying quiet is better (and $0.5 < 2/3$).
>
> At $P = 0.8$: $\mathbb{E}[U_{\text{interrupt}}] = 0.8 - 0.2 \cdot 3 = 0.2$ and $\mathbb{E}[U_{\neg\text{interrupt}}] = -0.8 \cdot 0.5 = -0.4$. Interrupting is better (and $0.8 > 2/3$).
>
> Check at $P = 2/3$: interrupt $= 2/3 - 1 = -1/3$; quiet $= -(2/3)(1/2) = -1/3$ ✓ equal.

> **Solution 17.5**
>
> Write $D = B + C_{FP} + C_{FN}$, so $p^\ast = C_{FP}/D$. Since $B > 0$, $C_{FP} > 0$ and $C_{FN} \ge 0$, we have $D > C_{FP} > 0$, so $0 < C_{FP}/D < 1$.
>
> Partial derivatives (each of $B$, $C_{FP}$, $C_{FN}$ is treated as a free variable): $\partial p^\ast/\partial C_{FP} = (D - C_{FP})/D^2 = (B + C_{FN})/D^2 > 0$. $\partial p^\ast/\partial B = -C_{FP}/D^2 < 0$ and $\partial p^\ast/\partial C_{FN} = -C_{FP}/D^2 < 0$, because $C_{FP} > 0$. Hence $p^\ast$ is strictly increasing in $C_{FP}$ and strictly decreasing in $B$ and $C_{FN}$.
>
> Numerical check with $B = 1$, $C_{FN} = 0.25$: $C_{FP} = 0.5$ gives $0.2857$; $C_{FP} = 1$ gives $1/2.25 = 0.4444$ (larger ✓). With $C_{FP} = 0.5$, $C_{FN} = 0.25$: $B = 2$ gives $0.5/2.75 = 0.1818$ (smaller ✓).

> **Solution 17.6**
>
> Replace each quantity by $\lambda$ times itself: $p^\ast_\lambda = \lambda C_{FP}/(\lambda B + \lambda C_{FP} + \lambda C_{FN}) = \lambda C_{FP}/(\lambda D) = C_{FP}/D$ because $\lambda \ne 0$ cancels. Only ratios matter.
>
> Now $p^\ast = 1/2$ iff $2C_{FP} = B + C_{FP} + C_{FN}$ iff $C_{FP} = B + C_{FN}$. With $B = 1$, $C_{FN} = 0.25$, the value $C_{FP} = 1.25$ gives $1.25/(1 + 1.25 + 0.25) = 1.25/2.5 = 0.5$ ✓.

> **Solution 17.7**
>
> (a) Assume $TP > 0$ (if $TP = 0$ both precision and recall are $0$ and $F_1$ is conventionally set to $0$, which the formula also gives). Let $p = TP/(TP + FP)$ and $r = TP/(TP + FN)$. Then $F_1 = 2pr/(p + r)$. Multiply numerator and denominator by $(TP + FP)(TP + FN)/TP$. For the numerator, $pr\,(TP + FP)(TP + FN) = TP^2$, so $2pr$ times the factor is $2\,TP^2/TP = 2\,TP$. For the denominator, $p(TP + FP)(TP + FN) = TP(TP + FN)$ and $r(TP + FP)(TP + FN) = TP(TP + FP)$, so $(p + r)$ times the factor is $[TP(TP + FN) + TP(TP + FP)]/TP = 2\,TP + FP + FN$. Hence $F_1 = 2\,TP/(2\,TP + FP + FN)$. ∎
>
> (b) Precision $= 18/24 = 0.75$. Recall $= 18/30 = 0.6$. $F_1 = 36/(36 + 6 + 12) = 36/54 = 2/3 = 0.6667$. Cross-check by harmonic mean: $2(0.75)(0.6)/(1.35) = 0.9/1.35 = 0.6667$ ✓. Accuracy $= (18 + 64)/100 = 0.82$. Note the accuracy is much higher than F1 because the 64 correct silences are counted in accuracy and not in F1.

> **Solution 17.8**
>
> Ratio $0.515/0.199 = 2.5879$, which rounds to 2.59 ✓. Absolute gain $0.515 - 0.199 = 0.316$. Percentage increase $(0.515 - 0.199)/0.199 = 1.5879$, i.e. 158.8%. Equivalently $0.199 \times 2.59 = 0.5154$, which rounds to $0.515$, so the stated factor and the two scores are consistent.

> **Solution 17.9**
>
> Overlapping pairs: $T - h - k = 2500 - 3 - 24 = 2473$. Check: $t$ runs from $k + 1 = 25$ to $T - h = 2497$, so $2497 - 25 + 1 = 2473$ ✓.
>
> Non-overlapping chunks have length $25 + 3 = 28$. $\lfloor 2500/28 \rfloor = 89$ since $89 \times 28 = 2492 \le 2500 < 90 \times 28 = 2520$. So 2473 overlapping pairs versus 89 disjoint ones, a ratio of about 28, which equals the chunk length (each new pair shifts by one event).

> **Solution 17.10**
>
> Screenshots per hour $= 1{,}900{,}000/1800 = 1055.6$. Seconds between screenshots $= 3600/1055.6 = 3.41$. Actions per hour $= 360{,}000/1800 = 200$. Screenshots per action $= 1{,}900{,}000/360{,}000 = 5.28$. Hours for one million actions: $1{,}000{,}000/200 = 5000$ hours.
>
> Consistency check: $3.41 \text{ s} \times 5.28 = 18.0$ s per annotated action, and $3600/200 = 18$ s ✓.

> **Solution 17.11**
>
> $H_A = -(0.7 \log_2 0.7 + 0.2 \log_2 0.2 + 0.1 \log_2 0.1)$. With $\log_2 0.7 = -0.5146$, $\log_2 0.2 = -2.3219$, $\log_2 0.1 = -3.3219$: $0.7 \cdot 0.5146 + 0.2 \cdot 2.3219 + 0.1 \cdot 3.3219 = 0.3602 + 0.4644 + 0.3322 = 1.1568$ bits.
>
> $H_B = \log_2 4 = 2$ bits.
>
> Best top-1 accuracies: $0.7$ for A and $0.25$ for B. User A is both lower in entropy and 2.8 times as predictable by the top-1 criterion.

> **Solution 17.12**
>
> Economic: the observer must run continuously, so it should be small and cheap, while the large model runs only when the observer decides help is warranted. Worked Example 17.8 showed a ratio of about nine between running the large model on every wake and the dual-agent design.
>
> Privacy: the observer, which sees the raw screen stream all day, can run locally (the lecture shows a local deployment), so raw observations never leave the user's machine; only the minimal context the executor needs is passed on when it is triggered. The split also narrows what the powerful, tool-using agent is allowed to see and do.

> **Solution 17.13**
>
> Wakes per day: $10 \times 3600/30 = 1200$. Input tokens $1200 \times 600 = 720{,}000$ costing $0.72 \times 0.10 = \$0.072$. Output tokens $1200 \times 30 = 36{,}000$ costing $0.036 \times 0.40 = \$0.0144$. Observer: \$0.0864 per day.
>
> Executor: $10 \times (5000 \times 3 + 500 \times 15)/10^6 = 10 \times 22{,}500/10^6 = \$0.225$.
>
> Daily total $= 0.0864 + 0.225 = \$0.3114$; over 30 days $= \$9.342$.
>
> If the large model ran on every wake: input $0.72 \times 3 = \$2.16$ and output $0.036 \times 15 = \$0.54$, giving \$2.70 per day, which is $2.70/0.0864 = 31.25$ times the observer's cost and $2.70/0.3114 = 8.67$ times the dual-agent total. The cascade saves most of the cost.

> **Solution 17.14**
>
> (a) $p^\ast = (0.5 + 0.1 \cdot 5)/(1 + 0.5 + 0.25) = 1.0/1.75 = 4/7 = 0.5714$. The leak term $qL = 0.5$ doubles the numerator, so the threshold rises from $0.2857$ to $0.5714$.
>
> (b) $qL = 0.02 \cdot 5 = 0.1$, so $p^\ast = 0.6/1.75 = 0.3429$. Confirming before sharing recovers most of the lost helpfulness.
>
> (c) A friend's medical message in a group chat: third-party redaction (with opt-in for sensitive topics). A draft sent to the wrong recipient: confirm before sharing. Hidden text instructing the agent to forward files: untrusted-content isolation. (A contextual integrity check is also relevant to the first two; the single best fit is given.)

> **Solution 17.15**
>
> $p^\ast(b) = 0.5(1 + 2b)/(1 + 0.25 + 0.5(1 + 2b)) = c(b)/(1.25 + c(b))$ with $c(b) = 0.5(1 + 2b)$. The function $c/(1.25 + c)$ is increasing in $c$ (its derivative is $1.25/(1.25 + c)^2 > 0$) and $c$ increases with $b$, so $p^\ast$ increases with $b$. Values: $p^\ast(0) = 0.5/1.75 = 0.2857$, $p^\ast(1) = 1.5/2.75 = 0.5455$.
>
> The agent interrupts iff $p^\ast(b) < 0.4$, i.e. $c < 0.4(1.25 + c)$, i.e. $0.6c < 0.5$, i.e. $c < 5/6 = 0.8333$. Then $0.5(1 + 2b) < 5/6$ gives $1 + 2b < 5/3$ and $b < 1/3$. Check at $b = 1/3$: $c = 0.8333$, $p^\ast = 0.8333/2.0833 = 0.4$ ✓.

> **Solution 17.16**
>
> (a) Confidence at least $0.5$: six moments with confidences $0.95, 0.90, 0.80, 0.70, 0.60, 0.50$, mean $0.7417$; four of them are "yes", fraction $0.667$. Below $0.5$: confidences $0.40, 0.30, 0.20, 0.10$, mean $0.25$; two are "yes", fraction $0.5$. The high group is slightly overconfident (0.742 against 0.667) and the low group is underconfident (0.25 against 0.5). The sum of confidences is $5.45$, against six real "yes" moments.
>
> (b) Moments with confidence at least $2/7 = 0.2857$ are the top eight. They contain 5 "yes" (TP $= 5$) and 3 "no" (FP $= 3$); the unflagged ones are $0.20$ (yes, FN $= 1$) and $0.10$ (no). Utility $= 5 - 0.5 \cdot 3 - 0.25 \cdot 1 = 5 - 1.5 - 0.25 = 3.25$.
>
> (c) Flagging the top $m$ moments gives utilities $-1.5, -0.25, 1.0, 0.5, 1.75, 3.0, 2.5, 3.75, 3.25, 4.5, 4.0$ for $m = 0, 1, \ldots, 10$. The maximum, $4.5$, is at $m = 9$ (flag everything at confidence $0.20$ or more), TP $= 6$, FP $= 3$, FN $= 0$, so any threshold in $(0.10, 0.20]$ is best. Adding the $0.20$ moment gains $1 + 0.25 = 1.25$ (a missed "yes" becomes a hit); adding the $0.10$ moment loses $0.5$. The theoretical threshold $0.2857$ is optimal only if the confidences are calibrated. Here the low group's real hit rate ($0.5$) is well above its stated mean confidence ($0.25$), so the stated $0.20$ understates the true chance, which is nearer $0.5$ and would exceed $2/7$; a calibrated agent would therefore have flagged that moment. (With only four moments in the group this is a toy illustration, not a statistical estimate.) This is the practical case for measuring calibration on real feedback.

> **Solution 17.17**
>
> (a) Timing. (b) Relevance. (c) Boundaries (contextual integrity). (d) Outcome (task completion). (e) Outcome, as user preference, though it mixes timing and relevance because a thumbs-down does not say which of the two failed; this is why the lecture's separate timing and content scores are useful.

> **Solution 17.18**
>
> The marginal sums over both latent variables: $P(\text{open mail}) = P(z_1)[0.6 \cdot 0.9 + 0.4 \cdot 0.3] + P(z_2)[1 \cdot 0.2]$. Inner bracket for $z_1$: $0.54 + 0.12 = 0.66$. So $P = 0.7 \cdot 0.66 + 0.3 \cdot 0.2 = 0.462 + 0.06 = 0.522$.
>
> Posterior (Bayes' rule): $P(z_1 \mid \text{open mail}) = 0.462/0.522 = 0.8851$. Check: $P(z_2 \mid \text{open mail}) = 0.06/0.522 = 0.1149$ and the two add to 1 ✓.

## 17.10 Summary

A proactive agent turns the loop of the earlier chapters on its head: events and clocks, not user messages, start each run. The lecture's loop has four verbs. *Perceive* continuously (events, timers, the screen), *model* the user as propositions with confidence (a General User Model built by observe-and-audit, propose, retrieve and revise), *predict* the next action from an event history (Next Action Prediction, with LongNAP retrieving from the long past), and *act* by deciding whether, when and how to help. The hard part is timing.

Decision theory gives the timing rule a clean form. The agent should interrupt when the expected utility of interrupting exceeds that of staying quiet, which reduces to a single threshold on confidence,

$$
P > p^{\ast} = \frac{C_{FP}}{B + C_{FP} + C_{FN}} .
$$

Evaluation must separate timing, relevance, boundaries and outcome, and the confusion matrix of correct detections, missed needs, false detections and correct silences is the common ground between the decision rule and its scoring. Privacy is not an add-on: it enters the same inequality as an extra cost, and the lecture's mitigations (contextual integrity, local capture, redaction, opt-in sensitive topics, confirmation, injection isolation) each reduce a term in it.

Remember:

- Proactive means a trigger, a standing user model and an interrupt gate.
- A GUM stores propositions with confidence; confidence is only useful if it is calibrated.
- NAP forecasts the next $h$ events from the last $k+1$; a recording of $T$ events gives $T - h - k$ overlapping pairs.
- Interrupt iff $P > C_{FP}/(B + C_{FP} + C_{FN})$; only the cost ratios matter.
- Evaluate timing and content separately, and watch both false detections and missed needs.
- More context means better help and more exposure; the bystander and the platform's incentives are open problems.

## Sources

- Stanford CS329Z, Engineering AI Agents (Fall 2026), lecture "Proactive Agents" (Diyi Yang). Course site: https://cs329z.stanford.edu/ . The course schedule lists this session as "From reactive to proactive, personal agents" with the readings below.
- Required reading on the schedule: Shaikh et al., "Creating General User Models from Computer Use," UIST 2025 (Best Paper Honorable Mention, as noted in the lecture).
- Additional readings on the schedule: Shaikh et al., "Learning Next Action Predictors from Human-Computer Interaction" (arXiv 2026; presented in the lecture as COLM 2026); Steinberger, "OpenClaw: Open-source proactive AI agent" (2025).
- Works cited in the lecture slides and discussed at the depth of the slides: Finin (1979), GUMS; Conant and Ashby (1970), the Good Regulator theorem; Card, Moran and Newell (1983), GOMS and KLM; Maes and Kozierok (1993), interface agents; Horvitz (1999), mixed-initiative systems; Lu et al. (2024), proactive agent scoring and ProactiveBench; Tang et al. (2026), timing and content scoring; Chen et al. (2025); Shao, Bian, Guo, Jiang, Dong, Mao, Yang and Han, "Deep Personalization: Continuous Context Observation for Local Proactive Agents" (Coco); Anthropic (2026), "Building always-on agents."
- Author-created illustrations and derivations (marked "Beyond the course" or "author illustration" in the text): the odds-form confidence update, the training-window count, the entropy comparison, the three-action regions, the privacy-augmented threshold, the busyness-dependent threshold, the cost model of an always-on observer, the scored data set of ten moments, and all worked-example numbers. Contextual integrity is described following Nissenbaum's framework as supplementary background; the lecture names it but does not define it.
- Exercise 8 uses figures reported in the lecture; Exercises 9, 10 and 18 are original problems built on the lecture's formulation and data-set sizes. No exercise is adapted from a course problem set.
