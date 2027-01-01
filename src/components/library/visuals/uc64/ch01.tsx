import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow } from '@/components/library/viz-kit'
import { InlineMath } from '@/components/portable-text/math'
import { Area, ChartMarker, ClipBox, DArrow, DBox, DText, Fig, HBracket, HRule, HatchDef, Key, Lbl, PanelGrid, Panel, Reading, StaticFrame, Trace, Chip, f, roleColour, thousands } from './shared'
import { Bi, wrap } from './parts'
import {
  MILESTONES,
  TL_END,
  TL_SPLIT,
  TL_START,
  fmtSuccess,
  independentTokens,
  requiredP,
  revealed,
  runSuccess,
  simulateLoop,
  stepSuccess,
  timelineX,
  totalTokens,
  type EventKind,
  type LoopStatus,
} from './math-ch01'

/* ───────────────────────── f1-1 ───────────────────────── */

function F11() {
  return (
    <Fig
      id="f1-1"
      number="1.2"
      title="The five parts of an agent and the two arrows that connect it to its environment."
      evidence={['SYNTHESIS']}
      note="Boxes are the five components; the thick arrows are the two directions of information between agent and environment. Memory is usually implemented as text placed back into the model's input, so the boxes separate engineering questions, not program modules."
    >
      <StaticFrame w={280} h={452} maxWidth={420} label="Agent components. An LLM core is joined by thin two-way arrows to Planning and reasoning, Memory and Tools. A thick arrow labelled observe runs from the Environment to the LLM core; a thick arrow labelled act runs from Tools to the Environment. A bracket over Memory marks the history h_t.">
        <HBracket x1={145} x2={270} y={22} series="muted" />
        <DText x={207} y={11} lines={['history h_t']} role="muted" halo={false} />
        <DBox x={10} y={30} w={125} h={46} lines={['Planning and', 'reasoning']} role="c2" />
        <DBox x={145} y={30} w={125} h={46} lines={['Memory']} role="c3" />
        <DBox x={55} y={130} w={170} h={56} lines={['LLM core']} role="c1" bold />
        <DBox x={10} y={240} w={210} h={78} lines={['Tools', 'Retrieval, calculator, code,', 'search, file operations,', 'read/write memory']} role="c4" titleLines={1} />
        <DBox x={10} y={374} w={260} h={70} lines={['Environment', 'Desktop OS, web browser,', 'mobile apps, games, databases']} role="muted" titleLines={1} />
        <Bi a={[75, 76]} b={[100, 130]} />
        <Bi a={[207, 76]} b={[180, 130]} />
        <Bi a={[115, 240]} b={[140, 186]} />
        <DArrow pts={[[50, 318], [50, 374]]} role="ink" width={3.5} head={12} />
        <DText x={60} y={346} lines={['act (tool call,', 'interaction, response', 'to user)']} anchor="start" lh={14} />
        <DArrow pts={[[250, 374], [250, 158], [225, 158]]} role="ink" width={3.5} head={12} />
        <DText x={250} y={290} lines={['observe']} />
      </StaticFrame>
      <Reading
        items={[
          <>
            <b>observe</b>: the environment returns an observation <InlineMath latex="o_t" /> to the model.
          </>,
          <>
            <b>act</b>: a tool call, an interaction or a response to the user goes to the environment.
          </>,
          <>
            The bracket over Memory marks the history <InlineMath latex="h_t = (u, a_1, o_1, \ldots, a_t, o_t)" />. Thin two-way arrows join the LLM core to Planning and reasoning, Memory and Tools.
          </>,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f1-2 ───────────────────────── */

const ERA_NAMES = ['Before 1990', '1990s', 'Reinforcement-learning era', 'LLM era']
const ERA_BANDS: [number, number][] = [
  [1970, 1990],
  [1990, 1997.5],
  [1997.5, 2020],
  [2020, 2024],
]

function F12() {
  const W = 280
  const AX = 58
  const top = 14
  const Y = (year: number) => top + timelineX(year) * 0.62 + (year > TL_SPLIT ? 0 : 0)
  // Labels: wrapped, then stacked so they never overlap (a leader joins each label to its marker).
  const labels = useMemo(() => {
    let prevBottom = -Infinity
    return MILESTONES.map((m) => {
      const lines = wrap(`${m.year} ${m.label}`, 24)
      const h = lines.length * 15
      const my = Y(m.year)
      const cy = Math.max(my, prevBottom + h / 2 + 5)
      prevBottom = cy + h / 2
      return { m, lines, my, cy }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const H = Math.max(Y(TL_END), labels[labels.length - 1].cy + 40) + 10
  const ticks = [...Array(11).keys()].map((i) => TL_START + i * 5).concat([2021, 2022, 2023, 2024])
  return (
    <Fig
      id="f1-2"
      number="1.1"
      title="Milestones in the history of agents, from 1973 to 2023."
      evidence={['SYNTHESIS']}
      note="Each marker is a milestone named in Lecture 1; colour shows the era. The 2020 to 2024 stretch of the axis is magnified so the clustered 2022 and 2023 events can be read."
    >
      <StaticFrame w={W} h={H} maxWidth={420} label="Vertical timeline from 1970 at the top to 2024 at the bottom with ticks every five years. Ten milestones: 1973 ACTOR formalism, 1980 Contract Net Protocol, 1986 Society of Mind, 1994 Designing Autonomous Agents, 1995 Wooldridge and Jennings and Russell and Norvig, 1998 the agent-environment loop, 2015 DQN on Atari, 2020 GPT-3, 2022 MRKL, ReAct and ChatGPT, 2023 GPT-4, BabyAGI and AutoGPT. The axis from 2020 to 2024 is stretched.">
        {ERA_BANDS.map(([a, b], i) => (
          <rect key={i} x={2} y={Y(a)} width={W - 4} height={Y(b) - Y(a)} style={{ fill: roleColour((['c1', 'c2', 'c3', 'c4'] as const)[i]), fillOpacity: 0.09 }} />
        ))}
        <line x1={AX} x2={AX} y1={Y(TL_START)} y2={Y(TL_END)} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} />
        {ticks.map((t) => (
          <g key={t}>
            <line x1={AX - 4} x2={AX} y1={Y(t)} y2={Y(t)} style={{ stroke: 'var(--color-ink-muted)' }} />
            <text x={AX - 7} y={Y(t) + 4} textAnchor="end" fontSize={12} style={{ fill: 'var(--color-ink-muted)' }}>
              {t}
            </text>
          </g>
        ))}
        <DText x={W - 6} y={Y(2020) + 14} lines={['stretched axis']} anchor="end" role="muted" halo={false} />
        {labels.map(({ m, lines, my, cy }) => (
          <g key={m.year + m.label}>
            <polyline points={`${AX},${my} ${AX + 14},${my} ${AX + 26},${cy}`} fill="none" style={{ stroke: roleColour((['c1', 'c2', 'c3', 'c4'] as const)[m.era - 1]) }} strokeWidth={1.2} />
            <circle cx={AX} cy={my} r={5} style={{ fill: roleColour((['c1', 'c2', 'c3', 'c4'] as const)[m.era - 1]), stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            <DText x={AX + 30} y={cy} lines={lines} anchor="start" />
          </g>
        ))}
      </StaticFrame>
      <Key
        items={ERA_NAMES.map((t, i) => ({ series: (['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const)[i], text: t }))}
      />
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

const KIND_COLOUR: Record<EventKind, string> = {
  user: 'var(--lib-c1)',
  assistant: 'var(--lib-c2)',
  tool_call: 'var(--lib-c3)',
  tool_result: 'var(--lib-c3)',
  error: 'var(--lib-c4)',
  stop: 'var(--color-ink-muted)',
}

const STATUS_TEXT: Record<LoopStatus, string> = {
  done: 'done',
  max_turns: 'max_turns',
  token_budget: 'token_budget',
  malformed: 'malformed',
}

function I11() {
  const [maxTurns, setMaxTurns] = useState(10)
  const [budget, setBudget] = useState(2000)
  const [bad, setBad] = useState(0)
  const [shown, setShown] = useState(0)
  const run = useMemo(() => simulateLoop(maxTurns, budget, bad), [maxTurns, budget, bad])
  const view = revealed(run, shown)
  const status = view.finished ? STATUS_TEXT[run.status] : 'running'
  const change = <T,>(set: (v: T) => void) => (v: T) => {
    set(v)
    setShown(0)
  }
  const reset = () => {
    setMaxTurns(10)
    setBudget(2000)
    setBad(0)
    setShown(0)
  }
  const cum: number[] = []
  view.calls.reduce((s, c) => {
    const t = s + c.input + c.reply
    cum.push(t)
    return t
  }, 0)
  const yMax = Math.max(budget, ...cum, 450) * 1.08
  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((q) => Math.round((yMax * q) / 100) * 100)
  const SLOTS = 5
  return (
    <Fig
      id="i1-1"
      number="1.3"
      kind="Interactive"
      title="Step through the agent loop and watch which stopping rule fires."
      note="Each bar is one model call; input grows because every call re-reads the history. Limits are checked before a call is made, never after."
    >
      <ControlGrid>
        <SliderField label="Max turns" value={maxTurns} min={1} max={10} step={1} unit="calls" format={(v) => `${v} calls`} onChange={change(setMaxTurns)} />
        <SliderField label="Token budget" value={budget} min={100} max={2000} step={10} unit="tokens" format={(v) => `${v} tokens`} onChange={change(setBudget)} />
        <SliderField label="Malformed replies injected before the scripted run" value={bad} min={0} max={3} step={1} format={(v) => String(v)} onChange={change(setBad)} />
      </ControlGrid>
      <ButtonRow label="Run controls">
        <ActionButton onClick={() => setShown((s) => Math.min(run.events.length, s + 1))} disabled={view.finished}>
          Step
        </ActionButton>
        <ActionButton onClick={() => setShown(run.events.length)} disabled={view.finished}>
          Run to end
        </ActionButton>
        <ResetButton onClick={reset} />
        <Chip tone={status === 'done' ? 'ok' : status === 'running' ? 'muted' : 'warn'}>status: {status}</Chip>
      </ButtonRow>
      <div className="@container mt-5">
        <div className="grid grid-cols-1 gap-6 @min-[40rem]:grid-cols-2">
          <div className="min-w-0">
            <p className="label-mono mb-2 text-ink-muted">Transcript</p>
            {shown === 0 ? (
              <p className="text-sm text-ink-muted">
                Press Step or Run to end. Limits for this run: at most {maxTurns} {maxTurns === 1 ? 'call' : 'calls'}, {thousands(budget)} tokens;{' '}
                {bad === 0 ? 'no malformed replies injected.' : `${bad} malformed ${bad === 1 ? 'reply' : 'replies'} injected first.`}
              </p>
            ) : (
              <ol className="space-y-1 text-sm leading-snug">
                {run.events.slice(0, shown).map((e, i) => (
                  <li key={i} className="border-l-4 py-0.5 pl-2 text-ink" style={{ borderColor: KIND_COLOUR[e.kind] }}>
                    <span className="font-mono text-xs text-ink-muted">{e.kind}</span> {e.text}
                    {e.tokens ? <span className="text-ink-muted"> ({e.tokens} tokens)</span> : null}
                  </li>
                ))}
              </ol>
            )}
          </div>
          <div className="min-w-0">
            <p className="label-mono mb-2 text-ink-muted">Tokens per model call</p>
            <ChartPlot
              x={[0.4, SLOTS + 0.6]}
              y={[0, yMax]}
              xTicks={[1, 2, 3, 4, 5]}
              yTicks={yTicks}
              xLabel="Model call"
              yLabel="Tokens"
              yFormat={(v) => thousands(v)}
              label={`Bars for the ${view.calls.length} model calls made so far: input tokens solid, reply tokens hatched, with a dashed line at the token budget of ${budget}.`}
              height={(w) => Math.round(Math.min(300, Math.max(220, w * 0.7)))}
            >
              {(c: ChartCtx) => (
                <g>
                  <HatchDef id="uc64-i11-hatch" series="lib-c2" />
                  {view.calls.map((k) => {
                    const x0 = c.sx(k.call - 0.32)
                    const w = c.sx(k.call + 0.32) - x0
                    return (
                      <g key={k.call}>
                        <rect x={x0} y={c.sy(k.input)} width={w} height={c.sy(0) - c.sy(k.input)} style={{ fill: 'var(--lib-c1)', stroke: 'var(--lib-c1)' }} fillOpacity={0.85} />
                        <rect x={x0} y={c.sy(k.input + k.reply)} width={w} height={c.sy(k.input) - c.sy(k.input + k.reply)} fill="url(#uc64-i11-hatch)" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={1.25} />
                      </g>
                    )
                  })}
                  <HRule c={c} y={budget} series="lib-c4" />
                  <Lbl c={c} at={[SLOTS + 0.55, budget]} dx={-4} dy={-6} anchor="end" series="lib-c4" bold>
                    budget
                  </Lbl>
                  {cum.map((t, i) => (
                    <ChartMarker key={i} c={c} at={[i + 1, t]} shape="diamond" series="lib-c3" size={5} />
                  ))}
                </g>
              )}
            </ChartPlot>
            <Key
              items={[
                { series: 'lib-c1', text: 'Input tokens' },
                { series: 'lib-c2', text: 'Reply tokens (hatched)' },
                { series: 'lib-c3', text: 'Tokens used so far' },
                { series: 'lib-c4', text: 'Token budget' },
              ]}
            />
          </div>
        </div>
      </div>
      <StatGrid cols={3}>
        <Stat label="Calls made" value={String(view.calls.length)} />
        <Stat label="Tokens used" value={thousands(view.tokens)} sub="sum over calls of input + reply" />
        <Stat label="Status" value={status} emphasis />
      </StatGrid>
      {view.finished && run.both ? <p className="mt-3 text-sm text-ink">Both limits reached: max_turns reported first (the order is a design choice).</p> : null}
      {view.finished && (run.status === 'max_turns' || run.status === 'token_budget') ? (
        <p className="mt-2 text-sm text-ink-muted">The limit was checked before the next call, so that call was never made, even though its reply might have been the final answer.</p>
      ) : null}
      {view.finished && run.status === 'malformed' ? <p className="mt-2 text-sm text-ink-muted">Three consecutive malformed replies stop the run.</p> : null}
    </Fig>
  )
}

/* ───────────────────────── f1-3 ───────────────────────── */

const NS = [...Array(20).keys()].map((i) => i + 1)

function F13() {
  const curve: [number, number][] = NS.map((n) => [n, totalTokens(n)])
  const line: [number, number][] = NS.map((n) => [n, independentTokens(n)])
  const band = [...line, ...[...curve].reverse()]
  return (
    <Fig
      id="f1-3"
      number="1.4"
      title="Total tokens of an n-call run grow quadratically because every call re-reads the history."
      note="The straight line is the cost if each call only paid for its own input and reply; the curve adds the cost of re-reading everything from earlier steps. The gap widens quadratically."
    >
      <ChartPlot
        x={[0, 20]}
        y={[0, 25000]}
        xTicks={(w) => (w < 360 ? [0, 5, 10, 15, 20] : [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20])}
        yTicks={[0, 5000, 10000, 15000, 20000, 25000]}
        yFormat={(v) => thousands(v)}
        xLabel="Number of calls n"
        yLabel="Total tokens"
        label="Total tokens against the number of calls n from 1 to 20. The curve T_n = 345 n + 85 n (n - 1) / 2 reaches 7275 at n = 10 and 23050 at n = 20. The straight line 345 n reaches 3450 and 6900. The shaded band between them is the cost of re-reading."
      >
        {(c: ChartCtx) => (
          <g>
            <Area pts={band} c={c} series="lib-c4" opacity={0.18} />
            <Trace pts={line} c={c} series="lib-c2" width={2.5} />
            <Trace pts={curve} c={c} series="lib-c1" width={2.5} />
            {curve.map(([n, t]) => (
              <circle key={n} cx={c.sx(n)} cy={c.sy(t)} r={2.5} style={{ fill: 'var(--lib-c1)' }} />
            ))}
            {[10, 20].map((n) => (
              <g key={n}>
                <ChartMarker c={c} at={[n, totalTokens(n)]} series="lib-c1" size={5} />
                <ChartMarker c={c} at={[n, independentTokens(n)]} series="lib-c2" size={5} />
                <Lbl c={c} at={[n, totalTokens(n)]} dx={-9} dy={-6} anchor="end" series="lib-c1" bold>
                  {`n = ${n}: ${thousands(totalTokens(n))}`}
                </Lbl>
                <Lbl c={c} at={[n, independentTokens(n)]} dx={-2} dy={20} anchor={n === 20 ? 'end' : 'middle'} series="lib-c2" bold>
                  {thousands(independentTokens(n))}
                </Lbl>
              </g>
            ))}
            <Lbl c={c} at={[14.5, 9600]} anchor="middle" bold>
              re-reading
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'T_n = 345 n + 85 n (n − 1) / 2' },
          { series: 'lib-c2', text: '345 n (independent calls)' },
          { series: 'lib-c4', text: 're-reading (shaded)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i1-2 ───────────────────────── */

const NS100 = [...Array(100).keys()].map((i) => i + 1)

function I12() {
  const [p, setP] = useState(0.95)
  const [n, setN] = useState(10)
  const [k, setK] = useState(0)
  const [corr, setCorr] = useState('off')
  const [scale, setScale] = useState('linear')
  const correlated = corr === 'on'
  const q = stepSuccess(p, k, correlated)
  const S = runSuccess(p, n, k, correlated)
  const log = scale === 'log'
  const yOf = (s: number, lg = log) => (lg ? Math.log10(Math.max(s, 1e-12)) : s)
  const cur = useMemo(() => NS100.map((m) => [m, yOf(runSuccess(p, m, k, correlated), log)] as [number, number]), [p, k, correlated, log]) // eslint-disable-line react-hooks/exhaustive-deps
  const none = useMemo(() => NS100.map((m) => [m, yOf(runSuccess(p, m, 0, false), log)] as [number, number]), [p, log]) // eslint-disable-line react-hooks/exhaustive-deps
  const reset = () => {
    setP(0.95)
    setN(10)
    setK(0)
    setCorr('off')
    setScale('linear')
  }
  return (
    <Fig
      id="i1-2"
      number="1.5"
      kind="Interactive"
      title="How per-step reliability, number of steps and retries set the success of a whole run."
      note="Each step must succeed for the run to succeed; the curve shows the product of the per-step probabilities. The comparison series shows what retries would buy under independence."
    >
      <ControlGrid>
        <SliderField label="Per-step success p" value={p} min={0.5} max={0.999} step={0.001} format={(v) => v.toFixed(3)} onChange={setP} />
        <SliderField label="Steps n" value={n} min={1} max={100} step={1} format={(v) => String(v)} onChange={setN} />
        <SliderField label="Retries per step k" value={k} min={0} max={5} step={1} format={(v) => String(v)} onChange={setK} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Toggle label="Failures repeat exactly on retry (correlated)" value={corr} onChange={setCorr} options={[{ value: 'off', label: 'Correlated: off' }, { value: 'on', label: 'Correlated: on' }]} />
        <Toggle label="Vertical axis" value={scale} onChange={setScale} options={[{ value: 'linear', label: 'Linear' }, { value: 'log', label: 'Log' }]} />
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[1, 100]}
          y={log ? [-4, 0] : [0, 1]}
          xTicks={(w) => (w < 360 ? [1, 25, 50, 75, 100] : [1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100])}
          yTicks={log ? [-4, -3, -2, -1, 0] : [0, 0.25, 0.5, 0.75, 1]}
          yFormat={(v) => (log ? String(10 ** v) : v.toFixed(2))}
          xLabel="Steps n"
          yLabel={log ? 'Overall success S (log scale)' : 'Overall success S'}
          label={`Overall success S against the number of steps n from 1 to 100 for per-step success ${p.toFixed(3)} with ${k} retries${correlated ? ' (correlated failures)' : ''}, compared with no retries. At n = ${n} the success is ${fmtSuccess(S)}.`}
        >
          {(c: ChartCtx) => (
            <g>
              <ClipBox c={c}>
                <Trace pts={none} c={c} series="lib-c2" width={2.25} dashed />
                <Trace pts={cur} c={c} series="lib-c1" width={2.75} />
              </ClipBox>
              <ChartMarker c={c} at={[n, yOf(S)]} series="lib-c1" size={6} />
            </g>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c1', text: 'Current settings' },
            { series: 'lib-c2', text: 'Same p, no retries (dashed)' },
          ]}
        />
        {log ? <p className="mt-1 text-sm text-ink-muted">The log axis stops at 0.0001; curves below that leave the chart at the bottom edge.</p> : null}
      </div>
      <StatGrid cols={3}>
        <Stat label="Per-step success q" value={f(q, 4)} />
        <Stat label="Overall success S = q^n" value={fmtSuccess(S)} emphasis />
        <Stat label="p needed for 90% overall, no retries" value={f(requiredP(n), 5)} sub={`0.9^(1/${n})`} />
      </StatGrid>
      {k > 0 && correlated ? <p className="mt-3 text-sm text-ink">Retries do not help when failures repeat.</p> : null}
    </Fig>
  )
}

/* ───────────────────────── f1-4 ───────────────────────── */

function F14() {
  return (
    <Fig
      id="f1-4"
      number="1.6"
      title="A workflow fixes the steps in code; an agent lets the model decide them."
      evidence={['SYNTHESIS']}
      note="Boxes are components; arrows are control flow. In the left panel the arrows are written in advance; in the right panel the model chooses the next arrow at every step."
    >
      <PanelGrid>
        <Panel title="Workflow: code sets the order">
          <StaticFrame w={280} h={310} maxWidth={340} label="Workflow. Four boxes in a column joined by solid arrows pointing down: Retrieve, LLM classify, Filter (code), LLM summarise. Three fixed steps of model or code, order set by code.">
            <DBox x={50} y={8} w={180} h={36} lines={['Retrieve']} role="c3" />
            <DBox x={50} y={74} w={180} h={36} lines={['LLM: classify']} role="c1" />
            <DBox x={50} y={140} w={180} h={36} lines={['Filter (code)']} role="c3" />
            <DBox x={50} y={206} w={180} h={36} lines={['LLM: summarise']} role="c1" />
            {[44, 110, 176].map((y) => (
              <DArrow key={y} pts={[[140, y], [140, y + 30]]} role="ink" width={2} />
            ))}
            <DText x={140} y={277} lines={['3 fixed steps of model/code,', 'order set by code']} />
          </StaticFrame>
        </Panel>
        <Panel title="Agent: the model chooses">
          <StaticFrame w={280} h={310} maxWidth={340} label="Agent. A central LLM decides box has solid two-way arrows to three tool boxes, Search, Read file and Run code, and a dashed arrow to the terminal box Final answer. The number of steps N is random.">
            <DBox x={10} y={8} w={100} h={34} lines={['Search']} role="c3" />
            <DBox x={170} y={8} w={100} h={34} lines={['Read file']} role="c3" />
            <DBox x={90} y={196} w={100} h={34} lines={['Run code']} role="c3" />
            <DBox x={80} y={100} w={120} h={46} lines={['LLM decides']} role="c1" bold />
            <DBox x={170} y={262} w={100} h={34} lines={['Final answer']} role="c2" />
            <Bi a={[100, 100]} b={[65, 42]} />
            <Bi a={[180, 100]} b={[215, 42]} />
            <Bi a={[140, 146]} b={[140, 196]} />
            <DArrow pts={[[185, 146], [226, 262]]} role="ink" width={1.8} dashed />
            <DText x={10} y={268} lines={['number of steps', 'N is random']} anchor="start" />
          </StaticFrame>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'LLM step' },
          { series: 'lib-c3', text: 'Tool or code step' },
          { series: 'lib-c2', text: 'Final answer' },
        ]}
      />
      <p className="mt-2 text-sm text-ink-muted">Solid arrows are fixed by code; the dashed arrow is chosen by the model.</p>
    </Fig>
  )
}

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11 />
    case 'f1-2':
      return <F12 />
    case 'i1-1':
      return <I11 />
    case 'f1-3':
      return <F13 />
    case 'i1-2':
      return <I12 />
    case 'f1-4':
      return <F14 />
    default:
      return null
  }
}
