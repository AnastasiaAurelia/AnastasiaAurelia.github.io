import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { Fig, Key, Reading, Trace, VRule, HRule, f, roleColour, thousands, type Role } from './shared'
import { Card } from './blocks'
import { Badge, Link } from './eval-blocks'
import { StatusLine, Swatch, tint } from './marks'
import { CAPS, CAP_DEFAULT, COST_DEFAULT, allCapRows, bestCap, capRow, chainStats, cleanCurve } from './math-ch16'

/* ───────────────────────── f16-1 ───────────────────────── */

const TRAJECTORY: { n: number; kind: 'look' | 'change' | 'check'; text: string }[] = [
  { n: 1, kind: 'look', text: 'grep for the function' },
  { n: 2, kind: 'look', text: 'read the function body' },
  { n: 3, kind: 'look', text: 'reproduce the error' },
  { n: 4, kind: 'change', text: 'edit the function' },
  { n: 5, kind: 'check', text: 'run the tests' },
]
const KIND_ROLE: Record<'look' | 'change' | 'check', Role> = { look: 'muted', change: 'c3', check: 'c2' }

function F161() {
  return (
    <Fig
      id="f16-1"
      number="16.1"
      title="The coding-agent loop, with the two places where the harness can intervene."
      evidence={['SYNTHESIS']}
      note="Time runs left to right and the history grows by one action and one observation per step. The shaded boxes are the part a harness designer chooses; the model and the terminal are fixed."
    >
      <div className="@container" role="img" aria-label="The loop. The language model, policy pi, emits an action a_t as bash text. The action filter phi_act turns it into the command that runs. The terminal environment, with state s_t of files, working directory and processes, returns raw stdout, stderr and exit code. The observation formatter phi_obs turns that into the observation o_t. The pair a_t and o_t is appended to the history h_t, which feeds the model again. A dashed bracket groups phi_act, the terminal and phi_obs as the scaffold, also called the harness or agent-computer interface. A five-step example trajectory: steps 1 to 3 look, step 4 changes, step 5 checks.">
        <div className="grid grid-cols-1 items-stretch @min-[44rem]:grid-cols-[minmax(0,1fr)_auto_minmax(0,2.9fr)]">
          <Card role="c1" title="Language model" className="text-center">
            <p className="text-ink-muted">
              policy <InlineMath latex="\pi" />
            </p>
          </Card>
          <Link role="c1" label={<>a_t (bash text)</>} />
          <div className="min-w-0 rounded-lg border-2 border-dashed p-2" style={{ borderColor: roleColour('c2') }}>
            <p className="mb-2 text-center text-xs font-semibold leading-snug text-ink">scaffold = harness = ACI (agent-computer interface)</p>
            <div className="grid grid-cols-1 items-stretch @min-[44rem]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.3fr)_auto_minmax(0,1fr)]">
              <Card role="c2" title="Action filter" className="text-center">
                <p className="text-ink-muted">
                  <InlineMath latex="\phi_{\text{act}}" />
                </p>
              </Card>
              <Link role="c2" label="command that runs" />
              <Card role="c3" title="Terminal environment" className="text-center">
                <p className="text-ink-muted">
                  state <InlineMath latex="s_t" />: files, cwd, processes
                </p>
              </Card>
              <Link role="c3" label="raw stdout, stderr, exit code" />
              <Card role="c2" title="Observation formatter" className="text-center">
                <p className="text-ink-muted">
                  <InlineMath latex="\phi_{\text{obs}}" />
                </p>
              </Card>
            </div>
          </div>
        </div>
        <p className="my-2 flex flex-wrap items-center justify-center gap-x-2 text-center text-sm text-ink-muted">
          <span aria-hidden className="text-2xl leading-none" style={{ color: roleColour('c4') }}>
            ↑
          </span>
          <span>
            <InlineMath latex="o_t" /> is appended; the history feeds the model on the next step
          </span>
        </p>
        <Card role="c4" title="History" className="text-center">
          <p>
            <InlineMath latex="h_t = h_{t-1} \oplus (a_t, o_t)" />
          </p>
        </Card>
        <p className="label-mono mb-2 mt-5 text-ink-muted">Section 16.1 trajectory, five steps</p>
        <ol className="grid grid-cols-1 gap-2 @min-[34rem]:grid-cols-5">
          {TRAJECTORY.map((s) => (
            <li key={s.n} className="min-w-0 rounded-sm border-2 px-2 py-2 text-sm leading-snug text-ink" style={{ borderColor: roleColour(KIND_ROLE[s.kind]), background: tint(KIND_ROLE[s.kind], 12) }}>
              <p className="flex items-center gap-2">
                <Badge role={KIND_ROLE[s.kind]}>{s.n}</Badge>
                <span className="font-semibold">{s.kind}</span>
              </p>
              <p className="mt-1 text-xs text-ink-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <Swatch role="c1">model</Swatch>
        <Swatch role="c2">harness maps</Swatch>
        <Swatch role="c3">terminal</Swatch>
        <Swatch role="c4">history</Swatch>
      </p>
    </Fig>
  )
}

/* ───────────────────────── f16-2 ───────────────────────── */

interface Era {
  tick: string
  evalText?: string
  writeText?: string
  /** The evaluation milestone enabled the agent milestone on the same row. */
  link?: boolean
}
const ERAS: Era[] = [
  { tick: '1950s', writeText: 'Compilers' },
  { tick: '1960s', writeText: 'Program synthesis, inductive: programming from examples' },
  { tick: '1980s', writeText: 'Program synthesis, deductive: correct by construction' },
  { tick: '2010s', writeText: 'Neural models that write programs' },
  { tick: '2018–2020', evalText: 'Text similarity (CodeBLEU)', writeText: 'Direct generation from a prompt' },
  { tick: '2021', evalText: 'Unit tests (HumanEval, APPS)' },
  { tick: 'InterCode', evalText: 'Interactive execution (InterCode)' },
  { tick: '2023–2024', evalText: 'Hidden tests on real repositories (SWE-bench)', writeText: 'ReAct in a terminal (SWE-agent)', link: true },
  { tick: '2024–now', writeText: 'Many scaffolds: the scaffold explosion' },
  { tick: '2025', evalText: 'Terminal-Bench, first commit Jan 2025; Claude Code release Feb 2025', writeText: 'Bash-only scaffold (mini-SWE-agent)', link: true },
  { tick: 'later', evalText: 'Whole-codebase and terminal benchmarks (Terminal-Bench series, DeepSWE, ProgramBench, SWE-sweep)' },
]
const FLYWHEEL = ['harder eval', 'tasks at scale', 'post-train', 'repeat']

function F162() {
  return (
    <Fig
      id="f16-2"
      number="16.2"
      title="Evaluation and agent design moved together: from similarity scoring to hidden tests and scaffolds."
      evidence={['SYNTHESIS']}
      note="The axis is ordinal, not to scale. The circular arrow is the lecture's four-step symbiosis of evaluations and model capabilities."
    >
      <div className="@container" role="img" aria-label="Two-lane ordinal timeline, not to scale. How code is evaluated: text similarity (CodeBLEU) in 2018 to 2020, unit tests (HumanEval, APPS) in 2021, interactive execution (InterCode), hidden tests on real repositories (SWE-bench) in 2023 to 2024, Terminal-Bench in 2025, then whole-codebase and terminal benchmarks. How code is written by machines: compilers in the 1950s, inductive program synthesis in the 1960s, deductive synthesis in the 1980s, neural models in the 2010s, direct generation in 2018 to 2020, ReAct in a terminal (SWE-agent) in 2023 to 2024, many scaffolds from 2024, a bash-only scaffold (mini-SWE-agent) in 2025. Dashed links join SWE-bench to SWE-agent and Terminal-Bench to mini-SWE-agent. A flywheel of four steps: harder eval, tasks at scale, post-train, repeat.">
        <p className="mb-2 hidden grid-cols-[6.5rem_minmax(0,1fr)_2rem_minmax(0,1fr)] gap-2 text-sm font-semibold text-ink @min-[34rem]:grid">
          <span>period (ordinal)</span>
          <span style={{ color: roleColour('c1') }}>How code is evaluated</span>
          <span aria-hidden />
          <span style={{ color: roleColour('c2') }}>How code is written by machines</span>
        </p>
        <ol className="space-y-2">
          {ERAS.map((e) => (
            <li key={e.tick} className="grid grid-cols-1 gap-2 @min-[34rem]:grid-cols-[6.5rem_minmax(0,1fr)_2rem_minmax(0,1fr)] @min-[34rem]:items-stretch">
              <p className="font-mono text-sm font-semibold text-ink @min-[34rem]:pt-2">{e.tick}</p>
              {e.evalText ? (
                <Card role="c1">
                  <span className="mr-1 text-xs font-semibold text-ink-muted @min-[34rem]:hidden">evaluated: </span>
                  {e.evalText}
                </Card>
              ) : (
                <p aria-hidden className="hidden text-center text-ink-muted @min-[34rem]:block @min-[34rem]:pt-2">
                  —
                </p>
              )}
              <p aria-hidden className="hidden items-center justify-center @min-[34rem]:flex" title={e.link ? 'the evaluation enabled this agent design' : undefined}>
                {e.link ? (
                  <span className="w-full border-t-2 border-dashed" style={{ borderColor: roleColour('c3') }} />
                ) : null}
              </p>
              {e.writeText ? (
                <Card role="c2">
                  <span className="mr-1 text-xs font-semibold text-ink-muted @min-[34rem]:hidden">written: </span>
                  {e.writeText}
                </Card>
              ) : (
                <p aria-hidden className="hidden text-center text-ink-muted @min-[34rem]:block @min-[34rem]:pt-2">
                  —
                </p>
              )}
              {e.link ? <p className="text-xs text-ink-muted @min-[34rem]:hidden">the evaluation enabled this agent design (dashed link)</p> : null}
            </li>
          ))}
        </ol>
        <div className="mt-4 rounded-lg border-2 border-dashed p-3" style={{ borderColor: roleColour('c3') }}>
          <p className="text-center text-sm font-semibold text-ink">
            <span aria-hidden className="mr-1 text-xl leading-none">
              ↻
            </span>
            The flywheel
          </p>
          <ol className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-ink">
            {FLYWHEEL.map((s, i) => (
              <li key={s} className="inline-flex items-center gap-2">
                <Badge role="c3">{i + 1}</Badge>
                {s}
                {i < FLYWHEEL.length - 1 ? <span aria-hidden>→</span> : <span aria-hidden>↻</span>}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <Swatch role="c1">evaluation</Swatch>
        <Swatch role="c2">agent design</Swatch>
        <Swatch role="c3">dashed link / flywheel: the evaluation enabled the design</Swatch>
      </p>
    </Fig>
  )
}

/* ───────────────────────── f16-3 ───────────────────────── */

const SCAFFOLDS: { x: number; name: string; note: string; group: 'workflow' | 'loop' }[] = [
  { x: 0.05, name: 'Agentless', note: 'localise, repair, validate', group: 'workflow' },
  { x: 0.2, name: 'AutoCodeRover', note: 'constrained retrieval search', group: 'workflow' },
  { x: 0.35, name: 'SWE-search', note: 'tree search over proposals', group: 'workflow' },
  { x: 0.75, name: 'SWE-agent and OpenHands', note: 'model decides; custom interface or broad toolkit', group: 'loop' },
  { x: 0.9, name: 'mini-SWE-agent', note: 'bash only', group: 'loop' },
  { x: 1, name: 'live-SWE-agent', note: 'the model also builds its tools', group: 'loop' },
]
const HARNESS_AXES: { system: string; tools: string; history: string; shell: string }[] = [
  { system: 'mini-SWE-agent', tools: 'bash only', history: 'a linear list', shell: 'subprocess.run per action' },
  { system: 'OpenHands', tools: 'a broader toolset', history: 'an event log', shell: 'persistent tmux session' },
  { system: 'Pi', tools: 'four: read, write, edit, bash', history: 'a tree', shell: 'bash' },
]

function F163() {
  const pad = 12
  return (
    <Fig
      id="f16-3"
      number="16.5"
      title="Scaffolds placed by how much of the control flow the harness owns."
      evidence={['SYNTHESIS']}
      note="Left means the harness chooses each step; right means the model does. Positions are ordinal, not measured."
    >
      <p className="mb-1 text-center text-sm font-semibold leading-snug text-ink">
        <span aria-hidden>→ </span>2024 to mid 2025: coding systems become agent-based
      </p>
      <div role="img" aria-label="A line from 0, the harness decides every step, to 1, the model decides every step. Left to right: 1 Agentless at 0.05, 2 AutoCodeRover at 0.20, 3 SWE-search at 0.35 (workflow-oriented); 4 SWE-agent and OpenHands at 0.75, 5 mini-SWE-agent at 0.90, 6 live-SWE-agent at 1.00 (ReAct-oriented)." className="relative mx-auto h-16" style={{ marginInline: pad }}>
        <div className="absolute inset-x-0 top-5 h-0.5" style={{ background: 'var(--color-ink-muted)' }} />
        {SCAFFOLDS.map((s, i) => (
          <span key={s.name} className="absolute top-2.5 -translate-x-1/2" style={{ left: `${s.x * 100}%` }}>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border-2 font-mono text-xs font-semibold text-ink" style={{ borderColor: roleColour('c1'), background: tint('c1', 24) }}>
              {i + 1}
            </span>
          </span>
        ))}
        <div className="absolute top-11 h-2 rounded-b-sm border-x-2 border-b-2" style={{ left: '0%', width: '35%', borderColor: roleColour('c2') }} />
        <div className="absolute top-11 h-2 rounded-b-sm border-x-2 border-b-2" style={{ left: '75%', width: '25%', borderColor: roleColour('c3') }} />
      </div>
      <div className="mx-3 mt-1 flex justify-between gap-2 text-xs leading-snug text-ink-muted">
        <span className="min-w-0">0: harness decides every step</span>
        <span className="min-w-0 text-right">1: model decides every step</span>
      </div>
      <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <Swatch role="c1">scaffold (position x)</Swatch>
        <Swatch role="c2">workflow-oriented: pipelines</Swatch>
        <Swatch role="c3">ReAct-oriented: loops</Swatch>
      </p>
      <ol className="mt-3 space-y-1.5 text-sm leading-snug text-ink">
        {SCAFFOLDS.map((s, i) => (
          <li key={s.name} className="flex gap-2">
            <Badge role="c1">{i + 1}</Badge>
            <span className="min-w-0">
              <span className="font-semibold">{s.name}</span> <span className="font-mono text-xs text-ink-muted">x = {f(s.x, 2)}</span>
              <br />
              <span className="text-ink-muted">{s.note}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="label-mono mb-2 mt-5 text-ink-muted">Section 16.6 decision axes</p>
      <div className="@container">
        <div className="grid grid-cols-1 gap-2 @min-[40rem]:grid-cols-3">
          {HARNESS_AXES.map((h) => (
            <Card key={h.system} role="c1" title={h.system}>
              <dl className="mt-1 space-y-1 text-sm">
                <div>
                  <dt className="inline font-semibold">tools: </dt>
                  <dd className="inline text-ink-muted">{h.tools}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">history: </dt>
                  <dd className="inline text-ink-muted">{h.history}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold">shell state: </dt>
                  <dd className="inline text-ink-muted">{h.shell}</dd>
                </div>
              </dl>
            </Card>
          ))}
        </div>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i16-1 ───────────────────────── */

const P_DEFAULT = 0.1
const RK_DEFAULT = 0.3
const RP_DEFAULT = 0.9
const N_DEFAULT = 10
const EPS = 1e-9

function lambdaNote(name: string, s: ReturnType<typeof chainStats>): string | null {
  if (s.frozen) return `${name}: p + r = 0: the chain never leaves its start; clean probability stays 1`
  if (s.lambda < -EPS) return `${name}: lambda below 0: the clean probability oscillates around s`
  if (Math.abs(s.lambda) <= EPS) return `${name}: lambda = 0: each step is independent`
  return null
}

function I161() {
  const [p, setP] = useState(P_DEFAULT)
  const [rK, setRK] = useState(RK_DEFAULT)
  const [rP, setRP] = useState(RP_DEFAULT)
  const [n, setN] = useState(N_DEFAULT)
  const reset = () => {
    setP(P_DEFAULT)
    setRK(RK_DEFAULT)
    setRP(RP_DEFAULT)
    setN(N_DEFAULT)
  }
  const K = chainStats(p, rK, n)
  const P = chainStats(p, rP, n)
  const curveK = useMemo(() => cleanCurve(p, rK, 40), [p, rK])
  const curveP = useMemo(() => cleanCurve(p, rP, 40), [p, rP])
  const notes = [lambdaNote('Harness K', K), lambdaNote('Harness P', P)].filter((x): x is string => x !== null)
  const gap = P.cn - K.cn
  return (
    <Fig
      id="i16-1"
      number="16.4"
      kind="Interactive"
      title="Cascading-failure lab: how much does keeping errant actions in the history cost?"
      note="Each line is the probability that the agent is in the clean state after k steps. The two harnesses share the slip rate p and differ only in how often an error is repaired. The dotted lines are the long-run values."
    >
      <ControlGrid max={2}>
        <SliderField label="Slip probability p (clean to dirty)" value={p} min={0} max={0.5} step={0.01} format={(v) => f(v, 2)} onChange={setP} />
        <SliderField label="Recovery r_K (harness K keeps errant actions)" value={rK} min={0} max={1} step={0.01} format={(v) => f(v, 2)} onChange={setRK} />
        <SliderField label="Recovery r_P (harness P prunes them)" value={rP} min={0} max={1} step={0.01} format={(v) => f(v, 2)} onChange={setRP} />
        <SliderField label="Steps n" unit="steps" value={n} min={1} max={40} step={1} format={(v) => String(Math.round(v))} onChange={setN} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[0, 40]}
          y={[0, 1]}
          xTicks={(w) => (w < 430 ? [0, 10, 20, 30, 40] : [0, 5, 10, 15, 20, 25, 30, 35, 40])}
          yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
          yFormat={(v) => f(v, 1)}
          xLabel="steps k"
          yLabel="clean probability c_k"
          height={(w) => Math.round(Math.min(360, Math.max(260, w * 0.62)))}
          label={`Probability of being clean after k steps for two harnesses. At step ${n}: harness K ${f(K.cn, 4)}, harness P ${f(P.cn, 4)}. Long-run values: K ${f(K.s, 4)}, P ${f(P.s, 4)}.`}
        >
          {(c: ChartCtx) => (
            <g>
              <HRule c={c} y={K.s} series="lib-c1" dashed={false} dotted />
              <HRule c={c} y={P.s} series="lib-c2" dashed={false} dotted />
              <VRule c={c} x={n} series="muted" />
              <Trace pts={curveK} c={c} series="lib-c1" width={2.5} />
              <Trace pts={curveP} c={c} series="lib-c2" width={2.5} />
              <circle cx={c.sx(n)} cy={c.sy(K.cn)} r={5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
              <circle cx={c.sx(n)} cy={c.sy(P.cn)} r={5} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'K: keeps errant actions (dotted: its long-run value s)' },
          { series: 'lib-c2', text: 'P: prunes errant actions (dotted: its long-run value s)' },
        ]}
      />
      {notes.map((t) => (
        <StatusLine key={t}>{t}</StatusLine>
      ))}
      <div className="mt-4">
        <StatGrid cols={2}>
          <Stat label={`c_n for K (n = ${n})`} value={f(K.cn, 4)} />
          <Stat label={`c_n for P (n = ${n})`} value={f(P.cn, 4)} />
          <Stat label="Stationary s, K" value={f(K.s, 4)} />
          <Stat label="Stationary s, P" value={f(P.s, 4)} />
          <Stat label="Lambda = 1 − p − r, K" value={f(K.lambda, 4)} />
          <Stat label="Lambda = 1 − p − r, P" value={f(P.lambda, 4)} />
          <Stat label="Gap c_n(P) − c_n(K)" value={f(gap, 4)} emphasis />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i16-2 ───────────────────────── */

const dollars = (v: number | null, digits: number): string => (v === null ? '—' : `$${f(v, digits)}`)

function I162() {
  const [cap, setCap] = useState<number>(CAP_DEFAULT)
  const [cost, setCost] = useState(COST_DEFAULT)
  const reset = () => {
    setCap(CAP_DEFAULT)
    setCost(COST_DEFAULT)
  }
  const rows = useMemo(() => allCapRows(cost), [cost])
  const sel = capRow(cap, cost)
  const best = bestCap()
  const free = cost <= 0
  const maxPer = Math.max(0, ...rows.map((r) => r.perResolved ?? 0))
  const rightMax = Math.max(4, Math.ceil(maxPer))
  const rStep = Math.ceil(rightMax / 4)
  const rTicks = Array.from({ length: Math.floor(rightMax / rStep) + 1 }, (_, i) => i * rStep)
  const toLeft = (v: number) => (v / rightMax) * 100
  const linePts: [number, number][] = rows.flatMap((r, i) => (r.perResolved === null ? [] : [[i, toLeft(r.perResolved)] as [number, number]]))
  const bestIdx = CAPS.indexOf(best as (typeof CAPS)[number])
  return (
    <Fig
      id="i16-2"
      number="16.3"
      kind="Interactive"
      title="Step-budget lab: the same agent, six caps."
      note="Bars show the share of the 100 tasks resolved within the cap; the line shows dollars per resolved task. The task distribution is invented for illustration."
    >
      <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
        <div>
          <p className="mb-1 text-sm text-ink">Step cap</p>
          <Toggle label="Step cap" value={String(cap)} onChange={(v) => setCap(Number(v))} options={CAPS.map((c) => ({ value: String(c), label: String(c) }))} />
        </div>
      </div>
      <div className="mt-4">
        <ControlGrid max={1}>
          <SliderField label="Cost per step" unit="dollars" value={cost} min={0} max={0.2} step={0.01} format={(v) => f(v, 2)} onChange={setCost} />
        </ControlGrid>
      </div>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[-0.5, 5.5]}
          y={[0, 100]}
          xTicks={[0, 1, 2, 3, 4, 5]}
          yTicks={[0, 25, 50, 75, 100]}
          xFormat={(v) => String(CAPS[Math.round(v)] ?? '')}
          yFormat={(v) => `${v}%`}
          xLabel="step cap (six options, equally spaced)"
          padRight={46}
          height={(w) => Math.round(Math.min(360, Math.max(260, w * 0.62)))}
          label={`Share of 100 tasks resolved within each cap: ${rows.map((r) => `${r.cap} steps ${Math.round(r.rate * 100)} percent`).join(', ')}. ${free ? 'Cost per step is 0, so there is no cost line.' : `Cost per resolved task: ${rows.map((r) => `${r.cap} steps ${dollars(r.perResolved, 3)}`).join(', ')}; lowest at ${best} steps.`} Selected cap ${cap}.`}
        >
          {(c: ChartCtx) => (
            <g>
              {rows.map((r, i) => {
                const on = r.cap === cap
                const x0 = c.sx(i - 0.3)
                const x1 = c.sx(i + 0.3)
                return (
                  <g key={r.cap}>
                    <rect x={x0} y={c.sy(r.rate * 100)} width={x1 - x0} height={c.sy(0) - c.sy(r.rate * 100)} style={{ fill: 'var(--lib-c1)', fillOpacity: on ? 0.5 : 0.18, stroke: 'var(--lib-c1)' }} strokeWidth={on ? 3 : 1.25} />
                    <text x={(x0 + x1) / 2} y={c.sy(r.rate * 100) - 4} textAnchor="middle" fontSize={11} fontWeight={on ? 700 : 400} className="fill-ink">
                      {Math.round(r.rate * 100)}%
                    </text>
                  </g>
                )
              })}
              {!free ? (
                <g>
                  <Trace pts={linePts} c={c} series="lib-c2" width={2.5} />
                  {linePts.map(([i, y]) => (
                    <circle key={i} cx={c.sx(i)} cy={c.sy(y)} r={rows[i].cap === cap ? 5.5 : 3.5} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
                  ))}
                  <circle cx={c.sx(bestIdx)} cy={c.sy(toLeft(rows[bestIdx].perResolved ?? 0))} r={9} fill="none" style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2.5} />
                </g>
              ) : null}
              {rTicks.map((t) => (
                <text key={t} x={c.box.r + 6} y={c.sy(toLeft(t)) + 4} fontSize={11} style={{ fill: 'var(--lib-c2)' }}>
                  {`$${t}`}
                </text>
              ))}
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'resolved rate, left axis (selected cap is darker)' },
          { series: 'lib-c2', text: `cost per resolved task, right axis in dollars (0 to ${rightMax})` },
          { series: 'lib-c3', text: 'ring: lowest cost per resolved task' },
        ]}
      />
      {free ? <StatusLine tone="warn">Cost per step is 0: every cap costs nothing; there is no minimum.</StatusLine> : null}
      <div className="mt-4">
        <StatGrid cols={2}>
          <Stat label={`Resolved within ${cap} steps`} value={`${sel.resolved} tasks (${Math.round(sel.rate * 100)}%)`} />
          <Stat label="Total steps" value={thousands(sel.steps)} />
          <Stat label="Total cost" value={free ? '$0.000' : dollars(sel.cost, 2)} />
          <Stat label="Cost per resolved task" value={free ? '$0.000' : dollars(sel.perResolved, 3)} emphasis />
          <Stat label="Cap with the lowest cost per resolved task" value={free ? 'none (cost per step is 0)' : String(best)} sub={free ? undefined : 'does not depend on the cost per step'} />
        </StatGrid>
      </div>
      <Reading items={['Tasks never resolved: 23 of 100. Steps = sum over resolved tasks of the steps they needed, plus the cap for every task not resolved within it.']} />
    </Fig>
  )
}

export function Ch16Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f16-1':
      return <F161 />
    case 'f16-2':
      return <F162 />
    case 'i16-2':
      return <I162 />
    case 'i16-1':
      return <I161 />
    case 'f16-3':
      return <F163 />
    default:
      return null
  }
}
