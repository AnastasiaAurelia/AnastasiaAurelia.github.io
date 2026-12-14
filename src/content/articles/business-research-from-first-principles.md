## Introduction

Most people told to "do some research" start by picking a method: a survey, a dataset, a round of interviews. This article starts from a different premise. Research exists to change the probability a decision-maker assigns to a set of competing explanations or actions, in a way that can be checked and challenged by someone other than the person who did it. Every method that follows -- market sizing, pricing, valuation, experimentation, decision trees -- is a specific technique for moving a probability estimate, under stated assumptions, by an amount that is itself estimable.

The argument is built from forty-five books spanning problem framing, statistics and causal inference, market and competitive research, product feasibility, pricing and valuation, decision science, and communication, read for genuine agreement, disagreement, and boundary conditions rather than rearranged into forty-five separate summaries. It closes with five worked cases and a single reusable operating sequence: Decision, Question, Hypothesis, Evidence, Analysis, Uncertainty, Alternatives, Recommendation, Validation, Learning.

### How to read the evidence labels

This article draws on research synthesis across many books rather than on a fixed set of practitioner interviews, so its primary citation device is a book-letter tag (for example, a reference to a specific source) rather than per-claim evidence labels. Four labels still mark specific kinds of claim where the distinction matters:

<!-- variant:legend -->

- `[EMPIRICAL]` A result reported from a study with identified data and methods, carried over from the underlying source.
- `[FORMAL MODEL]` A result -- a formula, a worked calculation, a figure -- that holds within a stated mathematical model under stated assumptions, verified independently in this project with executable code; not a claim about how every real business behaves.
- `[CONCEPTUAL]` An author's argument or framework, typically supported by cases rather than measurement.
- `[SYNTHESIS]` This article's own integration across sources, or a hypothetical worked example built for illustration. No hypothetical example is ever presented as an observed fact.

A full source-limitations and bibliography appendix closes the article.

## Part I — Foundations of Research and Thinking

### What research actually accomplishes

Most people who are told to "do some research" imagine it as a search for
facts: find the number, find the report, find the expert. That is not wrong,
but it is a small and often misleading part of what research is for. The
deeper purpose of business research is to change the probability that a
decision-maker assigns to a set of competing explanations or courses of
action, and to do so in a way that can be checked, challenged, and improved
by someone other than the person who did it.

This definition has three working parts, and each rules something out.

**Research changes probabilities, not certainties.** No research design used
in business — a survey, an interview round, a regression, an experiment, a
discounted cash flow model — can tell you with certainty what will happen
when you launch a product, enter a market, or raise a price. What it can do
is move you from a wide, vague distribution of belief ("this might work, or
might not, who knows") to a narrower, better-justified one ("there is good
reason to expect demand in the range of X to Y, conditional on assumptions A
and B holding"). A number of the source books in this collection converge on
this point from different directions. Heuer's analysis of intelligence
tradecraft insists that analysts work from necessarily incomplete and
ambiguous evidence, filtered through mental models that are "much less
flexible than the data they must process," and that the discipline of
intelligence analysis is precisely the set of habits that keeps conclusions
appropriately provisional and traceable to evidence rather than presented as
settled fact [B05]. Donella Meadows makes the same point about any model or
mental picture of a system: a model is useful not because it predicts the
future correctly but because it exposes the structure that makes certain
futures more or less likely, and because stating it explicitly lets someone
else disagree with it on its own terms [B08]. Treating research as a
probability-revision exercise rather than a fact-finding errand has an
immediate practical consequence for how you read everything that follows in
this book: every method in Parts III through VIII is best understood as a
specific technique for moving a probability estimate, under a stated set of
assumptions, by an amount that is itself estimable.

**Research must be checkable by someone other than its author.** A
conclusion that cannot be traced back to the evidence and reasoning that
produced it is not research; it is assertion with footnotes. This is the
organizing idea behind Heuer's chapters on exposing assumptions and
reasoning chains, and behind the broader intelligence-community emphasis on
separating what is known, what is inferred, and what is merely judged
[B05]. It is also the organizing idea behind structured problem-solving
methods that force a team to write down, before gathering data, what
hypothesis a given piece of analysis is meant to test and what result would
have disproved it [B01]. The practical requirement that falls out of this is
unglamorous but non-negotiable: a research artifact — a memo, a model, a
slide — must state its sources, its assumptions, and the logical path from
one to the other clearly enough that a colleague with no access to the
researcher's head could reconstruct the argument and, in principle, attack
it. Chapters in Part IX return to this requirement as a communication
problem; it starts here as an epistemic one.

**Research exists to serve a decision, not to accumulate knowledge for its
own sake.** Business research is applied research: it is commissioned,
explicitly or implicitly, by someone who has to choose among a bounded set
of actions under a deadline and a budget. This has two consequences that
recur throughout the book. First, the value of a piece of research is not
the volume or novelty of what it discovers but the degree to which it
changes the expected quality of the decision it informs — a point made
formally in Part II through the concept of the value of information, and
made practically by Conn and McLean's insistence that hypothesis-driven
workplans should authorize only the analysis that can plausibly move the
decision, and should "prune" branches that cannot [B01]. Second, because the
decision-maker's criteria, not the researcher's curiosity, define what counts
as a good answer, problem formulation (Part II) is not a preliminary chore
before the "real" research starts — it is itself the highest-leverage step
in the whole process, and errors made there are rarely recoverable later no
matter how sophisticated the subsequent analysis.

None of this means business research should be cynical about truth-seeking
in favor of telling decision-makers what they want to hear. The opposite is
true, and it is the subject of the rest of this Part: because motivated
reasoning is the default state of human cognition rather than an occasional
failure, and because more information typically increases confidence
without increasing accuracy [B05], a research process that is not
deliberately engineered against these tendencies will quietly drift toward
confirming whatever the researcher or the client already believed before
the study began.

### First-principles thinking

"First principles" is used loosely in business writing to mean almost any
appeal to basic facts instead of convention. Used precisely, it means
something narrower and more useful: decomposing a problem down to
components that are each independently verifiable — physical constraints,
arithmetic identities, well-established empirical regularities, or stated
preferences of the actual decision-maker — and then reconstructing an
argument or an estimate upward from those components, rather than reasoning
by analogy to what similar-looking situations have done before.

The case for doing this is not that analogy and precedent are worthless —
they are often the fastest and cheapest form of evidence available, and Part
III treats them seriously as a form of secondary research — but that
reasoning by analogy alone silently imports every unstated assumption that
made the analogous case turn out the way it did, including assumptions that
may not hold in the new case. Conn and McLean's critique of "asserting the
answer from analogy" as one of the seven classic pitfalls of problem solving
is exactly this: a team's confidence in a familiar-looking solution
substitutes for actually testing whether the mechanism that produced the
earlier result is present in the current situation [B01].

First-principles decomposition in this book's sense has a specific
procedure, drawn from and consistent with Part II's treatment of issue trees
but worth stating now because it underlies everything from market sizing
(Part V) to unit-economics modeling (Part VII):

1. State the quantity or claim you ultimately need, in units that match the
   decision ("will this product earn a return above our cost of capital,"
   not "is this a good idea").
2. Break it into components connected by an identity or a mechanism you can
   defend — an accounting identity (revenue = price × quantity), a physical
   or technical constraint (maximum throughput of a process), or a causal
   mechanism you are willing to state and that could in principle be wrong.
3. For each component, ask whether it can be estimated from a directly
   observable quantity, a well-established regularity, or a stated
   assumption that you are flagging as an assumption — not from "what
   usually happens in this industry."
4. Recompose the components into the original quantity, carrying the
   uncertainty of each component forward rather than collapsing to a single
   point estimate too early (Part IV formalizes this as sensitivity and
   scenario analysis).

The value of this discipline is that it converts a single hard question that
invites a confident guess ("will this succeed?") into several smaller
questions that each admit a defensible, falsifiable answer, and it makes
visible exactly which assumptions are carrying the argument — which is also
precisely what a reviewer or an AI research agent needs in order to audit
the work. Meadows's systems-thinking framework contributes an important
qualification here: first-principles decomposition is a statement about how
to construct an estimate or an argument, not a claim that the underlying
system is actually decomposable into independent parts whose effects simply
add up [B08]. Many business systems — markets with feedback between price
and demand, competitive dynamics with escalation, organizations with
delayed information flows — behave in ways that a first-principles estimate
built from independent components will systematically miss unless the
researcher deliberately reintroduces the feedback loops and delays that
connect the components back together. Section 6 of this Part (systems
thinking) and the competitive-dynamics material in Part V return to this
qualification; for now, the discipline of first-principles estimation should
be read as "build the estimate from verifiable pieces," not as "assume the
world has no interactions between the pieces."

### Epistemology, evidence, and justified belief

A belief is justified, in the sense this book needs, when you can state the
evidence for it, state how strongly that evidence bears on it, and state
what evidence would have changed your mind. That third clause is the one
business research most often skips. It is easy to assemble a slide of
evidence that is consistent with a conclusion; it is much harder, and much
more informative, to ask what the evidence would look like if the
conclusion were false, and to check whether you would actually have noticed.

Heuer's account of intelligence analysis formalizes this as a question of
"evidence evaluation": reliability of the source, relevance and
diagnosticity of the item, and — the step analysts skip most often —
whether the evidence is actually more consistent with the hypothesis under
test than with its rivals, rather than merely consistent with it [B05].
A finding that "25% of surveyed customers said they would buy the product"
is consistent with a successful launch; it is equally consistent with
hypothetical-bias inflation, social-desirability bias, and a base rate of
stated purchase intent around 25% for almost any concept tested the same
way. The finding only becomes evidence for the first hypothesis over the
others once you can say why it should look different under each. This is
the discipline behind Heuer's Analysis of Competing Hypotheses (Part III)
and it is also, independently, the discipline behind Pearl and Mackenzie's
insistence that a causal claim is only as good as the explicit assumptions
used to identify it, and that "controlling for everything available" is not
a precaution but a specific, checkable claim about the causal diagram that
can be wrong [B36].

A second, related requirement is proportioning confidence to the strength of
the identification, not to the volume of data. Heuer reports an experimental
finding, echoed across the collection in different forms, that additional
information beyond a small initial amount tends to raise an analyst's stated
confidence much faster than it raises accuracy [B05]. The remedy is not to
gather less evidence; it is to separate, in writing, the question "how much
evidence do we have" from the question "how diagnostic is this evidence
between the hypotheses that matter to the decision," and to size the
confidence statement attached to a conclusion to the second question, not
the first. Part IV gives this the formal vocabulary of likelihood ratios and
Bayesian updating; this chapter is the reason that vocabulary is needed at
all — without it, "we did a lot of research" quietly substitutes for "our
research discriminated between the possibilities that mattered."

### Cognitive biases and motivated reasoning

Two distinct failure modes are usually lumped together under "bias," and
business research needs to keep them apart because the remedies differ.

**Unmotivated cognitive bias** is the predictable, directionless distortion
produced by System 1's habit of answering an easier question than the one
asked. Kahneman's synthesis documents this at length: substitution (judging
representativeness or coherence when asked about probability), anchoring,
availability, base-rate neglect, the conjunction fallacy, regression
neglect, and the planning fallacy all arise because fast, associative
judgment is cheap and usually good enough, not because anyone wants a
particular answer [B07]. These biases afflict experts as much as novices,
are not reliably removed by warning people about them, and are *not*
primarily about self-interest: a well-intentioned, disinterested analyst who
has never heard of the base-rate fallacy will still neglect base rates.
Kahneman and Tversky's own remedy is structural rather than motivational:
recognize the specific "minefields" where System 1 is known to misfire (a
forecast, a comparison of a small sample to a prior belief, a sunk-cost
decision), and substitute an outside view, a formula, or a procedure for the
unaided intuitive judgment in exactly those situations [B07].

**Motivated reasoning**, by contrast, is directional: the mind looks for and
over-weights evidence that supports a conclusion it has independent reasons
to want to be true — comfort, self-image, group belonging, or simply having
already stated a position. Galef's synthesis frames this as "soldier
mindset" against "scout mindset," and makes a point that matters for
anyone designing a research process: because soldier mindset serves real
psychological needs, pointing out someone's bias to them rarely removes it,
any more than pointing out that a soldier is defending a position persuades
them to abandon the position [B40]. The operational tests Galef collects —
asking whether you can believe a conclusion versus whether you must believe
it; running the counterfactual "would I draw the same conclusion if the
roles, the people, or the status quo were reversed"; treating a felt sense
of objectivity as weak evidence of actual objectivity — are diagnostics a
research team can run on its own drafts before presenting them, and they
are a different kind of check from Kahneman's outside-view correction
because they target *whose* conclusion is being protected, not which
heuristic produced it [B40].

Noise is the third, least intuitive member of this family, and Kahneman,
Sibony, and Sunstein's treatment is the clearest in the collection on why it
is so often missed. Total judgment error decomposes, in mean-squared-error
terms, into bias squared plus noise squared, where noise is unwanted
variability between judgments that should have been identical — two
underwriters pricing the same risk differently, two interviewers scoring the
same candidate differently [B30]. Because people explain errors causally
("we underpriced that risk because of X"), and noise has no case-by-case
causal story — it only shows up as scatter across many cases — organizations
routinely notice and discuss bias while remaining unaware that noise is
often the larger term in the error budget. The authors' practical answer,
the noise audit, is a measurement method that requires no ground truth: give
the same case to multiple independent judges and measure the spread, not the
accuracy [B30]. For business research this matters most wherever a judgment
is repeated across cases by more than one person or more than one occasion —
supplier scoring, interview ratings, risk ratings, pricing recommendations —
and Part VIII returns to the decision-hygiene techniques (sequencing
information, structured criteria, independent initial judgments aggregated
afterward) that reduce noise without claiming to remove bias, because they
are not the same problem and do not have the same fix.

A single checklist therefore understates what is needed. A research process
should ask, separately: (1) is this specific judgment vulnerable to a known
System-1 substitution, and is there a formula or outside-view substitute
available (Kahneman); (2) does anyone on the team, including the client, have
a motive to prefer one conclusion, and have we run a counterfactual test
rather than a self-report (Galef); (3) if this judgment will be made more
than once, by more than one person, how much unwanted scatter is there, and
can an audit measure it before the result is trusted (Kahneman, Sibony,
Sunstein)? These three questions recur, in applied form, in the research
design chapters of Part II and the forecasting and decision chapters of
Parts IV and VIII.

### Scientific reasoning and falsifiability

A claim is useful to a decision-maker in proportion to how much it would
have to be wrong before you noticed. "The market is large" is close to
unfalsifiable; "we expect 50,000 to 150,000 qualified buyers in year one,
and we will have sold fewer than 5,000 units by month six if this estimate
is badly wrong" is falsifiable, and therefore far more valuable even before
any data comes in, because it specifies in advance what would count as
disconfirmation. This is the Popperian core of scientific reasoning, and the
collection converges on it from an unusually practical direction: Pearl and
Mackenzie observe that a causal model is scientifically useful only to the
extent that its assumptions are testable — checkable against the data's
implied (conditional) independence relationships, even when the causal claim
itself cannot be directly observed — and that a model whose assumptions
cannot be probed this way should be held more tentatively, not treated as
unfalsifiable and therefore safe from the question [B36]. Heuer makes the
mirror-image point from the analyst's side: a hypothesis survives scrutiny
not because evidence is consistent with it, which almost any hypothesis can
be made to appear, but because specific, stated rival hypotheses have been
exposed to the same evidence and have been disconfirmed or weakened by it
[B05]. Conn and McLean's "one-day answer," revised and falsified against new
analysis as a project proceeds, is the applied, deadline-constrained version
of the same discipline: state the provisional answer explicitly enough that
the next week's analysis can contradict it [B01].

The practical consequence for every method chapter later in this book is a
standing requirement: before running an analysis, state what result would
count against the hypothesis being tested, not only what result would
support it. A regression, a customer interview round, a pricing experiment,
or a DCF sensitivity run that cannot in principle produce a result its
author would accept as disconfirming is not generating evidence; it is
generating decoration for a conclusion reached on other grounds.

### Systems thinking

The first-principles decomposition of Section 2 builds an estimate from
independent, verifiable pieces. Systems thinking is the necessary corrective
applied after that decomposition, because many of the situations business
research is asked to evaluate are not well described by independent pieces
that simply add up. Meadows's central claim is that a system's behavior —
growth, decline, oscillation, overshoot, resistance to intervention — arises
from its own structure: stocks, the flows that fill and drain them, the
feedback loops that connect a stock's level back to the flows that change
it, and the delays in those loops, rather than from external "events" or
blameworthy outside actors [B08]. A price war, a viral product adoption
curve, an inventory bullwhip, or a competitor's reaction to your own market
entry are none of them well modeled as a one-shot calculation; each is
better modeled as a loop in which your own first-principles estimate changes
the situation the estimate was supposed to describe.

Three operational habits follow directly from this, and recur in Part V's
treatment of competitive dynamics and Part VIII's treatment of strategic
interaction. First, before trusting a point estimate, ask what reinforcing
or balancing loop connects the output of the estimate back to its own
inputs — does more adoption increase the attractiveness of the product to
new customers (reinforcing), or does success invite a competitive response
that erodes the advantage (balancing)? Second, treat delays as a source of
oscillation and overshoot in their own right, independent of any mistake in
the underlying parameters: Meadows's inventory and commodity-price models
show that a system can overshoot and crash purely because information or
action is delayed, even when every individual actor is behaving rationally
on the information available at the time [B08]. Third, resist the
instinctive move of explaining an unwelcome event by blaming an external
actor or a single parameter, and ask instead what structural feature —
a wrong goal, a missing feedback loop, an incentive that rewards the
appearance of success rather than the underlying result — made that kind of
event likely in the first place; Meadows's catalogue of recurring system
"traps" (escalation, success-to-the-successful, rule-beating against a
proxy measure) is a diagnostic checklist for exactly this move, and connects
directly to the unit-economics and incentive-design material of Part VII
[B08]. Meadows is explicit, and this book follows her, that none of this
makes systems thinking a forecasting tool: its contribution is a better
specification of the structure generating a range of possible futures, to
be combined with the probabilistic and causal-inference tools of Part IV,
not a substitute for them.

### Distinguishing facts, assumptions, hypotheses, and judgments

Much avoidable disagreement in business research comes from treating these
four categories as one. Keeping them separate in writing — ideally in a
literal column — is cheap and catches more errors than any single analytic
technique in this book.

A **fact**, for this book's purposes, is a claim that is directly observable
and would be agreed on by any competent observer with access to the same
record: last quarter's revenue as booked, the number of survey respondents,
the text of a competitor's published price list. An **assumption** is a
claim taken as given for the purpose of an analysis, not because it is known
to be true, but because the analysis cannot proceed without some stated
value or mechanism, and the claim is flagged precisely so a later reader can
test the analysis's sensitivity to it — the discount rate used in a DCF, the
expected churn rate for a product that does not yet exist. A **hypothesis**
is a claim that is not yet established and that the research is explicitly
designed to test, and it is only useful to the extent that Section 5's
falsifiability standard applies to it: there must be a rival hypothesis it
is being tested against, and a result that would favor the rival. A
**judgment** is a reasoned conclusion that combines facts, assumptions, and
hypothesis tests into a recommendation, and that necessarily reflects the
values and risk tolerance of whoever renders it — Hammond, Keeney, and
Raiffa's point that "advisors supply facts while the decision maker supplies
values" depends on exactly this distinction being kept visible, since a
judgment smuggled in as if it were a fact removes the decision-maker's
ability to apply their own values to it [B33].

Two failure patterns recur across the source collection and are worth
naming because they are easy to produce by accident. The first is
**assumption laundering**: a number chosen for convenience in an early draft
(a churn rate, a market-share target, a discount rate) is used in enough
downstream calculations that it comes to be treated, by the time the
recommendation is written up, as an established fact rather than the
assumption it always was — this is a special case of Heuer's observation
that analysts assimilate new information to existing mental models rather
than updating the models themselves [B05]. The second is **hypothesis
substitution for judgment**: a team states a single favored hypothesis,
gathers evidence for it, and presents the result as a recommendation without
ever having specified or tested a genuine rival — exactly the pattern Heuer's
Analysis of Competing Hypotheses and Hammond, Keeney, and Raiffa's PrOACT
framework are built to prevent, each in Part II and Part III's methods, by
making the existence of a stated alternative and a stated trade-off a
required step rather than an optional one [B05] [B33].

The practical discipline this chapter asks for, and that the rest of the
book assumes, is a habit as simple as labeling: every number and claim that
enters a piece of business research should be tagged, explicitly, as fact,
assumption, hypothesis-under-test, or judgment, before it is combined with
anything else. Chapters in Part IX return to this as a communication
requirement — a reader or an AI agent consuming the final recommendation
should be able to recover this labeling from the document itself, not have
to infer it from tone.

## Part II — Asking Better Questions

Part I established that research is a disciplined way of revising
probability, that it must be checkable, and that it serves a decision. This
Part turns to the step most business research gets wrong before any data is
collected: stating the problem itself in a form that a method can actually
answer.

### Problem formulation

Booth, Colomb, and Williams give the cleanest definition available in the
collection of what a researchable problem actually is: a *condition* (some
state of the world) paired with a *cost* — a consequence that someone with
standing to care actually suffers if the condition persists [B06]. "We don't
understand our customers" is a condition, not yet a problem; it becomes one
only once you can say, specifically, what is being lost because of it (churn,
missed cross-sell, misdirected product investment) and to whom. Cooper and
Schindler's parallel vocabulary calls this the **management dilemma**: the
symptom that triggers the need for research in the first place (falling
share, a stalled launch, a merger decision), which must then be translated
into a **management question** (what should we do about it), and only then
into one or more **research questions** that a study can actually be
designed to answer [B19]. Keeping these three descriptions distinct matters
because they answer different people: the dilemma motivates a budget to a
sponsor, the management question frames the decision, and only the research
question is actually falsifiable in Part I's sense.

Two structural habits import directly from Part I's standards. First,
Booth, Colomb, and Williams's "So what?" ladder — repeatedly asking why the
cost identified matters, to whom, and what larger consequence it feeds —
should be run until the chain of costs reaches something a decision-maker
already cares about without further argument [B06]. A market-sizing problem
that bottoms out in "so that we can decide whether to commit $4M of capital
expenditure before our competitor's product ships" is usable; one that
bottoms out in "so that we understand the market better" has not yet found
its decision-maker. Second, Conn and McLean's problem-statement discipline
adds operational tests that the ladder alone does not: state the problem at
the *highest feasible level* rather than the level at which it was first
noticed (a pricing complaint may really be a positioning problem), make the
decision-maker's own criteria and boundaries explicit rather than assumed,
and watch specifically for "incumbent blindness" — the tendency to frame the
problem around the current way of operating rather than the actual
objective [B01]. Their own cautionary example, a newspaper company framing
its problem as "how do we sell more classified ads" rather than "how do we
connect buyers and sellers of used goods," is the clearest illustration in
the collection of a problem statement that quietly foreclosed the eventual
right answer before any research began [B01].

A problem statement that has passed both tests should be checkable against
a short list before research design begins:

- **Decision-linked.** A specific, named choice exists that the research
  output will change, not merely inform in general.
- **Bounded.** The decision-maker's criteria, time horizon, and resource
  constraints are stated, not assumed by the researcher.
- **Pitched at the right level.** The statement has been tested against at
  least one broader reframing (Conn and McLean's "highest feasible level"
  check) before being accepted.
- **Falsifiable downstream.** The eventual research question(s) derived
  from it will admit a result that would count against the current working
  answer, per Part I §5.

### Decision-oriented research and research objectives

Once the problem is framed, the research objective is the translation of
"what do we need to know" into a specific list of questions whose answers,
taken together, would let the decision get made. Cooper and Schindler's
management-question hierarchy makes this translation explicit and
mechanical: a management question decomposes into one or more **research
questions** (the hypothesis the study tests), each of which decomposes into
**investigative questions** (the specific sub-facts that must be
established) and finally **measurement questions** (the literal items put
to a respondent, instrument, or data source) [B19]. The value of carrying
the decomposition this far down is that it exposes gaps and redundancies
before any data collection starts: an investigative question with no
measurement question behind it will not get answered no matter how good the
eventual analysis is, and a measurement question that does not trace back
up to an investigative question is a data-collection cost with no payoff.

This is also where **research prioritization** belongs, because not every
investigative question is worth answering with the same rigor, and
treating all of them as equally important is the most common source of
wasted research budget. Cooper and Schindler state the general rule — a
question should be dropped if the cost of discovering its answer exceeds
the value that answer would add to the decision [B19] — and Hubbard's
**value of information** gives it a form precise enough to compute rather
than merely assert, which Part IV develops formally. The intuition is
simple enough to use right away, without the Chapter IV machinery: ask, for
each candidate piece of research, "if we already knew the true answer here,
how differently would we act, and how much would that different action be
worth?" A variable that could change the decision by a large amount, and
about which the team is currently very uncertain, is worth researching even
if it is expensive to measure; a variable the team is already fairly
confident about, or one whose true value would not change the recommended
action either way, is not worth researching no matter how cheap it is to
measure. Hubbard documents a pattern — the **measurement inversion** — in
which the variables an organization actually spends its research budget
measuring are, empirically, often the variables with the *lowest*
information value, while the few variables that would truly change the
decision go unmeasured because no one asked this question before setting
the research plan [B26]. Hubbard is explicit that this finding is his own
unreplicated claim based on consulting experience rather than a controlled
study, and this book repeats that caveat rather than treating it as an
established empirical regularity [B26] — but the underlying logic (compute
information value before, not after, choosing what to research) is sound
independent of how often the inversion actually occurs in practice, and
should be run as a cheap first pass before committing budget to any
research plan.

### Hypothesis development

A hypothesis, in the sense fixed in Part I §7, is a tentative answer stated
specifically enough that evidence could favor a rival answer over it. Good
hypothesis development in business research has two disciplines layered on
top of this definition.

The first is **plurality**: generate more than one candidate explanation
before gathering evidence, and generate them from more than one analytic
strategy. Heuer's catalogue of four analytic approaches — situational logic
(reasoning from the specifics of the case at hand), applying a general
theory, reasoning by comparison to similar cases, and extrapolating recent
trends — is useful here precisely because each has a different, named blind
spot, and a hypothesis set built from only one of the four will inherit
that blind spot invisibly [B05]. A market-entry hypothesis generated purely
by analogy to a competitor's past entry (comparison) should be checked
against a situational-logic hypothesis built from the specific economics of
the current market, because the two will fail in different circumstances.

The second is **structuring the hypothesis set as a tree**, which connects
this section directly to issue trees (Section 4 below) and to the warrant
concept from argumentation theory. Booth, Colomb, and Williams's "warrant"
— the general, "when X, then Y" principle that licenses moving from a
specific piece of evidence to a specific claim — is the right tool for
auditing a hypothesis once stated, because it forces the researcher to make
explicit the general rule under which the evidence would actually support
the conclusion, and that general rule can then be tested for whether it is
true, whether it applies to this instance, and whether the intended
audience for the research will accept it as true [B06]. A hypothesis whose
warrant is "companies that cut price always gain share" is auditable and,
in most markets, false; stating it exposes the error before any pricing
experiment is run.

### Issue trees and problem decomposition

An issue tree takes a research question and breaks it into sub-questions
that are, ideally, Mutually Exclusive and Collectively Exhaustive (MECE):
together they cover every way the parent question could be answered, and
individually they do not overlap, so that evidence gathered for one branch
cannot silently double-count against another. Conn and McLean's treatment
in the collection is the most developed, distinguishing several tree types
by purpose: a **component tree** merely inventories the parts of a system
(useful for orientation, not for choosing where to spend analytic effort); a
**hypothesis tree**, read top-down, states a provisional answer and breaks
it into the sub-claims that would each have to be true for it to hold; and a
**deductive tree**, built from an identity that is true by construction
(profit = revenue − cost; ROIC = margin × turnover), is the strongest form
because its branches are not merely plausible but mathematically guaranteed
to recompose into the parent quantity [B01]. Their worked Hechinger-versus-
Home-Depot case — two home-improvement retailers earning similar return on
invested capital through opposite combinations of margin and turnover — is
the collection's clearest demonstration that a deductive tree can reveal
genuinely different underlying business models that a single aggregate
number (ROIC itself) would have hidden [B01].

A second discipline, equally important and more often skipped, is
**pruning**: having built a MECE tree, most branches should not receive
equal analytic effort. Conn and McLean's impact-versus-ability-to-affect
screen — rating each branch by how much it could move the final answer and
by how much the team can actually learn about or influence it within the
project's constraints — is the practical link back to the information-value
reasoning of Section 2: a branch with high impact but low learnability
(for instance, a macroeconomic variable no one on the team can forecast
better than the market already has) is a candidate for a stated assumption
rather than a research branch, while a branch with both high impact and
genuine learnability is where the research budget should concentrate [B01].

A worked illustration, built first-principles style (Part I §2) and then
cross-checked against the systems-thinking caution of Part I §6, shows how
this works end to end. Suppose the management question is whether to launch
a subscription add-on to an existing product. A deductive tree built on the
unit-economics identity (incremental annual profit = adopters × annual
contribution margin per adopter − fixed cost of the add-on) immediately
produces three MECE branches: how many existing customers will adopt, what
margin each adopter contributes, and what the add-on costs to build and
run. Each branch can now be screened for impact and learnability
separately. The fixed cost branch is usually high-learnability (an internal
engineering estimate can bound it tightly) and should be measured directly
rather than researched extensively. The adoption-rate branch is usually
high-impact and only moderately learnable without primary research (Part
III), and is the branch most likely to justify a dedicated customer study.
The margin-per-adopter branch may be reasonably assumable from existing
pricing data. Only after this screening — not before — does the team decide
where the primary-research budget in Parts III and VI actually goes. The
systems-thinking caution from Part I matters here too: if the add-on's
adoption changes the churn rate of the base product (a plausible feedback
loop), the deductive tree above has implicitly assumed away that loop by
treating "adopters" as an independent flow, and the research plan should at
minimum state this as a flagged assumption rather than let the tree's
apparent exhaustiveness suggest otherwise.

### Research design and method selection

Research design is the set of choices — qualitative or quantitative or
mixed, cross-sectional or longitudinal, exploratory or confirmatory,
experimental or observational — that determines what kind of claim the
eventual evidence can support, independent of how carefully any single step
is executed. Saunders, Lewis, and Thornhill's recurring argument, echoed by
Cooper and Schindler, is that there is no universally best design: each
choice is justified only by fit to the research question, and the same
question answered with the wrong design produces evidence that cannot
actually bear the weight the decision needs it to carry, however rigorously
that wrong design is executed [B32] [B19]. A frequent instance in business
practice is using a cross-sectional customer survey — a single snapshot in
time — to answer a question that is actually about a trend or a causal
effect of a planned change; the design cannot support the inference no
matter how large the sample, because nothing about the design observes the
thing that changed. Part III works through the full menu of primary and
secondary methods in detail; this section's job is only to establish the
ordering principle for choosing among them: the research question's
structure (does it ask "what exists," "what changed," or "what would happen
if we changed X") determines the admissible family of designs *before* cost,
convenience, or familiarity are allowed to narrow the choice further.

Saunders, Lewis, and Thornhill's broader framing situates this design
choice inside a layered set of decisions — a research philosophy
(assumptions about what counts as knowledge and how it is obtained,
positioned on continua rather than as fixed camps), a reasoning approach
(deductive, from theory to test; inductive, from observation toward
pattern; or abductive, moving back and forth between the two), a strategy
(survey, case study, experiment, action research, and others), and finally
the specific techniques and procedures — with the warning that these layers
should be chosen consciously and in this order, because a technique chosen
first, by convenience or habit, will quietly constrain which philosophical
and design choices still appear available afterward [B32]. Yin's treatment
of the case study as a strategy deserves a specific mention here because it
is widely under-rated in business practice: a case study is not "an example
used for illustration" but a defensible design choice when the research
question is a "how" or "why" question about a contemporary phenomenon in
its real context, where the researcher has no control over events — exactly
the condition that rules out an experiment and makes a case study the
*right* design rather than a fallback one [B16]. Part X's worked cases in
this book follow Yin's logic model and multiple-source triangulation
discipline for exactly this reason.

### Selecting appropriate methods and the method-selection map

Pulling Sections 1 through 5 together, the method-selection question a
researcher (human or AI agent) actually needs answered before starting
primary data collection is: given this specific research question, this
decision context, and this budget and time constraint, which method family
in Part III and Part IV can produce evidence that would actually change the
decision-maker's probability estimate, and at what cost? The chapters that
follow answer this question method by method; the discipline established
here is to run the question *before* opening the method chapters, using the
following filter in order:

1. What type of claim does the research question make — descriptive ("what
   exists"), relational ("what is associated with what"), or causal ("what
   would happen if we changed X")? Causal claims require either an
   experiment or a specific identification strategy (Part IV §9); no amount
   of correlational data collected under the wrong design substitutes for
   this.
2. Does the answer already exist, cheaply, in a credible secondary source?
   Cooper and Schindler's and Saunders, Lewis, and Thornhill's secondary-data
   evaluation sequences — assess overall and precise suitability before cost
   — belong here, and Hubbard's point that a cheap, approximate, unbiased
   observation usually beats an expensive one that merely looks precise
   applies with particular force to the temptation to commission new
   primary research before checking what is already known [B19] [B32] [B26].
3. Given the information-value screen of Section 2, is this branch worth a
   dedicated primary-research effort at all, or should it be carried
   forward as a flagged assumption with a stated range (Part IV's sensitivity
   and scenario tools)?
4. Only once 1-3 have narrowed the field does the remaining choice become a
   question of instrument design (Part III) and sample size and precision
   (Part IV) — the stage at which most research-methods textbooks, including
   several in this collection, actually begin, which is exactly why framing
   and prioritization (Sections 1-2 of this Part) are treated here as prior
   and separate steps rather than as part of method selection itself.

The remainder of this book is organized to answer each stage of this
filter in turn: Part III for the primary and secondary evidence-gathering
methods implied by step 2, Part IV for the quantitative and causal
machinery implied by step 1 and step 4, and Parts V through VIII for the
domain-specific applications — markets, products, pricing, and strategic
decisions — in which the whole sequence of this Part is run in practice.

## Part III — Evidence and Research Methods

Part II established what question to ask and when a research branch is
worth pursuing at all. This Part works through the methods available for
actually gathering evidence once that decision has been made, organized
around a single governing question that recurs in every section: what does
this method let you claim, and what does it not let you claim, regardless of
how well it is executed?

### Primary and secondary research, and desk research first

**Secondary research** uses data and findings someone else already
collected, for a purpose that may or may not match yours. **Primary
research** collects new data for your specific question. The ordering
discipline established in Part II §6 applies again here with more detail:
desk research — a disciplined search of existing secondary sources — should
be exhausted, or at least seriously attempted, before any primary study is
commissioned, both because it is almost always cheaper and faster and
because it frequently reveals that the research question has already been
partly or fully answered, or that the "obvious" primary design has a known
flaw someone else already discovered.

Malhotra's and Cooper and Schindler's secondary-source evaluation
sequences converge on the same checklist, usefully organized as a funnel:
first assess *overall suitability* — does this source even cover the
topic, population, and time period you need — then *precise suitability* —
does it define its variables and units the way you need them defined — and
only then weigh *cost against benefit*, because a source that passes the
first two filters but is expensive to obtain may still not be worth it once
a primary alternative is costed [B19] [B27] [B32]. Malhotra's six specific
evaluation criteria — purpose, scope, authority, timeliness, and especially
the recurring warning to separate an *original* source from an *acquired* or
secondary report of someone else's original data — matter because a chain of
citations (a report citing a report citing a survey) degrades information
quality at each link, often without stating the original sample size, method,
or margin of error, and a researcher who cites the last link in the chain as
though it were the first is importing an unstated and unverifiable amount of
error [B27]. Hubbard's complementary point, made from the measurement side
rather than the methods side, is that an imperfect secondary source used
with its limitations stated is almost always better than no estimate at all,
and that managers routinely over-weight the absence of a perfect data source
as a reason to default to an unstated, ungrounded guess instead [B26] — the
discipline is to compare the secondary source's error against the
unstated-guess alternative, not against an unattainable perfect source.

### Qualitative research: interviews and observation

Qualitative methods answer "what is happening and why," in depth, for a
small number of cases, and are often mis-specified in business practice as
a cheap, informal substitute for a survey rather than as a distinct,
disciplined method with its own validity criteria.

**Interviews.** The collection's sharpest, most business-specific treatment
of interviewing is Fitzpatrick's "Mom Test": a good customer interview
question is one your own mother could not answer in a way that makes you
feel good about your idea without actually testing it, because she loves
you and wants to be supportive [B02]. The operational version of this
principle is to ask about specific past behavior and past decisions ("talk
me through the last time you tried to solve this problem" or "what did you
actually do after that, and what did it cost you") rather than about
hypothetical future behavior ("would you buy this?" or "would you use a
product that did X?") — because stated future intent is cheap to express
and systematically overstates real willingness to act, while a account of a
specific past episode is harder to fabricate and carries real information
about an actual decision that was actually made. This distinction is a
specific, teachable instance of Part I's warning about unfalsifiable,
feel-good evidence: a hypothetical-intent question almost never produces an
answer that would disconfirm the interviewer's hope.

**Observation.** Cooper and Schindler's four-criterion test for when
observation counts as legitimate scientific inquiry — the behavior must
serve a specific research purpose, be planned and recorded systematically,
be checkable for reliability and validity, and not depend on reports from
the people being observed — is the dividing line between disciplined
observation and anecdote collection dressed up as fieldwork [B19]. Their
accompanying warning about inferring motive or future behavior from
physical traces (counting discarded packaging, browsing logs, foot-traffic
patterns) applies Part I's evidence-evaluation standard directly: a trace is
consistent with many underlying behaviors, and the researcher must state,
before collecting it, what alternative explanations the trace cannot rule
out.

**Case study as a qualitative strategy in its own right.** Yin's treatment,
already introduced in Part II §5, belongs here in full because it supplies
the specific quality controls that keep an in-depth qualitative study from
collapsing into an anecdote. Four tests apply across the whole life of a
case study — construct validity (are the measures used actually capturing
the concept under study, checked via multiple sources of evidence and a
chain of evidence that a reader could retrace), internal validity (for
explanatory cases, has the analysis ruled out rival explanations, not just
supported the favored one — the direct case-study analogue of Part I's
falsifiability standard), external validity (does the finding generalize
*analytically*, to a theory or a class of situations, rather than
*statistically*, to a sampled population — a distinction many
business readers get wrong when they dismiss a single well-designed case
for having "too small a sample," which mistakes the generalization logic
being used), and reliability (could another researcher, following the same
protocol, arrive at the same documented findings) [B16]. Yin's single most
important operational rule, and one business case research violates
constantly, is that **triangulation means multiple independent sources
converging on the same finding, not several sources each separately
described in the write-up**: an interview-only "case study" is, by Yin's own
definition, properly called an interview study, not a case study, because
it has not actually triangulated anything [B16].

### Surveys and questionnaire design

A survey asks a sample of respondents a fixed set of questions and treats
the resulting answers as data. Two separate quality questions apply, and
business practitioners frequently fix one while ignoring the other: is the
*question* well designed, and is the *sample* well drawn (addressed in
Section 5 below)?

Malhotra's distinction between **direct** and **indirect (disguised-
purpose)** questioning is a practical application of Part I's motivated-
reasoning material: when a question's purpose is obvious and the socially
desirable answer is clear, direct questioning invites a biased response
(social-desirability bias), and indirect techniques — projective questions,
third-person framing, or behavioral proxies — can recover a more honest
signal at the cost of noisier, harder-to-interpret data [B27]. Cooper and
Schindler's **total error** framework gives the right way to think about
survey quality overall: total survey error splits into *random sampling
error*, which shrinks predictably with sample size and is the only error
term most untrained users of survey data think about, and *nonsampling
error* — nonresponse bias (who didn't answer, and whether they differ
systematically from who did) and response error (bad question wording,
interviewer effects, deliberate misreporting) — which does not shrink with
sample size at all and is, in most real business surveys, the larger of the
two terms [B19]. A larger sample size makes a biased survey's wrong answer
more precisely wrong; it does not fix the bias.

Questionnaire design itself benefits from Malhotra's four-level measurement
taxonomy (nominal, ordinal, interval, ratio), because the scale a question
produces fixes, in advance, which statistics can later be legitimately
computed on it — averaging a 1-to-5 satisfaction rating as though it were an
interval scale is a common and specific instance of a measurement-level
error that Part IV revisits formally [B27]. Saunders, Lewis, and
Thornhill's practical linkage of each questionnaire item back to a specific
investigative question via a data-requirements table closes the loop with
Part II: every question on a survey instrument should trace to a stated
investigative question, and any investigative question without a
corresponding item is a design gap worth catching before fieldwork, not
after [B32].

### Sampling and measurement

**Sampling** answers who, or what, actually gets observed, and how
confidently the observed group's answer can be extended to the group the
decision is actually about. Saunders, Lewis, and Thornhill's procedural
chain — define the population, choose a sampling frame, choose probability
or non-probability sampling, determine sample size for the required
precision, and check actual against planned response rates — gives the
mechanical steps; their response-rate correction formula (adjusted sample
size needed = target sample size × 100 ÷ expected response rate %) is a
concrete, checkable piece of arithmetic worth running before fieldwork
starts rather than discovering the shortfall after it [B32]. The deeper
point, which the formula alone does not convey, is the distinction between
probability sampling (every unit in the population has a known, nonzero
chance of selection, which is what licenses the formal sampling-error
mathematics in Part IV) and non-probability sampling (convenience, snowball,
quota, purposive), which can still be useful — especially for qualitative
and exploratory work — but does not license a margin-of-error statement,
because the selection probabilities that formula requires are unknown. A
survey of "500 respondents" drawn by convenience (an opt-in online panel, a
trade-show booth) does not get a valid 95% confidence interval merely
because 500 is a respectable-sounding number; the formal uncertainty
machinery in Part IV requires the probability-sampling assumption to hold in
the first place.

**Measurement**, as fixed formally by Cooper and Schindler, is a three-step
process: select the observable events or properties that stand in for the
underlying concept, develop a rule for mapping observations to numbers or
categories, and apply that rule consistently [B19]. The assumptions built
into the mapping rule determine the measurement level obtained (nominal,
ordinal, interval, ratio), and — the rule most often ignored in practice —
measurement can always be degraded to a lower level after the fact (an
interval-scale income figure can always be bucketed into ordinal income
brackets) but never upgraded (an ordinal 1-to-5 agreement scale cannot
retroactively be treated as if it had interval properties just because
treating it that way would make a desired statistical test available)
[B19]. This single rule, applied honestly, eliminates a large share of
the statistical misuse business research otherwise produces, and Part IV
builds directly on it when discussing which descriptive and inferential
statistics are valid for which scale type.

### Source credibility and triangulation (Figure III-1)

<!-- visual:V4 -->

Figure III-1 (manuscript/figures/part3_fig1_evidence_quality.png; generator
manuscript/scripts/fig_part3_evidence_quality.py) summarizes this section
and Part I §7 together in one diagram: three independently-failing source
types (a secondary statistic, a qualitative interview, an observational
trace) converging on the same candidate finding is triangulation; any one
of them alone, however large or well-executed, is not. The figure's right
side reproduces Part I §7's fact/hypothesis/assumption/judgment ladder as
a visual checklist to run against any "finding" before it is written down
as established.

Evaluating the credibility of a piece of evidence is a skill this
collection's intelligence-analysis sources treat with unusual explicitness,
because an analyst routinely works from sources that cannot be directly
verified and whose reliability must be judged from secondary signals. The
Quality of Information Check from the structured-analytic-techniques
literature is the most transferable version: maintain an explicit register
of each source's provenance, note whether a report is original reporting or
a recollection or restatement of earlier reporting, and flag any downstream
judgment that depends on a single, unconfirmed source so that a later
correction to that source propagates visibly rather than silently through
the analysis [B44]. This generalizes Section 1's original-versus-acquired
distinction for secondary data into a standing discipline for every piece of
evidence entering a research project, primary or secondary.

**Triangulation**, introduced in Section 2 via Yin's case-study standard,
is the general countermeasure: seek convergence on the same finding from
methods or sources with different, non-overlapping failure modes, so that a
systematic flaw in one method (a biased survey panel, a leading interview
question, a selectively reported secondary statistic) is unlikely to
produce the same wrong answer in an independently designed source. The
discipline requires more than merely gathering several sources — Yin's
point that a report must show the sources actually *converging on* a single
finding, not simply listed alongside it, is what distinguishes real
triangulation from source-padding [B16]. Heuer's Analysis of Competing
Hypotheses, covered formally in Section 6, is the matrix tool for performing
this convergence check in a structured, auditable way rather than relying
on a narrative impression that "the evidence all points the same direction."

### Intelligence analysis as a model for business evidence discipline

The intelligence-analysis tradition in this collection — Heuer's
foundational psychological account, its successor manual of structured
analytic techniques, and the shorter tradecraft primer derived from the
same lineage — is included in a business-research book because its central
problem is business research's central problem in a more extreme form:
drawing a defensible, decision-relevant conclusion from incomplete,
ambiguous, and partly unreliable evidence, under time pressure, where being
wrong has real consequences, and where the analyst's own prior beliefs are
a documented source of error rather than a neutral background condition
[B05] [B34] [B44].

Three tools from this tradition generalize directly to business practice
and deserve a place in any team's standing research process, not only in
intelligence work:

- **Analysis of Competing Hypotheses (ACH).** Build an explicit matrix with
  the candidate hypotheses as columns and each piece of evidence as a row;
  for each cell, judge whether the evidence is consistent, inconsistent, or
  irrelevant to that hypothesis — then select the hypothesis with the
  *fewest* strong inconsistencies, not the one with the most supporting
  evidence, because nearly every hypothesis will accumulate some supporting
  evidence, while genuinely diagnostic evidence is the evidence that is
  inconsistent with some hypotheses and not others [B05] [B44]. This is
  Part I's falsifiability standard turned into a procedure a team can
  actually run on a whiteboard.
- **Key Assumptions Check.** Before finalizing a conclusion, list every
  assumption the argument depends on, rate each as well-supported, untested,
  or questionable, and explicitly ask what would change if each assumption
  turned out to be false — a direct operationalization of Part I §7's
  fact/assumption/hypothesis/judgment distinction, designed specifically to
  catch assumption laundering before it reaches a final recommendation [B34]
  [B44].
- **Structured dissent (Devil's Advocacy, Team A/Team B, Red Teaming).**
  Assign someone the explicit, legitimized role of arguing the case against
  the team's leading conclusion, with the understanding that this is a
  process role rather than a personal position — Galef's point from Part I
  §4 that pointing out bias rarely removes it applies here too, which is why
  these techniques work by changing the *process* (a designated, sanctioned
  role) rather than by asking individuals to self-correct their own
  motivated reasoning [B34] [B44] [B40].

These techniques share a design principle worth stating explicitly because
it recurs throughout this book: they do not claim to guarantee a correct
answer, and the source literature is unusually honest about this —
structured analytic techniques are presented as reducing a specific,
named error and leaving an auditable trail, not as a formula that produces
truth [B34]. That is exactly the right standard to hold every method in
this book to, including the quantitative ones in Part IV.

### Critical appraisal of external evidence (reading other people's research)

Business research routinely has to evaluate a published study, an industry
report, or a vendor's efficacy claim rather than produce new evidence from
scratch, and Greenhalgh's structured-appraisal method, developed for
clinical literature, transfers with almost no modification. The governing
instruction is not to accept a finding on the authority of its source (a
prestigious journal, a well-known consultancy, a confident presenter) but to
work through a short, type-specific question list: what kind of study is
this, was it designed in a way that could support the kind of claim it is
making (the causal-versus-correlational distinction from Part II §5 applies
directly here), was the sample adequate and representative, and — a
separate, final step too often skipped — does the finding, even if sound in
its own context, actually apply to your specific situation [B11].
Greenhalgh's "statistics for the non-statistician" chapter supplies a
specific warning this book repeats in Part IV: relative measures of effect
(relative risk reduction, odds ratios) make an effect look larger than
absolute measures (absolute risk reduction, numbers needed to treat) do,
and a vendor or a journalist citing only the relative figure — "reduces
churn risk by 40%" without stating the absolute base rate it is 40% of — is
a specific, checkable form of the evidence-evaluation discipline from
Section 6 [B11].

### Research ethics

Ethical research practice in a business context is organized, following
Cooper and Schindler, around the obligations owed to four distinct parties:
the research participant (informed consent, privacy, the specific
distinction between privacy — a right to be let alone — and confidentiality
— a promise about how collected data will be handled), the sponsor (honest
reporting of unfavorable findings, not merely favorable ones), the
researcher and research team (professional competence, honest attribution),
and the research profession as a whole (not fabricating or distorting
results in ways that would mislead future researchers relying on the
published record) [B19]. The most operationally useful piece of this
framework for a practitioner is Cooper and Schindler's four-step response
sequence for a sponsor-driven unethical request (one that asks the
researcher to suppress unfavorable findings, to leading-question a survey
toward a predetermined conclusion, or to misrepresent a sample as more
representative than it is): explain why the request is a problem, explain
the consequence if it is not corrected, propose an alternative that serves
the sponsor's legitimate interest without the ethical violation, and refuse
to proceed if none of the previous steps succeed [B19]. Booth, Colomb, and
Williams's related point from the research-writing side — that a researcher
is accountable not merely for the result they report but for the whole
chain of evidence and reasoning behind it, and that this accountability
cannot be outsourced to a source they are merely citing — closes the loop
back to Section 5's evidence-provenance discipline: a researcher who passes
along an unverified claim with full citation has still made themselves
responsible for it [B06].

The chapters that follow in Part IV formalize the statistical and causal
machinery this Part's methods feed into; the governing discipline carried
forward from here is unchanged — every method in this book produces a
specific, bounded kind of evidence, with a specific, nameable set of things
it cannot tell you, and stating that boundary honestly is part of the
method, not an optional caveat appended afterward.

## Part IV — Statistics, Mathematics, and Uncertainty

Every method in Part III produces evidence with error attached to it —
sampling error, measurement error, selection bias — and Part I established
that research exists to move a probability, not to produce certainty. This
Part supplies the quantitative vocabulary for doing that honestly: stating
how much a number should be trusted, how to combine evidence with prior
belief, when a pattern in data supports a causal claim and when it does
not, and how to carry uncertainty all the way through to a decision rather
than discarding it at the first opportunity. Every formula below follows
the nine-step standard fixed in the project brief: real problem, intuition,
formula, variable definitions, assumptions, a worked numerical example,
a business-language interpretation, failure conditions, and the decision
consequence. Figures and worked numbers in this Part were generated and
checked independently in Python (manuscript/scripts/fig_part4_distributions.py
and the code blocks inline below); none are copied from any source book.

### Descriptive statistics: summarizing before inferring

<!-- visual:V1 -->

Before asking what a number implies about a wider population (Sections 4-8),
first describe the data actually in hand accurately. Spiegelhalter's PPDAC
cycle — Problem, Plan, Data, Analysis, Conclusion — is the right frame to
hold throughout this Part, because most of the statistical failures he
catalogues occur before any inferential test is run: an unrepresentative
sample, a poorly defined variable, or a chosen summary statistic that hides
rather than reveals the shape of the data [B03]. The mean is the right
summary for symmetric, outlier-light data; the median is the right summary
once a distribution is skewed (household income, deal sizes, time-to-close)
because a few very large values can pull the mean far from where most of
the data actually sits — a single $50M enterprise deal can make an
"average" deal size figure meaningless for a sales team whose typical deal
is $20K. Reporting a measure of spread (standard deviation, interquartile
range) alongside any central-tendency figure is not optional: a mean churn
rate of 5% with a standard deviation of 1% describes a stable, predictable
business; a mean of 5% with a standard deviation of 8% describes one
where some cohorts are churning catastrophically while others are not
churning at all, and the two situations call for entirely different
interventions despite an identical headline number.

### Probability and conditional probability

**The real-world problem.** Business decisions routinely depend on
statements of the form "given what we have just observed, how likely is
the thing we actually care about" — given a positive response to a
screening questionnaire, how likely is this lead to actually convert;
given a defect found in a sample, how likely is the batch to be
defective. Plain probability answers "how likely is X"; conditional
probability answers the more useful question, "how likely is X, given that
we already know Y."

**Intuition.** Base rates matter enormously and are the thing intuitive
judgment most reliably ignores (Part I §4). A test can be quite accurate
in isolation and still produce mostly wrong-footed conclusions in practice,
if the thing being tested for is rare.

**Formula.** The definition of conditional probability is
P(X | Y) = P(X and Y) / P(Y), and Bayes' theorem — derived directly from
this definition applied twice — gives
$$
P(X \mid Y) = \frac{P(Y \mid X)\, P(X)}{P(Y)}
$$

Here P(Y) is expanded as
P(Y) = P(Y | X)·P(X) + P(Y | not X)·P(not X).

**Variables.** P(X) is the *prior* probability of the hypothesis of
interest before the new evidence; P(Y | X) is the *likelihood* of
observing the evidence if the hypothesis is true; P(Y | not X) is the
likelihood of the same evidence under the alternative; P(X | Y), the
*posterior*, is the updated probability of the hypothesis given the
evidence.

**Assumptions.** The prior must be a genuine, stated belief (not reverse-
engineered to produce a convenient posterior, which is exactly the
motivated-reasoning failure of Part I §4); the likelihoods must come from
an actual measured or defensible rate, not a guess dressed up as a known
quantity; and the two groups (X and not-X) must be exhaustive and
correctly defined.

**Worked numerical example (verified in Python; Figure IV-2).** A sales
team screens inbound leads with a short questionnaire. Historically, 10%
of all inbound leads turn out to be genuinely qualified (the prior,
P(qualified) = 0.10). The questionnaire correctly flags 80% of genuinely
qualified leads as positive (P(positive | qualified) = 0.80) but also
flags 20% of unqualified leads as positive by mistake
(P(positive | not qualified) = 0.20). What is the probability that a lead
who screens positive is actually qualified?

```
P(positive) = 0.10 × 0.80 + 0.90 × 0.20 = 0.08 + 0.18 = 0.26
P(qualified | positive) = (0.10 × 0.80) / 0.26 = 0.08 / 0.26 ≈ 0.3077
```

**Interpretation in business language.** A positive screen raises the
probability a lead is genuinely qualified from 10% to about 31% — a real
and useful improvement, but far short of the 80% figure an unwary reader
might associate with "80% accurate." The reason is that unqualified leads
vastly outnumber qualified ones, so even a modest 20% false-positive rate
among that much larger group generates more false positives in absolute
terms (18 per 100 leads) than true positives from the smaller qualified
group (8 per 100 leads).

**When the method fails.** The calculation is only as good as the stated
likelihoods; if the questionnaire's true-positive and false-positive rates
were never actually measured against a known outcome (did the "qualified"
leads really close, verified later?), the posterior is precise-looking
arithmetic built on an unverified assumption — a case of Part I's
"assumption laundering" dressed in numbers.

**Decision consequence.** The sales team should not treat a positive screen
as a qualification decision by itself; it should treat it as a 3× increase
in priority relative to an unscreened lead, still requiring a further,
cheaper confirming step (a qualifying call) before committing expensive
sales resources — exactly the Section 2 of Part II logic of value of
information applied sequentially rather than in one shot.

### Bayesian reasoning as an ongoing discipline, not a one-time calculation

<!-- visual:V2 -->

Silver's and Spiegelhalter's shared point, generalizing Section 2, is that
Bayesian reasoning is most useful as a habit of *sequential* updating
across many small pieces of evidence rather than a single large calculation
run once [B09] [B03]. Silver's worked example of updating belief about
whether a terrorist attack is in progress — from a prior near 1-in-20,000
to 38% after one confirmed plane hitting a building to over 99.99% after a
second — illustrates how fast a well-calibrated Bayesian process can move
once genuinely diagnostic evidence accumulates, which is the mirror image
of Section 2's lead-screening example, where weakly diagnostic evidence
(a 60-point swing in likelihoods between groups) moved the posterior only
modestly [B09]. The operational rule carried forward into every later
Part of this book: state a prior explicitly before looking at new evidence,
state how diagnostic you expect the new evidence to be, and only then look
at the result — reversing this order (looking at the data first, then
backfilling a "prior" that makes the posterior match what you already
believed) defeats the entire exercise and is a specific, quantifiable form
of motivated reasoning.

### Probability distributions

**The real-world problem.** A single point estimate for an uncertain
quantity (expected monthly revenue, time-to-close, defect rate) discards
the information about how wrong that estimate might be. A probability
distribution keeps that information.

**Intuition.** Most naturally occurring, additively-generated business
quantities (the sum of many small independent effects — total sales
across many customers, aggregate measurement error) cluster symmetrically
around a central value and are reasonably described by the **normal
distribution**; quantities bounded at zero and generated by multiplicative
processes (time between failures, deal sizes) are often better described
by **lognormal** or **exponential** distributions; and the number of
successes in a fixed number of independent yes/no trials (conversions out
of a fixed number of impressions) follows a **binomial distribution**,
which for large sample sizes is well approximated by a normal distribution
via the Central Limit Theorem (Section 5).

**Formula (normal distribution).**
$$
f(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)
$$

Here μ is the mean and σ the
standard deviation. A central, reusable fact: for a normal distribution,
approximately 90% of the probability mass lies within μ ± 1.645σ, and 95%
lies within μ ± 1.96σ.

**Worked example (Figure IV-1, verified numerically).** A product team
estimates monthly demand for a new feature at a mean of 100,000 users with
a standard deviation of 15,000, based on comparable past launches. The 90%
interval is 100,000 ± 1.645×15,000 = [75,325, 124,675]. Reporting "we
expect roughly 75,000 to 125,000 monthly users, most likely around
100,000" is a more honest and more useful statement to a capacity-planning
team than "we expect 100,000 users," because it lets that team size
infrastructure against the upper tail rather than the point estimate alone.

**When the method fails.** Many business quantities are not well
approximated by a normal distribution — demand for a hit product, time
to close an enterprise deal, or losses from a rare operational failure
often have a long right tail that a symmetric normal distribution
understates badly. Hubbard's warning that an exact-looking number reported
without any stated range is itself a red flag applies with particular
force here: before choosing a distributional shape, check whether the
quantity in question is naturally bounded at zero, naturally skewed, or
naturally rare-and-extreme, and choose lognormal, exponential, or a fat-
tailed alternative accordingly rather than defaulting to the normal
distribution out of familiarity [B26].

### Sampling uncertainty and the Central Limit Theorem

**The real-world problem.** A sample mean or sample proportion computed
from, say, 400 surveyed customers is not the true population mean; it is
one estimate drawn from a distribution of estimates that would result from
repeating the survey many times.

**Intuition.** However the individual customer responses are distributed,
the *distribution of the sample mean* across repeated samples becomes
approximately normal as sample size grows — this is the Central Limit
Theorem, and it is the reason confidence intervals (Section 6) can be
computed for almost any quantity without knowing the underlying
population's exact distribution.

**Formula.** The standard error of a sample mean is SE = σ / √n, where σ is
the population standard deviation (or its sample estimate) and n is the
sample size. For a sample proportion p, SE = √[p(1−p) / n].

**Worked example.** A survey of n = 400 customers finds 30% say they would
renew their subscription at a higher price. SE = √(0.30 × 0.70 / 400) =
√(0.21/400) = √0.000525 ≈ 0.0229, or about 2.3 percentage points. A 95% CI
is therefore roughly 30% ± 1.96 × 2.3% ≈ 30% ± 4.5%, or [25.5%, 34.5%].

**When the method fails — the warning carried over from Part III.** This
formula assumes **probability sampling** with a known, nonzero selection
chance for every population member; it says nothing about nonresponse bias
or response error (Part III §3). Quadrupling the sample size to n=1,600
would shrink the standard error by half (to about 1.15 points) but would
do nothing at all to fix a biased sampling frame — a classic case of a
precise-looking number built on an unaddressed, larger source of error.

### Confidence intervals

**The real-world problem.** A single point estimate invites false
precision; a confidence interval states a range together with the
procedure's long-run reliability.

**Formula.** A 95% confidence interval for a mean is
estimate ± 1.96 × SE (using the normal approximation justified by the
CLT for reasonably large samples).

**The correct interpretation, stated carefully because it is widely
mis-stated.** A 95% confidence interval does **not** mean "there is a 95%
probability the true value lies in this specific interval" — in the
classical (frequentist) framework the true value is fixed, not random, and
either is or is not in this particular interval. It means: if this same
sampling and estimation procedure were repeated many times, about 95% of
the resulting intervals would contain the true value. This distinction
matters in practice because it is exactly the gap that Bayesian credible
intervals (built from Section 3's posterior distributions) close — a
Bayesian credible interval *does* support the direct probability statement
a business audience actually wants to make, at the cost of requiring an
explicit prior. Spiegelhalter's practical advice, consistent with this
book's standard throughout, is to report the number alongside a plain-
language translation rather than the formal frequentist definition verbatim,
while keeping internally clear about which claim is actually being made
[B03].

**When the method fails.** Silver's forecaster-calibration case is the
sharpest illustration in the collection: an economic forecasting group's
stated 90% intervals for GDP growth missed the true value 6 times over 18
years of forecasts, against roughly 2 misses implied by a correctly
calibrated 90% interval — meaning the group's real, empirical 90% interval
should have been roughly twice as wide (about ±3.2 points) as the one they
reported [B09]. A confidence interval is only as trustworthy as the model
that generated it; an interval computed from a demonstrably miscalibrated
process should be widened using exactly this kind of track-record check
before being presented to a decision-maker as reliable.

### Hypothesis testing

**The real-world problem.** You want to know whether an observed
difference (conversion rate between two product versions, revenue between
two customer segments) reflects a real effect or could plausibly be
explained by sampling noise alone.

**Intuition.** Hypothesis testing asks: assuming there is really no effect
(the **null hypothesis**), how surprising is the data we actually
observed? If it would be very unusual under "no effect," that counts as
evidence against the null — not proof that a specific alternative is true.

**Formula (two-sample test of proportions, as used in A/B testing).**
z = (p₁ − p₂) / SE_diff, where
SE_diff = √[ p̂(1−p̂)(1/n₁ + 1/n₂) ], p̂ is the pooled proportion across both
groups, and z is compared to the standard normal distribution to obtain a
p-value.

**Worked example.** Version A converts 500 of 10,000 visitors (5.0%);
version B converts 560 of 10,000 (5.6%). Pooled p̂ = 1060/20000 = 0.053.
SE_diff = √[0.053 × 0.947 × (1/10000 + 1/10000)] = √[0.0502 × 0.0002] ≈
√0.00001004 ≈ 0.00317, or 0.317 percentage points. z = (0.056 − 0.050) /
0.00317 ≈ 1.89, corresponding to a two-sided p-value of about 0.059 — not
quite below the conventional 0.05 threshold.

**Interpretation in business language.** The 0.6-percentage-point lift is
suggestive but, at this sample size, not quite strong enough by the
conventional threshold to rule out chance as the explanation; the decision
is not automatically "ship" or "discard" but "the evidence is borderline —
is the cost of running longer lower than the expected value of resolving
this borderline result, per the value-of-information logic of Part II §2?"

**When the method fails, and why this collection treats statistical
significance with caution.** A p-value answers "how surprising is this
data under the null," which is not the same question as "how large or
business-relevant is the effect," and is not the probability the null
hypothesis is true. Spiegelhalter's chapter on false discoveries, and the
reproducibility-crisis material it documents, shows how "forking paths" —
testing many metrics, time windows, or segments and reporting only the one
that crossed the significance threshold — inflates the false-positive rate
far above the nominal 5%, exactly as Part I's warning against motivated,
after-the-fact evidence selection predicts [B03]. Kohavi, Tang, and Xu's
practical rule from large-scale online experimentation makes the same
point operationally: pre-register the primary metric (the Overall
Evaluation Criterion) before running the test, cap the number of metrics
treated as decision-relevant, and treat any result that looks too good to
be true as probably wrong until independently checked — a direct
application of "Twyman's law" [B45].

### Correlation and regression

<!-- visual:V3 -->

**The real-world problem.** You observe that two quantities move together
(marketing spend and revenue; employee tenure and performance ratings) and
want to describe and use that relationship.

**Formula.** The Pearson correlation coefficient is
r = Σ[(xᵢ−x̄)(yᵢ−ȳ)] / [ (n−1)·sₓ·s_y ], ranging from −1 (perfect negative
linear relationship) to +1 (perfect positive). Simple linear regression
fits ŷ = β₀ + β₁x by minimizing the sum of squared residuals, with β₁
(the slope) answering "how much does y change, on average, for a one-unit
change in x, as estimated from this data."

**Worked example (Figure IV-3, verified in Python).** A dataset of 40
simulated monthly observations was generated with a *known* true causal
slope of 1.80 (each additional $1k of marketing spend genuinely producing
$1.80 of revenue), plus a seasonal factor that happens to be correlated
with the timing of spend increases. The resulting correlation is r≈0.87,
and the plain ordinary-least-squares regression recovers a slope of
approximately 1.46 — visibly below the true value of 1.80, because the
regression attributes some of the seasonal effect to marketing spend
without controlling for it.

**Interpretation and the central caution.** The regression line describes
the data's association accurately; it does **not**, by itself, tell you
what would happen to revenue if you changed marketing spend by action
rather than merely observing it change — that is a causal question, and
Section 9 exists because correlation and causal estimation are genuinely
different quantities that happen to coincide only under specific,
checkable conditions.

**When the method fails.** Simple regression is biased by omitted
variables correlated with both x and y (as in the worked example above —
this is the **omitted-variable-bias** problem formalized in Section 9), by
measurement error in x (which biases the estimated slope toward zero, a
phenomenon called attenuation bias), and by using the wrong functional
form for a genuinely nonlinear relationship.

### Causal inference

**The real-world problem.** "What would happen if we raised the price" is
a different question from "what is the historical correlation between
price and sales," because past price changes were rarely made at random —
prices were typically changed *because* of something else going on
(a competitor's move, a cost increase, a demand signal), and that
"something else" is exactly the confounding factor that biased the
regression slope in Section 8's worked example.

**The potential-outcomes formalization.** Cunningham's and Angrist and
Pischke's shared framework defines a causal effect for a unit as the
difference between the outcome that unit would have had under treatment
and the outcome the *same* unit would have had without treatment — a
difference that can never be directly observed for any single unit,
because a given customer either was or was not shown the higher price, not
both [B10] [B28]. The simple comparison "average outcome among treated
minus average outcome among untreated" decomposes, in their shared
notation, into the true causal effect on the treated group *plus* a
**selection-bias** term reflecting how the treated and untreated groups
would have differed even without treatment [B28]. The entire discipline of
causal-identification strategy is about finding a design in which that
selection-bias term can be argued away, credibly, on stated assumptions.

**The identification toolkit, each with its load-bearing assumption
stated explicitly (Parts V-VII draw on all five):**

- **Randomized experiments (A/B tests).** By construction, treatment
  assignment is independent of every other factor, so the selection-bias
  term is zero by design, not by assumption — the reason Kohavi, Tang, and
  Xu call controlled experimentation "the most reliable way to establish
  causality" for product and pricing decisions where it is feasible [B45].
  Section 10 below covers the practical mechanics.
- **Instrumental variables (IV).** Requires a variable that shifts the
  treatment (the "jarring instrument" test: would you be surprised if it
  did not) but affects the outcome *only* through that treatment — the
  **exclusion restriction**, which cannot be tested directly and must be
  argued qualitatively [B10] [B28]. Angrist and Pischke's reduced-form
  heuristic — "if you can't see the effect in the simple relationship
  between the instrument and the outcome, it probably isn't there" — is a
  cheap sanity check before trusting a more complex IV estimate [B28].
- **Regression discontinuity (RDD).** Exploits a sharp eligibility cutoff
  (a credit-score threshold, a spend-tier boundary) under the assumption
  that units just above and just below the cutoff are otherwise
  comparable — checkable, in part, by verifying there is no suspicious
  bunching of units just on the favorable side of the cutoff (the McCrary
  density test) [B10] [B28].
- **Difference-in-differences (DD).** Compares the *change* over time in a
  treated group against the change in an untreated comparison group, under
  the **parallel-trends assumption** — that, absent treatment, the two
  groups would have moved together — checkable, though not provable, by
  examining whether the groups' trends matched *before* treatment began
  [B10] [B28].
- **Panel/fixed-effects methods.** Use repeated observations of the same
  units over time to control for any *stable, unobserved* characteristic
  of each unit, but cannot address a confounder that itself changes over
  time differently across units [B10].

**When causal inference fails regardless of technique.** Pearl and
Mackenzie's diagram-based account generalizes all five designs above into
one underlying logic: a causal estimate is only as credible as the
assumptions encoded in the causal diagram connecting treatment, outcome,
and any confounders, and "control for everything available" is not a safe
default — controlling for a variable that is actually a **collider**
(a common effect of two other variables) *creates* a spurious association
where none existed, rather than removing one [B36]. This is precisely the
failure mode Part VIII returns to when discussing why some analysts'
instinct to "add more controls to be safe" can make a regression worse,
not better.

### Experimental design and A/B testing

**The real-world problem, restated operationally.** Given the toolkit of
Section 9, randomized experimentation is the cleanest way to establish a
causal effect whenever it is feasible — but running one badly is easy and
common, and a false sense of rigor from "we ran an A/B test" can be worse
than an acknowledged correlation, because it is harder to question.

**The trust-before-trust-the-result sequence.** Kohavi, Tang, and Xu's
central operating principle, "Twyman's law" (a result that looks too good
or too surprising is probably wrong), motivates a set of checks that
should run *before* reading the headline result: a **sample ratio
mismatch (SRM)** check that the realized split between control and
treatment actually matches the intended randomization ratio (a failed SRM
check invalidates the entire experiment's inference, regardless of how
significant the headline metric looks), and an **A/A test** — running the
identical experience against itself — to confirm the measurement and
statistical pipeline produces a uniform distribution of p-values when there
is, by construction, no true effect [B45].

**Metric design.** An experiment needs a stated **Overall Evaluation
Criterion (OEC)** — the metric or weighted combination of metrics that
actually encodes the business's strategic goal — decided *before* the
experiment runs, plus **guardrail metrics** that must not regress even if
the OEC improves (a checkout flow change that raises short-term revenue by
making cancellation harder is a result most businesses should not want,
and a guardrail on complaint or return rate would catch it) [B45].

**Worked example, continuing Section 7's A/B test.** With the borderline
result from Section 7 (z≈1.89, p≈0.059), the Section 10 checklist applies
directly: before deciding to extend the test, first run the SRM check
(was the 10,000/10,000 split actually what was intended, or did a bug skew
real traffic allocation), and only then weigh the information-value
question from Part II §2 — is the expected cost of running longer lower
than the expected value of resolving the remaining uncertainty about a
0.6-point lift, given the guardrail metrics have not moved?

**When the method fails.** Randomization at the wrong unit (randomizing by
session when users return across sessions, or by user when a feature
spreads through peer effects between users in the same network) violates
the independence assumption the whole design rests on — a failure called
**interference**, which Kohavi, Tang, and Xu document can bias a measured
effect by an order of magnitude relative to a properly isolated design
[B45].

### Forecasting

Tetlock and Gardner's and Silver's shared argument, developed across two
independent research traditions (a government-sponsored forecasting
tournament and financial/political forecasting more broadly), is that
forecasting skill is real and partly learnable, not a matter of raw
intelligence or domain credentials, and is demonstrated specifically
through **calibration** — do events a forecaster calls "70% likely"
actually happen about 70% of the time, across many such forecasts — rather
than through any single prediction being right or wrong in isolation
[B15] [B09]. The learnable habits both sources converge on are concrete
enough to install as a team process: decompose the question into
components with known base rates (Fermi-style, connecting back to Part I
§2's first-principles discipline); start from an **outside view**
(the base rate for similar situations) before adjusting for the specific,
"inside view" details of the case at hand, because inside-view detail
reliably produces overconfident forecasts when used first; update beliefs
in small increments as new evidence arrives rather than in large swings
driven by the most recent data point (both over-reaction and under-reaction
are documented, scorable failure modes); and run structured postmortems on
every forecast once the outcome is known, scored against the explicit
probability stated in advance, not against a vague retrospective sense of
"we basically called it" [B15] [B09]. Silver's distinction between domains
where forecasting works well (fast feedback, stable underlying structure,
checkable predictions — weather, some sports) and domains where it
structurally fails (reflexive systems where the forecast itself changes
the outcome, sparse and noisy data, long causal chains from root cause to
observable outcome — most macroeconomic and some competitive forecasts) is
a necessary caution against applying Part I's systems-thinking material
naively: some business forecasting problems are simply not well suited to
precise point prediction no matter how disciplined the process, and the
honest response is a wider, explicitly stated range (Section 4) rather
than a false sense of achievable precision [B09].

### Sensitivity analysis

**The real-world problem.** A business model (a DCF valuation, a unit-
economics projection, a market-sizing estimate) combines many assumptions
into a single bottom-line number; sensitivity analysis asks which of those
assumptions the bottom line actually depends on.

**Method.** Vary one assumption at a time across its plausible range
(holding all others at their base-case value) and record how much the
output changes; rank the assumptions by the resulting swing to produce a
**tornado diagram** — the assumption with the widest swing in output goes
at the top. This directly operationalizes the issue-tree pruning logic
from Part II §4 (impact × learnability): an assumption with a wide
sensitivity swing and high remaining uncertainty is exactly the branch
that should receive further primary research before the model is trusted;
an assumption with a narrow swing can be fixed at a reasonable estimate
without further research regardless of how uncertain it nominally is,
because it does not move the answer enough to matter.

**Worked example.** A product's break-even unit volume depends on fixed
cost ($200,000), price ($50), and variable cost per unit ($30), via
break-even units = fixed cost / (price − variable cost) = 200,000 / 20 =
10,000 units. Varying price alone across a plausible ±10% range
($45 to $55) changes the contribution margin to $15-$25 and the break-even
volume to a range of 8,000 to 13,333 units — a swing of over 5,000 units.
Varying fixed cost alone across the same ±10% range ($180,000 to $220,000)
changes break-even volume to 9,000-11,000 units — a swing of only 2,000
units. Price assumptions, in this example, deserve far more scrutiny and
research effort than the fixed-cost line, even though both were stated with
the same nominal ±10% uncertainty, because the output is more sensitive to
one than the other.

### Scenario analysis

Where sensitivity analysis varies one assumption at a time, scenario
analysis varies **several assumptions together, in internally consistent
combinations**, because real-world uncertainty is rarely independent
across variables — a recession scenario plausibly combines lower demand,
tighter financing costs, *and* slower competitor expansion simultaneously,
and analyzing each of those three factors' sensitivity in isolation misses
the combination's compounding or offsetting effect. Meadows's scenario-not-
prediction stance from Part I §6 is the right governing attitude here: a
set of three to five named, internally consistent scenarios (not a single
most-likely case, and not an unweighted average across scenarios, which can
produce a result that is not representative of *any* actual scenario) gives
a decision-maker a structured way to ask "is our plan still acceptable if
the pessimistic scenario happens," which a single point forecast cannot
answer [B08].

### Decision-making under uncertainty

This Part's methods culminate in a single operational question: given a
probability distribution (Section 4) over an uncertain outcome, what
action should be taken? The **expected value** criterion — weight each
possible outcome by its probability and sum — is the right default for
repeated decisions or decisions whose stakes are small relative to the
decision-maker's resources, but it is explicitly the wrong criterion, by
itself, for a large, one-time, resource-threatening decision, because
expected value treats a 50% chance of losing the whole company the same as
a certain, smaller loss with the same expected cost — a distinction Part
VIII develops fully through expected utility and risk tolerance. The
practical link forward is this: every method in this Part exists to
produce an honestly stated probability distribution over the quantity a
decision depends on (not a single number); Part VIII is where that
distribution is combined with the decision-maker's actual risk tolerance
and the structure of the choice itself (reversible or irreversible,
one-shot or repeated) to produce a recommendation.

## Part V — Market and Competitive Research

Parts I-IV established how to think, ask, and quantify; this Part turns
that apparatus on the specific question of whether a market and a
competitive position are actually attractive. The organizing move,
following Helmer's "Fundamental Equation of Strategy" — potential business
value is a function of market size and the firm's *Power* within it,
Value = Market Size × Power — is to treat market attractiveness and
competitive position as genuinely separate questions that must both be
answered, because a large market with no defensible position and a small,
fully defended position both fail the same test from different directions
[B17].

### Industry structure

Porter's five-forces framework remains the right starting decomposition for
industry structure because it replaces "is this a good industry" with five
specific, independently investigable questions: how easily can new entrants
come in, how readily can buyers substitute away, how much bargaining power
do buyers hold, how much bargaining power do suppliers hold, and how
intense is rivalry among existing competitors [B24]. Porter's own
methodological instruction, easy to skip under time pressure, is to
diagnose the **structural causes** behind each force rather than stop at
its visible symptom — "rivalry is intense" is a symptom; "rivalry is
intense because fixed costs are high, exit barriers are high, and products
are commodity-like" names the causes, and only the causal statement tells
you whether a strategic move (differentiation, a capacity commitment, an
industry-structure change) could actually shift the force [B24]. Greenwald
and Kahn's complementary and more restrictive claim, developed in their
treatment of competitive advantage (Section 7), is that in industries with
genuinely no barriers to entry, the only sensible response is operational
efficiency, not strategy, because any advantage from being clever will be
competed away — a useful discipline against over-interpreting generic
"five forces" analysis as always implying a strategic opportunity exists
[B22].

### Market segmentation

A market is rarely usefully analyzed as one undifferentiated whole; it is
analyzed as the subset of customers for whom a given value proposition is
actually relevant, which segmentation makes explicit. The most important
methodological choice in segmentation is *what the segments are defined
by*, and the collection's two major sources on this point disagree in a
way worth stating as a genuine, resolvable disagreement rather than
smoothing it over. Conventional segmentation (used throughout market-
research textbooks) groups customers by observable attributes —
demographics, firm size, industry, geography — because those attributes
are cheap to measure and target with. Christensen's jobs-to-be-done
critique argues this is the wrong unit of analysis for *innovation*
decisions specifically: two customers who look identical on every
demographic attribute may be trying to accomplish entirely different
"jobs" in a given purchase circumstance, while two customers who look
nothing alike on demographics may be hiring the same product to do the
same job — his milkshake example, in which the same product served two
different jobs (commute companion in the morning, treat for a child in the
evening) against two entirely different competitive sets, is the clearest
illustration that attribute-based segmentation can average together
customers who should be treated as different markets entirely [B21]. The
resolution this book adopts is not to choose one segmentation scheme over
the other but to match the segmentation basis to the decision: demographic
and firm-size segmentation remains the right tool for targeting, pricing
tiers, and channel decisions (Part VII), where it correlates well enough
with willingness to pay and reachability to be actionable; job-based
segmentation is the right tool specifically for product and innovation
decisions (Part VI), where the question is what the product is actually
*for*, and demographic similarity is not evidence that two customers want
the same thing.

### Market sizing

**The real-world problem.** Before committing resources to a market, a
decision-maker needs a credible estimate of how large the addressable
opportunity actually is — and "credible" here means built transparently
from components that can each be checked, per Part I §2's first-principles
discipline, not a single analyst-asserted number.

**Method: the layered TAM/SAM/SOM decomposition.** Total Addressable
Market (TAM) is the total revenue opportunity if every possible customer
bought the offering; Serviceable Addressable Market (SAM) narrows this to
the subset actually reachable given the firm's current geography, channel,
and product scope; Serviceable Obtainable Market (SOM) narrows further to
a realistic share of SAM the firm could actually capture given competitive
intensity and its own go-to-market capacity. Each narrowing step should be
justified by a stated, checkable reason (a geographic constraint, a
regulatory constraint, a channel-access constraint), not by an arbitrary
percentage applied "to be conservative" — an arbitrary haircut is exactly
the kind of unlabeled judgment-as-fact Part I §7 warns against.

**Worked example, built first-principles style.** A B2B software firm is
evaluating a market for a compliance-automation add-on. TAM: there are an
estimated 40,000 mid-market firms in the target regulatory category
(an externally sourced, citable count), each representing a potential
$12,000/year subscription if every one adopted → TAM = 40,000 × $12,000 =
$480M. SAM: of those 40,000, only firms already using a compatible core
platform are reachable through the firm's existing channel — an estimated
15% penetration of the core platform in that segment, based on the firm's
own install-base data → SAM = $480M × 0.15 = $72M. SOM: given typical
category adoption curves for a new add-on in year one to three (an
assumption, explicitly flagged, drawn from the firm's own comparable past
launches) of 8-15% share of SAM → SOM = $72M × [0.08, 0.15] = $5.8M to
$10.8M. Carrying the range through, rather than collapsing immediately to
a single SOM figure, connects directly to Part IV §12's sensitivity
discipline: the adoption-rate assumption (8% vs. 15%) should be flagged as
the highest-leverage uncertainty in this estimate and prioritized for
primary research (a customer-development study per Part VI) before capital
is committed against the midpoint.

**When the method fails.** A TAM/SAM/SOM estimate built entirely top-down
from industry reports is vulnerable to the secondary-source degradation
problem of Part III §1 (a report citing a report citing an unstated
original survey); the standard practice this book recommends is to
triangulate the top-down estimate against a bottom-up estimate built from
unit economics (expected customers reachable per sales rep × reps planned
× realistic close rate) and treat a large divergence between the two as a
signal that at least one estimate's assumptions need to be revisited before
either is trusted.

### Demand estimation

Market sizing answers "how big is the opportunity"; demand estimation
answers the related but distinct question of "how many units will actually
sell at a given price and in a given period," which is the quantity that
feeds directly into the break-even and unit-economics machinery of Part
VII. Page's modeling framework is the right discipline to bring here: no
single demand model should be trusted in isolation, and an ensemble of
models built on different mechanisms — a top-down share-of-market
projection, a bottom-up sales-capacity-constrained projection, and where
data exists, a historical-analog diffusion curve — should be compared for
where they agree and where they diverge, because genuine agreement across
mechanistically different models is stronger evidence than confidence in
any single model, however sophisticated [B38]. Page's power-law and
preferential-attachment mechanisms are directly relevant where the
product's adoption plausibly exhibits network effects (an existing user
base makes the product more attractive to new users) — demand estimation
for such products based on an S-curve calibrated from early, pre-network-
effect adoption will systematically understate eventual demand, because
the generating mechanism changes once the network reaches a critical
density [B38].

### Customer research for market understanding

Customer research methods belong fully to Part III (interviews, surveys,
observation); what belongs here is the market-level synthesis question of
*whose* customer behavior should be studied to understand the market as a
whole, and Christensen's non-consumption and workaround categories are the
most under-used answer to this question in conventional market research:
the customers *not* currently buying anything in the category, and the
customers improvising a workaround rather than buying a dedicated solution,
are often better evidence of unmet demand and true market boundaries than
a survey of existing customers of existing competitors, because existing
customers have already revealed a preference for the existing competitive
set and cannot, by construction, reveal what would cause a non-consumer to
start buying [B21]. A market-sizing exercise that samples only
existing-category buyers (Section 3's TAM calculation, for instance) will
systematically miss this non-consumption opportunity, which is one reason
the TAM estimate above should be cross-checked against direct customer
research (Part VI) before being treated as a ceiling on the addressable
market.

### Competitive intelligence

Competitive intelligence (CI), as Sharp frames it, is not competitor
gossip-gathering but a disciplined, outside-in check of what a firm
*believes* against current external evidence, run specifically because
internal beliefs decay — executives "overrate what they know, filter bad
news, [and] defend old beliefs" as market reality moves — and CI exists to
surface that drift while it is still cheap to act on, rather than after a
competitor's move or a market shift has already become unavoidable [B23].
Two of Sharp's operational tools generalize the evidence-discipline
material of Part III and Part I directly into a market-intelligence
process: the **belief audit** — a structured review of what the
organization believes it knows, does not know, and *thinks* it knows but
has never actually verified — is a market-facing version of Part I §7's
fact/assumption/judgment distinction, run at the organizational rather than
individual level [B23]; and the **source-fit rule** — published,
citable sources for verifiable facts (market size, regulatory filings),
human sources (conversations with suppliers, distributors, former
employees, customers) for forward-looking or strategic claims (a
competitor's pricing intentions, an unannounced product) — matters because
these two evidence types have different, non-overlapping failure modes,
and corroborating a human-sourced claim against at least one independent
source before acting on it is the direct application of Part III §5's
source-credibility and triangulation discipline to competitive questions
[B23]. Fleisher and Bensoussan's analysis-level taxonomy adds the useful
discipline of matching the *technique* to the *level* of the question —
strategic questions (should we enter this market) require different tools
than tactical questions (how will this specific competitor respond to our
price move) or operational questions (what is this competitor's current
capacity) — and their FAROUT rating scheme (future orientation, accuracy,
resource efficiency, objectivity, usefulness, timeliness), while the
authors' own explicitly judgment-based ratings rather than a tested
scoring procedure, is nonetheless a useful discipline for choosing among
the two dozen named CI techniques by fit to the specific question rather
than by habit or familiarity [B20].

An important ethical boundary runs through this whole section and deserves
explicit statement rather than assumption: Sharp's bright-line ethics list
and the Society of Competitive Intelligence Professionals code she cites
draw a hard distinction between legitimate open-source and human
intelligence gathering and illegitimate or illegal collection (misrepresen-
tation, trespass, theft, bribery), and the public-document test — would you
be comfortable if your collection method appeared, by name, in a newspaper
article about your company — is a usable operational check before any CI
activity proceeds [B23].

### Strategic positioning and competitive advantage

This section draws together three partially overlapping, partially
competing frameworks for the same underlying question — why do some firms
earn persistently above-average returns — and states explicitly where they
agree and where they genuinely disagree, because treating them as
interchangeable would obscure a real methodological choice.

**Porter's generic strategies** (cost leadership, differentiation, focus)
frame competitive advantage as a defensible position relative to the five
forces of Section 1, with an explicit warning against being "stuck in the
middle" — attempting cost leadership and differentiation simultaneously
without the structural capabilities to sustain either [B24].

**Greenwald and Kahn's barrier-centric framework** sharpens this into a
narrower, more falsifiable claim: differentiation alone, without a
structural barrier preventing competitors from copying it, is not actually
an advantage, and genuine competitive advantage reduces to exactly three
structural sources — supply-side advantages (a firm can produce more
cheaply than rivals, for structural reasons rivals cannot replicate),
demand-side customer captivity (switching costs, habit, search costs that
lock customers in), and economies of scale, which the authors argue is
durable only when paired with some degree of customer captivity, because
scale alone invites a well-capitalized rival to match it [B22]. Their
operational diagnostic — track whether market share is actually stable
over time (a share-change statistic), whether return on invested capital
sits durably above the cost of capital, and whether that elevated return
survives stripping out non-operating cash holdings — is a concrete,
quantitative test a researcher can run on public financial data before
accepting a qualitative "this firm has a moat" narrative [B22].

**Helmer's seven-powers taxonomy** (Scale Economies, Network Economies,
Counter-Positioning, Switching Costs, Branding, Cornered Resource, Process
Power) is, on inspection, substantially compatible with Greenwald and
Kahn's three-source framework rather than a genuine rival to it — Helmer's
own Benefit-plus-Barrier definition of Power requires exactly the kind of
structural barrier Greenwald and Kahn insist on, and most of his seven
types map onto their three sources at a finer grain (Network Economies and
Switching Costs are demand-side captivity mechanisms; Scale Economies maps
directly; Cornered Resource and Process Power are supply-side mechanisms)
[B17]. Where Helmer adds genuine content beyond Greenwald and Kahn is
**Counter-Positioning**: a new entrant's business model that an incumbent
cannot profitably copy without damaging its own existing, more profitable
business — Helmer's Netflix-versus-Blockbuster illustration, where
Blockbuster could not adopt a subscription-mail model without cannibalizing
its late-fee revenue and store-based economics — is a barrier mechanism
that arises specifically from the *incumbent's own existing position*
rather than from any resource or scale advantage the entrant holds, and is
not well captured by Greenwald and Kahn's three categories [B17]. A
researcher evaluating a new entrant's threat to an incumbent, or an
incumbent's vulnerability to a new business model, should check
specifically for this mechanism, because it is the one form of competitive
advantage that strengthens precisely *because* the incumbent is large and
established, rather than despite it.

**Where the three frameworks genuinely disagree, not merely differ in
emphasis:** Helmer's Power Progression claims that different Power types
become available at predictable stages of a business's growth, an
empirical, dynamic claim neither Porter's nor Greenwald and Kahn's static
frameworks make or need, and Helmer is explicit in his own text that this
claim rests on pattern observation across cases rather than a tested causal
theory [B17]. A researcher should treat the Power Progression as a useful
heuristic for sequencing *when* to invest in building which kind of
barrier over a company's life cycle, while treating the underlying
Benefit-plus-Barrier test and Greenwald and Kahn's quantitative diagnostics
as the more rigorously checkable tools for assessing whether a *claimed*
advantage is real at a given point in time.

A useful external check on any positioning or advantage claim produced by
Sections 7's frameworks is Rumelt's **kernel test**: a genuine strategy
consists of a **diagnosis** that names the actual crux of the competitive
challenge, a **guiding policy** for dealing with that diagnosis, and a set
of **coherent actions** that follow from the policy — and most documents
that call themselves a "strategy" fail this test, exhibiting instead what
Rumelt calls bad strategy: restating a desired outcome as if it were a
plan ("our strategy is to double revenue"), listing unprioritized
objectives with no leverage point named, or substituting motivational
language for an actual diagnosis [B14]. Applied to this Part's own output,
the kernel test is a useful final check on Section 9's composite
opportunity screen: a market-entry recommendation that identifies a
barrier mechanism (Section 7) but does not name a coherent action plan
consistent with that specific mechanism has not yet passed from analysis
into strategy, in Rumelt's sense — the same analysis-versus-advocacy
boundary Part IX §5 returns to for recommendations generally.

### Technology and market trends

Identifying which technological or market trends are durable rather than
transient is itself a forecasting problem in the sense of Part IV §11, and
the same calibration discipline applies: a trend claim should be stated
specifically enough to be scored later ("X% of enterprise buyers in this
category will require capability Y within three years," not "AI will
change everything"), and should be checked against a base rate for how
often similarly confident trend predictions in adjacent categories have
actually materialized on the stated timeline. Page's observation that a
power-law distribution in adoption or outcome data is itself evidence that
units are *not* behaving independently — that some reinforcing mechanism
(network effects, imitation, preferential attachment) is present — gives a
researcher a concrete, checkable signal for distinguishing a genuine
structural trend from noise: if adoption data for a category already shows
a markedly skewed, power-law-like distribution across firms or products,
that skew itself is evidence worth investigating for its generating
mechanism, rather than something to average away in a trend summary [B38].

### Identifying genuine commercial opportunities

This Part's sections resolve into a single composite screen, consistent
with Helmer's Value = Market Size × Power equation and with the systems-
thinking caution of Part I §6 against point estimates that ignore feedback:
a genuine commercial opportunity requires **(a)** a credibly sized,
triangulated market (Section 3) that includes non-consumption and
workaround demand, not merely existing-category buyers (Section 5),
**(b)** a demand estimate stress-tested across more than one generating
model (Section 4), **(c)** a structural barrier of one of the recognized
types that would let the firm capture and retain a share of that market
rather than have it competed away (Section 7), and **(d)** a belief set
about the competitive landscape that has actually been audited against
current external evidence rather than carried forward on institutional
memory (Section 6). A market that scores well on size and demand but has
no identifiable barrier mechanism is not a bad research finding — it is
usually the single most important and most actionable finding a market
study can produce, because it redirects the decision from "how do we enter
this market" toward "how do we compete on pure operational efficiency, or
should we not enter at all," exactly the fork Greenwald and Kahn insist
researchers confront honestly rather than paper over with an unsubstantiated
differentiation narrative [B22].

## Part VI — Product, Technology, and Commercial Feasibility

Part V established whether a market and a competitive position are worth
pursuing in principle; this Part works through whether a *specific
product* actually solves a real problem, can be built, and can be
delivered — the three risk categories Bland and Osterwalder name
**desirability**, **feasibility**, and **viability**, and treat as
independent questions that each require their own evidence rather than
being inferred from one another [B35]. A product can be entirely feasible
to build and still fail because no one wants it; it can be exactly what
customers want and still fail because it cannot be delivered at a cost the
business can sustain (viability, developed fully in Part VII). This Part
concentrates on desirability and feasibility; Part VII develops viability's
financial machinery.

### Customer problems and unmet needs

Section 5 of Part V introduced non-consumption and workarounds as evidence
of unmet demand at the market level; this section operationalizes the same
idea at the level of a specific product decision. Olsen's importance-versus-
satisfaction framework gives this a measurable form: for a given customer
need, ask how **important** it is (on a numeric scale) and how
**satisfied** customers currently are with existing ways of meeting it, and
compute **opportunity = importance × (1 − satisfaction)** — a need that is
rated highly important but already well satisfied by existing alternatives
is a poor target for a new product, while a need rated highly important and
poorly satisfied is exactly where **value created = importance × (change
in satisfaction)** can be large [B37]. This formalizes, with a simple
quantitative proxy, Christensen's qualitative point from Part V that the
right target for product research is the *job* a customer is trying to get
done and how badly current options fail at it, not merely whether a
customer likes a proposed feature [B21].

### Product discovery and customer development

Blank and Dorf's Customer Development model treats a startup's founding
plan as a set of **untested hypotheses** about customer, product, channel,
pricing, and revenue model, and organizes discovery into four sequential
stages — Customer Discovery, Customer Validation, Customer Creation,
Company Building — each with an explicit exit check before resources are
committed to the next stage [B41]. The single discipline from this
framework most worth generalizing beyond startups is the **hypothesis
brief**: a short, written statement for each component of the business
model (who the customer is, what problem they have, what they will pay,
how they will be reached), each ending in a pass/fail test with a stated
threshold decided *before* the test is run — the same falsifiability
standard from Part I §5 applied to the business model itself, not merely
to the product's technical claims [B41]. Blank and Dorf's own catalogued
failure cases (Webvan, Iridium, E.piphany) share a single root cause worth
naming explicitly: each executed a detailed plan at scale before testing
its founding hypotheses with real customers, which is precisely the
mistake the hypothesis-brief discipline is designed to prevent [B41].

**Interviewing for discovery.** Fitzpatrick's "Mom Test" principles from
Part III §2 apply at full strength here: ask about specific past behavior
and actual costs incurred, not hypothetical future willingness, and treat
compliments, vague enthusiasm ("that's a cool idea"), and unprompted
feature suggestions as low-value data that must be actively converted into
something testable — Fitzpatrick's specific recovery moves (deflect a
compliment back into a question about past behavior; anchor a vague claim
to a specific instance; dig into a volunteered feature request to find the
underlying unmet need it is a symptom of) are concrete, teachable
interview-repair techniques [B02]. Blank and Dorf's complementary rule —
that only founders, not a delegated sales or research team, should conduct
early customer-discovery interviews — is grounded in the same logic as
Part I's warning about assumption laundering: a founder hears the
disconfirming detail directly and cannot filter it out before it reaches
the decision-maker, because the founder *is* the decision-maker [B41].

### Experimentation and MVP design

**The real-world problem.** Once a hypothesis is stated and falsifiable,
the next question is what the cheapest experiment is that could actually
test it, and business practice tends to default to building a fuller
product than the hypothesis requires.

**The Assumptions Map.** Bland and Osterwalder's tool plots every
hypothesis underlying a business idea on two axes — importance (how much
the idea depends on this being true) and evidence (how much is currently
known) — and directs experimental effort specifically at the quadrant of
high importance, low evidence, rather than testing whatever is easiest to
test first [B35]. This is a direct application of Part II §4's issue-tree
pruning logic (impact × learnability) to product hypotheses specifically.

**The MVP fidelity ladder.** Olsen's and Bland and Osterwalder's shared
taxonomy of minimum-viable-product tests, organized by increasing cost and
increasing realism, gives a concrete sequence: a **concierge** test (the
team manually delivers the value proposition behind the scenes, visibly
operated by humans, to see if customers want the outcome at all) is cheaper
and faster than a **Wizard of Oz** test (customers believe they are using
an automated product, but humans are still doing the work invisibly behind
it), which is in turn cheaper than building automated functionality; a
**presale** (a customer actually pays before the product exists) is a
stronger desirability signal than a **mock sale** (a customer clicks
"buy" in a test flow but is not actually charged), because a real payment
is a costlier, harder-to-fake commitment than a click [B35] [B37]. The
general rule that generalizes across all of these: test desirability with
the *cheapest instrument that still extracts a costly, specific commitment*
from the customer (time, money, reputation, a real decision), rather than
an opinion that costs the customer nothing to give — the same distinction
Fitzpatrick draws between a hypothetical opinion and a specific account of
past paid behavior [B02] [B35].

**Worked example.** A team hypothesizes that mid-market logistics firms
will pay $500/month for automated shipment-exception alerts. Rather than
building the alerting engine, a concierge test is run: the team manually
monitors five pilot customers' shipment data and sends a daily email alert
by hand, framed to the customer as "early access to our new alerting
service," and asks for a $500/month commitment starting the following
month if the customer finds it valuable after a two-week free trial. Three
of five customers convert to paid; two decline, citing that the alerts
duplicate information they already get from their carrier. This single,
cheap experiment (no software built) produces two kinds of evidence at
once: a desirability signal (3-of-5 conversion, weak evidence from Part
IV §4's small-sample standards, but directionally useful) and a specific,
falsifying detail (the carrier-overlap objection) that the product's value
proposition must address before scaling the test.

### Technology and technical feasibility

Technical feasibility asks whether the product can actually be built to
the standard the value proposition requires, within the time and cost
constraints the viability analysis of Part VII will assume. This question
belongs to engineering expertise more than to any single book in this
collection, but two cross-cutting disciplines from earlier Parts apply
directly. First, Part II §4's issue-tree pruning logic applies to
technical risk exactly as it applies to market risk: decompose the
technical claim into the specific sub-claims that would each have to hold
(a specific algorithm must achieve a stated accuracy, a specific integration
must be technically possible, a specific throughput must be achievable at
a stated cost) and prioritize testing the sub-claim with the highest
combination of importance and uncertainty, rather than building the full
system and discovering a blocking technical risk only once most of the
investment has already been spent. Second, Part I §5's falsifiability
standard applies with particular force to technology claims made by
vendors or internal engineering teams under incentive to appear confident:
a technical feasibility claim should specify, in advance, what test result
would count as disconfirming it (a specific latency threshold not met, a
specific accuracy benchmark not reached on a held-out dataset), mirroring
Part III §7's warning about accepting a vendor's efficacy claim on
authority rather than appraisal.

### Supplier evaluation and make-versus-buy decisions

A make-versus-buy decision — build a capability internally or acquire it
from an external supplier — is best framed, following this book's running
discipline, as a structured comparison of alternatives (Part I §7's
judgment category, built from stated facts and flagged assumptions) rather
than a default inherited from organizational habit. The relevant
comparison dimensions, generalizing from the vertical-integration analysis
in Part V's competitive-strategy material, are: the cost of each option
(build cost including the opportunity cost of engineering time diverted
from other priorities, versus the supplier's price plus integration cost);
the degree of control and differentiation the capability provides (a
capability that is a source of genuine competitive advantage per Part V
§7's barrier analysis is a stronger case for building, because an outside
supplier selling the same capability to competitors cannot be a durable
barrier); and the risk of supplier dependency (switching costs the firm
itself would incur if the supplier's quality, price, or continued
existence became unreliable — the mirror image of the customer-captivity
analysis in Part V §7, now applied to the firm's own position relative to
its supplier). A supplier evaluation should apply Part III's source-
credibility and evidence-appraisal discipline directly to the supplier's
own claims (reference checks as a form of triangulation, a pilot or trial
period as a cheap experiment analogous to Section 3's MVP ladder) before
committing to a long-term contract whose switching costs may themselves
become a source of lock-in.

### Operational feasibility and commercialization

Operational feasibility asks whether the business can actually deliver the
product at the volume, quality, and cost the business model requires once
it moves past the pilot scale validated in Sections 2-3 — a distinct
question from technical feasibility (can it be built at all) and from
desirability (do customers want it), and a step several of the collection's
cautionary cases illustrate being skipped. Blank and Dorf's Customer
Creation and Company Building stages exist specifically to separate this
scaling question from the earlier discovery and validation stages: a
sales process, support process, or supply chain validated at pilot scale
(a handful of concierge customers, Section 3) frequently does not survive
unchanged at ten or a hundred times the volume, and the pivot-or-proceed
review the authors recommend before committing to scale spending is
explicitly designed to catch this gap before it becomes an expensive
failure [B41]. Olsen's retention-curve and unit-economics "peeling the
onion" analysis — decomposing realized profitability into average revenue
per user, churn, customer acquisition cost, and conversion rate — is the
quantitative bridge from this section into Part VII's viability analysis,
because a product that is desirable and technically feasible at small
scale can still fail operationally if its unit economics do not hold up
once acquisition costs rise beyond the easily reached early-adopter
population [B37].

### Manufacturing and implementation considerations

Where a product involves physical manufacturing rather than purely digital
delivery, the make-versus-buy and operational-feasibility questions of
Sections 5-6 extend to the supply chain itself: sourcing decisions carry
the same supplier-dependency and switching-cost analysis, and
manufacturing scale-up carries the same risk that a process validated at
prototype volume behaves differently at production volume (yield rates,
quality variance, and lead times each have a documented tendency to
degrade during scale-up in ways a small pilot run does not reveal). The
general discipline from Section 3 — test the riskiest, highest-uncertainty
assumption first, with the cheapest adequate instrument — applies here as
a pilot production run sized specifically to surface scale-dependent
failure modes (a scaled sample sufficient to estimate yield variance per
Part IV §5's sampling-uncertainty machinery) rather than a production
commitment sized only to meet an anticipated launch date.

Taken together, this Part's sections resolve into the same decision rule
Bland and Osterwalder state directly: **persevere** only once desirability,
feasibility, and (pending Part VII) viability evidence have each
independently cleared a stated threshold; **pivot** when one of the three
has failed but the underlying problem being solved still seems real;
**kill** when the evidence across all three has converged on "no" with
enough confidence that further testing would cost more than the
information is worth, per the value-of-information logic carried forward
from Part II §2 [B35].

## Part VII — Pricing, Economics, and Financial Research

Part VI's desirability and feasibility tests settle whether a product
solves a real problem and can be built. This Part supplies the third leg,
viability — will the resulting business actually earn enough to justify
the resources committed — through the pricing, cost, and valuation
machinery that converts a product decision into a financial one. Two
figures accompany this Part (manuscript/figures/part7_fig1_breakeven.png,
part7_fig2_dcf_sensitivity.png; generator:
manuscript/scripts/fig_part7_pricing_valuation.py), both with numbers
verified independently in Python and both using explicitly illustrative
data, consistent with this book's standing rule never to present a
worked example as an observed fact.

### Customer willingness to pay and value-based pricing

**The real-world problem.** A price set by cost-plus convention (cost ×
markup) or by matching competitors ignores the only quantity that
actually determines how much a customer would rationally pay: the value
the customer receives relative to their next-best alternative.

**The formula.** Nagle and Müller's economic-value-to-the-customer (EVC)
decomposition states EVC = reference value + differentiation value, where
**reference value** is the price of the customer's next-best alternative
and **differentiation value** is the net additional value (positive or
negative) the offering provides relative to that alternative, after
accounting for any switching or implementation costs and risks the
customer incurs by moving to the new option [B42].

**Worked example.** A logistics-software vendor is pricing a new
shipment-tracking module. The customer's next-best alternative — a
competitor's comparable module — costs $400/month (reference value). The
new module saves the customer an estimated 10 hours/month of manual
tracking labor, valued at the customer's own stated internal labor cost of
$40/hour, for a gross differentiation value of $400/month; however,
switching requires an estimated one-time integration cost equivalent to
$150/month amortized over a typical 12-month contract. Net differentiation
value = $400 − $150 = $250/month. EVC = $400 + $250 = $650/month. A price
set anywhere below $650/month captures less than the full value created
and leaves money on the table; a price set above it gives the customer no
rational reason to switch from the status quo alternative at all.

**When the method fails.** Nagle and Müller warn explicitly against
double-counting value components (counting a labor-savings benefit once in
reference value and again in differentiation value) and against treating
a customer's self-reported value estimate as reliable without independent
verification — the same stated-preference caution from Part III §3 applies
directly to willingness-to-pay elicitation: what a customer *says* they
would pay is weaker evidence than what they have actually paid for a
comparable past decision [B42].

### Price elasticity and the breakeven sales-change test

**The real-world problem.** A firm considering a price change wants to
know how much volume it can afford to lose (for a price increase) or must
gain (for a price decrease) before the change stops being profitable —
without needing to know the true price elasticity of demand precisely,
which in practice is rarely known with confidence.

**The formula.** Nagle and Müller's breakeven sales-change formula answers
this directly from contribution margin alone:
**breakeven % volume change = −ΔP / (CM + ΔP)** for a price increase of
ΔP, where CM is the current contribution margin per unit [B42].

**Worked example.** A product sells at $50 with a variable cost of $30
(CM = $20). A proposed price increase of $5 (ΔP = $5, to $55) requires:
breakeven volume change = −5 / (20 + 5) = −0.20, i.e., the firm can afford
to lose up to 20% of unit volume and still be at least as profitable as
before the price increase. The decision question this reframes, following
Nagle and Müller's own instruction, is not "what is the exact price
elasticity of demand" but the more answerable "is it plausible, given what
we know about customers and competitors, that volume would fall by *more*
than 20%?" — a question a sales team's qualitative judgment can often
answer with reasonable confidence even without a formal elasticity
estimate [B42].

**When the method fails.** The formula assumes variable cost per unit is
unaffected by the price change and that the relevant cost base is
genuinely incremental and avoidable — Nagle and Müller's broader costing
discipline insists that *only* costs that would actually change as a
result of the pricing decision belong in CM, and that sunk or fixed costs
have no bearing on the right price regardless of how they are allocated in
standard cost-accounting reports, a distinction frequently violated in
practice when a cost-plus pricing rule bakes allocated overhead into the
"cost" used to set price [B42].

### Cost structures, unit economics, and contribution margins

Unit economics — the revenue, cost, and resulting margin attributable to
one unit of the business's core transaction (one customer, one order, one
subscription) — is the bridge between the pricing analysis above and the
aggregate financial statements analyzed in Sections 7-8. Olsen's "peeling
the analytics onion" decomposition from Part VI §6 belongs fully here:
lifetime value (LTV) is built from average revenue per user and churn
rate, customer acquisition cost (CAC) is built from cost per acquisition
and conversion rate, and the viability of a subscription business reduces
to whether LTV exceeds CAC by a margin wide enough to fund the cash-flow
gap between paying for acquisition upfront and collecting revenue over
time [B37]. The **contribution margin** (price minus variable cost per
unit) computed in Section 2 is the per-unit building block this LTV
calculation and the break-even analysis of Section 4 both depend on, and
getting the fixed-versus-variable classification right — a cost that
scales with volume (materials, payment-processing fees) is variable; a
cost that does not change with volume in the relevant range (a fixed
salaried team, a software license paid annually regardless of usage) is
fixed — is a prerequisite for every calculation that follows.

Lilien, Rangaswamy, and De Bruyn's closed-form customer-lifetime-value
formula gives this LTV/CAC logic a checkable mathematical form rather than
leaving it as a qualitative "lifetime value" intuition: under constant
retention rate r and discount rate d, LTV ≈ margin × r / (1 + d − r), which
makes explicit a frequently overlooked sensitivity — LTV is far more
sensitive to small changes in retention rate near r=1 than the formula's
appearance suggests, because (1+d−r) shrinks toward zero as retention
approaches certainty, amplifying any estimation error in the retention
assumption [B31]. Their further caution, that this closed-form result
assumes a *constant* retention rate across a customer's tenure — an
assumption frequently violated in practice, where retention typically
rises with tenure as weaker-fit customers churn out early — means a
single LTV figure computed from an average churn rate can materially
overstate the value of newly acquired cohorts relative to tenured ones,
exactly the kind of assumption that Part I §7's fact/assumption
distinction asks to be flagged explicitly rather than built silently into
a single blended number [B31].

### Break-even analysis

<!-- visual:V5 -->

**The real-world problem, formula, and worked example.** Break-even
analysis (Figure VII-1) answers the volume question: how many units must
be sold to cover fixed costs, given the contribution margin established in
Section 3?

$$
\text{Break-even units} = \frac{\text{Fixed cost}}{\text{Contribution margin per unit}}
$$

For the figure's illustrative inputs (fixed cost $200,000, price
$50, variable cost $30, CM $20): break-even units = 200,000 / 20 = 10,000
units, generating break-even revenue of $500,000.

**Interpretation.** Below the break-even point, every additional unit sold
still reduces the period's loss by the contribution margin amount; above
it, every additional unit adds the full contribution margin directly to
profit, because fixed costs are already covered. This is the reason
contribution margin, not gross revenue, is the right lens for a marginal
"should we take this additional order" decision once fixed costs are
already committed.

**When the method fails.** Break-even analysis assumes a single product
(or a stable product mix) at a constant price and constant variable cost
per unit across the relevant volume range; a business with step-fixed
costs (a new shift, a new facility needed past a certain volume) has a
break-even "point" that is better modeled as a series of break-even ranges,
each with its own fixed-cost base, than as a single number. Part IV §12's
sensitivity-analysis discipline applies directly here, as the worked
example there (price sensitivity producing a wider break-even swing than
fixed-cost sensitivity of the same nominal percentage) demonstrates using
these same inputs.

### Financial statement analysis

**The real-world problem.** Any external financial evaluation — of a
competitor, a supplier, an acquisition target, or one's own business —
starts from financial statements that are not a neutral photograph of
economic reality but the output of a rule-bound process with substantial
room for estimate and judgment.

Berman and Knight's and Palepu, Healy, and Peek's shared discipline is to
treat this explicitly rather than take reported numbers at face value.
Berman and Knight's **bias** concept — a *directional* skew introduced by
chosen assumptions and estimates (depreciation method and useful-life
assumptions, inventory valuation method, revenue-recognition timing),
explicitly distinguished from dishonesty or fraud — gives a researcher a
specific, checkable question to ask of any reported figure: which
assumption produced this number, and which direction would a more
conservative or more aggressive assumption have pushed it [B25]. Palepu,
Healy, and Peek's four-step analysis chain (business strategy analysis,
accounting analysis, financial analysis, prospective analysis) adds the
discipline of starting from the business's actual competitive economics
(Part V) *before* looking at the accounting numbers, specifically so that
an unusual accounting choice can be evaluated against whether it reflects
genuine business circumstances or aggressive reporting — their explicit
warning that "conservative accounting is not the same as good accounting,
and unusual accounting is not the same as questionable accounting" guards
against a common analytical shortcut that treats any accounting deviation
from convention as a red flag by default [B18].

**A worked diagnostic ratio.** Return on equity (ROE) can be decomposed,
following both sources, into an operating-return component, an
investment-return component, and a leverage effect: ROE ≈ operating return
on assets + (operating return on assets − after-tax cost of debt) ×
(debt / equity) [B18] [B25]. A firm whose ROE is high primarily because of
the leverage term rather than the operating-return term is earning its
return by taking on financial risk, not by running a more profitable
business than its peers — a distinction an unadjusted single ROE figure
hides, and exactly the kind of decomposition this book's running
discipline (Part I §7: distinguish a fact from a judgment built on it)
asks for before a single summary ratio is treated as a conclusion.

### Investment evaluation and discounted cash flow

<!-- visual:V6 -->

**The real-world problem.** Comparing a dollar received today against a
dollar received in five years requires discounting future cash flows to a
common present value, because a dollar available today can be invested to
earn a return, making it worth more than a dollar promised in the future.

**The formula.** Present value of a future cash flow:
$$
PV = \frac{CF}{(1+r)^n}
$$

Here CF is the cash flow expected in year n and r is the
discount rate (reflecting both the time value of money and the riskiness
of the cash flow). A multi-year DCF sums the present value of each
explicit-period cash flow plus the present value of a **terminal value**
representing all cash flows beyond the explicit forecast horizon:
$$
\text{Terminal Value} = \frac{CF_{\text{final}} \times (1+g)}{r - g}
$$

Here g is the assumed long-run
growth rate — Koller, Goedhart, and Wessels's and Damodaran's shared
warning is that g must never be set at or above the discount rate (the
formula is undefined or produces an absurd result) and should rarely
exceed the long-run growth rate of the overall economy, because no firm
can plausibly out-grow the economy forever [B46] [B29].

**Worked example (Figure VII-2, verified in Python).** A five-year
explicit forecast of free cash flows ($10M, $11M, $12M, $13M, $14M), a
discount rate (WACC) of 9%, and a terminal growth rate of 2% produce an
enterprise value of approximately $178.6M. Varying the discount rate alone
between 8% and 10% moves the value to a range of roughly $155.6M to
$209.3M; varying the terminal growth rate alone between 1% and 3% moves
the value to roughly $160.9M to $202.2M. Both of these single-assumption
swings are far larger than any plausible error in a single year's explicit
cash-flow forecast — exactly the sensitivity-ranking exercise Part IV §12
prescribes, and exactly the reason Koller, Goedhart, and Wessels insist on
stress-testing the discount rate and terminal-growth assumptions
specifically, rather than spending disproportionate analytical effort
refining the explicit-period forecast to the second decimal place [B46].

**When the method fails.** Koller, Goedhart, and Wessels's core value-
creation principle — a company creates value only when return on invested
capital (ROIC) exceeds its cost of capital, and growth adds value only
when the *new* capital invested earns above that cost of capital — is the
right check on whether a DCF's own growth assumptions are internally
consistent: a forecast that assumes high revenue growth without a
corresponding, explicitly modeled reinvestment of capital at a stated
return is implicitly assuming growth that costs nothing to generate, which
is rarely realistic [B46]. Damodaran's complementary and more skeptical
framing — that every DCF input is ultimately a *narrative* choice (how big
the market will become, how much of it the firm will win, what margin it
will sustain) dressed up as a number, and that the same model can be
reverse-engineered to justify almost any target value by backing out the
narrative implied by that value — argues for routinely running this
reverse-engineering check explicitly: solve for what growth, margin, or
market-share assumption the current valuation already implies, and ask
whether that implied story is one you would have proposed independently,
or only one you back-filled to defend a number you already wanted [B29].

### Valuation and comparing competing business opportunities

Beyond DCF, Koller, Goedhart, and Wessels's economic-profit framework
(discounted economic profit, formally equivalent to DCF when implemented
consistently) and multiples-based valuation (comparing a target to
similar firms' price-to-earnings or enterprise-value-to-EBITDA ratios)
offer two further lenses that should be triangulated against the DCF
estimate rather than relied on alone, following Part III §6's
triangulation discipline — a multiples-based estimate implicitly assumes
the comparable firms are correctly priced by the market, which Damodaran's
narrative critique suggests should never be assumed uncritically [B46]
[B29]. When comparing two or more competing investment opportunities with
different risk profiles and time horizons, the discipline from Part IV
§14 applies directly: compute the expected value of each opportunity under
its own appropriately risk-adjusted discount rate (a higher-risk venture
should use a higher discount rate, not merely a more pessimistic cash-flow
forecast at the same rate, which double-counts risk if applied alongside a
standalone scenario-based risk adjustment), and compare the resulting
risk-adjusted values rather than raw expected cash flows.

### Capital allocation and financial risk

Capital allocation decisions — which of several positive-value projects to
fund given a limited capital budget — are, at the level of this book's
treatment, an application of Part II §2's value-of-information and
opportunity-cost logic to a portfolio of already-evaluated opportunities:
rank candidate investments by value created per unit of capital deployed
(not by absolute value alone, which favors large projects regardless of
capital efficiency), and recognize that choosing one project has an
opportunity cost equal to the best available use of that same capital
elsewhere. Financial risk — the risk that leverage or cash-flow volatility
threatens the firm's ability to meet its obligations — is where this
Part's machinery connects back to Part IV §14's expected-value caution:
a capital-allocation decision that maximizes expected value while ignoring
the probability and consequence of a low-probability, high-severity
downside (a highly leveraged project whose expected value is attractive
but whose failure mode is insolvency) is exactly the situation where
expected value alone is the wrong decision criterion, and Part VIII
develops the risk-tolerance and expected-utility machinery needed to
evaluate it properly.

## Part VIII — Decision Science and Strategic Judgment

Parts IV through VII supplied the quantitative inputs — probability
distributions, market and financial estimates. This Part supplies the
machinery for turning those inputs into an actual choice, and for
evaluating the quality of a decision in a way that does not collapse into
simply judging it by how it turned out.

### Decision trees and expected value, with the option to learn

<!-- visual:V7 -->

**The real-world problem.** A decision with a later decision point nested
inside it — launch now, or pilot first and decide later — cannot be
evaluated correctly by comparing the expected value of "launch now" to the
expected value of "pilot" treated as a fixed commitment, because the pilot
path includes an *option*: the right, not the obligation, to walk away
once the pilot result is known.

**Worked example (Figure VIII-1, verified in Python).** A firm is
choosing between launching a product line immediately or running a $0.5M
pilot first. Launching now has a 40% chance of a strong market response
(+$8M) and a 60% chance of a poor one (−$3M): EV(launch now) =
0.40×8 + 0.60×(−3) = **$1.40M**. The pilot costs $0.5M and succeeds with
50% probability; a successful pilot raises the probability of a strong
market response to 70% (EV if scaled after a successful pilot =
0.70×8 + 0.30×(−3) = $4.70M, so the firm scales), while a failed pilot
lowers it to 15% (EV if scaled after a failed pilot = 0.15×8 + 0.85×(−3)
= **−$1.35M**, so the firm should walk away instead, realizing $0 rather
than a loss). Carrying the pilot cost and the option to walk away through
the full tree: EV(pilot path) = −0.5 + 0.50×4.70 + 0.50×0 = **$1.85M**.
In this worked example, the pilot path has *both* a higher expected value
than launching immediately and a bounded downside (a maximum loss of
$0.5M rather than $3M), because the option to walk away after a bad pilot
result avoids most of the probability mass of the worst outcome.

**Interpretation.** The pilot's value here is not solely informational in
the Part II §2 value-of-information sense (learning something that changes
what you do); it is specifically the value of the **real option** — the
asymmetry between the unlimited upside of scaling after good news and the
bounded downside of walking away after bad news. This is a general and
important structural point: whenever a decision can be split into an
initial, smaller, reversible step followed by a later, larger, conditional
step, the tree should be evaluated with the later decision optimized
*given* each possible earlier outcome (as above, choosing "scale" or "walk
away" separately under each pilot result), not evaluated as if the second
commitment were locked in regardless of what the first step reveals.

**When the method fails.** A decision tree is only as good as the
probabilities and payoffs fed into it; Hammond, Keeney, and Raiffa's own
warning from Part I §7, that "advisors supply facts while the decision
maker supplies values," applies directly to who should be setting the
payoff numbers (reflecting the decision-maker's actual risk tolerance, not
a generic financial projection) versus who should be setting the
probabilities (ideally a calibrated estimate per Part IV §11, not an
optimistic guess).

### Expected value, opportunity cost, and trade-offs

Hammond, Keeney, and Raiffa's PrOACT frame (Problem, Objectives,
Alternatives, Consequences, Trade-offs), introduced in Part I §7, supplies
the structure within which expected value calculations like Section 1's
should sit: before computing an expected value, the decision-maker's
actual objectives must be stated (is the goal to maximize expected profit,
to maximize the probability of hitting a minimum target, or to minimize
downside risk — these are different objectives that can rank the same
alternatives differently), and only then should alternatives be compared
on a consistent basis [B33]. Their **even-swap** method for genuine
multi-attribute trade-offs — when an alternative is better on one
objective and worse on another, ask how much of the worse objective you
would be willing to give up to gain a specific amount on the better one,
converting both into the same currency — is the structured version of
trade-off reasoning that an unaided intuitive comparison of two
multi-dimensional options tends to handle inconsistently [B33]. Every
investment-comparison exercise in Part VII §7 implicitly assumes this kind
of trade-off has already been resolved by converting everything into a
common financial metric (risk-adjusted present value); the even-swap
method is the explicit tool for situations where a decision genuinely
cannot be reduced to a single financial number (a hiring decision trading
off cost against cultural fit, a product decision trading off speed to
market against completeness) without losing information the decision-maker
actually cares about.

**Opportunity cost** — the value of the best forgone alternative — is the
discipline that keeps Section 1's and Part VII §8's calculations honest:
every dollar and every unit of scarce management attention committed to
one project is simultaneously *not* available to the next-best
alternative, and a project that looks attractive in isolation can be the
wrong choice once compared against a better use of the same resources.

### Strategic interaction and game theory

Where Parts V-VII largely treat a decision as a single agent optimizing
against a probability distribution over an external world, many business
decisions are actually interactions with other strategic agents (a
competitor, a supplier, a regulator) who are simultaneously reasoning
about your likely response. Page's game-theoretic contributions,
introduced for market dynamics in Part V, generalize here: the **Shapley
value** gives a principled, axiomatically unique way to allocate the value
created by a coalition (a joint venture, a multi-party negotiation) among
its contributing parties according to their actual marginal contribution
across every possible order of joining, rather than by an arbitrary or
purely bargaining-power-driven split [B38]. Greenwald and Kahn's
prisoner's-dilemma and entry/preemption analysis from Part V §7 is the
relevant strategic-interaction lens for pricing and capacity decisions
specifically: a pricing decision made without considering a rival's likely
reaction is not a decision under uncertainty about an external, passive
world; it is a decision in a genuinely interactive game, and Part V §7's
treatment of cooperative-versus-competitive equilibria applies directly
[B22].

### Risk, uncertainty, and decision biases, carried forward from Part I

Part I §4 already distinguished unmotivated cognitive bias, motivated
reasoning, and noise as three separate failure modes with three separate
remedies. This Part's contribution is to apply that distinction
specifically to *decisions under risk*, where Kahneman's prospect-theory
findings matter most directly: people are reliably **loss-averse**
(a loss looms larger than an equivalent gain, by a factor commonly
estimated around 2:1 to 2.5:1 in experimental settings) and exhibit
**diminishing sensitivity** to both gains and losses, which together
produce systematically different risk attitudes for gains versus losses —
risk-averse when a sure gain is on the table, risk-seeking when avoiding a
sure loss is on the table, even when the underlying expected values are
identical [B07]. This matters directly for Section 1's decision-tree
framing: a decision-maker facing the "pilot versus launch now" choice
above may evaluate the −$3M downside of launching now very differently
depending on whether that loss is framed relative to the status quo or
relative to an already-anticipated target, and the tree's expected-value
calculation does not by itself capture this framing-dependent risk
attitude — which is exactly why Section 2's insistence on stating
objectives (including risk tolerance) *before* computing an expected value
matters. Noise (Part I §4) matters here specifically wherever the same
kind of risk decision — approving a capital request, scoring a supplier
bid, rating a pricing proposal — is made repeatedly by different people or
the same person on different occasions; Part VIII's decision-hygiene
techniques (Section 6 below) are the direct countermeasure.

### Premortems, alternative hypotheses, and structured dissent

The premortem — imagining, before a decision is finalized, that it has
already failed, and working backward to identify why — is one of the most
transferable tools in this collection precisely because it reframes a
psychologically difficult task (criticizing a decision the team has
already grown attached to) as an easier one (explaining a hypothetical
failure that has not actually happened yet), which sidesteps the identity-
protective motivated reasoning Part I §4 describes [B07]. Duke's framing
of every decision as "a bet" — against the explicit alternative of one's
own possible future selves, each of whom inherits the consequences of the
decision — generalizes the premortem into an ongoing habit: express every
significant recommendation with a stated confidence level ("I'd put this
at 70%," not "I'm confident this will work"), because a graded confidence
statement is falsifiable and trackable over time in a way a binary
assertion is not, and invites the specific challenge "wanna bet?" as a
social mechanism for surfacing genuine uncertainty that a confident-
sounding recommendation otherwise hides [B43]. This connects directly back
to Part III §6's structured-dissent techniques (Devil's Advocacy, Team
A/Team B): both are process mechanisms for institutionalizing the
alternative-hypothesis discipline of Part I §5, rather than relying on any
individual's willingness to self-generate a rival view under social
pressure to agree.

### Reversible and irreversible decisions, and updating when evidence changes

The decision-tree logic of Section 1 generalizes into a standing rule: a
**reversible** decision (one that can be undone or adjusted at modest
cost once new information arrives) warrants moving faster and tolerating
more uncertainty at the time of commitment, because the cost of being
wrong is the cost of the correction, not the cost of the original mistake
compounding; an **irreversible** decision (a major capital commitment, an
acquisition, a decision that destroys an option to pivot later) warrants
exactly the kind of explicit option-value analysis Section 1 demonstrated,
because the value of delaying to gather more evidence (Part II §2's value
of information) is highest precisely where reversing course later would be
most costly. Tetlock and Gardner's and Duke's shared treatment of
**updating** — revising a stated probability incrementally as new evidence
arrives, in proportion to how diagnostic that evidence actually is (Part
IV §3's Bayesian discipline), rather than in a large swing driven by the
most recent or most vivid data point — is the operational habit that keeps
a decision-maker from either clinging to an initial commitment past the
point the evidence justifies (**belief perseverance**) or over-reacting to
a single new data point as if it fully resolved the uncertainty [B15]
[B43]. Duke's distinction between "admitting a mistake" (an emotionally
costly, identity-threatening act, which creates exactly the motivated-
reasoning pressure Part I §4 describes to avoid it) and "updating" (a
routine, expected, low-cost act of incorporating new information) is a
specific, practical reframing a research team can adopt explicitly to
reduce the social cost of changing a stated recommendation when new
evidence genuinely warrants it [B43].

### A critique of risk matrices, as a case study in method validity

Before turning to decision hygiene, one widely used risk-assessment tool
deserves specific scrutiny because it illustrates, in a single concrete
case, nearly every failure mode this Part and Part IV have named. Many
organizations assess risk with ordinal risk matrices (plotting "likelihood"
and "impact" each on a Low/Medium/High or 1-5 scale and reading off a
color-coded risk level). Hubbard's structural critique of this practice is
that the method itself, not merely its occasional misuse, fails on several
independent grounds: ordinal scales compress genuinely different
magnitudes of risk into the same bucket (range compression); the scale
points are typically treated as evenly spaced when they are not;
qualitative "likelihood × impact" scoring assumes the two dimensions are
independent when they frequently are not; and verbal labels like
"moderate" or "significant" are themselves ambiguous across raters in
exactly the way Part I §4's noise material predicts [B12]. Hubbard's
proposed validity standard — "how do you know it works, compared to what?"
— is the same falsifiability-of-method standard Part I §5 applies to
claims generally, now applied to the research *method* rather than to any
one conclusion it produces: a risk-assessment method that has never been
shown, by comparison against an alternative, to actually improve decisions
is not automatically safe merely because it looks structured and
systematic, and Hubbard's point that a confidently wrong method can rank
*below* doing nothing is a sharp instance of Part I §1's warning that
research exists to move a probability correctly, not merely to look
rigorous [B12]. His constructive alternative — replace ordinal scoring
with explicit probability and monetary-range estimates from calibrated
estimators (Part IV §11's calibration-training discipline), propagate them
through Monte Carlo simulation (Part IV §4's distributional machinery) into
a loss-exceedance curve, and compare that curve against an explicitly
stated risk-tolerance curve — is a direct, risk-management-specific
application of the probability-distribution discipline this book insists
on throughout, rather than a novel method in its own right [B12].

### Decision hygiene for repeated organizational decisions

Where Section 4 distinguished noise from bias, Kahneman, Sibony, and
Sunstein's concrete decision-hygiene techniques are the organizational-
level remedy, and belong specifically wherever a decision type recurs
across people or occasions (pricing approvals, supplier scoring, hiring
decisions, risk ratings): sequence the information presented to a judge so
that a strong initial anchor does not contaminate later independent
judgments; elicit independent initial judgments from each person on a team
*before* group discussion, so the group's eventual consensus is not merely
the first strong opinion voiced amplified by social conformity; use
structured, comparable rating scales and criteria (to reduce arbitrary
scale and framing differences across judges) rather than open-ended
holistic ratings; and periodically audit, using the noise-audit method
from Part I §4, how much unwanted scatter remains in a given decision type
even after these countermeasures, because the goal is reducing noise to an
acceptable level, not eliminating it, which the source literature is
explicit is neither achievable nor, for genuinely judgment-dependent
decisions, desirable [B30].

The chapters that follow in Part IX turn from making good decisions to
communicating them — because a well-reasoned, well-quantified
recommendation that cannot be understood, trusted, or acted on by its
intended audience has not yet completed the research-to-decision cycle
this book is built around.

## Part IX — Communicating Research

A recommendation built with every discipline in Parts I through VIII still
fails if its intended reader cannot quickly recover the governing
conclusion, the evidence behind it, and the uncertainty attached to it.
This Part treats communication as a continuation of the analytical
discipline, not a separate, cosmetic step performed after the real work is
done — a framing Minto states directly: writing down an argument's
structure is itself a test of whether the underlying thinking is actually
sound, and a document that cannot be organized into a clean pyramid is
usually a sign of unresolved thinking, not merely of poor prose [B39].

### Turning evidence into arguments: the Pyramid Principle

**The governing thought.** Minto's central structural claim is that every
effective business document has exactly one top-level message — the
**governing thought** — which every other idea in the document exists to
support, and that this governing thought should be derivable from, and
answer, a question the reader already has in mind before starting to read
[B39]. The standard device for establishing that question is the
**Situation–Complication–Question–Answer (SCQA)** introduction: state the
situation the reader already agrees is true, state the complication that
disturbs it (the thing that makes the document necessary at all), state
the question this complication raises in the reader's mind, and then
state the governing thought as the answer — the rest of the document
exists only to support that answer [B39].

**The pyramid's three structural rules**, which function as an internal
validity check on the argument itself, not merely a formatting convention:
every idea summarized at one level of the pyramid must genuinely
summarize — not merely list — the ideas grouped beneath it; every set of
ideas grouped together at the same level must be the same *kind* of idea
(all reasons, or all steps, or all findings — not a reason mixed with a
finding); and every set of ideas grouped together must be arranged in a
genuine logical order (chronological, structural/MECE, or by degree of
importance) — a group of supporting points with no defensible order among
them is, in Minto's diagnosis, usually evidence that the grouping itself
is not a real logical category, which is a direct, practical instantiation
of Part II §4's MECE discipline applied to the communication of a finding
rather than to the research plan that produced it [B39].

**Problem-definition documents specifically.** For a document whose
purpose is to recommend a decision rather than merely report a finding,
Minto's Problem Definition Framework — state the Starting Point, the
Disturbing Event that changed it, and the gap between the current (R1) and
desired (R2) result — reconstructs, in communication terms, exactly the
condition-plus-cost problem statement fixed in Part II §1, which is not a
coincidence: a document whose problem statement does not meet Part II's
bar for a genuine, decision-linked problem will not produce a coherent
pyramid either, because there is no governing thought that genuinely
answers a question the reader has [B39].

### Executive communication and the order of ideas

A consistent failure mode this collection's communication sources warn
against is building a document in the order the analysis was actually
performed (background, then method, then findings, then, eventually, the
recommendation) rather than in the order the reader needs to receive it
(the recommendation first, with supporting detail available but not
required up front). Minto's "top-down, although thinking bottom-up"
instruction names this directly: the research process itself proceeds
inductively, gathering evidence and building toward a conclusion, but the
written or presented document should be organized deductively from that
conclusion downward, because the reader's attention and patience are
scarcest at the beginning of the document, and a reader who must work
through background and method before reaching the actual recommendation is
being asked to do the inductive work the writer has already done, a second
time, for no benefit [B39]. This is the structural reason Conn and
McLean's "one-day answer" from Part I §5 and Part II §1 doubles as a
communication device as well as an analytical one: a team that can state
its provisional governing thought on day one has already done the
structural work this section asks for, and merely needs to update the
supporting evidence as the analysis proceeds, rather than restructuring
the entire document at the end.

### Data visualization

**The governing discipline.** Knaflic's framework treats every visual
element as a deliberate choice serving a specific communication goal, not
a default output of whatever charting tool was used, and organizes that
choice around three linked questions: who is the audience, what do they
need to know or do, and what is the single **Big Idea** the visual needs to
convey — a direct visual-design analogue of Minto's governing thought
[B04].

**Chart choice by message, not by habit.** A single important number is
usually best communicated as text, not a chart; a trend over time is
usually best shown as a line chart; a comparison across categories is
usually best shown as a bar chart with a zero baseline (truncating the
baseline exaggerates the visual difference between bars in a way that
misrepresents the actual magnitude of the difference — a visual analogue
of Part III §7's warning about reporting relative rather than absolute
effect sizes); and Knaflic's explicit case against pie charts, 3-D
effects, and dual y-axes rests on a specific, checkable claim about human
perception — these formats make accurate magnitude comparison
measurably harder than the alternatives, not merely less aesthetically
preferred [B04].

**Decluttering and preattentive attributes.** Every visual element that
does not carry information (heavy gridlines, redundant labels, decorative
3-D bevels, default color schemes applied to every series regardless of
whether the color carries meaning) imposes a real cognitive cost on the
reader, competing for the same limited attention the Big Idea needs;
Knaflic's **preattentive attributes** — color, size, and position, which
the visual system registers before conscious attention is directed —
should be reserved specifically for the one or two data points the
document actually wants the reader's eye drawn to, which fails
immediately if every data point is given the same visual emphasis [B04].

**A worked instance connecting back to Part VII.** The break-even chart
in Part VII §4 (Figure VII-1) applies these principles directly: the
break-even point itself is marked with a distinct annotation and color
(preattentive emphasis on the single most important point in the chart),
the profit and loss regions are shaded rather than left for the reader to
infer from the crossing lines alone, and the chart's caption states the
underlying numbers in words as well as pixels — because a visual, however
well designed, should not be the only place a number appears if the
number itself is the governing thought's load-bearing fact.

### Communicating uncertainty

This book's standing discipline (Part I §1, Part IV throughout) treats
research output as a probability distribution, not a point estimate, and
that discipline fails if the final communication collapses the
distribution back down to a single number before it reaches the
decision-maker. The practical remedies developed across earlier Parts
converge into a short communication checklist: report a range or an
explicit confidence level alongside any point estimate (Part IV §4, §6);
state explicitly which claims are facts, which are flagged assumptions,
which are hypotheses still under test, and which are judgments reflecting
the recommender's own values and risk tolerance (Part I §7); and — Galef's
and Duke's shared point from Part I §4 and Part VIII §5 — separate
*social* confidence (how forcefully a claim is stated) from *epistemic*
confidence (how justified the claim actually is), because a confidently
delivered recommendation with wide genuine uncertainty invites the reader
to act on a false sense of precision, which is a communication failure
with the same practical consequence as an analytical one.

### Writing actionable recommendations and distinguishing analysis from advocacy

A business research document ultimately earns its keep by changing a
decision, which means it must state, explicitly, what action it recommends
— Minto's insistence that a governing thought be an actual assertion, not
an "intellectually blank" restatement of the topic ("we examined the
market for X" is not a governing thought; "we recommend entering the
Western European market within 12 months, at an estimated capital
commitment of $4-6M, because the barrier analysis in Part V §7 indicates a
genuine switching-cost advantage for an early entrant" is) [B39]. At the
same time, this book's running distinction between a fact, an assumption,
a hypothesis, and a judgment (Part I §7) is the tool that keeps a
recommendation honest about where analysis ends and advocacy for a
particular course of action begins: a well-structured recommendation
document should make it possible for a skeptical reader — or an AI agent
auditing the document — to trace every assertion back to its evidentiary
status, challenge the judgment calls specifically where values and risk
tolerance entered the reasoning, and reach a different recommendation
*without* having to reject the underlying evidence, if they weigh the
trade-offs differently. A document that blurs this line — presenting a
risk-tolerance-dependent judgment as though it were a fact the evidence
compelled — has crossed from research into unmarked advocacy, which is
precisely the failure mode Part I §3's evidence-evaluation standard and
Part III §8's research-ethics discipline were built to prevent.

Part X now applies every tool developed across Parts I-IX to a set of
complete, worked business-research cases, each run end to end from problem
formulation through a communicated recommendation.

## Part X — Applied Business Research

Every method in Parts I-IX now runs together, end to end, in five worked
cases. Each case states its problem per Part II, its assumptions and
calculations per Parts IV, V, VI, VII, or VIII as relevant, at least one
rival explanation or alternative hypothesis, its evidentiary limitations,
and an explicit decision. **All numeric inputs below are stated as
illustrative, constructed for pedagogical purposes — none are claimed as
observed facts about a real company**, consistent with this book's
standing rule against presenting hypothetical examples as empirical
findings (project brief §7-8).

**Mapping to the seven originally requested scenario types.** This Part
combines some of the seven requested scenarios where one worked case
naturally demonstrates two: evaluating a new technology (Case 1, which is
also an industrial/operational product decision — a route-optimization
engine embedded in a physical logistics operation, not a pure software
feature); entering an unfamiliar market (Case 2); comparing competing
suppliers (Case 3); assessing an investment opportunity (Case 4A below,
added specifically for this scenario, using Part VII's DCF and risk-
adjusted comparison machinery rather than reusing Case 1's NPV check);
designing a pricing strategy (Case 4); and deciding whether to launch,
delay, redesign, or abandon (Case 5). Evaluating a new industrial product
specifically (as distinct from technology procurement) is addressed within
Case 1's technical-feasibility and make-vs-buy framing, which applies
unchanged to a physical component or an operational system.

### Case 1 — Evaluating a new technology (make-versus-buy)

**Problem (Part II §1).** A mid-size logistics firm must decide whether to
build an in-house route-optimization engine or license one from a vendor,
to reduce fuel cost per delivery by a stated target of 8%, within 9 months.

**Hypotheses and issue tree (Part II §4).** The decision decomposes into
three branches: can either option plausibly hit the 8% target
(*feasibility*), what does each option cost over a 3-year horizon
(*viability*), and does either option create a durable advantage over
competitors who could license the same vendor technology (*strategic
value*, Part V §7).

**Technical feasibility test (Part VI §4).** The vendor's published
benchmark claims a 9-12% reduction in comparable fleets; per Part III §7's
appraisal standard, this claim is treated as a vendor efficacy claim to be
verified, not accepted on authority — the team runs a 6-week pilot on 15%
of the fleet (a concierge-style test, Part VI §3) before committing,
observing an actual 7.4% reduction, with a 90% CI of roughly [5.1%, 9.7%]
computed from the pilot's route-level variance via Part IV §5's standard-
error formula. An in-house build, per internal engineering estimate
(a stated, flagged assumption, not a verified fact per Part I §7),
carries a wider, less verified feasibility range.

**Make-vs-buy financial comparison (Part VI §5, Part VII §6).** Build:
estimated $1.2M development cost plus $300K/year maintenance, uncertain
timeline (engineering estimates historically ran 40% over in this firm's
past three projects — an internal base rate, per Part IV §11's outside-
view discipline). Buy: $150K/year license fee, deployable within the
9-month window with the pilot already run. A simple 3-year NPV at a 10%
discount rate, using the correct 3-year annuity factor
(1−1.10⁻³)/0.10 ≈ 2.487: Build ≈ −$1.2M − $300K×2.487 ≈ −$1.95M;
Buy ≈ −$150K×2.487 ≈ −$0.37M, before either option's fuel savings are
credited (both receive the same savings credit, so it does not change the
comparison's sign).

**Strategic-value check (Part V §7).** Because the vendor technology is
available to any competitor who licenses it, "buy" creates no barrier —
Greenwald and Kahn's test applies directly: buying is the operationally
efficient choice in a no-barrier situation, and the firm should not expect
the license to be a source of competitive advantage, only of cost parity
[B22].

**Alternative explanation.** The pilot's 7.4% result could partly reflect
a Hawthorne-type effect (drivers in the pilot group knew they were being
observed) rather than the algorithm itself — a rival explanation the team
should test with a second, unannounced pilot wave before finalizing the
business case.

**Decision.** Buy, given the verified technical feasibility, the
substantially lower and more certain cost, the faster timeline, and the
explicit finding that building creates no durable strategic advantage —
while flagging the Hawthorne-effect alternative explanation as an open
item for a confirming second pilot.

### Case 2 — Entering an unfamiliar market

<!-- visual:V8 -->

**Problem.** A specialty food producer is considering entry into a
neighboring country's market, currently served by three incumbents.

**Market sizing (Part V §3).** TAM: 2.1M households in the target
demographic × estimated $180/year category spend = $378M. SAM (channel-
reachable via the firm's existing distributor relationships): 35% of TAM
= $132.3M. SOM (realistic 3-year share given three established
incumbents): 3-6% of SAM = $4.0M-$7.9M.

**Industry structure and barrier check (Part V §1, §7, Figure X-1).** A
five-forces read finds moderate buyer power (large retail chains control
distribution access) and high rivalry among the three incumbents. The
positioning map (Figure X-1) places the proposed entrant in a mid-high
price, high-differentiation position, distinct from the scale-leading
Incumbent A and the regional Incumbent C, closer to premium Incumbent B's
space but not overlapping it. Applying Greenwald and Kahn's diagnostic
[B22]: differentiation alone, without a structural barrier, will not
protect this position once incumbents respond — the entrant's actual
barrier candidate is a **cornered resource** (an exclusive regional
ingredient-sourcing agreement, per Helmer's taxonomy [B17]), which must be
verified as genuinely exclusive (a fact, Part I §7) before being relied
on as the strategic rationale for entry, rather than assumed from the
marketing narrative alone.

**Demand estimation cross-check (Part V §4).** A bottom-up estimate
(distributor's current reach × typical specialty-category sell-through
rate) produces a SOM estimate of $3.6M-$6.5M — reasonably consistent with
the top-down $4.0M-$7.9M range above, which is the triangulation check
Part V §3 calls for; had the two estimates diverged sharply, neither would
be trusted without revisiting assumptions.

**Alternative explanation.** The category-spend figure of $180/year/
household is sourced from a single industry report (Part III §1's
original-versus-acquired distinction applies: is this an original survey
or a restated secondary figure?) — if the true figure is lower, both TAM
and every downstream estimate shrink proportionally, which is why this
single assumption, not the channel-penetration percentage, is the one
most worth independently verifying before committing capital (Part IV §12
sensitivity ranking).

**Decision.** Proceed to a limited regional pilot (bounded, reversible
commitment per Part VIII §6) in the sub-region where the exclusive
sourcing agreement is strongest, rather than a full national launch,
pending independent verification of the category-spend figure.

### Case 3 — Comparing competing suppliers

**Problem.** A manufacturer must choose between two component suppliers
for a critical part, balancing cost, quality, and dependency risk.

**Structured comparison (Part VI §5, Part VIII §2).** Supplier X: $4.20/
unit, 99.2% historical defect-free rate (from the manufacturer's own
incoming-inspection records — a fact), 6-week lead time, single-region
manufacturing (geographic concentration risk). Supplier Y: $4.65/unit,
99.6% defect-free rate, 9-week lead time, dual-region manufacturing.

**Avoiding noise in the scoring process (Part VIII §7).** Rather than a
single procurement manager's holistic 1-10 rating of each supplier (which
Kahneman, Sibony, and Sunstein's noise research shows would scatter
substantially if repeated by different evaluators or on different days
[B30]), the team uses independent, structured scoring on four pre-defined
criteria (cost, quality, lead time, dependency risk) by three evaluators
separately before any group discussion, then aggregates — the decision-
hygiene sequence from Part VIII §7.

**Financial comparison (Part VII §3).** At an annual volume of 500,000
units, the $0.45/unit cost difference totals $225,000/year — a figure
that must be weighed against the expected cost of a defect-rate
difference (0.4 percentage points × 500,000 units × an estimated $180
average cost per defective unit reaching a customer ≈ $360,000/year in
expected defect cost favoring Supplier Y) and the value of the dependency-
risk reduction from dual-region manufacturing, which is harder to
quantify directly but can be bounded using Part IV §14's expected-value
logic against a stated probability and cost of a single-region supply
disruption.

**Alternative explanation.** Supplier X's reported 99.2% defect-free rate
may reflect a different, more lenient inspection standard than Supplier
Y's, rather than a genuinely lower defect rate — Part III §5's source-
credibility discipline requires verifying both suppliers' quality figures
against the same inspection protocol before treating the 0.4-point gap as
a real difference rather than a measurement artifact.

**Decision.** Select Supplier Y: the higher unit cost is more than offset
by the expected defect-cost savings alone, before even crediting the
dependency-risk reduction from dual-region manufacturing — contingent on
verifying the inspection-protocol comparability flagged above.

### Case 4A — Assessing and comparing investment opportunities

**Problem.** A firm with $15M of available capital must choose between two
mutually exclusive investment opportunities: Opportunity 1, a lower-risk
expansion of an existing product line (appropriate discount rate 8%,
reflecting its lower, more predictable risk), and Opportunity 2, a
higher-risk new-category entry (appropriate discount rate 14%, reflecting
genuinely higher risk — not merely a more pessimistic cash-flow forecast
at the same rate, which Part VII §7 warns double-counts risk).

**DCF comparison at each opportunity's own risk-adjusted rate (Part VII
§6, verified in Python).** Opportunity 1: five-year cash flows of
$3.0M/$3.2M/$3.4M/$3.6M/$3.8M, discounted at 8% with 2% terminal growth,
yields an enterprise value of **$57.42M**. Opportunity 2: five-year cash
flows of $2.0M/$3.0M/$4.5M/$6.0M/$7.5M (a steeper growth trajectory,
reflecting the new-category entry's upside), discounted at 14% with 2%
terminal growth, yields **$47.66M** — lower, despite higher raw cash
flows in later years, because the higher discount rate required by its
genuinely higher risk outweighs the higher nominal cash flows.

**Capital-efficiency check (Part VIII §2's opportunity-cost discipline).**
Both opportunities require the same $15M capital commitment, so value
created per dollar of capital also favors Opportunity 1 (value/capital
ratio ≈3.83 vs. ≈3.18 for Opportunity 2) — the comparison is not distorted
by one opportunity simply being a larger bet.

**Alternative explanation.** Opportunity 2's higher discount rate (14%
versus 8%) was set based on the category's historical volatility for
*other* entrants, not on this firm's own specific execution risk, which
could reasonably be lower if the firm has relevant adjacent capabilities —
Part IV §11's calibration standard suggests this discount-rate assumption,
not the cash-flow forecast, is the single input most worth independently
verifying before the comparison is trusted, exactly the sensitivity-
ranking discipline of Part IV §12 applied to a risk input rather than a
cash-flow input.

**Decision.** Select Opportunity 1: it dominates on both total value
created and capital efficiency under each opportunity's own appropriately
risk-adjusted rate, contingent on confirming that Opportunity 2's 14%
discount rate is not overstated relative to this specific firm's actual
execution risk in that category.

### Case 4 — Designing a pricing strategy

**Problem.** A B2B SaaS firm is setting the price for a new analytics
module.

**Economic value to the customer (Part VII §1).** Reference value: the
closest competing module, $300/month. Differentiation value: the module
saves an estimated 15 hours/month of manual reporting at the customer's
stated internal rate of $45/hour = $675/month gross, less an estimated
$125/month amortized switching/integration cost = $550/month net. EVC =
$300 + $550 = $850/month.

**Breakeven sales-change test (Part VII §2).** The firm is debating
pricing at $650/month (capturing roughly 76% of the computed EVC, leaving
headroom for the customer) versus a more aggressive $750/month. Moving
from $650 to $750 (ΔP=$100) with a current contribution margin of $500/
month (at $650 price, $150 variable cost): breakeven volume change =
−100/(500+100) ≈ −16.7% — the firm can afford to lose up to 16.7% of
expected customers at the higher price and still come out ahead.

**Alternative explanation.** The $45/hour internal labor rate was supplied
by a single customer champion during a sales conversation, not
independently verified across the target segment (Part III §2's "Mom
Test" caution about asking the right person the right question applies:
was this a specific, costed instance of past labor allocation, or a
vague, generous-sounding estimate given in a sales context where social
desirability bias, Part III §3, favors an impressive-sounding number?).

**Decision.** Price at $650/month initially (below the full computed EVC,
leaving visible value on the table deliberately) to reduce adoption
friction during the early, non-consumption-heavy phase of market entry
(Part V §5), with a planned price test (Part IV §10 A/B framework, testing
$650 against $750 across new-customer cohorts) once volume is sufficient
for a properly powered experiment, rather than committing to either price
permanently based on the single-customer EVC estimate alone.

### Case 5 — Launch, delay, redesign, or abandon

**Problem.** A hardware startup must decide, 10 weeks before a planned
launch, whether to launch on schedule, delay 3 months for additional
testing, redesign a flawed component, or abandon the product entirely,
following disappointing beta-test results (62% of beta users reported the
core feature as "not reliable enough to depend on").

**Decision tree (Part VIII §1).** Four branches, each with estimated
probabilities and payoffs built from the beta data and engineering
assessment: **Launch now** — 30% chance the reliability issue is
narrower than beta testing suggested and the market tolerates it (+$2.4M
NPV), 70% chance of a damaging reputation hit requiring an expensive
post-launch fix (−$1.8M NPV); EV = 0.30×2.4 + 0.70×(−1.8) = **−$0.54M**.
**Delay 3 months** to fix and retest (cost: $0.3M in burn plus the
competitive-window cost, estimated at $0.4M in lost first-mover value) —
85% chance the fix resolves the issue (then EV = +$2.4M), 15% chance it
does not (then the firm chooses between launching anyway at the "launch
now" EV or abandoning, i.e., max(−1.8, 0) = 0): EV = −0.7 +
0.85×2.4 + 0.15×0 ≈ **+$1.34M**. **Redesign the component** (higher cost,
$0.9M, 6-month delay, but addresses the root cause with an estimated 95%
success probability per the engineering team's root-cause diagnosis): EV
= −0.9 − (competitive-window cost of a 6-month delay, $0.7M) +
0.95×2.4 + 0.05×0 ≈ **+$0.68M**. **Abandon**: EV = $0 (recovering sunk
development cost is not relevant here per Part I §7 — only forward-
looking costs and benefits belong in the comparison).

**Decision rule applied.** The "delay and retest" branch has the highest
expected value (+$1.34M) among the four options, ahead of redesign
(+$0.68M), launching now (−$0.54M), and abandoning ($0).

**Alternative explanation and risk-attitude check (Part VIII §4).** The
85% fix-success probability is an internal engineering estimate, not an
independently calibrated forecast (Part IV §11) — if that probability is
overconfident (a documented, common planning-fallacy pattern, Part I §4),
the delay option's true expected value could be substantially lower; a
sensitivity check varying the fix-success probability down to 65% still
keeps "delay" ahead of "launch now" (EV ≈ 0.85-point swing) but brings it
close to "redesign," so the ranking between these two options specifically
should not be treated as robust without independently verifying the
engineering team's confidence against its own historical calibration
record (Part IV §11's superforecaster discipline).

**Decision.** Delay 3 months for a targeted retest of the specific
reliability issue, with a pre-committed decision rule (Part VIII §5, §6)
stated now rather than after the retest: launch if the retest shows the
failure rate below a pre-agreed threshold; redesign if it does not —
avoiding the "resulting" failure Duke warns against, in which a good
process decision made now gets silently re-litigated later based on
whichever outcome the retest happens to produce [B43].

## Part XI — The Business Research Operating System

Parts I through X each treated one piece of the business-research problem
in depth. This Part closes the book by unifying them into a single,
reusable operating sequence — a discipline, not a formula — and by stating
explicitly how both a human researcher and an AI research agent should
apply it.

### The ten-stage sequence

**Decision.** State the actual choice someone with standing to act is
facing, with a deadline and a resource constraint (Part II §1). If no such
choice exists, there is no research project yet — only a topic.

**Question.** Translate the decision into a management question, then into
one or more falsifiable research questions, then into investigative and
measurement questions (Part II §2). Run the "So what?" ladder until the
chain of costs reaches something the decision-maker already cares about.

**Hypothesis.** Generate more than one candidate answer, from more than
one analytic strategy (situational logic, theory, comparison, trend
extrapolation — Part III §6), each stated specifically enough that a
named rival hypothesis could be favored instead (Part I §5, Part II §3).
Build the hypothesis set as a MECE issue tree and prune by impact ×
learnability (Part II §4) before committing research budget.

**Evidence.** Select methods by the research question's structure
(descriptive, relational, or causal — Part II §6), exhaust credible
secondary sources before commissioning primary research (Part III §1),
and apply the evidence-, source-, and sampling-discipline of Part III
throughout — including, where the stakes justify it, the structured
techniques of the intelligence-analysis tradition (ACH, Key Assumptions
Check, structured dissent — Part III §6).

**Analysis.** Apply the quantitative and causal machinery appropriate to
the claim being made (Part IV): descriptive statistics before inference,
the correct identification strategy for any causal claim, and the correct
confidence-interval and hypothesis-testing interpretation for any
inferential claim. Never let a correlational method answer a causal
question.

**Uncertainty.** Carry a probability distribution, not a point estimate,
through every step (Part IV §4-6), and use sensitivity and scenario
analysis (Part IV §12-13) to find out which assumptions the final answer
actually depends on before trusting it.

**Alternatives.** For every leading conclusion, name and actually test a
rival explanation (Part I §5, Part III §6) — run a premortem, assign
structured dissent, or run Analysis of Competing Hypotheses (Part VIII
§5) rather than accumulate only confirming evidence.

**Recommendation.** State a single governing thought (Part IX §1), tag
every component of the argument as fact, assumption, hypothesis, or
judgment (Part I §7, Part IX §5), and state the decision rule explicitly
*before* seeing results that might tempt a post-hoc rationalization (Part
VIII §5's "pre-committed decision rule," Part X Case 5).

**Validation.** Check the recommendation's calculations independently
(Part IV, Part VII worked-example discipline), check its evidentiary
claims against appraisal standards (Part III §7), and check whether its
confidence level is actually calibrated against a track record where one
exists (Part IV §11).

**Learning.** Run a structured postmortem once the outcome is known,
scored against the probability actually stated in advance (Part IV §11,
Part VIII §6), judging the *decision* by the quality of the process given
what was knowable at the time — not merely the *outcome* by how it turned
out, which conflates luck with skill (Part VIII §6's "resulting" caution).
Feed the result back into the organization's calibration record, so the
next cycle through this sequence starts from a better-informed prior
(Part IV §3).

### How a human researcher applies this sequence

The sequence above is not a waterfall to execute once in strict order; it
is a set of checks to re-run, often informally, at every major
decision point in a project. A human team's most common real-world
failure, per this book's sources, is not ignorance of any single method
but skipping stages 1-3 (Decision, Question, Hypothesis) under time
pressure and proceeding straight to Evidence and Analysis — producing
technically competent analysis of a poorly framed question. The single
highest-leverage habit a team can adopt from this book is therefore not a
statistical technique at all: it is writing down, in one page, before any
data collection begins, the Decision, the Question, and at least two
rival Hypotheses, and revisiting that page explicitly before the final
Recommendation is drafted.

### How an AI research agent applies this sequence

An AI agent conducting business research should treat this ten-stage
sequence as a literal checklist to run through at each stage of a task,
because an agent's specific failure modes differ from a human team's in
ways this sequence directly addresses:

- An agent asked to "research market X" should refuse to proceed past
  **Question** until a human principal has supplied, or the agent has
  explicitly elicited, an actual Decision this research will inform
  (Part II §1) — an agent that proceeds directly to gathering information
  without a stated decision will, by construction, be unable to prioritize
  what to research (Part II §2's value-of-information logic has no
  objective function without a stated decision).
- An agent has no innate motivated-reasoning pressure in the human sense,
  but it does have an analogous failure mode: a strong prior from its
  training data or from the phrasing of the user's request can bias which
  **Hypotheses** it generates and which **Evidence** it searches for,
  exactly mirroring confirmation bias's mechanism (Part I §4) even without
  the underlying motivation. The structural remedy is the same as for
  humans: explicitly generate and search for evidence on a stated rival
  hypothesis, not only the first one considered, and log the search as
  having been run.
- An agent should tag every claim in its output as fact, assumption,
  hypothesis, or judgment (Part I §7) *in the output itself*, not only in
  its internal reasoning, because the downstream human or agent consuming
  the recommendation needs to audit this distinction without access to
  the producing agent's working notes (Part IX §5).
- An agent should never report a point estimate without its uncertainty
  (Part IV §4-6) and should flag explicitly whenever it is relying on a
  single secondary source whose original methodology it cannot verify
  (Part III §1, §5) — an agent can retrieve far more secondary sources far
  faster than a human team, which makes it more, not less, important to
  apply Part III's original-versus-acquired source discipline
  systematically, since volume of retrieved sources is not evidence of
  their quality.
- An agent should run the **Validation** stage computationally wherever
  possible — re-deriving a calculation independently rather than trusting
  its own first pass, exactly as this manuscript's own figures and worked
  examples were independently verified in Python rather than asserted
  (Part IV-X throughout this book, and this book's own production
  practice).

### Reusable templates

**Problem/Decision brief (one page, before research begins).**
Decision: _[the specific choice, decision-maker, deadline, resource
constraint]_. Management question: _[what should we do]_. Research
question(s): _[falsifiable, each with a stated rival]_. Why this matters
now: _[the "so what?" chain to a cost the decision-maker already
recognizes]_.

**Hypothesis/evidence log (one row per hypothesis).** Hypothesis | Rival
hypothesis | Evidence that would favor this one over the rival | Evidence
gathered so far | Current assessment (favored / disfavored / insufficient
evidence) | Confidence (stated numerically).

**Assumption register (Part I §7, Part VIII §5's Key Assumptions Check).**
Assumption | Why it was needed | How confident are we (well-supported /
untested / questionable) | What changes if it is wrong | Who should verify
it and by when.

**Method-selection checklist (Part II §6, reproduced for direct use).**
(1) Is the claim descriptive, relational, or causal? (2) Does a credible
secondary source already answer this? (3) Does this branch clear the
information-value screen (impact × current uncertainty) before committing
primary-research budget? (4) Only then: choose instrument and sample size.

**Decision-quality checklist (Part VIII, Part X).** Objectives stated
before alternatives compared? Trade-offs made explicit (even-swap or
equivalent) rather than left implicit? Expected value computed under a
stated risk tolerance, not assumed risk-neutral by default? At least one
rival hypothesis actually tested, not merely acknowledged? Decision rule
stated before the result that will trigger it is known?

### Failure-mode diagnostics

A short diagnostic table, cross-referencing this book's running failure
modes to their location and remedy, for use when a research output feels
wrong but the specific problem is not yet named:

| Symptom | Likely failure mode | Where addressed |
|---|---|---|
| Confident conclusion, but no one can say what evidence would have changed it | Unfalsifiable claim | Part I §5 |
| A number is used in five downstream calculations and now feels like a fact | Assumption laundering | Part I §7 |
| Team gathered a lot of evidence, confidence rose a lot, accuracy didn't | Confusing evidence volume with evidence diagnosticity | Part I §3 |
| Two analysts, same case, very different conclusions | Noise, not bias | Part I §4, Part VIII §7 |
| A single favored hypothesis, evidence gathered only for it | No rival hypothesis tested | Part II §3, Part VIII §5 |
| Regression run, causal claim made, no identification strategy named | Correlation treated as causation | Part IV §8-9 |
| Point estimate reported with no range | False precision | Part IV §4, §6 |
| p-value reported, treated as "probability the hypothesis is true" | p-value misinterpretation | Part IV §7 |
| "80% accurate" test, treated as "80% of positives are real" | Base-rate neglect | Part I §4, Part IV §2 |
| Secondary statistic cited, original study never checked | Acquired-source risk | Part III §1 |
| Large sample, still a biased answer | Nonsampling error ignored | Part III §3, Part IV §5 |
| TAM used as if it were SOM | Market-sizing collapse | Part V §3 |
| Differentiation claimed as "advantage" with no barrier named | No structural barrier test run | Part V §7 |
| Decision evaluated only on outcome, after the fact | "Resulting" | Part VIII §6 |
| Recommendation reads confident but no risk tolerance stated | Judgment presented as fact | Part I §7, Part IX §5 |

### Closing

The ten-stage sequence, the templates, and the diagnostic table above are
this book's single most portable deliverable: every method in Parts III
through VIII exists to make one stage of that sequence more rigorous, and
every failure mode in the diagnostic table is a documented, named way that
rigor at one stage is undone by skipping another. A researcher — human or
AI — who runs the full sequence honestly, on a real decision, with a real
deadline, will produce better business research than one who has mastered
any single method in this book without it.

## Appendix — Sources, Limitations, and Method

This article synthesizes forty-five accepted business-research and decision-science books; one further title (a market-research methods text) was rejected at source acceptance for having no usable copy and is not cited. Several sources carry documented limitations: one title is an abridged edition missing most of its case analyses; two titles are missing specific whole chapters that were confirmed absent from the only available copy (publisher placeholder pages), not an extraction failure. Every worked numerical example in this article was independently verified with executable code; one arithmetic error found during that verification (an incorrect annuity factor in a make-versus-buy comparison) was corrected before publication. No source book's text is quoted verbatim anywhere in this article; all source material is paraphrased and attributed by book tag, consistent with fair use of ideas rather than text. The full bibliography and a chapter/printed-page locator for every cited book follow below, so an important claim, formula, or finding can be traced to its specific source location rather than taken on the article's word.


### Bibliography

Generated from ledger/source-registry.csv (primary_copy=True rows only). All 46 titles the research pipeline discovered; B13 rejected at source acceptance (no usable copy) and excluded from the manuscript's citations.

| Book ID | Title | Author(s) | Edition | Year | Publisher | Status |
|---|---|---|---|---|---|---|
| B01 | Bulletproof Problem Solving: The One Skill That Changes Everything | Charles Conn; Robert McLean | 1st | 2019 (© 2018) | John Wiley & Sons | used |
| B02 | The Mom Test: How to talk to customers and learn if your business is a good idea when everybody is lying to you | Rob Fitzpatrick | v1.04 (self-published) | 2013 | Founder Centric (self-published) | used |
| B03 | The Art of Statistics: Learning from Data | David Spiegelhalter | 1st (Pelican) | 2019 | Pelican / Penguin Random House | used |
| B04 | Storytelling with Data: A Data Visualization Guide for Business Professionals | Cole Nussbaumer Knaflic | 1st | 2015 | John Wiley & Sons | used |
| B05 | Psychology of Intelligence Analysis | Richards J. Heuer Jr. | 1st | 1999 | CIA Center for the Study of Intelligence | used |
| B06 | The Craft of Research | Wayne C. Booth; Gregory G. Colomb; Joseph M. Williams | 2nd | 2003 | University of Chicago Press | used |
| B07 | Thinking, Fast and Slow | Daniel Kahneman | 1st (file name says 2013 printing) | 2011 | Farrar, Straus and Giroux | used |
| B08 | Thinking in Systems: A Primer | Donella H. Meadows; ed. Diana Wright | 1st (UK) | 2009 (© 2008) | Earthscan | used |
| B09 | The Signal and the Noise: Why So Many Predictions Fail—but Some Don't | Nate Silver | 1st | 2012 | The Penguin Press | used |
| B10 | Causal Inference: The Mixtape | Scott Cunningham | first printing (v. April 2018, open draft) | 2018 | self-published (Apache 2.0 licence) | used |
| B11 | How to Read a Paper: The Basics of Evidence Based Medicine | Trisha Greenhalgh | 2nd | 2001 | BMJ Books | used |
| B12 | The Failure of Risk Management: Why It's Broken and How to Fix It | Douglas W. Hubbard | 2nd | 2020 | John Wiley & Sons | used |
| B13 | Market Research in Practice (two candidate files) | Paul Hague; Nick Hague; Carol-Ann Morgan (1st ed.) / Paul Hague (4th ed.) | 1st (2004, 2008 reprint) fragment; 4th (2022) repackaged | 2004 / 2022 | Kogan Page | REJECTED (no usable copy) |
| B14 | Good Strategy/Bad Strategy: The Difference and Why It Matters | Richard Rumelt | 1st (UK) | 2011 | Profile Books | used |
| B15 | Superforecasting: The Art and Science of Prediction | Philip E. Tetlock; Dan Gardner | 1st | 2015 | Crown Publishers | used |
| B16 | Case Study Research and Applications: Design and Methods | Robert K. Yin | 6th | 2018 | SAGE Publications | used |
| B17 | 7 Powers: The Foundations of Business Strategy | Hamilton Helmer | 1st | 2016 | Deep Strategy LLC | used |
| B18 | Business Analysis and Valuation: IFRS Edition | Krishna G. Palepu; Paul M. Healy; Erik Peek | 3rd IFRS | 2013 | Cengage Learning EMEA | used |
| B19 | Business Research Methods | Donald R. Cooper; Pamela S. Schindler | 11th | 2011 | McGraw-Hill/Irwin | used |
| B20 | Business and Competitive Analysis: Effective Application of New and Classic Methods | Craig S. Fleisher; Babette E. Bensoussan | 1st | 2007 | FT Press (Pearson) | used |
| B21 | Competing Against Luck: The Story of Innovation and Customer Choice | Clayton M. Christensen; Taddy Hall; Karen Dillon; David S. Duncan | 1st | 2016 | HarperBusiness | used |
| B22 | Competition Demystified: A Radically Simplified Approach to Business Strategy | Bruce C. Greenwald; Judd Kahn | 1st | 2005 | Portfolio (Penguin) | used |
| B23 | Competitive Intelligence Advantage: How to Minimize Risk, Avoid Surprises, and Grow Your Business in a Changing World | Seena Sharp | 1st | 2009 | John Wiley & Sons | used |
| B24 | Competitive Strategy: Techniques for Analyzing Industries and Competitors | Michael E. Porter | 1998 Free Press edition with new introduction (orig. 1980) | 1980 / 1998 | The Free Press | used |
| B25 | Financial Intelligence: A Manager's Guide to Knowing What the Numbers Really Mean | Karen Berman; Joe Knight; with John Case | Revised | 2013 | Harvard Business Review Press | used |
| B26 | How to Measure Anything: Finding the Value of 'Intangibles' in Business | Douglas W. Hubbard | 1st | 2007 | John Wiley & Sons | used |
| B27 | Marketing Research: An Applied Orientation | Naresh K. Malhotra | 5th | 2007 | Pearson Prentice Hall | used |
| B28 | Mastering 'Metrics: The Path from Cause to Effect | Joshua D. Angrist; Jörn-Steffen Pischke | 1st | 2015 (CIP 2014) | Princeton University Press | used |
| B29 | Narrative and Numbers: The Value of Stories in Business | Aswath Damodaran | 1st | 2017 | Columbia University Press | used |
| B30 | Noise: A Flaw in Human Judgment | Daniel Kahneman; Olivier Sibony; Cass R. Sunstein | 1st (ebook) | 2021 | Little, Brown Spark | used |
| B31 | Principles of Marketing Engineering and Analytics | Gary L. Lilien; Arvind Rangaswamy; Arnaud De Bruyn | 3rd | 2017 | DecisionPro, Inc. | used |
| B32 | Research Methods for Business Students | Mark Saunders; Philip Lewis; Adrian Thornhill | 8th (Revel edition) | 2019 | Pearson Education | used |
| B33 | Smart Choices: A Practical Guide to Making Better Decisions | John S. Hammond; Ralph L. Keeney; Howard Raiffa | 1st (1999; 2015 reissue ISBN) | 1999 | Harvard Business School Press | used |
| B34 | Structured Analytic Techniques for Intelligence Analysis | Richards J. Heuer Jr.; Randolph H. Pherson | 2nd | 2015 (unverified: copyright page not in text layer) | CQ Press (SAGE) | used |
| B35 | Testing Business Ideas: A Field Guide for Rapid Experimentation | David J. Bland; Alexander Osterwalder | 1st | 2020 | John Wiley & Sons | used |
| B36 | The Book of Why: The New Science of Cause and Effect | Judea Pearl; Dana Mackenzie | 1st | 2018 | Basic Books | used |
| B37 | The Lean Product Playbook: How to Innovate with Minimum Viable Products and Rapid Customer Feedback | Dan Olsen | 1st | 2015 | John Wiley & Sons | used |
| B38 | The Model Thinker: What You Need to Know to Make Data Work for You | Scott E. Page | 1st | 2018 | Basic Books | used |
| B39 | The Pyramid Principle: Logic in Writing and Thinking | Barbara Minto | unverified (scan has no copyright page) | unverified (example dates up to 2002 in OCR text, pdf p.141; cites a 1992 source, pdf p.37) | unverified | used |
| B40 | The Scout Mindset: Why Some People See Things Clearly and Others Don't | Julia Galef | 1st | 2021 | Portfolio / Penguin | used |
| B41 | The Startup Owner's Manual: The Step-by-Step Guide for Building a Great Company | Steve Blank; Bob Dorf | 1st | 2012 | K&S Ranch | used |
| B42 | The Strategy and Tactics of Pricing: A Guide to Growing More Profitably | Thomas T. Nagle; Georg Müller | 6th | 2018 | Routledge | used |
| B43 | Thinking in Bets: Making Smarter Decisions When You Don't Have All the Facts | Annie Duke | 1st | 2018 | Portfolio / Penguin | used |
| B44 | A Tradecraft Primer: Structured Analytic Techniques for Improving Intelligence Analysis | US Government (CIA Sherman Kent School) | March 2009 | 2009 | US Government | used |
| B45 | Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing | Ron Kohavi; Diane Tang; Ya Xu | 1st | 2020 | Cambridge University Press | used |
| B46 | Valuation: Measuring and Managing the Value of Companies | Tim Koller; Marc Goedhart; David Wessels (McKinsey & Company) | 8th | 2025 | John Wiley & Sons | used |

### Source locator appendix (chapter and printed-page level)

This appendix gives chapter-level and printed-page-level locators for every book cited in the manuscript, derived directly from ledger/chapter-coverage-ledger.csv (the research pipeline's verified chapter maps, built from each book's actual page/unit structure). It supplements, rather than replaces, the inline [Bxx] tags used throughout the manuscript prose.

**Scope and honesty note on precision.** Inline citations in the manuscript prose use [Bxx] book-level tags, not page numbers, because the manuscript synthesizes and paraphrases across many chapters of each book rather than quoting a single passage. Attaching a specific page number to every sentence that draws on a book would imply a precision the synthesis does not have -- a paraphrased claim often draws on the book's argument as a whole, not one page. This appendix instead gives the verified chapter structure of every cited book, so a reader (human or AI agent) who wants to check a specific claim against the source can go directly to the right chapter and printed-page range rather than searching the whole book. Where printed page ranges were not captured in the chapter-coverage ledger for a given chapter (recorded as blank below), only the chapter id and title are available.

#### B01 — Bulletproof Problem Solving
| Chapter ID | Title | Printed pages |
|---|---|---|
| B01-C00 | Introduction | xiv-xxvi |
| B01-C01 | The Bulletproof Problem Solving Cycle (with case studies) | 1-28 |
| B01-C02 | Define the Problem | — |
| B01-C03 | Disaggregate the Problem (logic trees; prioritization; cleaving frames) | — |
| B01-C04 | Workplanning and Project Management | — |
| B01-C05 | Heuristics and Question-Based Problem Solving | — |
| B01-C06 | Sequence Your Thinking / Big Guns case studies | — |
| B01-C07 | Synthesis of Findings and Telling Compelling Stories | — |
| B01-C08 | Levels of Uncertainty and long-term case studies | — |
| B01-C09 | Wicked problems: obesity and overfishing | — |
| B01-C10 | Becoming a Great Problem Solver | — |

#### B02 — The Mom Test
| Chapter ID | Title | Printed pages |
|---|---|---|
| B02-C01 | The Mom Test | 11-26 |
| B02-C02 | Avoiding bad data | 27-46 |
| B02-C03 | Asking important questions | 47-64 |
| B02-C04 | Keeping it casual | 65-72 |
| B02-C05 | Commitment and advancement | 73-84 |
| B02-C06 | Finding conversations | 85-100 |
| B02-C07 | Choosing your customers | 101-110 |
| B02-C08 | Running the process | 111-124 |
| B02-C09 | Conclusion and cheatsheet | 125-134 |

#### B03 — The Art of Statistics
| Chapter ID | Title | Printed pages |
|---|---|---|
| B03-C00 | Introduction | — |
| B03-C01 | Getting Things in Proportion: Categorical Data and Percentages | — |
| B03-C02 | Summarizing and Communicating Numbers. Lots of Numbers | — |
| B03-C03 | Why Are We Looking at Data Anyway? Populations and Measurement | — |
| B03-C04 | What Causes What? | — |
| B03-C05 | Modelling Relationships Using Regression | — |
| B03-C06 | Algorithms, Analytics and Prediction | — |
| B03-C07 | How Sure Can We Be About What Is Going On? Estimates and Intervals | — |
| B03-C08 | Probability – the Language of Uncertainty and Variability | — |
| B03-C09 | Putting Probability and Statistics Together | — |
| B03-C10 | Answering Questions and Claiming Discoveries | — |
| B03-C11 | Learning from Experience the Bayesian Way | — |
| B03-C12 | How Things Go Wrong | — |
| B03-C13 | How We Can Do Statistics Better | — |
| B03-C14 | In Conclusion | — |
| B03-A01 | Glossary | — |

#### B04 — Storytelling with Data
| Chapter ID | Title | Printed pages |
|---|---|---|
| B04-C00 | Introduction | — |
| B04-C01 | The importance of context | — |
| B04-C02 | Choosing an effective visual | — |
| B04-C03 | Clutter is your enemy! | — |
| B04-C04 | Focus your audience's attention | — |
| B04-C05 | Think like a designer | — |
| B04-C06 | Dissecting model visuals | — |
| B04-C07 | Lessons in storytelling | — |
| B04-C08 | Pulling it all together | — |
| B04-C09 | Case studies | — |
| B04-C10 | Final thoughts | — |

#### B05 — Psychology of Intelligence Analysis
| Chapter ID | Title | Printed pages |
|---|---|---|
| B05-F02 | Introduction: Improving Intelligence Analysis at CIA (Jack Davis) | xiii-xxv |
| B05-C01 | Thinking About Thinking | 1-6 |
| B05-C02 | Perception: Why Can't We See What Is There To Be Seen? | 7-16 |
| B05-C03 | Memory: How Do We Remember What We Know? | 17-30 |
| B05-C04 | Strategies for Analytical Judgment: Transcending the Limits of Incomplete Information | 31-50 |
| B05-C05 | Do You Really Need More Information? | 51-64 |
| B05-C06 | Keeping an Open Mind | 65-84 |
| B05-C07 | Structuring Analytical Problems | 85-94 |
| B05-C08 | Analysis of Competing Hypotheses | 95-110 |
| B05-C09 | What Are Cognitive Biases? | 111-114 |
| B05-C10 | Biases in Evaluation of Evidence | 115-126 |
| B05-C11 | Biases in Perception of Cause and Effect | 127-146 |
| B05-C12 | Biases in Estimating Probabilities | 147-160 |
| B05-C13 | Hindsight Biases in Evaluation of Intelligence Reporting | 161-172 |
| B05-C14 | Improving Intelligence Analysis | 173-184 |

#### B06 — The Craft of Research
| Chapter ID | Title | Printed pages |
|---|---|---|
| B06-C01 | Thinking in Print: The Uses of Research Public and Private | 9-16 |
| B06-C02 | Connecting with Your Reader (+Quick Tip: Checklist for Understanding Your Readers) | 17-33 |
| B06-P02 | Prologue: Planning Your Project (what are your data) | 37-39 |
| B06-C03 | From Topics to Questions (+Quick Tip: Finding Topics) | 39-55 |
| B06-C04 | From Questions to Problems (+Quick Tip: Disagreeing with Your Sources) | 56-74 |
| B06-C05 | From Problems to Sources | 75-89 |
| B06-C06 | Using Sources (+Quick Tip: Speedy Reading) | 90-107 |
| B06-P03 | Prologue: Pulling Together Your Argument | 111-113 |
| B06-C07 | Making Good Arguments: An Overview (+Part III prologue and Quick Tip: Designing Arguments) | 114-126 |
| B06-C08 | Claims (+Quick Tip: Qualifying Claims to Enhance Your Credibility) | 127-137 |
| B06-C09 | Reasons and Evidence (+Quick Tip: Showing the Relevance of Evidence) | 138-150 |
| B06-C10 | Acknowledgments and Responses (+Quick Tip: Vocabulary of Acknowledgment and Response) | 151-164 |
| B06-C11 | Warrants (+Quick Tip: Some Strategies for Challenging Warrants) | 165-181 |
| B06-P04 | Prologue: Planning Again (+Quick Tip: Outlining) | 185-188 |
| B06-C12 | Planning and Drafting (+Part IV prologue and Quick Tips: Outlining; Using Quotation and Paraphrase) | 189-207 |
| B06-C13 | Revising Your Organization and Argument (+Quick Tip: Titles and Abstracts) | 208-221 |
| B06-C14 | Introductions and Conclusions (+Quick Tip: Opening and Closing Words) | 222-240 |
| B06-C15 | Communicating Evidence Visually | 241-262 |
| B06-C16 | Revising Style: Telling Your Story Clearly (+Quick Tip: The Quickest Revision) | 263-282 |
| B06-C17 | The Ethics of Research (Part V) | 283-288 |
| B06-A01 | An Appendix on Finding Sources | 297-315 |

#### B07 — Thinking, Fast and Slow
| Chapter ID | Title | Printed pages |
|---|---|---|
| B07-C00 | Introduction | — |
| B07-C01 | The Characters of the Story | — |
| B07-C02 | Attention and Effort | — |
| B07-C03 | The Lazy Controller | — |
| B07-C04 | The Associative Machine | — |
| B07-C05 | Cognitive Ease | — |
| B07-C06 | Norms, Surprises, and Causes | — |
| B07-C07 | A Machine for Jumping to Conclusions | — |
| B07-C08 | How Judgments Happen | — |
| B07-C09 | Answering an Easier Question | — |
| B07-C10 | The Law of Small Numbers | — |
| B07-C11 | Anchors | — |
| B07-C12 | The Science of Availability | — |
| B07-C13 | Availability, Emotion, and Risk | — |
| B07-C14 | Tom W's Specialty | — |
| B07-C15 | Linda: Less Is More | — |
| B07-C16 | Causes Trump Statistics | — |
| B07-C17 | Regression to the Mean | — |
| B07-C18 | Taming Intuitive Predictions | — |
| B07-C19 | The Illusion of Understanding | — |
| B07-C20 | The Illusion of Validity | — |
| B07-C21 | Intuitions vs. Formulas | — |
| B07-C22 | Expert Intuition: When Can We Trust It? | — |
| B07-C23 | The Outside View | — |
| B07-C24 | The Engine of Capitalism | — |
| B07-C25 | Bernoulli's Errors | — |
| B07-C26 | Prospect Theory | — |
| B07-C27 | The Endowment Effect | — |
| B07-C28 | Bad Events | — |
| B07-C29 | The Fourfold Pattern | — |
| B07-C30 | Rare Events | — |
| B07-C31 | Risk Policies | — |
| B07-C32 | Keeping Score | — |
| B07-C33 | Reversals | — |
| B07-C34 | Frames and Reality | — |
| B07-C35 | Two Selves | — |
| B07-C36 | Life as a Story | — |
| B07-C37 | Experienced Well-Being | — |
| B07-C38 | Thinking About Life | — |
| B07-C39 | Conclusions | — |
| B07-A01 | Judgment Under Uncertainty: Heuristics and Biases | — |
| B07-A02 | Choices, Values, and Frames | — |

#### B08 — Thinking in Systems
| Chapter ID | Title | Printed pages |
|---|---|---|
| B08-C00 | Introduction: The System Lens | 1-7 |
| B08-C01 | The Basics | 11-34 |
| B08-C02 | A Brief Visit to the Systems Zoo | 35-72 |
| B08-C03 | Why Systems Work So Well | 75-85 |
| B08-C04 | Why Systems Surprise Us | 86-110 |
| B08-C05 | System Traps . . . and Opportunities | 111-141 |
| B08-C06 | Leverage Points - Places to Intervene in a System | 145-165 |
| B08-C07 | Living in a World of Systems | 166-185 |
| B08-A01 | Appendix: Model Equations (plus summary of systems principles) | 187-203 |

#### B09 — The Signal and the Noise
| Chapter ID | Title | Printed pages |
|---|---|---|
| B09-C00 | Introduction | — |
| B09-C01 | A Catastrophe of Prediction (financial crisis / ratings agencies) | — |
| B09-C02 | Political forecasting: hedgehogs and foxes | — |
| B09-C03 | Baseball: scouts vs. stats (PECOTA) | — |
| B09-C04 | Weather forecasting | — |
| B09-C05 | Earthquakes and overfitting | — |
| B09-C06 | Economic forecasting | — |
| B09-C07 | Disease forecasting (flu) | — |
| B09-C08 | Bayes's theorem and gambling/betting | — |
| B09-C09 | Chess: Deep Blue and Kasparov | — |
| B09-C10 | Poker | — |
| B09-C11 | Stock market / efficient markets | — |
| B09-C12 | Climate forecasting | — |
| B09-C13 | Terrorism / Pearl Harbor / 9-11 | — |
| B09-C14 | Conclusion | — |

#### B10 — Causal Inference: The Mixtape (2018 draft)
| Chapter ID | Title | Printed pages |
|---|---|---|
| B10-C01 | Introduction (incl. Optimization makes everything endogenous; price elasticity example) | 13-22 |
| B10-C02 | Probability theory and statistics review | 23-34 |
| B10-C03 | Properties of Regression | 35-66 |
| B10-C04 | Directed acyclical graphs | 67-80 |
| B10-C05 | Potential outcomes causal model | 81-103 |
| B10-C06 | Matching and subclassification | 105-151 |
| B10-C07 | Regression discontinuity | 153-204 |
| B10-C08 | Instrumental variables | 205-243 |
| B10-C09 | Panel data | 245-261 |
| B10-C10 | Differences-in-differences | 263-285 |
| B10-C11 | Synthetic control | 287-313 |
| B10-C12 | Conclusion | 315 |

#### B11 — How to Read a Paper
| Chapter ID | Title | Printed pages |
|---|---|---|
| B11-C01 | Why read papers at all? | 1-14 |
| B11-C02 | Searching the literature | 15-38 |
| B11-C03 | Getting your bearings (what is this paper about?) | 39-58 |
| B11-C04 | Assessing methodological quality | 59-75 |
| B11-C05 | Statistics for the non-statistician | 76-93 |
| B11-C06 | Papers that report drug trials | 94-104 |
| B11-C07 | Papers that report diagnostic or screening tests | 105-119 |
| B11-C08 | Papers that summarise other papers (systematic reviews and meta-analyses) | 120-138 |
| B11-C09 | Papers that tell you what to do (guidelines) | 139-150 |
| B11-C10 | Papers that tell you what things cost (economic analyses) | 151-165 |
| B11-C11 | Papers that go beyond numbers (qualitative research) | 166-178 |
| B11-C12 | Implementing evidence based findings | 179-199 |
| B11-A01 | Checklists for finding, appraising, and implementing evidence | 200-209 |
| B11-A02 | Evidence based quality filters for everyday use | 210-211 |
| B11-A03 | Maximally sensitive search strings | 212-214 |
| B11-A04 | Assessing the effects of an intervention | 215 |

#### B12 — The Failure of Risk Management
| Chapter ID | Title | Printed pages |
|---|---|---|
| B12-C01 | Healthy Skepticism for Risk Management | 3-19 |
| B12-C02 | A Summary of the Current State of Risk Management | 21-34 |
| B12-C03 | How Do We Know What Works? | 35-60 |
| B12-C04 | Getting Started: A Simple Straw Man Quantitative Model | 61-77 |
| B12-C05 | The "Four Horsemen" of Risk Management | 81-108 |
| B12-C06 | An Ivory Tower of Babel: Fixing the Confusion about Risk | 109-134 |
| B12-C07 | The Limits of Expert Knowledge | 135-162 |
| B12-C08 | Worse Than Useless: The Most Popular Risk Assessment Method and Why It Doesn't Work | 163-192 |
| B12-C09 | Bears Swans and Other Obstacles to Improved Risk Management | 193-222 |
| B12-C10 | Where Even the Quants Go Wrong | 223-253 |
| B12-C11 | Starting with What Works | 257-291 |
| B12-C12 | Improving the Model | 293-322 |
| B12-C13 | The Risk Community | 323-343 |
| B12-A01 | Additional Calibration Tests and Answers | 345-355 |

#### B14 — Good Strategy/Bad Strategy
| Chapter ID | Title | Printed pages |
|---|---|---|
| B14-C00 | Overwhelming Obstacles | — |
| B14-C01 | Good Strategy Is Unexpected | — |
| B14-C02 | Discovering Power | — |
| B14-C03 | Bad Strategy | — |
| B14-C04 | Why So Much Bad Strategy? | — |
| B14-C05 | The Kernel of Good Strategy | — |
| B14-C06 | Using Leverage | — |
| B14-C07 | Proximate Objectives | — |
| B14-C08 | Chain-Link Systems | — |
| B14-C09 | Using Design | — |
| B14-C10 | Focus | — |
| B14-C11 | Growth | — |
| B14-C12 | Using Advantage | — |
| B14-C13 | Using Dynamics | — |
| B14-C14 | Inertia and Entropy | — |
| B14-C15 | Putting It Together | — |
| B14-C16 | The Science of Strategy | — |
| B14-C17 | Using Your Head | — |
| B14-C18 | Keeping Your Head | — |

#### B15 — Superforecasting
| Chapter ID | Title | Printed pages |
|---|---|---|
| B15-C01 | An Optimistic Skeptic | — |
| B15-C02 | Illusions of Knowledge | — |
| B15-C03 | Keeping Score | — |
| B15-C04 | Superforecasters | — |
| B15-C05 | Supersmart? | — |
| B15-C06 | Superquants? | — |
| B15-C07 | Supernewsjunkies? | — |
| B15-C08 | Perpetual Beta | — |
| B15-C09 | Superteams | — |
| B15-C10 | The Leader's Dilemma | — |
| B15-C11 | Are They Really So Super? | — |
| B15-C12 | What's Next? | — |
| B15-C13 | Epilogue (Bill Flack) and An Invitation | — |
| B15-A01 | Ten Commandments for Aspiring Superforecasters | — |

#### B16 — Case Study Research and Applications
| Chapter ID | Title | Printed pages |
|---|---|---|
| B16-C01 | Getting Started: How to Know Whether and When to Use the Case Study as a Research Method | 1-39 |
| B16-C02 | Designing Case Studies: Identifying Your Case(s) and Establishing the Logic of Your Case Study | 41-? |
| B16-P01 | Chapter 2 applications: exploratory routinization case; defining the case (job training); discovery in the field (Middletown stratification) | — |
| B16-C03 | Preparing to Collect Case Study Evidence: What You Need to Do Before Starting to Collect Data | — |
| B16-C04 | Collecting Case Study Evidence: The Principles You Should Follow in Working With Your Sources of Evidence | — |
| B16-P02 | Chapter 4 applications: field interviews (citizens on patrol); first-day field observation; Q&A database for a community organization | — |
| B16-C05 | Analyzing Case Study Evidence: How to Start Your Analysis and Examine Your Evidence | — |
| B16-P03 | Chapter 5 applications: rival hypotheses (base closures); explanatory nutshell example; strategic planning firm transformation | — |
| B16-C06 | Reporting Case Studies: How and What to Compose | — |
| B16-P04 | Multiple-case study integrating qualitative and quantitative data (proposal processing at 17 universities) | — |
| B16-A01 | A Note on the Uses of Case Study Research in Psychology and Other Fields | — |
| B16-A02 | Case Study Research as an Evaluation Method | — |
| B16-P05 | Evaluation case study: a community coalition's campaign (+ media reports as evidence) | — |

#### B17 — 7 Powers
| Chapter ID | Title | Printed pages |
|---|---|---|
| B17-C00 | The Strategy Compass | — |
| B17-C01 | Scale Economies | — |
| B17-C02 | Network Economies | — |
| B17-C03 | Counter-Positioning | — |
| B17-C04 | Switching Costs | — |
| B17-C05 | Branding | — |
| B17-C06 | Cornered Resource | — |
| B17-C07 | Process Power | — |
| B17-C08 | The Path to Power | — |
| B17-C09 | The Power Progression | — |
| B17-A01 | Chapter Notes (endnotes 1-113) | — |

#### B18 — Business Analysis and Valuation (IFRS)
| Chapter ID | Title | Printed pages |
|---|---|---|
| B18-C01 | A Framework for Business Analysis and Valuation Using Financial Statements | 3-22 (appendix Defining Europe printed 20-22); CASE printed 23-44 ABSENT |
| B18-C02 | Strategy Analysis | 47-64; CASE VIZIO, Inc. printed 65-87 ABSENT |
| B18-C03 | Accounting Analysis: The Basics (incl. Appendices A-B and CASE Fiat Group's first-time adoption of IFRS) | 88-117 chapter; CASE 118-135 |
| B18-C04 | Accounting Analysis: Accounting Adjustments (incl. CASE Marks and Spencer's accounting choices) | 136-172 chapter; CASE 173-180 |
| B18-C05 | Financial Analysis (incl. Appendix Hennes & Mauritz financial statements and CASE Carrefour S.A.) | 181-222 chapter; appendix 216; CASE 223-238 |
| B18-C06 | Prospective Analysis: Forecasting (incl. Appendix on components of ROE and CASE on European oil and gas) | 239-263 chapter; CASE 264-277 |
| B18-C07 | Prospective Analysis: Valuation Theory and Concepts (incl. Appendices A-B and CASE TomTom's initial public offering) | 278-304 chapter; CASE 305-329 |
| B18-C08 | Prospective Analysis: Valuation Implementation (incl. CASE Ryanair Holdings plc) | 330-356 chapter; CASE 357-378 |
| B18-C09 | Equity Security Analysis (incl. CASE Valuation at Novartis) | 381-394 chapter; CASE 395-409 |
| B18-C10 | Credit Analysis and Distress Prediction (incl. CASE Getronics' debt ratings) | 410-433 chapter; CASE 434-439 |
| B18-C11 | Mergers and Acquisitions (incl. CASE PPR - PUMA: A successful acquisition?) | 440-465 chapter; CASE 466-490 |
| B18-C12 | Enforcing Financial Reporting Standards: The Case of White Pharmaceuticals AG | 493-500 |
| B18-C13 | KarstadtQuelle AG | 501-511 |
| B18-C14 | Oddo Securities - ESG Integration | 512-530 |
| B18-C15 | Accounting for the iPhone at Apple Inc. | 531-547 |
| B18-C16 | Air Berlin's IPO | 548-568 |
| B18-C17 | The Air France-KLM merger | 569-590 |
| B18-C18 | Measuring impairment at Dofasco | 591-610 |
| B18-C19 | The initial public offering of PartyGaming Plc | 611-620 |
| B18-C20 | Two European hotel groups (A): Equity analysis | 621-633 |
| B18-C21 | Two European hotel groups (B): Debt analysis | 634-637 |
| B18-C22 | Valuation ratios in the airline industry | 638-645 |

#### B19 — Business Research Methods
| Chapter ID | Title | Printed pages |
|---|---|---|
| B19-C01 | Research in Business | 2-22 |
| B19-A01 | How the Research Industry Works | 23-29 |
| B19-C02 | Ethics in Business Research | 30-52 |
| B19-C03 | Thinking Like a Researcher | 52-78 |
| B19-C04 | The Research Process: An Overview | 78-95 |
| B19-C05 | Clarifying the Research Question through Secondary Data and Exploration | 96-134 |
| B19-C06 | Research Design: An Overview | 136-157 |
| B19-C07 | Qualitative Research | 158-185 |
| B19-C08 | Observation Studies | 186-205 |
| B19-C09 | Experiments | 206-237 |
| B19-C10 | Surveys | 238-266 |
| B19-C11 | Measurement | 268-289 |
| B19-C12 | Measurement Scales | 290-316 |
| B19-C13 | Questionnaires and Instruments | 318-361 |
| B19-C14 | Sampling | 362-398 |
| B19-C15 | Data Preparation and Description | 400-427 |
| B19-C16 | Exploring, Displaying, and Examining Data | 428-451 |
| B19-C17 | Hypothesis Testing | 452-489 |
| B19-C18 | Measures of Association | 490-525 |
| B19-C19 | Multivariate Analysis: An Overview | 526-559 |
| B19-C20 | Presenting Insights and Findings: Written Reports | 560-595 |
| B19-C21 | Presenting Insights and Findings: Oral Presentations | 596-631 |
| B19-A02 | Business Research Requests and Proposals (with Sample RFP) | 644-667 |
| B19-A03 | Focus Group Discussion Guide | 668-669 |
| B19-A04 | Nonparametric Significance Tests | 670-676 |

#### B20 — Business and Competitive Analysis
| Chapter ID | Title | Printed pages |
|---|---|---|
| B20-C01 | Business and Competitive Analysis: Definition, Context, and Benefits | 1-15 |
| B20-C02 | Performing the Analysis Process | 16-38 |
| B20-C03 | Avoiding Analysis Pitfalls | 39-55 |
| B20-C04 | Communicating Analysis Results | 56-76 |
| B20-C05 | Applying the FAROUT Method | 77-85 |
| B20-C06 | Industry Analysis (The Nine Forces) | 86-101 |
| B20-C07 | Competitive Positioning Analysis | 102-118 |
| B20-C08 | Business Model Analysis | 119-138 |
| B20-C09 | SERVO Analysis | 139-154 |
| B20-C10 | Supply Chain Management (SCM) Analysis | 155-170 |
| B20-C11 | Benchmarking Analysis | 171-190 |
| B20-C12 | McKinsey 7S Analysis | 191-204 |
| B20-C13 | Shadowing | 205-222 |
| B20-C14 | Product Line Analysis | 223-240 |
| B20-C15 | Win/Loss Analysis | 241-254 |
| B20-C16 | Strategic Relationship Analysis | 255-274 |
| B20-C17 | Corporate Reputation Analysis | 275-290 |
| B20-C18 | Critical Success Factors Analysis | 291-308 |
| B20-C19 | Country Risk Analysis | 309-328 |
| B20-C20 | Driving Forces Analysis | 329-342 |
| B20-C21 | Event and Timeline Analysis | 343-358 |
| B20-C22 | Technology Forecasting | 359-376 |
| B20-C23 | War Gaming | 377-390 |
| B20-C24 | Indications and Warning Analysis | 391-404 |
| B20-C25 | Historiographical Analysis | 405-416 |
| B20-C26 | Interpretation of Statistical Analysis | 417-432 |
| B20-C27 | Competitor Cash Flow Analysis | 433-450 |
| B20-C28 | Analysis of Competing Hypotheses | 451-462 |
| B20-C29 | Linchpin Analysis | 463-474 |

#### B21 — Competing Against Luck
| Chapter ID | Title | Printed pages |
|---|---|---|
| B21-C00 | Introduction: Why You Should Hire This Book | ix-xix |
| B21-C01 | The Milk Shake Dilemma | 3-19 |
| B21-C02 | Progress, Not Products | 21-46 |
| B21-C03 | Jobs in the Wild | 47-66 |
| B21-C04 | Job Hunting | 69-94 |
| B21-C05 | How to Hear What Your Customers Don't Say | 95-122 |
| B21-C06 | Building Your Resume | 123-148 |
| B21-C07 | Integrating Around a Job | 151-176 |
| B21-C08 | Keeping Your Eye on the Job | 177-196 |
| B21-C09 | The Jobs-Focused Organization | 197-220 |
| B21-C10 | Final Observations About the Theory of Jobs | 221-234 |

#### B22 — Competition Demystified
| Chapter ID | Title | Printed pages |
|---|---|---|
| B22-C01 | Strategy, Markets, and Competition | not visible |
| B22-C02 | Competitive Advantages I: Supply and Demand | not visible |
| B22-C03 | Competitive Advantages II: Economies of Scale and Strategy | not visible |
| B22-C04 | Assessing Competitive Advantages | not visible |
| B22-C05 | Big Where It Counts: Wal-Mart, Coors, and Local Economies of Scale | not visible |
| B22-C06 | Niche Advantages and the Dilemma of Growth: Compaq and Apple in the PC Industry | not visible |
| B22-C07 | Production Advantages Lost: Compact Discs, Data Switches, and Toasters | not visible |
| B22-C08 | Games Companies Play Part I: The Prisoner's Dilemma Game | not visible |
| B22-C09 | Uncivil Cola Wars: Coke and Pepsi Confront the Prisoner's Dilemma | not visible |
| B22-C10 | Into the Henhouse: Fox Becomes a Network | not visible |
| B22-C11 | Games Companies Play Part II: Entry/Preemption Games | not visible |
| B22-C12 | Fear of Not Flying: Kiwi Enters the Airline Industry | not visible |
| B22-C13 | No Instant Gratification: Kodak Takes On Polaroid | not visible |
| B22-C14 | Cooperation without Incarceration: Bigger Pies Fairly Divided | not visible |
| B22-C15 | Cooperation: The Dos and Don'ts | not visible |
| B22-C16 | Valuation from a Strategic Perspective | not visible |
| B22-C17 | Corporate Development and Strategy: M&A, New Ventures, and Brand Extensions | not visible |
| B22-C18 | The Level Playing Field: Flourishing in a Competitive Environment | not visible |
| B22-A01 | Methods for Measuring Return on Resources or Investments | not visible |

#### B23 — Competitive Intelligence Advantage
| Chapter ID | Title | Printed pages |
|---|---|---|
| B23-C01 | The Emergence of the Hapless Executive | — |
| B23-C02 | Defining and Refining Competitive Intelligence | — |
| B23-C03 | Competitive Intelligence (the larger view) | — |
| B23-C04 | Why Fixating on Competitors Is Misguided | — |
| B23-C05 | Three Critical Distinctions | — |
| B23-C06 | All Information Is Not Equal | — |
| B23-C07 | Knowing When and Why to Power Up the CI Engine | — |
| B23-C08 | Next Steps for You and Your Company | — |
| B23-C09 | Understanding and Evaluating Information Sources | — |
| B23-C10 | Performing Like a CI Pro | — |
| B23-C11 | Demystifying CI One Myth at a Time | — |
| B23-C12 | What's in It for Me? | — |
| B23-C13 | Playing by the Rules, SCIP, Resources | — |

#### B24 — Competitive Strategy
| Chapter ID | Title | Printed pages |
|---|---|---|
| B24-C01 | The Structural Analysis of Industries | 1-34 |
| B24-C02 | Generic Competitive Strategies | 35-46 |
| B24-C03 | A Framework for Competitor Analysis | 47-74 |
| B24-C04 | Market Signals | 75-86 |
| B24-C05 | Competitive Moves | 88-107 |
| B24-C06 | Strategy Toward Buyers and Suppliers | 108-125 |
| B24-C07 | Structural Analysis Within Industries | 126-155 |
| B24-C08 | Industry Evolution | 156-188 |
| B24-C09 | Competitive Strategy in Fragmented Industries | 191-214 |
| B24-C10 | Competitive Strategy in Emerging Industries | 215-236 |
| B24-C11 | The Transition to Industry Maturity | 237-253 |
| B24-C12 | Competitive Strategy in Declining Industries | 254-274 |
| B24-C13 | Competition in Global Industries | 275-298 |
| B24-C14 | The Strategic Analysis of Vertical Integration | 300-321 |
| B24-C15 | Capacity Expansion | 322-336 |
| B24-C16 | Entry Into New Businesses | 339-357 |
| B24-A01 | Portfolio Techniques in Competitor Analysis | 361-367 |
| B24-A02 | How to Conduct an Industry Analysis | 369-382 |

#### B25 — Financial Intelligence
| Chapter ID | Title | Printed pages |
|---|---|---|
| B25-F02 | Preface: What Is Financial Intelligence? | UNKNOWN |
| B25-C01 | 1. You Can’t Always Trust the Numbers | UNKNOWN |
| B25-C02 | 2. Spotting Assumptions, Estimates, and Biases | UNKNOWN |
| B25-C03 | 3. Why Increase Your Financial Intelligence? | UNKNOWN |
| B25-C04 | 4. The Rules Accountants Follow—and Why You Don’t Always Have To | UNKNOWN |
| B25-A01 | Part One Toolbox (Getting What You Want; The Players and What They Do; Reporting Obligations of Public Companies) | UNKNOWN |
| B25-C05 | 5. Profit Is an Estimate | UNKNOWN |
| B25-C06 | 6. Cracking the Code of the Income Statement | UNKNOWN |
| B25-C07 | 7. Revenue: The Issue Is Recognition | UNKNOWN |
| B25-C08 | 8. Costs and Expenses: No Hard-and-Fast Rules | UNKNOWN |
| B25-C09 | 9. The Many Forms of Profit | UNKNOWN |
| B25-A02 | Part Two Toolbox (Understanding Variance; Profit at Nonprofits; A Quick Review: Percent of and Percent Change) | UNKNOWN |
| B25-C10 | 10. Understanding Balance Sheet Basics | UNKNOWN |
| B25-C11 | 11. Assets: More Estimates and Assumptions (Except for Cash) | UNKNOWN |
| B25-C12 | 12. On the Other Side: Liabilities and Equity | UNKNOWN |
| B25-C13 | 13. Why the Balance Sheet Balances | UNKNOWN |
| B25-C14 | 14. The Income Statement Affects the Balance Sheet | UNKNOWN |
| B25-A03 | Part Three Toolbox (Expense? Or Capital Expenditure?; The Impact of Mark-to-Market Accounting) | UNKNOWN |
| B25-C15 | 15. Cash Is a Reality Check | UNKNOWN |
| B25-C16 | 16. Profit ≠ Cash (and You Need Both) | UNKNOWN |
| B25-C17 | 17. The Language of Cash Flow | UNKNOWN |
| B25-C18 | 18. How Cash Connects with Everything Else | UNKNOWN |
| B25-C19 | 19. Why Cash Matters | UNKNOWN |
| B25-A04 | Part Four Toolbox (Free Cash Flow; Even the Big Guys Can Run Out of Cash) | UNKNOWN |
| B25-C20 | 20. The Power of Ratios | UNKNOWN |
| B25-C21 | 21. Profitability Ratios: The Higher the Better (Mostly) | UNKNOWN |
| B25-C22 | 22. Leverage Ratios: The Balancing Act | UNKNOWN |
| B25-C23 | 23. Liquidity Ratios: Can We Pay Our Bills? | UNKNOWN |
| B25-C24 | 24. Efficiency Ratios: Making the Most of Your Assets | UNKNOWN |
| B25-C25 | 25. The Investor’s Perspective: The Big Five Numbers and Shareholder Value | UNKNOWN |
| B25-A05 | Part Five Toolbox (Which Ratios Are Most Important to Your Business?; The Power of Percent of Sales; Ratio Relationships; Different Companies, Different Calculations) | UNKNOWN |
| B25-C26 | 26. The Building Blocks of ROI | UNKNOWN |
| B25-C27 | 27. Figuring ROI: The Nitty-Gritty | UNKNOWN |
| B25-A06 | Part Six Toolbox (A Step-by-Step Guide to Analyzing Capital Expenditures; Calculating the Cost of Capital; Economic Value Added and Economic Profit) | UNKNOWN |
| B25-C28 | 28. The Magic of Managing the Balance Sheet | UNKNOWN |
| B25-C29 | 29. Your Balance Sheet Levers | UNKNOWN |
| B25-C30 | 30. Homing In on Cash Conversion | UNKNOWN |
| B25-A07 | Part Seven Toolbox (Accounts Receivable Aging) | UNKNOWN |
| B25-C31 | 31. Financial Literacy and Corporate Performance | UNKNOWN |
| B25-C32 | 32. Financial Literacy Strategies | UNKNOWN |
| B25-C33 | 33. Financial Transparency: Our Ultimate Goal | UNKNOWN |
| B25-A08 | Part Eight Toolbox (Understanding Sarbanes-Oxley) | UNKNOWN |
| B25-A09 | Appendix: Sample Financials | UNKNOWN |

#### B26 — How to Measure Anything
| Chapter ID | Title | Printed pages |
|---|---|---|
| B26-C01 | The Intangibles and the Challenge | 3-6 |
| B26-C02 | An Intuitive Measurement Habit: Eratosthenes, Enrico, & Emily | 7-18 |
| B26-C03 | The Illusion of Intangibles: Why Immeasurables Aren't | 19-40 |
| B26-C04 | Clarifying the Measurement Problem | 43-52 |
| B26-C05 | Calibrated Estimates: How Much Do You Know Now? | 53-70 |
| B26-C06 | Measuring Risk: Introduction to the Monte Carlo Simulation | 71-84 |
| B26-C07 | Measuring the Value of Information | 85-100 |
| B26-C08 | The Transition: From What to Measure to How to Measure | 103-126 |
| B26-C09 | Sampling Reality: How Observing Some Things Tells Us about All Things | 127-160 |
| B26-C10 | Bayes: Adding to What You Know Now | 161-182 |
| B26-C11 | Preference and Attitudes: The Softer Side of Measurement | 183-201 |
| B26-C12 | The Ultimate Measurement Instrument: Human Judges | 203-228 |
| B26-C13 | New Measurement Instruments for Management | 229-242 |
| B26-C14 | A Universal Measurement Method: Applied Information Economics | 243-268 |
| B26-A01 | Calibration Tests | 269-278 |

#### B27 — Marketing Research: An Applied Orientation
| Chapter ID | Title | Printed pages |
|---|---|---|
| B27-C01 | Introduction to Marketing Research | 1-33 |
| B27-C02 | Defining the Marketing Research Problem and Developing an Approach | 34-64 |
| B27-C03 | Research Design | 76-103 |
| B27-C04 | Exploratory Research Design: Secondary Data | 104-139 |
| B27-C05 | Exploratory Research Design: Qualitative Research | 140-179 |
| B27-C06 | Descriptive Research Design: Survey and Observation | 180-217 |
| B27-C07 | Causal Research Design: Experimentation | 218-249 |
| B27-C08 | Measurement and Scaling: Fundamentals and Comparative Scaling | 250-269 |
| B27-C09 | Measurement and Scaling: Noncomparative Scaling Techniques | 270-295 |
| B27-C10 | Questionnaire and Form Design | 296-331 |
| B27-C11 | Sampling: Design and Procedures | 332-363 |
| B27-C12 | Sampling: Final and Initial Sample Size Determination | 364-388 |
| B27-A01 | The Normal Distribution (Appendix 12A) | 389-390 |
| B27-C13 | Fieldwork | 410-425 |
| B27-C14 | Data Preparation | 426-453 |
| B27-C15 | Frequency Distribution, Cross-Tabulation, and Hypothesis Testing | 454-501 |
| B27-C16 | Analysis of Variance and Covariance | 502-533 |
| B27-C17 | Correlation and Regression | 534-573 |
| B27-C18 | Discriminant and Logit Analysis | 574-607 |
| B27-C19 | Factor Analysis | 608-633 |
| B27-C20 | Cluster Analysis | 634-659 |
| B27-C21 | Multidimensional Scaling and Conjoint Analysis | 660-693 |
| B27-C22 | Report Preparation and Presentation | 694-717 |
| B27-C23 | International Marketing Research | 718-738 |

#### B28 — Mastering 'Metrics
| Chapter ID | Title | Printed pages |
|---|---|---|
| B28-C01 | Randomized Trials (1.1 health insurance/RAND HIE; 1.2 Oregon; Masters of 'Metrics Fisher) | 1-32 |
| B28-A01 | Mastering Inference | 33-47 (+footnotes) |
| B28-C02 | Regression (2.1-2.3; Masters Galton and Yule) | 47-81 |
| B28-A02 | Regression Theory | 82-101 |
| B28-C03 | Instrumental Variables (KIPP; Abuse Busters; Population Bomb; Masters Wright) | 98-141 |
| B28-A03 | IV Theory | 142-146 (+notes) |
| B28-C04 | Regression Discontinuity Designs | 147-177 |
| B28-C05 | Differences-in-Differences | 178-204 |
| B28-A05 | Standard Errors for Regression DD | 205-208 (+notes) |
| B28-C06 | The Wages of Schooling | 209-239 |
| B28-A06 | Bias from Measurement Error | 240-244 (+notes) |
| B28-A07 | Empirical Notes (data sources and table notes) | 249-268 |

#### B29 — Narrative and Numbers
| Chapter ID | Title | Printed pages |
|---|---|---|
| B29-F02 | Preface | — |
| B29-C01 | A Tale of Two Tribes | — |
| B29-C02 | Tell Me a Story | — |
| B29-C03 | The Elements of Storytelling | — |
| B29-C04 | The Power of Numbers | — |
| B29-C05 | Number-Crunching Tools | — |
| B29-C06 | Building a Narrative | — |
| B29-C07 | Test-Driving a Narrative | — |
| B29-C08 | From Narratives to Numbers | — |
| B29-C09 | Numbers to Value | — |
| B29-C10 | Improving and Modifying Your Narrative - The Feedback Loop | — |
| B29-C11 | Narrative Alterations - The Real World Intrudes | — |
| B29-C12 | News and Narratives | — |
| B29-C13 | Go Big - The Macro Story | — |
| B29-C14 | The Corporate Life Cycle | — |
| B29-C15 | The Managerial Challenge | — |
| B29-C16 | The Endgame | — |

#### B30 — Noise
| Chapter ID | Title | Printed pages |
|---|---|---|
| B30-C00 | Introduction | — |
| B30-C01 | Crime and Noisy Punishment | — |
| B30-C02 | A Noisy System | — |
| B30-C03 | Singular Decisions | — |
| B30-C04 | Matters of Judgment | — |
| B30-C05 | Measuring Error | — |
| B30-C06 | The Analysis of Noise | — |
| B30-C07 | Occasion Noise | — |
| B30-C08 | How Groups Amplify Noise | — |
| B30-C09 | Judgments and Models (incl. Part III intro p.100-102) | — |
| B30-C10 | Noiseless Rules | — |
| B30-C11 | Objective Ignorance | — |
| B30-C12 | The Valley of the Normal | — |
| B30-C13 | Heuristics Biases and Noise | — |
| B30-C14 | The Matching Operation | — |
| B30-C15 | Scales | — |
| B30-C16 | Patterns | — |
| B30-C17 | The Sources of Noise | — |
| B30-C18 | Better Judges for Better Judgments | — |
| B30-C19 | Debiasing and Decision Hygiene | — |
| B30-C20 | Sequencing Information in Forensic Science | — |
| B30-C21 | Selection and Aggregation in Forecasting | — |
| B30-C22 | Guidelines in Medicine | — |
| B30-C23 | Defining the Scale in Performance Ratings | — |
| B30-C24 | Structure in Hiring | — |
| B30-C25 | The Mediating Assessments Protocol | — |
| B30-C26 | The Costs of Noise Reduction | — |
| B30-C27 | Dignity | — |
| B30-C28 | Rules or Standards? | — |
| B30-C29 | Review and Conclusion | — |
| B30-C30 | Epilogue: A Less Noisy World | — |
| B30-A01 | How to Conduct a Noise Audit | — |
| B30-A02 | A Checklist for a Decision Observer | — |
| B30-A03 | Correcting Predictions | — |

#### B31 — Principles of Marketing Engineering and Analytics
| Chapter ID | Title | Printed pages |
|---|---|---|
| B31-C01 | The Marketing Engineering and Analytics Approach | 1-33 |
| B31-C02 | Customer Value Assessment and Valuing Customers | 35-69 |
| B31-C03 | Segmentation and Targeting | 71-109 |
| B31-C04 | Positioning | 111-133 |
| B31-C05 | Forecasting | 135-168 |
| B31-C06 | New Product and Service Design | 169-190 |
| B31-C07 | The Marketing Mix | 191-228 |
| B31-C08 | The Digital, Online Revolution in Marketing | 229-256 |
| B31-C09 | Harvesting Value from Marketing Engineering | 257-282 |

#### B32 — Research Methods for Business Students
| Chapter ID | Title | Printed pages |
|---|---|---|
| B32-C01 | Business and management research, reflective diaries and the purpose of this text | UNKNOWN |
| B32-C02 | Choosing a research topic and developing your research proposal | UNKNOWN |
| B32-C03 | Critically reviewing the literature | UNKNOWN |
| B32-C04 | Understanding research philosophy and approaches to theory development | UNKNOWN |
| B32-C05 | Formulating the research design | UNKNOWN |
| B32-C06 | Negotiating access and research ethics | UNKNOWN |
| B32-C07 | Selecting samples | UNKNOWN |
| B32-C08 | Utilising secondary data | UNKNOWN |
| B32-C09 | Collecting data through observation | UNKNOWN |
| B32-C10 | Collecting primary data using research interviews and research diaries | UNKNOWN |
| B32-C11 | Collecting primary data using questionnaires | UNKNOWN |
| B32-C12 | Analysing data quantitatively | UNKNOWN |
| B32-C13 | Analysing data qualitatively | UNKNOWN |
| B32-C14 | Writing and presenting your project report | UNKNOWN |
| B32-A02 | Appendix 2 Calculating the minimum sample size | UNKNOWN |

#### B33 — Smart Choices
| Chapter ID | Title | Printed pages |
|---|---|---|
| B33-C01 | Making Smart Choices | — |
| B33-C02 | Problem | — |
| B33-C03 | Objectives | — |
| B33-C04 | Alternatives | — |
| B33-C05 | Consequences | — |
| B33-C06 | Tradeoffs | — |
| B33-C07 | Uncertainty | — |
| B33-C08 | Risk Tolerance | — |
| B33-C09 | Linked Decisions | — |
| B33-C10 | Psychological Traps | — |
| B33-C11 | The Wise Decision Maker | — |

#### B34 — Structured Analytic Techniques
| Chapter ID | Title | Printed pages |
|---|---|---|
| B34-C01 | Introduction and Overview | 3-16 (observed) |
| B34-C02 | Building a System 2 Taxonomy | 17-26 (observed) |
| B34-C03 | Choosing the Right Technique | 27-40 (observed) |
| B34-C04 | Decomposition and Visualization | 41-96 (observed) |
| B34-C05 | Idea Generation | 97-129 (observed) |
| B34-C06 | Scenarios and Indicators | 130-162 (observed) |
| B34-C07 | Hypothesis Generation and Testing | 163-201 (observed) |
| B34-C08 | Assessment of Cause and Effect | 202-230 (observed) |
| B34-C09 | Challenge Analysis | 231-270 (observed) |
| B34-C10 | Conflict Management | 271-286 (observed) |
| B34-C11 | Decision Support | 287-320 (observed) |
| B34-C12 | Practitioner's Guide to Collaboration | 321-338 (observed) |
| B34-C13 | UNKNOWN title (sections 13.1-13.4 seen: limits of empirical analysis; face validity; validation program; recommendations) | 339-352 (observed) |
| B34-C14 | The Future of Structured Analytic Techniques | 353-361 (observed) |

#### B35 — Testing Business Ideas
| Chapter ID | Title | Printed pages |
|---|---|---|
| B35-F02 | Introduction: testing and reducing risk; contents pages | xii-xv |
| B35-C01 | Design the Team | 3-14 |
| B35-C02 | Shape the Idea | 15-26 |
| B35-C03 | Hypothesize | 27-40 |
| B35-C04 | Experiment | 41-48 |
| B35-C05 | Learn | 49-58 |
| B35-C06 | Decide | 59-64 |
| B35-C07 | Manage | 65-90 |
| B35-C08 | Select an Experiment | 91-100 |
| B35-C09 | Discovery experiment library | 101-230 |
| B35-C10 | Validation experiment library | 231-312 |
| B35-C11 | Avoid Experiment Pitfalls | 313-316 |
| B35-C12 | Lead through Experimentation | 317-322 |
| B35-C13 | Organize for Experiments | 323-328 |
| B35-C14 | Afterword | 329 |

#### B36 — The Book of Why
| Chapter ID | Title | Printed pages |
|---|---|---|
| B36-F02 | Preface | — |
| B36-C00 | Mind over Data | — |
| B36-C01 | The Ladder of Causation | — |
| B36-C02 | From Buccaneers to Guinea Pigs: The Genesis of Causal Inference | — |
| B36-C03 | From Evidence to Causes: Reverend Bayes Meets Mr. Holmes | — |
| B36-C04 | Confounding and Deconfounding: Or Slaying the Lurking Variable | — |
| B36-C05 | The Smoke-Filled Debate: Clearing the Air | — |
| B36-C06 | Paradoxes Galore! | — |
| B36-C07 | Beyond Adjustment: The Conquest of Mount Intervention | — |
| B36-C08 | Counterfactuals: Mining Worlds That Could Have Been | — |
| B36-C09 | Mediation: The Search for a Mechanism | — |
| B36-C10 | Big Data, Artificial Intelligence, and the Big Questions | — |

#### B37 — The Lean Product Playbook
| Chapter ID | Title | Printed pages |
|---|---|---|
| B37-C00 | Why Products Fail and How Lean Changes the Game | — |
| B37-C01 | Achieving Product-Market Fit with the Lean Product Process | — |
| B37-C02 | Problem Space versus Solution Space | — |
| B37-C03 | Determine Your Target Customer (Step 1) | — |
| B37-C04 | Identify Underserved Customer Needs (Step 2) | — |
| B37-C05 | Define Your Value Proposition (Step 3) | — |
| B37-C06 | Specify Your Minimum Viable Product (MVP) Feature Set (Step 4) | — |
| B37-C07 | Create Your MVP Prototype (Step 5) | — |
| B37-C08 | Apply the Principles of Great UX Design | — |
| B37-C09 | Test Your MVP with Customers (Step 6) | — |
| B37-C10 | Iterate and Pivot to Improve Product-Market Fit | — |
| B37-C11 | An End-to-End Lean Product Case Study | — |
| B37-C12 | Build Your Product Using Agile Development | — |
| B37-C13 | Measure Your Key Metrics | — |
| B37-C14 | Use Analytics to Optimize Your Product and Business | — |
| B37-C15 | Conclusion | — |

#### B38 — The Model Thinker
| Chapter ID | Title | Printed pages |
|---|---|---|
| B38-P01 | Prologue | UNKNOWN |
| B38-C01 | The Many-Model Thinker | UNKNOWN |
| B38-C02 | Why Model? | UNKNOWN |
| B38-C03 | The Science of Many Models | UNKNOWN |
| B38-C04 | Modeling Human Actors | UNKNOWN |
| B38-C05 | Normal Distributions: The Bell Curve | UNKNOWN |
| B38-C06 | Power-Law Distributions: Long Tails | UNKNOWN |
| B38-C07 | Linear Models | UNKNOWN |
| B38-C08 | Concavity and Convexity | UNKNOWN |
| B38-C09 | Models of Value and Power | UNKNOWN |
| B38-C10 | Network Models | UNKNOWN |
| B38-C11 | Broadcast, Diffusion, and Contagion | UNKNOWN |
| B38-C12 | Entropy: Modeling Uncertainty | UNKNOWN |
| B38-C13 | Random Walks | UNKNOWN |
| B38-C14 | Path Dependence | UNKNOWN |
| B38-C15 | Local Interaction Models | UNKNOWN |
| B38-C16 | Lyapunov Functions and Equilibria | UNKNOWN |
| B38-C17 | Markov Models | UNKNOWN |
| B38-C18 | Systems Dynamics Models | UNKNOWN |
| B38-C19 | Threshold Models with Feedbacks | UNKNOWN |
| B38-C20 | Spatial and Hedonic Choice Models | UNKNOWN |
| B38-C21 | Game Theory Models Times Three | UNKNOWN |
| B38-C22 | Models of Cooperation | UNKNOWN |
| B38-C23 | Collective Action Problems | UNKNOWN |
| B38-C24 | Mechanism Design | UNKNOWN |
| B38-C25 | Signaling Models | UNKNOWN |
| B38-C26 | Learning Models | UNKNOWN |
| B38-C27 | Multi-Armed Bandit Problems | UNKNOWN |
| B38-C28 | Rugged-Landscape Models | UNKNOWN |
| B38-C29 | Opioids, Inequality, and Humility | UNKNOWN |

#### B39 — The Pyramid Principle
| Chapter ID | Title | Printed pages |
|---|---|---|
| B39-C01 | Why a Pyramid Structure | 2-11 (no number visible on pdf p.2, p.12) |
| B39-C02 | The Substructures within the Pyramid | 12-20 |
| B39-C03 | How to Build a Pyramid Structure | 21-33 |
| B39-C04 | Fine Points of Introductions | 36-59 (visible printed numbers; printed 34-35 absent) |
| B39-C05 | Deduction and Induction: The Difference | 60-72 |
| B39-C06 | Imposing Logical Order | 75-93 |
| B39-C07 | Summarizing Grouped Ideas | 94?-118 (pdf p.95 shows '6' OCR artefact) |
| B39-C08 | Defining the Problem | 121-139 |
| B39-C09 | Structuring the Analysis of the Problem | 140-163 |
| B39-C10 | Reflecting the Pyramid on the Page | 170-188 |
| B39-C11 | Reflecting the Pyramid on a Screen | 189-202 |
| B39-C12 | Reflecting the Pyramid in Prose | 203-209 |
| B39-A01 | Problem Solving in Structureless Situations | 210-215 |
| B39-A02 | Examples of Introductory Structures | 216-234 |

#### B40 — The Scout Mindset
| Chapter ID | Title | Printed pages |
|---|---|---|
| B40-F02 | Introduction | UNKNOWN |
| B40-C01 | Two Types of Thinking | UNKNOWN |
| B40-C02 | What the Soldier Is Protecting | UNKNOWN |
| B40-C03 | Why Truth Is More Valuable Than We Realize | UNKNOWN |
| B40-C04 | Signs of a Scout | UNKNOWN |
| B40-C05 | Noticing Bias | UNKNOWN |
| B40-C06 | How Sure Are You? | UNKNOWN |
| B40-C07 | Coping with Reality | UNKNOWN |
| B40-C08 | Motivation Without Self-Deception | UNKNOWN |
| B40-C09 | Influence Without Overconfidence | UNKNOWN |
| B40-C10 | How to Be Wrong | UNKNOWN |
| B40-C11 | Lean in to Confusion | UNKNOWN |
| B40-C12 | Escape Your Echo Chamber | UNKNOWN |
| B40-C13 | How Beliefs Become Identities | UNKNOWN |
| B40-C14 | Hold Your Identity Lightly | UNKNOWN |
| B40-C15 | A Scout Identity | UNKNOWN |
| B40-Z01 | Conclusion | UNKNOWN |
| B40-A01 | Appendix A (Spock principles) | UNKNOWN |
| B40-A02 | Appendix B (calibration) | UNKNOWN |

#### B41 — The Startup Owner's Manual
| Chapter ID | Title | Printed pages |
|---|---|---|
| B41-C01 | Chapter 1: The Path to Disaster (Strategy Guide) | UNKNOWN |
| B41-C02 | Chapter 2: The Path to the Epiphany: The Customer Development Model (Strategy Guide) | UNKNOWN |
| B41-C03 | Chapter 3: The Customer Development Manifesto (Strategy Guide) | UNKNOWN |
| B41-C04 | Chapter 4: An Introduction to Customer Discovery (Strategy Guide) | UNKNOWN |
| B41-C05 | Chapter 5: Introduction to Customer Validation (Strategy Guide) | UNKNOWN |
| B41-C06 | Chapter 6: Customer Validation: The Toughest Question of All: Pivot or Proceed (Strategy Guide) | UNKNOWN |
| B41-C07 | Chapter 1: The Customer Development Manifesto (Web/Mobile) | UNKNOWN |
| B41-C08 | Chapter 2: An Introduction to Customer Discovery (Web/Mobile) | UNKNOWN |
| B41-C09 | Chapter 3: Customer Discovery Phase One: State Your Business Model Hypotheses (Web/Mobile) | UNKNOWN |
| B41-C10 | Chapter 4: Customer Discovery Phase Two: Get Out of the Building to Test the Problem (Web/Mobile) | UNKNOWN |
| B41-C11 | Chapter 5: Customer Discovery Phase Three: Test the Product Solution (Web/Mobile) | UNKNOWN |
| B41-C12 | Chapter 6: Customer Discovery Phase Four: Verify the Business Model and Pivot or Proceed (Web/Mobile) | UNKNOWN |
| B41-C13 | Chapter 7: Introduction to Customer Validation (Web/Mobile) | UNKNOWN |
| B41-C14 | Chapter 8: Customer Validation Phase One: Get Ready to Sell (Web/Mobile) | UNKNOWN |
| B41-C15 | Chapter 9: Customer Validation Phase Two: Get Out of the Building and Sell (Web/Mobile) | UNKNOWN |
| B41-C16 | Chapter 10: Customer Validation Phase Three: Develop Product and Company Positioning (Web/Mobile) | UNKNOWN |
| B41-C17 | Chapter 11: Customer Validation Phase Four: The Toughest Question of All: Pivot or Proceed (Web/Mobile) | UNKNOWN |
| B41-A01 | How to Build a Web Startup: A Simple Overview (tool-and-steps appendix) | UNKNOWN |
| B41-C18 | Chapter 1: The Customer Development Manifesto (Physical Channel) | UNKNOWN |
| B41-C19 | Chapter 2: An Introduction to Customer Discovery (Physical Channel) | UNKNOWN |
| B41-C20 | Chapter 3: Customer Discovery Phase One: State Your Business Model Hypotheses (Physical Channel) | UNKNOWN |
| B41-C21 | Chapter 4: Customer Discovery Phase Two: Get Out of the Building to Test the Problem (Physical Channel) | UNKNOWN |
| B41-C22 | Chapter 5: Customer Discovery Phase Three: Test the Product Solution (Physical Channel) | UNKNOWN |
| B41-C23 | Chapter 6: Customer Discovery Phase Four: Verify the Business Model and Pivot or Proceed (Physical Channel) | UNKNOWN |
| B41-C24 | Chapter 7: Introduction to Customer Validation (Physical Channel) | UNKNOWN |
| B41-C25 | Chapter 8: Customer Validation Phase One: Get Ready to Sell (Physical Channel) | UNKNOWN |
| B41-C26 | Chapter 9: Customer Validation Phase Two: Get Out of the Building and Sell (Physical Channel) | UNKNOWN |
| B41-C27 | Chapter 10: Customer Validation Phase Three: Develop Product and Company Positioning (Physical Channel) | UNKNOWN |
| B41-C28 | Chapter 11: Customer Validation Phase Four: The Toughest Question of All: Pivot or Proceed (Physical Channel) | UNKNOWN |

#### B42 — The Strategy and Tactics of Pricing
| Chapter ID | Title | Printed pages |
|---|---|---|
| B42-C01 | Strategic Pricing | — |
| B42-C02 | Economic Value | — |
| B42-C03 | Price and Value Communication | — |
| B42-C04 | Price Structure | — |
| B42-C05 | Pricing Policy | — |
| B42-C06 | Price Level | — |
| B42-C07 | Price Competition | — |
| B42-C08 | Measurement of Price Sensitivity | — |
| B42-C09 | Financial Analysis (incl. App 9A/9B) | — |
| B42-C10 | Specialized Strategies | — |
| B42-C11 | Creating Strategic Pricing Capability | — |
| B42-C12 | Ethics and the Law | — |

#### B43 — Thinking in Bets
| Chapter ID | Title | Printed pages |
|---|---|---|
| B43-C00 | Why This Isn't a Poker Book | pp.1-3 (approx; printed numbers not visible) |
| B43-C01 | Life Is Poker, Not Chess | — |
| B43-C02 | Wanna Bet? | — |
| B43-C03 | Bet to Learn: Fielding the Unfolding Future | — |
| B43-C04 | The Buddy System | — |
| B43-C05 | Dissent to Win | — |
| B43-C06 | Adventures in Mental Time Travel | — |

#### B44 — A Tradecraft Primer
| Chapter ID | Title | Printed pages |
|---|---|---|
| B44-C01 | Introduction: the mind-set challenge, bias catalogue, unchallenged strategic assumptions, how to use the techniques | 1-5 |
| B44-C02 | Diagnostic techniques: Key Assumptions Check, Quality of Information Check, Indicators or Signposts of Change, ACH | 7-15 |
| B44-C03 | Contrarian techniques: Devil's Advocacy, Team A/Team B, High-Impact/Low-Probability, What If? | 17-25 |
| B44-C04 | Imaginative thinking techniques: Brainstorming, Outside-In, Red Team, Alternative Futures | 27-37 |
| B44-C05 | Strategies for using structured analytic techniques (timeline) | 38-39 |

#### B45 — Trustworthy Online Controlled Experiments
| Chapter ID | Title | Printed pages |
|---|---|---|
| B45-C01 | Introduction and Motivation | — |
| B45-C02 | Running and Analyzing Experiments: An End-to-End Example | — |
| B45-C03 | Twyman's Law and Experimentation Trustworthiness | — |
| B45-C04 | Experimentation Platform and Culture | — |
| B45-C05 | Speed Matters: An End-to-End Case Study | — |
| B45-C06 | Organizational Metrics | — |
| B45-C07 | Metrics for Experimentation and the Overall Evaluation Criterion | — |
| B45-C08 | Institutional Memory and Meta-Analysis | — |
| B45-C09 | Ethics in Controlled Experiments | — |
| B45-C10 | Complementary Techniques | — |
| B45-C11 | Observational Causal Studies | — |
| B45-C12 | Client-Side Experiments | — |
| B45-C13 | Instrumentation | — |
| B45-C14 | Choosing a Randomization Unit | — |
| B45-C15 | Ramping Experiment Exposure: Trading Off Speed Quality and Risk | — |
| B45-C16 | Scaling Experiment Analyses | — |
| B45-C17 | The Statistics behind Online Controlled Experiments | — |
| B45-C18 | Variance Estimation and Improved Sensitivity: Pitfalls and Solutions | — |
| B45-C19 | The A/A Test | — |
| B45-C20 | Triggering for Improved Sensitivity | — |
| B45-C21 | Sample Ratio Mismatch and Other Trust-Related Guardrail Metrics | — |
| B45-C22 | Leakage and Interference between Variants | — |
| B45-C23 | Measuring Long-Term Treatment Effects | — |

#### B46 — Valuation (McKinsey)
| Chapter ID | Title | Printed pages |
|---|---|---|
| B46-C01 | Why Value Value? | UNKNOWN |
| B46-C02 | Finance in a Nutshell | UNKNOWN |
| B46-C03 | Fundamental Principles of Value Creation | UNKNOWN |
| B46-C04 | Risk and the Opportunity Cost of Capital | UNKNOWN |
| B46-C05 | The Alchemy of Stock Market Performance | UNKNOWN |
| B46-C06 | The Stock Market and Economic Fundamentals | UNKNOWN |
| B46-C07 | The Stock Market Is Smarter Than You Think | UNKNOWN |
| B46-C08 | Return on Invested Capital | UNKNOWN |
| B46-C09 | Growth | UNKNOWN |
| B46-C10 | Frameworks for Valuation | UNKNOWN |
| B46-C11 | Reorganizing the Financial Statements | UNKNOWN |
| B46-C12 | Analyzing Performance | UNKNOWN |
| B46-C13 | Forecasting Performance | UNKNOWN |
| B46-C14 | Estimating Continuing Value | UNKNOWN |
| B46-C15 | Estimating the Cost of Capital | UNKNOWN |
| B46-C16 | Moving from Enterprise Value to Value per Share | UNKNOWN |
| B46-C17 | Analyzing the Results | UNKNOWN |
| B46-C18 | Using Multiples | UNKNOWN |
| B46-C19 | Valuation by Parts | UNKNOWN |
| B46-C20 | Taxes | UNKNOWN |
| B46-C21 | Nonoperating Items, Provisions, and Reserves | UNKNOWN |
| B46-C22 | Leases | UNKNOWN |
| B46-C23 | Retirement Obligations | UNKNOWN |
| B46-C24 | Measuring Performance in Capital-Light Businesses | UNKNOWN |
| B46-C25 | CFROI and Other Ways to Measure Return on Capital | UNKNOWN |
| B46-C26 | Inflation | UNKNOWN |
| B46-C27 | Cross-Border Valuation | UNKNOWN |
| B46-C28 | Corporate Portfolio Strategy | UNKNOWN |
| B46-C29 | Strategic Management: Analytics | UNKNOWN |
| B46-C30 | Strategic Management: Governance, Processes, and Decision Making | UNKNOWN |
| B46-C31 | Mergers and Acquisitions | UNKNOWN |
| B46-C32 | Divestitures | UNKNOWN |
| B46-C33 | Digital Initiatives and Companies | UNKNOWN |
| B46-C34 | Sustainability | UNKNOWN |
| B46-C35 | Capital Structure, Dividends, and Share Repurchases | UNKNOWN |
| B46-C36 | Investor Communications | UNKNOWN |
| B46-C37 | Leveraged Buyouts | UNKNOWN |
| B46-C38 | Venture Capital | UNKNOWN |
| B46-C39 | High-Growth Companies | UNKNOWN |
| B46-C40 | Flexibility and Options | UNKNOWN |
| B46-C41 | Emerging Markets | UNKNOWN |
| B46-C42 | Cyclical Companies | UNKNOWN |
| B46-C43 | Banks | UNKNOWN |
| B46-A01 | Discounted Economic Profit Equals Discounted Free Cash Flow | UNKNOWN |
| B46-A02 | Derivation of Free Cash Flow / WACC / Adjusted Present Value | UNKNOWN |
| B46-A03 | Levering and Unlevering the Cost of Equity | UNKNOWN |
| B46-A04 | Leverage and the Price-to-Earnings Multiple | UNKNOWN |
| B46-A05 | Other Capital Structure Issues | UNKNOWN |
| B46-A06 | Technical Issues in Estimating the Market Risk Premium | UNKNOWN |
| B46-A07 | Global International and Local CAPM | UNKNOWN |
| B46-A08 | Two-Stage Formula for Continuing Value | UNKNOWN |
| B46-A09 | A Valuation of Costco Wholesale | UNKNOWN |

