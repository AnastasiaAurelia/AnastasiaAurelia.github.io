import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, type ChartCtx } from '@/components/library/prob-kit'
import { ClipBox, DArrow, DBox, DText, Fig, Key, Lbl, Panel, PanelGrid, Reading, StaticFrame, Trace, VRule, f, roleColour, thousands, Note, type Role } from './shared'
import { Frame, wrap } from './parts'
import { YBracket } from '../uc17/shared'
import {
  DETECTOR_STOP,
  LOOP_START,
  SPANS,
  STEP_CAP,
  cappedActivitySuccess,
  cappedAtMost,
  cappedCompletion,
  cappedExact,
  floodPolicies,
  inputTokens,
  restartExecutions,
  restartSuccess,
  retryExecutions,
  traceSummary,
} from './math-ch05'

/* ───────────────────────── f5-1 ───────────────────────── */

function F51() {
  const LH = 15
  const BX = 40
  const BW = 236
  const spec: { role: Role; title: string; sub: string; tag?: string }[] = [
    { role: 'c1', title: 'Model', sub: 'small part of a larger system; example: one API call' },
    { role: 'c2', title: 'Workflow / compound AI system', sub: 'logic and orchestration live in the program; example: DSPy program, LangGraph graph', tag: 'Part 1: frameworks (DSPy, LangGraph)' },
    { role: 'c3', title: 'Agent', sub: 'control flow is the role of the model; example: ReAct loop, create_agent', tag: 'Part 2: harnesses' },
  ]
  let y = 6
  const boxes = spec.map((s) => {
    const lines = [...wrap(s.title, 30), ...wrap(s.sub, 34)]
    const top = y + (s.tag ? 22 : 0)
    const h = lines.length * LH + 14
    y = top + h + 14
    return { ...s, lines, top, h, titleLines: wrap(s.title, 30).length }
  })
  const spectrumEnd = boxes[2].top + boxes[2].h
  const barTop = spectrumEnd + 34
  const bars = [
    { role: 'c4' as Role, op: 0.22, lines: wrap('Reliability: durable execution (Temporal)', 40) },
    { role: 'c4' as Role, op: 0.1, lines: wrap('Observability: traces and logs (MLflow, LangSmith, Langfuse)', 40) },
  ]
  let by = barTop
  const placedBars = bars.map((b) => {
    const h = b.lines.length * LH + 12
    const t = by
    by += h + 8
    return { ...b, top: t, h }
  })
  const pillars = [
    { role: 'c1' as Role, lines: wrap('Data: training data, rollouts, demonstrations, human feedback', 38) },
    { role: 'c2' as Role, lines: wrap('System or model: LM, compound system, agentic system', 38) },
    { role: 'c3' as Role, lines: wrap('Evaluation plus metric: pass rate, exact match, LLM judge, cost/latency', 38) },
  ]
  const pTop = by + 26
  let py = pTop
  const placedPillars = pillars.map((p) => {
    const h = p.lines.length * LH + 16
    const t = py
    py += h + 8
    return { ...p, top: t, h }
  })
  const H = py
  return (
    <Fig
      id="f5-1"
      number="5.1"
      title="The agency spectrum from model to workflow to agent, with the three pillars underneath and reliability and observability spanning the whole line."
      evidence={['SYNTHESIS']}
      note="Left to right the model controls more of the flow. The two bars apply at every point on the line; the three boxes at the bottom are the pillars of any AI system."
    >
      <StaticFrame
        w={280}
        h={H}
        maxWidth={440}
        label="The spectrum of control flow, agency, reads downward in this layout from Model, to Workflow or compound AI system (Part 1, frameworks: DSPy, LangGraph), to Agent (Part 2, harnesses). Below it two bars that apply at every point, Part 3: Reliability, durable execution with Temporal, and Observability, traces and logs with MLflow, LangSmith and Langfuse. At the bottom three pillars of any AI system: Data, System or model, and Evaluation plus metric."
      >
        <DArrow pts={[[24, 6], [24, spectrumEnd]]} role="ink" width={2} head={9} />
        <text transform={`translate(14 ${(6 + spectrumEnd) / 2}) rotate(-90)`} textAnchor="middle" fontSize={12} style={{ fill: 'var(--color-ink)' }}>
          control flow (agency)
        </text>
        {boxes.map((b) => (
          <g key={b.title}>
            {b.tag ? (
              <g>
                <DText x={BX} y={b.top - 14} lines={[b.tag]} anchor="start" role={b.role} bold halo={false} />
                <path d={`M${BX},${b.top - 4}L${BX},${b.top - 8}L${BX + BW},${b.top - 8}L${BX + BW},${b.top - 4}`} fill="none" style={{ stroke: roleColour(b.role) }} strokeWidth={1.5} />
              </g>
            ) : null}
            <DBox x={BX} y={b.top} w={BW} h={b.h} lines={b.lines} role={b.role} titleLines={b.titleLines} />
          </g>
        ))}
        <DText x={4} y={barTop - 14} lines={['Part 3: applies at every point on the line']} anchor="start" role="c4" bold halo={false} />
        {placedBars.map((b, i) => (
          <g key={i}>
            <rect x={4} y={b.top} width={272} height={b.h} rx={6} style={{ fill: roleColour(b.role), fillOpacity: b.op, stroke: roleColour(b.role) }} strokeWidth={1.5} />
            <DText x={14} y={b.top + b.h / 2} lines={b.lines} anchor="start" halo={false} />
          </g>
        ))}
        <DText x={4} y={pTop - 12} lines={['The three pillars of any AI system']} anchor="start" bold halo={false} />
        {placedPillars.map((p, i) => (
          <g key={i}>
            <rect x={4} y={p.top} width={272} height={p.h} rx={4} style={{ fill: 'var(--color-ink-muted)', fillOpacity: 0.1, stroke: 'var(--color-line-strong)' }} strokeWidth={1} />
            <rect x={4} y={p.top} width={272} height={4} rx={2} style={{ fill: roleColour(p.role) }} />
            <DText x={14} y={p.top + 4 + (p.h - 4) / 2} lines={p.lines} anchor="start" halo={false} />
          </g>
        ))}
      </StaticFrame>
    </Fig>
  )
}

/* ───────────────────────── f5-2 ───────────────────────── */

function F52() {
  return (
    <Fig
      id="f5-2"
      number="5.2"
      title="One graph machinery, two uses: a workflow with a conditional retry edge, and an agent loop between a model node and a tools node."
      evidence={['SYNTHESIS']}
      note="Nodes read and write the shared state; solid edges are unconditional and dashed edges are chosen by a routing function that reads the state. The right panel is the agent loop of Chapter 1 written as a graph."
    >
      <PanelGrid>
        <Panel title="Workflow">
          <StaticFrame
            w={280}
            h={290}
            maxWidth={340}
            label="Workflow graph. Start goes to extract, extract goes to check. From check a dashed conditional edge labelled done goes to End, and a dashed conditional edge labelled retry curves back to extract. A state box beside the nodes holds the fields email, event and attempts."
          >
            <DBox x={85} y={6} w={90} h={28} lines={['Start']} role="muted" />
            <DBox x={85} y={66} w={90} h={30} lines={['extract']} role="c1" />
            <DBox x={85} y={126} w={90} h={30} lines={['check']} role="c2" />
            <DBox x={85} y={250} w={90} h={28} lines={['End']} role="muted" />
            <DArrow pts={[[130, 34], [130, 66]]} role="ink" width={1.8} head={8} />
            <DArrow pts={[[130, 96], [130, 126]]} role="ink" width={1.8} head={8} />
            <DArrow pts={[[130, 156], [130, 250]]} role="ink" width={1.8} head={8} dashed />
            <DText x={138} y={204} lines={['done']} anchor="start" />
            <DArrow pts={[[85, 141], [14, 111], [85, 81]]} role="ink" width={1.8} head={8} dashed />
            <DText x={4} y={111} lines={['retry']} anchor="start" />
            <rect x={188} y={96} width={88} height={86} rx={6} style={{ fill: roleColour('c3'), fillOpacity: 0.14, stroke: roleColour('c3') }} strokeWidth={1.5} />
            <DText x={198} y={112} lines={['state']} anchor="start" bold halo={false} />
            <DText x={198} y={146} lines={['email', 'event', 'attempts']} anchor="start" lh={15} halo={false} />
            <line x1={175} y1={81} x2={188} y2={112} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.2} strokeDasharray="2 3" />
            <line x1={175} y1={141} x2={188} y2={150} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.2} strokeDasharray="2 3" />
          </StaticFrame>
        </Panel>
        <Panel title="Agent">
          <StaticFrame
            w={280}
            h={346}
            maxWidth={340}
            label="Agent graph. Start goes to the LLM node. From the LLM a dashed edge labelled tool call requested goes to the Tools node, and a dashed edge labelled no tool call goes to End. Tools returns to the LLM. A state box at the bottom holds messages: system, user, assistant, tool, assistant and so on."
          >
            <DBox x={6} y={112} w={50} h={30} lines={['Start']} role="muted" size={12} />
            <DBox x={86} y={112} w={60} h={30} lines={['LLM']} role="c1" />
            <DBox x={206} y={30} w={60} h={30} lines={['End']} role="muted" />
            <DBox x={206} y={190} w={60} h={30} lines={['Tools']} role="c2" />
            <DArrow pts={[[56, 127], [86, 127]]} role="ink" width={1.8} head={8} />
            <DArrow pts={[[131, 112], [131, 45], [206, 45]]} role="ink" width={1.8} head={8} dashed />
            <DText x={170} y={18} lines={['no tool', 'call']} lh={14} />
            <DArrow pts={[[131, 142], [131, 205], [206, 205]]} role="ink" width={1.8} head={8} dashed />
            <DText x={168} y={232} lines={['tool call', 'requested']} lh={14} />
            <DArrow pts={[[236, 220], [236, 268], [101, 268], [101, 142]]} role="ink" width={1.8} head={8} />
            <DText x={168} y={283} lines={['tool result']} />
            <rect x={6} y={298} width={268} height={42} rx={6} style={{ fill: roleColour('c3'), fillOpacity: 0.14, stroke: roleColour('c3') }} strokeWidth={1.5} />
            <DText x={14} y={319} lines={['state: messages =', 'system, user, assistant, tool, …']} anchor="start" lh={15} halo={false} />
          </StaticFrame>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Model node' },
          { series: 'lib-c2', text: 'Tools or plain function' },
          { series: 'lib-c3', text: 'Shared state' },
        ]}
      />
      <Reading
        items={[
          'Workflow: Start → extract → check; from check, “done” goes to End and “retry” returns to extract (both dashed, chosen by a routing function that reads the state).',
          'Agent: Start → LLM; “tool call requested” → Tools → back to LLM; “no tool call” → End.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f5-3 ───────────────────────── */

const CURVE: [number, number][] = Array.from({ length: STEP_CAP + 1 }, (_, T) => [T, inputTokens(T)])

function F53() {
  const stop = inputTokens(DETECTOR_STOP)
  const end = inputTokens(STEP_CAP)
  return (
    <Fig
      id="f5-3"
      number="5.3"
      title="Cumulative input tokens of a linear-history agent, with and without a stuck detector."
      note="Each step re-sends the whole history, so total input is S0 times T plus c times T(T−1)/2. With S0 = 1000 and c = 700, stopping at step 15 costs 88,500 tokens and running to a 50-step cap costs 907,500."
    >
      <ChartPlot
        x={[0, STEP_CAP]}
        y={[0, 1000000]}
        xTicks={(w) => w < 260 ? [0, 25, 50] : Array.from({ length: w < 430 ? 6 : 11 }, (_, i) => i * (w < 430 ? 10 : 5))}
        yTicks={[0, 200000, 400000, 600000, 800000, 1000000]}
        yFormat={(v) => thousands(v)}
        xLabel="Step count T"
        yLabel="Cumulative input tokens"
        padRight={44}
        label={`Cumulative input tokens against step count T from 0 to 50. The curve is solid up to T = 15, where a filled dot marks ${thousands(stop)} tokens (the detector stops at the 4th occurrence), and dashed from 15 to 50, ending at ${thousands(end)}. Markers at T = 12, where the loop starts, and T = 15. A bracket shows ${thousands(end - stop)} tokens saved.`}
        height={(w) => Math.round(Math.min(380, Math.max(300, w * 0.7)))}
      >
        {(c: ChartCtx) => (
          <g>
            <VRule c={c} x={LOOP_START} y0={0} y1={1000000} series="muted" />
            <VRule c={c} x={DETECTOR_STOP} y0={0} y1={1000000} series="lib-c1" />
            <Lbl c={c} at={[LOOP_START, 950000]} dx={-4} anchor="end" bold>{`loop starts T = ${LOOP_START}`}</Lbl>
            <Lbl c={c} at={[DETECTOR_STOP, 870000]} dx={4} anchor="start" series="lib-c1" bold>{`stops T = ${DETECTOR_STOP}`}</Lbl>
            <ClipBox c={c}>
              <Trace pts={CURVE.slice(DETECTOR_STOP)} c={c} series="lib-c4" dashed width={2.5} />
              <Trace pts={[[DETECTOR_STOP, stop], [STEP_CAP, stop]]} c={c} series="muted" dotted width={1.5} />
              <Trace pts={CURVE.slice(0, DETECTOR_STOP + 1)} c={c} series="lib-c1" width={3} />
            </ClipBox>
            <circle cx={c.sx(DETECTOR_STOP)} cy={c.sy(stop)} r={5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            <circle cx={c.sx(STEP_CAP)} cy={c.sy(end)} r={5} style={{ fill: 'var(--lib-c4)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            <Lbl c={c} at={[DETECTOR_STOP, stop]} dx={8} dy={18}>{thousands(stop)}</Lbl>
            <Lbl c={c} at={[STEP_CAP, end]} dx={-8} dy={-8} anchor="end">{thousands(end)}</Lbl>
            <YBracket c={c} at={STEP_CAP} dx={10} y1={stop} y2={end} />
            <g transform={`translate(${c.sx(STEP_CAP) + 28} ${(c.sy(stop) + c.sy(end)) / 2}) rotate(90)`}>
              <HaloText x={0} y={0} anchor="middle" size={12} bold>{`${thousands(end - stop)} tokens saved`}</HaloText>
            </g>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Run stopped by the detector at its 4th repetition (solid)' },
          { series: 'lib-c4', text: 'Run without a detector, cap 50 steps (dashed)' },
          { series: 'lib-ink', text: 'Dotted line: tokens already spent when the detector stops' },
        ]}
      />
      <Reading items={['T = 12 (grey dashed line): the loop starts, the first repeat. T = 15: the detector stops the run at the 4th occurrence of the repeated step.']} />
    </Fig>
  )
}

/* ───────────────────────── i5-1 ───────────────────────── */

const FLOOD = { C: 600000, k: 4, B: 32000, H: 2000, Tl: 2000, L: 36 }
const fmtTok = (v: number) => (v >= 1000 ? `${+(v / 1000).toFixed(1)}k` : String(v))

function I51() {
  const [C, setC] = useState(FLOOD.C)
  const [k, setK] = useState(FLOOD.k)
  const [B, setB] = useState(FLOOD.B)
  const [H, setH] = useState(FLOOD.H)
  const [Tl, setTl] = useState(FLOOD.Tl)
  const [L, setL] = useState(FLOOD.L)
  const reset = () => {
    setC(FLOOD.C)
    setK(FLOOD.k)
    setB(FLOOD.B)
    setH(FLOOD.H)
    setTl(FLOOD.Tl)
    setL(FLOOD.L)
  }
  const r = useMemo(() => floodPolicies({ C, k, B, H, Tl, L }), [C, k, B, H, Tl, L])
  const xMax = Math.max(2 * B, r.verbatimTokens)
  const ticks = niceTicks(0, xMax, 4)
  const top = ticks[ticks.length - 1] > xMax ? ticks[ticks.length - 1] : xMax
  const over = r.verbatimTokens > B
  const pct = (v: number) => `${f(v, 2)} percent`
  const bars = [
    { name: 'verbatim', v: r.verbatimTokens, s: over ? 'lib-c4' : 'lib-c1', y: 3.4 },
    { name: r.fits ? 'head and tail (fits)' : 'head and tail', v: r.headTailTokens, s: 'lib-c2', y: 2.2 },
    { name: 'truncate and save', v: r.saveTokens, s: 'lib-c3', y: 1.0 },
  ]
  const headPct = r.fits ? 100 : (H / C) * 100
  const tailPct = r.fits ? 0 : (Tl / C) * 100
  return (
    <Fig
      id="i5-1"
      number="5.4"
      kind="Interactive"
      title="What does the model see when a command prints too much?"
      evidence={['SYNTHESIS']}
      note="Bars are the tokens each policy puts into the next model call; the red line is the context budget. Only truncate-and-save leaves the hidden middle reachable through further commands."
    >
      <ControlGrid>
        <SliderField label="Output size C" value={C} min={1000} max={2000000} step={1000} unit="chars" format={(v) => thousands(v)} onChange={setC} />
        <SliderField label="Characters per token k" value={k} min={2} max={6} step={0.5} format={(v) => v.toFixed(1)} onChange={setK} />
        <SliderField label="Context budget B" value={B} min={4000} max={200000} step={1000} unit="tokens" format={(v) => thousands(v)} onChange={setB} />
        <SliderField label="Head H" value={H} min={0} max={20000} step={500} unit="chars" format={(v) => thousands(v)} onChange={setH} />
        <SliderField label="Tail Tl" value={Tl} min={0} max={20000} step={500} unit="chars" format={(v) => thousands(v)} onChange={setTl} />
        <SliderField label="Line length L" value={L} min={10} max={200} step={5} unit="chars" format={(v) => String(v)} onChange={setL} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <ChartPlot
          x={[0, top]}
          y={[0, 4.4]}
          xTicks={(w) => (w < 430 ? ticks.filter((_, i) => i % 2 === 0) : ticks)}
          yTicks={[]}
          xFormat={fmtTok}
          xLabel="Tokens in the next model call"
          label={`Three bars of tokens put into the next model call. Verbatim ${thousands(r.verbatimTokens)}${over ? `, over the budget of ${thousands(B)} by ${thousands(r.overBy)}` : ', within budget'}. Head and tail ${thousands(r.headTailTokens)}. Truncate and save ${thousands(r.saveTokens)}. A vertical line marks the budget of ${thousands(B)} tokens.`}
          height={() => 260}
        >
          {(c: ChartCtx) => (
            <g>
              {bars.map((b) => (
                <g key={b.name}>
                  <Lbl c={c} at={[0, b.y + 0.62]} dx={2} bold>{`${b.name} · ${thousands(b.v)}`}</Lbl>
                  <rect x={c.sx(0)} y={c.sy(b.y + 0.3)} width={Math.max(2, c.sx(b.v) - c.sx(0))} height={c.sy(b.y - 0.3) - c.sy(b.y + 0.3)} style={{ fill: `var(--${b.s})`, fillOpacity: 0.8 }} />
                </g>
              ))}
              <VRule c={c} x={B} y0={0} y1={4.4} series="lib-c4" dashed={false} width={2.5} />
              <Lbl c={c} at={[B, 0.3]} dx={5} anchor="start" series="lib-c4" bold>{`budget ${fmtTok(B)}`}</Lbl>
            </g>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: over ? 'lib-c4' : 'lib-c1', text: over ? 'Verbatim (over budget)' : 'Verbatim (within budget)' },
            { series: 'lib-c2', text: 'Head and tail' },
            { series: 'lib-c3', text: 'Truncate and save (head and tail plus a 120-character note)' },
          ]}
        />
      </div>
      <div className="mt-4" aria-hidden={r.empty}>
        <p className="label-mono mb-2 text-ink-muted">The output as one strip</p>
        <div className="flex h-8 w-full overflow-hidden rounded-sm border border-line-strong" role="img" aria-label={r.fits ? 'The whole output is shown.' : `Strip of the output: the first ${thousands(H)} characters and the last ${thousands(Tl)} characters are shown, the middle is not shown.`}>
          <div style={{ width: `${headPct}%`, minWidth: r.empty || H === 0 ? 0 : 3, background: 'var(--lib-c2)' }} />
          <div className="min-w-0 flex-1" style={{ background: r.fits ? 'transparent' : 'repeating-linear-gradient(45deg, var(--lib-c4) 0 2px, transparent 2px 7px)' }} />
          <div style={{ width: `${tailPct}%`, minWidth: r.empty || r.fits || Tl === 0 ? 0 : 3, background: 'var(--lib-c2)' }} />
        </div>
        <div className="mt-1 flex justify-between text-sm text-ink-muted">
          <span>head (shown)</span>
          <span>{r.fits ? 'all shown' : 'not shown (hatched)'}</span>
          <span>tail (shown)</span>
        </div>
      </div>
      <StatGrid cols={3}>
        <Stat label="Verbatim tokens" value={r.empty ? 'No output' : thousands(r.verbatimTokens)} sub={r.empty ? undefined : over ? `over budget by ${thousands(r.overBy)} tokens` : 'within budget'} />
        <Stat label="Head and tail tokens" value={thousands(r.headTailTokens)} sub={r.headTailExceedsBudget ? 'Head and tail alone exceed the budget' : 'within budget'} />
        <Stat label="Truncate and save tokens" value={thousands(r.saveTokens)} sub="head, tail and the note; every line reachable by further commands" />
        <Stat label="Fraction seen" value={r.empty ? '—' : pct(r.fractionSeen)} sub={r.fits ? 'Output fits; no truncation' : undefined} />
        <Stat label="Lines N = C / L" value={thousands(r.lines)} sub={`${thousands(r.visibleLines)} lines visible under head-and-tail`} />
        <Stat label="P(line visible)" value={r.empty ? '—' : pct(r.pVisible)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f5-4 ───────────────────────── */

function Cylinder({ x, y, w, h, lines, role }: { x: number; y: number; w: number; h: number; lines: string[]; role: Role }) {
  const c = roleColour(role)
  const ry = 8
  return (
    <g>
      <path d={`M${x},${y + ry}v${h - 2 * ry}a${w / 2},${ry} 0 0 0 ${w},0v${-(h - 2 * ry)}`} style={{ fill: c, fillOpacity: 0.14, stroke: c }} strokeWidth={2} />
      <ellipse cx={x + w / 2} cy={y + ry} rx={w / 2} ry={ry} style={{ fill: c, fillOpacity: 0.25, stroke: c }} strokeWidth={2} />
      <DText x={x + w / 2} y={y + h / 2 + 4} lines={lines} halo={false} lh={14} />
    </g>
  )
}

function F54() {
  const groupTop = 332
  const group = (cx: number, role: Role, title: string) => (
    <g>
      <Frame x={cx - 64} y={groupTop} w={128} h={118} role={role} dashed={false} width={2} />
      <DText x={cx} y={groupTop + 14} lines={[title]} bold halo={false} size={12} />
      {[0, 1, 2].map((i) => (
        <DBox key={i} x={cx - 48} y={groupTop + 28 + i * 28} w={96} h={24} lines={['worker']} role={role} size={12} />
      ))}
    </g>
  )
  return (
    <Fig
      id="f5-4"
      number="5.5"
      title="Temporal's execution model: client, server with task queues and history, and two kinds of workers."
      evidence={['SYNTHESIS']}
      note="The client starts a workflow; the server queues tasks and records every result in the history; stateless workers pick tasks up. If a worker dies, another continues from the stored history."
    >
      <StaticFrame
        w={280}
        h={500}
        maxWidth={440}
        label="Your code, the client, starts a workflow on the Server. The Server holds a Storage cylinder with the execution history and state, and a Workflow queue and an Activity queue. A note says the recorded results are replayed after a crash. The Workflow queue sends a task to the Workflow workers, three stateless workers, which link activities together. The Activity queue sends a task to the Activity workers, three workers running activities, which are functional units that can fail. Both worker groups send back a result that is recorded in the history."
      >
        <DBox x={70} y={4} w={140} h={36} lines={['Your code', '(client)']} role="c1" />
        <DArrow pts={[[140, 40], [140, 72]]} role="ink" width={1.8} head={8} />
        <DText x={150} y={56} lines={['start workflow']} anchor="start" />
        <rect x={4} y={72} width={272} height={180} rx={8} style={{ fill: 'var(--color-ink-muted)', fillOpacity: 0.08, stroke: 'var(--color-ink-muted)' }} strokeWidth={2} />
        <DText x={14} y={88} lines={['Server']} anchor="start" bold halo={false} />
        <Cylinder x={14} y={100} w={116} h={56} lines={['Storage:', 'history, state']} role="c4" />
        <DBox x={142} y={104} w={126} h={48} lines={['replay recorded', 'results after', 'a crash']} role="c4" dashed size={12} />
        <DArrow pts={[[130, 128], [142, 128]]} role="c4" width={1.6} head={7} />
        <DBox x={14} y={190} w={116} h={40} lines={['Workflow', 'queue']} role="c2" />
        <DBox x={150} y={190} w={116} h={40} lines={['Activity', 'queue']} role="c3" />
        <DArrow pts={[[72, 190], [72, 156]]} role="c4" width={1.4} head={6} />
        <DArrow pts={[[208, 190], [208, 160], [100, 160], [100, 156]]} role="c4" width={1.4} head={6} />
        {[{ cx: 72, role: 'c2' as Role }, { cx: 208, role: 'c3' as Role }].map(({ cx, role }) => (
          <g key={cx}>
            <DArrow pts={[[cx - 26, 230], [cx - 26, groupTop]]} role={role} width={1.8} head={8} />
            <DText x={cx - 32} y={286} lines={['task']} anchor="end" />
            <DArrow pts={[[cx + 26, groupTop], [cx + 26, 252]]} role="ink" width={1.8} head={8} dashed />
            <DText x={cx + 32} y={294} lines={['result']} anchor="start" />
          </g>
        ))}
        {group(72, 'c2', 'Workflow workers')}
        {group(208, 'c3', 'Activity workers')}
        <DText x={72} y={474} lines={['Workflow: links', 'activities together']} lh={14} />
        <DText x={208} y={474} lines={['Activity: a functional', 'unit that can fail']} lh={14} />
      </StaticFrame>
      <Reading
        items={[
          'Client → server: start workflow. Server queues → worker groups: task. Worker groups → server: result recorded (dashed arrows) in the execution history.',
          'The history cylinder feeds the note: recorded results are replayed after a crash, so another worker can continue.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i5-2 ───────────────────────── */

const RETRY = { m: 10, f: 0.1, k: 3, u: 0.02 }
const LOG_TOP = 4

function I52() {
  const [m, setM] = useState(RETRY.m)
  const [fp, setF] = useState(RETRY.f)
  const [k, setK] = useState(RETRY.k)
  const [u, setU] = useState(RETRY.u)
  const reset = () => {
    setM(RETRY.m)
    setF(RETRY.f)
    setK(RETRY.k)
    setU(RETRY.u)
  }
  const restart = restartExecutions(m, fp)
  const retry = retryExecutions(m, fp)
  const capped = cappedAtMost(m, fp, k)
  const exact = cappedExact(m, fp, k)
  const comp = cappedCompletion(m, fp, k)
  const restartOver = restart > 10000
  const lg = (v: number) => Math.min(LOG_TOP, Math.log10(Math.max(1, v)))
  const series = useMemo(() => {
    const ms = Array.from({ length: 30 }, (_, i) => i + 1)
    return {
      restart: ms.map((x) => [x, lg(restartExecutions(x, fp))] as [number, number]),
      retry: ms.map((x) => [x, lg(retryExecutions(x, fp))] as [number, number]),
      capped: ms.map((x) => [x, lg(cappedAtMost(x, fp, k))] as [number, number]),
    }
  }, [fp, k])
  const money = (v: number) => `$${f(v * u, 2)}`
  const exec = (v: number) => (v > 10000 ? 'more than 10,000' : f(v, 2))
  return (
    <Fig
      id="i5-2"
      number="5.6"
      kind="Interactive"
      title="How much does retrying each step save compared with restarting a whole run?"
      note="Expected number of activity executions for a sequential workflow whose activities fail independently with probability f. Restart cost depends on s to the power m, retry cost on m over s."
    >
      <ControlGrid>
        <SliderField label="Activities m" value={m} min={1} max={30} step={1} format={(v) => String(v)} onChange={setM} />
        <SliderField label="Failure probability f per execution" value={fp} min={0} max={0.5} step={0.01} format={(v) => v.toFixed(2)} onChange={setF} />
        <SliderField label="Attempt cap k" value={k} min={1} max={10} step={1} format={(v) => String(v)} onChange={setK} />
        <SliderField label="Cost per execution u" value={u} min={0} max={1} step={0.001} unit="dollars" format={(v) => `$${v.toFixed(3)}`} onChange={setU} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <ChartPlot
          x={[1, 30]}
          y={[0, LOG_TOP]}
          xTicks={[1, 5, 10, 15, 20, 25, 30]}
          yTicks={[0, 1, 2, 3, 4]}
          yFormat={(v) => thousands(10 ** v)}
          xLabel="Number of activities m"
          yLabel="Executions (log scale)"
          label={`Expected executions against m from 1 to 30 on a log scale. At m = ${m}: restart ${exec(restart)}, unlimited retry ${f(retry, 2)}, capped retry at most ${f(capped, 2)}. The restart curve is cut off at 10,000.`}
          height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.62)))}
        >
          {(c: ChartCtx) => (
            <g>
              <VRule c={c} x={m} y0={0} y1={LOG_TOP} series="lib-ink" />
              <ClipBox c={c}>
                <Trace pts={series.restart} c={c} series="lib-c4" width={2.5} />
                <Trace pts={series.retry} c={c} series="lib-c1" width={2.5} />
                <Trace pts={series.capped} c={c} series="lib-c2" dashed width={2.5} />
              </ClipBox>
              {[
                { v: restart, s: 'lib-c4' },
                { v: retry, s: 'lib-c1' },
                { v: capped, s: 'lib-c2' },
              ].map((d) => (
                <circle key={d.s} cx={c.sx(m)} cy={c.sy(lg(d.v))} r={4.5} style={{ fill: `var(--${d.s})`, stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
              ))}
            </g>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c4', text: 'Restart the whole run (cut off at 10,000)' },
            { series: 'lib-c1', text: 'Retry each activity, no cap' },
            { series: 'lib-c2', text: `Retry with a cap of ${k} attempts (dashed)` },
          ]}
        />
      </div>
      <div className="mt-4 overflow-x-auto" aria-live="polite">
        <table className="w-full min-w-[18rem] border-collapse text-left text-sm text-ink">
          <caption className="label-mono mb-2 text-left text-ink-muted">Expected executions at m = {m}, f = {f(fp, 2)}</caption>
          <thead>
            <tr className="border-b border-line-strong text-ink-muted">
              <th scope="col" className="py-1 pr-3 font-normal">Strategy</th>
              <th scope="col" className="py-1 pr-3 font-normal">Executions</th>
              <th scope="col" className="py-1 font-normal">Cost</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-line">
              <th scope="row" className="py-2 pr-3 font-normal">Restart the whole run</th>
              <td className="py-2 pr-3 font-mono">{exec(restart)}</td>
              <td className="py-2 font-mono">{restartOver ? '—' : money(restart)}</td>
            </tr>
            <tr className="border-b border-line">
              <th scope="row" className="py-2 pr-3 font-normal">Retry each activity</th>
              <td className="py-2 pr-3 font-mono">{f(retry, 2)}</td>
              <td className="py-2 font-mono">{money(retry)}</td>
            </tr>
            <tr>
              <th scope="row" className="py-2 pr-3 font-normal">Capped retry (k = {k})</th>
              <td className="py-2 pr-3 font-mono">at most {f(capped, 2)}</td>
              <td className="py-2 font-mono">{money(capped)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <StatGrid cols={3}>
        <Stat label="Success of one restart attempt" value={f(restartSuccess(m, fp), 4)} sub="s to the power m" />
        <Stat label={`Workflow completion, cap k = ${k}`} value={f(comp, 4)} sub={k === 1 ? 'no retry: (1 − f) to the power m' : `each activity finishes within ${k} attempts with probability ${f(cappedActivitySuccess(fp, k), 4)}`} />
        <Stat label="Capped retry, exact total" value={f(exact, 2)} sub="activities after a failure are reached less often" />
      </StatGrid>
      {fp === 0 ? <Note>f = 0: nothing fails, so every strategy costs exactly m executions and the completion probability is 1.</Note> : null}
      {k === 1 && fp > 0 ? <Note>no retry: with a cap of 1 an activity is executed once, and the run completes only if all {m} succeed.</Note> : null}
      {restartOver ? <Note>The restart expectation exceeds 10,000 executions, so it is shown as “more than 10,000” and its curve is cut off at the top of the chart.</Note> : null}
    </Fig>
  )
}

/* ───────────────────────── f5-5 ───────────────────────── */

function F55() {
  const sum = traceSummary()
  const rows = SPANS.length
  const yc = (i: number) => rows - i - 0.15
  return (
    <Fig
      id="f5-5"
      number="5.7"
      title="A trace as a waterfall: five spans on a time axis, with token counts on the model calls."
      evidence={['SYNTHESIS']}
      note="Each row is a span; bar length is its duration. Input tokens grow from call to call because the history is re-sent."
    >
      <ChartPlot
        x={[0, 8]}
        y={[0, rows + 1.1]}
        xTicks={[0, 1, 2, 3, 4, 5, 6, 7, 8]}
        yTicks={[]}
        xFormat={(v) => `${v}`}
        xLabel="Time (s)"
        label={`Waterfall of five spans on a time axis from 0 to 8 seconds. Model call 1, 0.0 to 1.8 s, 1,200 tokens in and 80 out. Tool call 1.8 to 2.2 s. Model call 2, 2.2 to 4.4 s, 1,500 in and 60 out. Tool call 4.4 to 4.8 s. Model call 3, 4.8 to 7.9 s, 1,700 in and 150 out. The run takes ${f(sum.total, 1)} seconds.`}
        height={() => 360}
      >
        {(c: ChartCtx) => (
          <g>
            {SPANS.map((s, i) => {
              const y = yc(i)
              const label = s.kind === 'model' ? `${s.name} · ${thousands(s.tokensIn ?? 0)} in / ${s.tokensOut} out` : `${s.name} · ${f(s.end - s.start, 1)} s`
              const est = label.length * 6.4
              const startPx = c.sx(s.start)
              const fits = startPx + est <= c.box.r
              return (
                <g key={i}>
                  <rect x={c.sx(s.start)} y={c.sy(y + 0.2)} width={c.sx(s.end) - c.sx(s.start)} height={c.sy(y - 0.2) - c.sy(y + 0.2)} style={{ fill: s.kind === 'model' ? 'var(--lib-c1)' : 'var(--lib-c2)', fillOpacity: 0.8 }} />
                  <HaloText x={fits ? startPx : c.box.r} y={c.sy(y + 0.2) - 5} anchor={fits ? 'start' : 'end'} size={12}>
                    {label}
                  </HaloText>
                </g>
              )
            })}
            <path d={`M${c.sx(0)},${c.sy(rows + 0.55) + 6}L${c.sx(0)},${c.sy(rows + 0.55)}L${c.sx(sum.total)},${c.sy(rows + 0.55)}L${c.sx(sum.total)},${c.sy(rows + 0.55) + 6}`} fill="none" style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} />
            <HaloText x={(c.sx(0) + c.sx(sum.total)) / 2} y={c.sy(rows + 0.55) - 6} anchor="middle" size={12} bold>{`run: ${f(sum.total, 1)} s`}</HaloText>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Model call' },
          { series: 'lib-c2', text: 'Tool call' },
        ]}
      />
      <p className="mt-3 text-sm text-ink" aria-live="polite">
        Model calls {f(sum.model, 1)} s ({f(sum.modelShare, 1)} percent), tools {f(sum.tool, 1)} s; cost {f(sum.cost, 5)} dollars at 3 and 15 dollars per million tokens.
      </p>
    </Fig>
  )
}

export function Ch05Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f5-1':
      return <F51 />
    case 'f5-2':
      return <F52 />
    case 'f5-3':
      return <F53 />
    case 'i5-1':
      return <I51 />
    case 'f5-4':
      return <F54 />
    case 'i5-2':
      return <I52 />
    case 'f5-5':
      return <F55 />
    default:
      return null
  }
}
