import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, type ChartCtx } from '@/components/library/prob-kit'
import { Area, ClipBox, DArrow, DBox, DText, Fig, HRule, Key, Lbl, Note, Panel, PanelGrid, Reading, StaticFrame, Trace, VRule, f, roleColour, thousands, type Role } from './shared'
import { Diamond, Frame, wrap } from './parts'
import { SBar } from '../uc11/draw'
import { YBracket } from '../uc17/shared'
import {
  ACTION,
  SYS,
  TOY,
  USER,
  bestCalls,
  callsBeforeNext,
  compactionBlock,
  effectiveCalls,
  majority,
  majorityCorrelated,
  oddCalls,
  postCompactionSize,
  reactTokens,
  rewooTokens,
  simulateCompaction,
  type Policy,
} from './math-ch06'

const KS = [0, 1, 2, 3, 4, 5, 6, 7, 8]
const signed = (v: number) => (Math.abs(v) < 0.00005 ? f(0, 4) : v > 0 ? `+${f(v, 4)}` : f(v, 4))

/* ───────────────────────── f6-1 ───────────────────────── */

const A = (a: [number, number], b: [number, number], role: Role = 'ink', dashed = false) => <DArrow pts={[a, b]} role={role} width={1.6} head={7} dashed={dashed} />

function Pattern1() {
  return (
    <StaticFrame w={280} h={124} maxWidth={340} label="Prompt chaining: In, Call 1, a Gate diamond, then on a second row Call 2, Call 3 and Out, all in sequence.">
      <DBox x={4} y={20} w={34} h={28} lines={['In']} role="muted" />
      <DBox x={58} y={20} w={64} h={28} lines={['Call 1']} role="c1" />
      <Diamond cx={176} cy={34} w={68} h={46} lines={['Gate']} />
      <DBox x={8} y={86} w={64} h={28} lines={['Call 2']} role="c1" />
      <DBox x={104} y={86} w={64} h={28} lines={['Call 3']} role="c1" />
      <DBox x={200} y={86} w={40} h={28} lines={['Out']} role="muted" />
      {A([38, 34], [58, 34])}
      {A([122, 34], [142, 34])}
      <DArrow pts={[[176, 57], [176, 72], [40, 72], [40, 86]]} role="ink" width={1.6} head={7} />
      {A([72, 100], [104, 100])}
      {A([168, 100], [200, 100])}
    </StaticFrame>
  )
}

function Pattern2() {
  const ys = [36, 100, 164]
  const names = [['Small', 'model'], ['Large', 'model'], ['Special', 'prompt']]
  return (
    <StaticFrame w={280} h={200} maxWidth={340} label="Routing: In goes to a Router diamond, which sends the input to one of three boxes, Small model, Large model or Special prompt, all leading to Out.">
      <DBox x={2} y={86} w={32} h={28} lines={['In']} role="muted" />
      <Diamond cx={90} cy={100} w={88} h={60} lines={['Router']} />
      {ys.map((y, i) => (
        <g key={i}>
          <DBox x={148} y={y - 18} w={76} h={36} lines={names[i]} role="c1" />
          {A([134, 100], [148, y])}
          {A([224, y], [246, 100 + (i - 1) * 6])}
        </g>
      ))}
      {A([34, 100], [46, 100])}
      <DBox x={246} y={86} w={32} h={28} lines={['Out']} role="muted" />
    </StaticFrame>
  )
}

function Pattern3() {
  const ys = [34, 100, 166]
  return (
    <StaticFrame w={280} h={200} maxWidth={340} label="Parallelisation: In feeds three model calls side by side, whose results go to one Aggregate box.">
      <DBox x={2} y={86} w={32} h={28} lines={['In']} role="muted" />
      {ys.map((y, i) => (
        <g key={i}>
          <DBox x={62} y={y - 16} w={72} h={32} lines={[`Call ${'ABC'[i]}`]} role="c1" />
          {A([34, 100], [62, y])}
          {A([134, y], [176, 100 + (i - 1) * 8])}
        </g>
      ))}
      <DBox x={176} y={80} w={98} h={40} lines={['Aggregate']} role="c2" />
    </StaticFrame>
  )
}

function Pattern4() {
  const ys = [18, 58, 98, 138, 178]
  return (
    <StaticFrame w={280} h={222} maxWidth={340} label="Orchestrator-workers: In goes to an Orchestrator, which fans out dashed to a run-time number N of worker boxes, four drawn solid and a fifth lighter; the workers feed a Synthesise box and then Out.">
      <DBox x={0} y={86} w={26} h={28} lines={['In']} role="muted" size={12} />
      <DBox x={40} y={76} w={90} h={48} lines={['Orchestrator']} role="c1" size={12} />
      {A([26, 100], [40, 100])}
      {ys.map((y, i) => (
        <g key={i} opacity={i === 4 ? 0.55 : 1}>
          <DBox x={148} y={y - 14} w={50} h={28} lines={['Worker']} role="c4" dashed size={12} fill={i === 4 ? 0.04 : 0.14} />
          {A([130, 100], [148, y], 'c4', true)}
          {A([198, y], [208, 100 + (i - 2) * 4], 'c4', true)}
        </g>
      ))}
      <DBox x={208} y={86} w={70} h={28} lines={['Synthesise']} role="c2" size={12} />
      <DBox x={222} y={144} w={42} h={26} lines={['Out']} role="muted" size={12} />
      {A([243, 114], [243, 144])}
      <DText x={148} y={210} lines={['N is chosen at run time']} anchor="start" role="c4" bold halo={false} />
    </StaticFrame>
  )
}

function Pattern5() {
  return (
    <StaticFrame w={280} h={196} maxWidth={340} label="Evaluator-optimizer: In goes to a Generator, whose output goes to Output. The Generator sends a draft down to an Evaluator, and a curved return arrow carries feedback back to the Generator, closing a loop that stops on accept or after R rounds.">
      <DBox x={2} y={20} w={30} h={30} lines={['In']} role="muted" />
      <DBox x={46} y={20} w={82} h={30} lines={['Generator']} role="c1" />
      <DBox x={156} y={20} w={62} h={30} lines={['Output']} role="muted" />
      <DBox x={46} y={106} w={82} h={30} lines={['Evaluator']} role="c1" />
      {A([32, 35], [46, 35])}
      {A([128, 35], [156, 35])}
      {A([72, 50], [72, 106])}
      <DText x={66} y={78} lines={['draft']} anchor="end" />
      <DArrow pts={[[128, 121], [172, 86], [116, 50]]} role="c4" width={2} head={8} />
      <DText x={160} y={92} lines={['feedback']} anchor="start" role="c4" bold />
      <DText x={6} y={166} lines={['stop on accept or', 'after R rounds']} anchor="start" lh={15} role="c4" bold halo={false} />
    </StaticFrame>
  )
}

function F61() {
  const panels = [
    { title: '1 Prompt chaining', cost: 'latency for accuracy', node: <Pattern1 /> },
    { title: '2 Routing', cost: 'cost for routing errors', node: <Pattern2 /> },
    { title: '3 Parallelisation', cost: 'tokens for speed or accuracy', extra: 'sectioning: different parts; voting: same input', node: <Pattern3 /> },
    { title: '4 Orchestrator-workers', cost: 'dynamic subtasks', node: <Pattern4 /> },
    { title: '5 Evaluator-optimizer', cost: 'rounds for quality', node: <Pattern5 /> },
  ]
  return (
    <Fig
      id="f6-1"
      number="6.1"
      title="The five workflow patterns drawn as graphs of model calls."
      evidence={['SYNTHESIS']}
      note="Boxes are model calls or program steps and arrows are the order of execution. Only the last two panels have a shape that depends on what the model returns. Real workflows are compositions of these five."
    >
      <PanelGrid cols={3}>
        {panels.map((p) => (
          <Panel
            key={p.title}
            title={p.title}
            footer={
              <>
                <span className="text-ink">cost / benefit: {p.cost}</span>
                {p.extra ? <span className="block">{p.extra}</span> : null}
              </>
            }
          >
            {p.node}
          </Panel>
        ))}
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Model call' },
          { series: 'lib-c2', text: 'Code or aggregator step' },
          { series: 'lib-c3', text: 'Router or gate (diamond)' },
          { series: 'lib-c4', text: 'Run-time dependent items and the loop arrow' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f6-2 ───────────────────────── */

function F62() {
  const react = KS.map((k) => [k, reactTokens(k)] as [number, number])
  const rewoo = KS.map((k) => [k, rewooTokens(k)] as [number, number])
  const band = [...react.slice(1), ...rewoo.slice(1).reverse()]
  return (
    <Fig
      id="f6-2"
      number="6.3"
      title="Total input tokens of ReAct and ReWOO as the number of tool steps grows."
      note="Each point is the total number of input tokens over all model calls of one run. Prompt and step sizes are illustrative assumptions chosen to make the arithmetic checkable, not measurements."
    >
      <ChartPlot
        x={[0, 8]}
        y={[0, 21000]}
        xTicks={KS}
        yTicks={[0, 3000, 6000, 9000, 12000, 15000, 18000, 21000]}
        yFormat={(v) => thousands(v)}
        xLabel="Tool steps k"
        yLabel="Total input tokens"
        label={`Total input tokens against tool steps k from 0 to 8. ReAct: ${react.map((p) => p[1]).join(', ')}. ReWOO: ${rewoo.map((p) => p[1]).join(', ')}. At k = 4, ReAct 8000 and ReWOO 2600, a ratio of 3.08. ReWOO costs more only at k = 0.`}
        height={(w) => Math.round(Math.min(400, Math.max(320, w * 0.75)))}
      >
        {(c: ChartCtx) => (
          <g>
            <Area pts={band} c={c} series="lib-c3" opacity={0.16} />
            <Trace pts={react} c={c} series="lib-c1" width={2.5} />
            <Trace pts={rewoo} c={c} series="lib-c2" width={2.5} />
            {react.map(([x, y]) => (
              <circle key={`r${x}`} cx={c.sx(x)} cy={c.sy(y)} r={3.5} style={{ fill: 'var(--lib-c1)' }} />
            ))}
            {rewoo.map(([x, y]) => (
              <circle key={`w${x}`} cx={c.sx(x)} cy={c.sy(y)} r={3.5} style={{ fill: 'var(--lib-c2)' }} />
            ))}
            <Lbl c={c} at={[4, reactTokens(4)]} dx={-8} dy={-6} anchor="end" series="lib-c1" bold>8000</Lbl>
            <Lbl c={c} at={[4, rewooTokens(4)]} dy={-10} anchor="middle" series="lib-c2" bold>2600</Lbl>
            <Lbl c={c} at={[0, rewooTokens(0)]} dx={6} dy={-8} series="lib-c2" bold>2000</Lbl>
            <Lbl c={c} at={[8, reactTokens(8)]} dx={-8} dy={-8} anchor="end" series="lib-c1" bold>19800</Lbl>
            <Lbl c={c} at={[8, rewooTokens(8)]} dx={-8} dy={-10} anchor="end" series="lib-c2" bold>3200</Lbl>
            <YBracket c={c} at={4} dx={10} y1={rewooTokens(4)} y2={reactTokens(4)} />
            <Lbl c={c} at={[4, 5300]} dx={20} dy={4} bold>ratio 3.08</Lbl>
            <Lbl c={c} at={[6.5, 9000]} anchor="middle" series="lib-c3" bold>tokens saved</Lbl>
            <Lbl c={c} at={[6.5, 8000]} anchor="middle" series="lib-c3" bold>by planning</Lbl>
            <Lbl c={c} at={[6.5, 7000]} anchor="middle" series="lib-c3" bold>first</Lbl>
            <Lbl c={c} at={[0.15, 12000]} anchor="start" bold>ReWOO costs more</Lbl>
            <Lbl c={c} at={[0.15, 10800]} anchor="start" bold>only at k = 0</Lbl>
            <Trace pts={[[0.6, 10200], [0.77, 2250]]} c={c} series="muted" dotted width={1.5} />
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'ReAct: (k + 1)·1000 + 300·k(k + 1)/2' },
          { series: 'lib-c2', text: 'ReWOO: 2000 + 150·k' },
          { series: 'lib-c3', text: 'Shaded band for k ≥ 1: tokens saved by planning first' },
        ]}
      />
      <Reading items={['k = 0: ReAct 1000, ReWOO 2000 (the only point where ReWOO costs more). k = 4: 8000 and 2600, ratio 3.08. k = 8: 19800 and 3200.']} />
    </Fig>
  )
}

/* ───────────────────────── f6-3 ───────────────────────── */

function F63() {
  const runs = useMemo(
    () => ({
      none: simulateCompaction({ ...TOY, policy: 'none' }).context,
      sum: simulateCompaction({ ...TOY, policy: 'summarise' }).context,
      mask: simulateCompaction({ ...TOY, policy: 'mask' }).context,
    }),
    [],
  )
  const pts = (a: number[]) => a.map((v, i) => [i + 1, v] as [number, number])
  return (
    <Fig
      id="f6-3"
      number="6.4"
      title="Context size at each model call under three policies, for the toy session with a budget of 4000 tokens."
      note="Each point is the size of the context sent at one call. The first call contains only the system prompt and the user message. Step sizes and the summary length are illustrative assumptions."
    >
      <ChartPlot
        x={[1, 10]}
        y={[0, 5500]}
        xTicks={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
        yTicks={[0, 500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000, 5500]}
        yFormat={(v) => thousands(v)}
        xLabel="Call number"
        yLabel="Context tokens"
        label={`Context size at calls 1 to 10. No compaction: ${runs.none.join(', ')}, passing the budget of 4000 at call 8. Summarise: ${runs.sum.join(', ')}. Mask first: ${runs.mask.join(', ')}. Compaction fires at call 8 because 4340 is more than 4000.`}
        height={(w) => Math.round(Math.min(420, Math.max(340, w * 0.8)))}
      >
        {(c: ChartCtx) => (
          <g>
            <ClipBox c={c}>
              <HRule c={c} y={4000} series="lib-c4" />
            </ClipBox>
            <Lbl c={c} at={[1, 4000]} dx={4} dy={-6} series="lib-c4" bold>budget B = 4000</Lbl>
            <VRule c={c} x={8} y0={0} y1={5500} series="muted" />
            <Lbl c={c} at={[8, 5350]} dx={-6} anchor="end" bold>compaction fires:</Lbl>
            <Lbl c={c} at={[8, 5000]} dx={-6} anchor="end" bold>4340 &gt; 4000</Lbl>
            <Trace pts={pts(runs.none)} c={c} series="muted" width={2} />
            <Trace pts={pts(runs.sum)} c={c} series="lib-c1" width={2.5} />
            <Trace pts={pts(runs.mask)} c={c} series="lib-c2" width={2.5} />
            {pts(runs.none).map(([x, y]) => (
              <circle key={`n${x}`} cx={c.sx(x)} cy={c.sy(y)} r={4} style={{ fill: y > 4000 ? 'var(--color-paper)' : 'var(--color-ink-muted)', stroke: 'var(--color-ink-muted)' }} strokeWidth={2} />
            ))}
            {pts(runs.sum).map(([x, y]) => (
              <circle key={`s${x}`} cx={c.sx(x)} cy={c.sy(y)} r={3.5} style={{ fill: 'var(--lib-c1)' }} />
            ))}
            {pts(runs.mask).map(([x, y]) => (
              <circle key={`m${x}`} cx={c.sx(x)} cy={c.sy(y)} r={3.5} style={{ fill: 'var(--lib-c2)' }} />
            ))}
            <Lbl c={c} at={[8, 2290]} dy={20} anchor="middle" series="lib-c1" bold>2290</Lbl>
            <Lbl c={c} at={[8, 2440]} dx={-8} dy={4} anchor="end" series="lib-c2" bold>2440</Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-ink', text: 'No compaction (hollow markers: above the budget)' },
          { series: 'lib-c1', text: 'Summarise' },
          { series: 'lib-c2', text: 'Mask first' },
          { series: 'lib-c4', text: 'Budget B = 4000 (dashed)' },
        ]}
      />
      <Reading
        items={[
          'Summarise at call 8: 2290 = 1000 + 120 + 250 + 2 × 460.',
          'Mask first at call 8: 2440 = 1000 + 120 + 5 × 80 + 2 × 460 (five masked steps of 60 + 20 tokens, two kept steps of 60 + 400).',
          'Without compaction the context is 1120 + 460·(call − 1): it reaches 4340 at call 8 and 5260 at call 10.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i6-1 ───────────────────────── */

const DEFAULTS = { policy: 'mask' as Policy, B: 4000, r: 400, k: 2, stub: 20, M: 250, N: 60 }

function I61() {
  const [policy, setPolicy] = useState<Policy>(DEFAULTS.policy)
  const [B, setB] = useState(DEFAULTS.B)
  const [r, setR] = useState(DEFAULTS.r)
  const [k, setK] = useState(DEFAULTS.k)
  const [stub, setStub] = useState(DEFAULTS.stub)
  const [M, setM] = useState(DEFAULTS.M)
  const [N, setN] = useState(DEFAULTS.N)
  const reset = () => {
    setPolicy(DEFAULTS.policy)
    setB(DEFAULTS.B)
    setR(DEFAULTS.r)
    setK(DEFAULTS.k)
    setStub(DEFAULTS.stub)
    setM(DEFAULTS.M)
    setN(DEFAULTS.N)
  }
  const block = compactionBlock({ policy, M, k, r, B })
  const run = useMemo(() => simulateCompaction({ policy, B, r, k, stub, M, N }), [policy, B, r, k, stub, M, N])
  const ref = useMemo(() => simulateCompaction({ policy: 'none', B, r, k, stub, M, N }), [B, r, k, stub, M, N])
  const blocked = block !== 'ok'
  const shown = blocked ? ref : run
  const post = postCompactionSize({ M, k, r })
  const g = callsBeforeNext({ B, r, k, M })
  const ymax = Math.max(B, blocked ? ref.peak : run.peak) * 1.08
  const yt = niceTicks(0, ymax, 4)
  const top = yt[yt.length - 1] >= ymax ? yt[yt.length - 1] : ymax
  const pts = (a: number[]) => a.map((v, i) => [i + 1, v] as [number, number])
  const umax = Math.max(1, ...shown.uncached)
  const ut = niceTicks(0, umax, 3)
  const utop = ut[ut.length - 1] >= umax ? ut[ut.length - 1] : umax
  const xt = (w: number) => {
    const step = w < 430 ? Math.ceil(N / 5 / 5) * 5 : Math.ceil(N / 10 / 5) * 5
    const out = [1]
    for (let v = step; v <= N; v += step) out.push(v)
    return out
  }
  return (
    <Fig
      id="i6-1"
      number="6.5"
      kind="Interactive"
      title="Compact a session: how the policy, the budget and the step size decide when the context is rewritten."
      note="Each point is the size of the context sent at one call. Compaction rewrites the oldest part of the context, so the cache for everything after it must be recomputed. The step sizes are illustrative assumptions."
    >
      <div className="mb-4">
        <Toggle
          label="Compaction policy"
          value={policy}
          onChange={(v) => setPolicy(v as Policy)}
          options={[
            { value: 'none', label: 'none' },
            { value: 'summarise', label: 'summarise only' },
            { value: 'mask', label: 'mask first' },
          ]}
        />
      </div>
      <ControlGrid>
        <SliderField label="Budget B" value={B} min={2000} max={16000} step={500} unit="tokens" format={(v) => thousands(v)} onChange={setB} />
        <SliderField label="Result size r" value={r} min={50} max={1500} step={10} unit="tokens" format={(v) => String(v)} onChange={setR} />
        <SliderField label="Kept steps k" value={k} min={1} max={8} step={1} format={(v) => String(v)} onChange={setK} />
        <SliderField label="Stub size" value={stub} min={5} max={100} step={5} unit="tokens" format={(v) => String(v)} onChange={setStub} />
        <SliderField label="Summary size M" value={M} min={50} max={800} step={10} unit="tokens" format={(v) => String(v)} onChange={setM} />
        <SliderField label="Number of calls N" value={N} min={5} max={100} step={1} format={(v) => String(v)} onChange={setN} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      {block === 'tiny-budget' ? (
        <p className="mt-4 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">
          Budget smaller than the system prompt and user message.
        </p>
      ) : null}
      {block === 'cannot-hold' ? (
        <p className="mt-4 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">
          The budget cannot hold: kept steps and summary alone exceed it. Lower k or r, or raise B.
        </p>
      ) : null}
      <div className="mt-5">
        <p className="label-mono mb-2 text-ink-muted">Context size at each call{blocked ? ' (uncompacted reference)' : ''}</p>
        <ChartPlot
          x={[1, N]}
          y={[0, top]}
          xTicks={xt}
          yTicks={yt}
          yFormat={(v) => thousands(v)}
          xLabel="Call number"
          yLabel="Context tokens"
          label={`Context size at each of ${N} calls under the policy ${policy}, with the budget line at ${thousands(B)}. ${blocked ? 'No compacted series is drawn because the budget cannot hold the kept context.' : `Peak ${thousands(run.peak)} tokens, ${run.maskCalls.length} mask events and ${run.summaryCalls.length} summary events.`}`}
          height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.6)))}
        >
          {(c: ChartCtx) => (
            <g>
              <ClipBox c={c}>
                <HRule c={c} y={B} series="lib-c4" />
              </ClipBox>
              <Lbl c={c} at={[N, B]} dx={-4} dy={-6} anchor="end" series="lib-c4" bold>budget B</Lbl>
              <Trace pts={pts(shown.context)} c={c} series={blocked ? 'muted' : 'lib-ink'} dotted={blocked} width={2.25} />
              {!blocked
                ? run.maskCalls.map((j) => <circle key={`m${j}`} cx={c.sx(j)} cy={c.sy(run.context[j - 1])} r={4.5} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />)
                : null}
              {!blocked
                ? run.summaryCalls.map((j) => {
                    const x = c.sx(j)
                    const y = c.sy(run.context[j - 1])
                    return <polygon key={`s${j}`} points={`${x},${y - 7} ${x + 7},${y} ${x},${y + 7} ${x - 7},${y}`} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
                  })
                : null}
            </g>
          )}
        </ChartPlot>
        <p className="label-mono mb-2 mt-4 text-ink-muted">Uncached tokens per call</p>
        <ChartPlot
          x={[0.5, N + 0.5]}
          y={[0, utop]}
          xTicks={xt}
          yTicks={ut}
          yFormat={(v) => thousands(v)}
          xLabel="Call number"
          yLabel="Uncached tokens"
          label={`Bars of tokens that must be recomputed at each call because the cache prefix changed. Total ${thousands(shown.totalUncached)} over ${N} calls.`}
          height={() => 190}
        >
          {(c: ChartCtx) => (
            <g>
              {shown.uncached.map((v, i) => (
                <SBar key={i} c={c} x={i + 1} w={0.8} to={v} series={blocked ? 'muted' : run.summaryCalls.includes(i + 1) ? 'lib-c1' : run.maskCalls.includes(i + 1) ? 'lib-c2' : 'lib-c3'} />
              ))}
            </g>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c2', text: 'Mask event (circle) and its uncached bar' },
            { series: 'lib-c1', text: 'Summary event (diamond) and its uncached bar' },
            { series: 'lib-c3', text: 'Uncached tokens at a call with no event: only the new step' },
            { series: 'lib-c4', text: 'Budget B (dashed)' },
          ]}
        />
      </div>
      <StatGrid cols={3}>
        <Stat label="Peak context" value={blocked ? '—' : thousands(run.peak)} sub="tokens" />
        <Stat label="Mask events" value={blocked ? '—' : String(run.maskCalls.length)} />
        <Stat label="Summary events" value={blocked ? '—' : String(run.summaryCalls.length)} />
        <Stat label="Uncached tokens, all calls" value={blocked ? '—' : thousands(run.totalUncached)} />
        <Stat label="Calls above the budget" value={blocked ? '—' : String(run.aboveBudget)} sub={policy === 'none' ? 'no compaction, so this can be positive' : 'should be 0 with a compaction policy'} />
        <Stat label="Post-compaction size" value={thousands(post)} sub={`S + U + M + k(a + r) = ${SYS} + ${USER} + ${M} + ${k}(${ACTION} + ${r}); fits g = ${g} calls before the next event`} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── i6-2 ───────────────────────── */

function I62() {
  const [p, setP] = useState(0.7)
  const [maxN, setMaxN] = useState(9)
  const [corr, setCorr] = useState(false)
  const [rho, setRho] = useState(0.5)
  const reset = () => {
    setP(0.7)
    setMaxN(9)
    setCorr(false)
    setRho(0.5)
  }
  const ns = oddCalls(maxN)
  const val = (n: number) => (corr ? majorityCorrelated(n, p, rho) : majority(n, p))
  const data = ns.map((n) => [n, val(n)] as [number, number])
  const best = bestCalls(data)
  const half = Math.abs(p - 0.5) < 1e-9
  const full = corr && rho >= 1 - 1e-9
  const p5 = maxN >= 5 ? val(5) : null
  return (
    <Fig
      id="i6-2"
      number="6.2"
      kind="Interactive"
      title="Majority voting: how accuracy depends on the number of calls and on each call's accuracy."
      note="Each bar is the chance that at least half plus one of n independent calls are right. The independence assumption is the strong one: real model calls on the same input are positively correlated."
    >
      <ControlGrid>
        <SliderField label="Per-call accuracy p" value={p} min={0.05} max={0.95} step={0.01} format={(v) => v.toFixed(2)} onChange={setP} />
        <SliderField label="Maximum number of calls" value={maxN} min={3} max={21} step={2} format={(v) => String(v)} onChange={setMaxN} />
        <div className="space-y-2">
          <p className="text-sm text-ink">Correlated calls</p>
          <Toggle
            label="Correlation"
            value={corr ? 'on' : 'off'}
            onChange={(v) => setCorr(v === 'on')}
            options={[
              { value: 'off', label: 'off' },
              { value: 'on', label: 'on' },
            ]}
          />
        </div>
        {corr ? <SliderField label="Fraction ρ of calls that copy the first answer" value={rho} min={0} max={1} step={0.05} format={(v) => v.toFixed(2)} onChange={setRho} /> : null}
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <ChartPlot
          x={[0, maxN + 1]}
          y={[0, 1.3]}
          xTicks={(w) => (w < 430 && ns.length > 6 ? ns.filter((_, i) => i % 2 === 0) : ns)}
          yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
          xLabel="Number of calls n"
          yLabel="Majority accuracy"
          label={`Bars of majority accuracy for n = ${ns.join(', ')} calls at per-call accuracy ${f(p, 2)}${corr ? ` with correlation ${f(rho, 2)}` : ''}: ${data.map(([n, v]) => `${n}: ${f(v, 4)}`).join('; ')}. A dashed line marks the single-call accuracy ${f(p, 2)}.`}
          height={(w) => Math.round(Math.min(380, Math.max(300, w * 0.7)))}
        >
          {(c: ChartCtx) => {
            const slot = ((c.box.r - c.box.l) / (maxN + 1)) * 2
            const rotate = slot < 46
            return (
              <g>
                {data.map(([n, v]) => (
                  <g key={n}>
                    <SBar c={c} x={n} w={1.5} to={v} series="lib-c1" />
                    {rotate ? (
                      <g transform={`translate(${c.sx(n) + 4} ${c.sy(v) - 5}) rotate(-90)`}>
                        <HaloText x={0} y={0} size={11}>{f(v, 4)}</HaloText>
                      </g>
                    ) : (
                      <HaloText x={c.sx(n)} y={c.sy(v) - 6} anchor="middle" size={11}>{f(v, 4)}</HaloText>
                    )}
                  </g>
                ))}
                <HRule c={c} y={p} series="lib-c2" width={2} />
              </g>
            )
          }}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c1', text: 'Majority accuracy P_n' },
            { series: 'lib-c2', text: `Single-call accuracy p = ${f(p, 2)} (dashed)` },
          ]}
        />
        <p className="mt-2 text-sm text-ink" aria-live="polite">
          Best n shown: {best} (accuracy {f(val(best), 4)}).
        </p>
      </div>
      <StatGrid cols={4}>
        <Stat label="P₃" value={f(val(3), 4)} />
        <Stat label="P₅" value={p5 === null ? '— (n = 5 is above the maximum)' : f(p5, 4)} />
        <Stat label={`P_n at n = ${maxN}`} value={f(val(maxN), 4)} />
        <Stat label="Gain of five calls over one" value={p5 === null ? '—' : signed(p5 - p)} sub={`gain at n = ${maxN}: ${signed(val(maxN) - p)}`} emphasis />
      </StatGrid>
      {p < 0.5 - 1e-9 ? <Note>Voting lowers accuracy when a single call is right less than half the time.</Note> : null}
      {half ? <Note>No gain: P_n = 0.5 for every n.</Note> : null}
      {full ? <Note>Fully correlated: accuracy stays at p.</Note> : null}
      {corr && !full ? <Note>With correlation ρ = {f(rho, 2)}, n calls act like {effectiveCalls(maxN, rho)} independent ones at n = {maxN} (1 + (1 − ρ)(n − 1), rounded down to an odd number).</Note> : null}
    </Fig>
  )
}

/* ───────────────────────── f6-4 ───────────────────────── */

function F64() {
  const LH = 15
  const notBuilt = wrap('Not built in: sub-agents, permission checks, plan mode, to-do lists, background bash', 38)
  const safety = wrap('Runs with the permissions of its process: no prompts', 38)
  const nbTop = 452
  const nbH = notBuilt.length * LH + 16
  const sTop = nbTop + nbH + 12
  const sH = safety.length * LH + 16
  const H = sTop + sH + 6
  const dots = [44, 62, 80, 98, 116]
  return (
    <Fig
      id="f6-4"
      number="6.6"
      title="Pi: a minimal ReAct harness whose model input is built from an event log."
      evidence={['SYNTHESIS']}
      note="Arrows show how one turn flows from the log to the model and back to the log. The dashed box lists what the lecture says Pi omits. Details of the compaction trigger are not shown because the slides do not give them."
    >
      <StaticFrame
        w={280}
        h={H}
        maxWidth={440}
        label="Pi harness. At the top an event log drawn as a tree with one main branch and a side branch, with an arrow labelled return to an earlier branch. An arrow labelled event log to messages leads to a Build LLM input box, which also receives skill files, loaded when needed, and a compaction summary. The built input goes to the Model, which uses ReAct: a thought, then a JSON tool call. The model sends a tool call to a Tools box, read, bash, edit, write, and the result is appended to the log. At the bottom a dashed box lists what is not built in: sub-agents, permission checks, plan mode, to-do lists, background bash, and a note in red that Pi runs with the permissions of its process, with no prompts."
      >
        <Frame x={8} y={6} w={264} h={124} role="c1" dashed={false} width={2} />
        <DText x={18} y={22} lines={['Event log (a tree of events)']} anchor="start" bold halo={false} />
        <line x1={40} y1={dots[0]} x2={40} y2={dots[4]} style={{ stroke: roleColour('c1') }} strokeWidth={2.5} />
        {dots.map((y) => (
          <circle key={y} cx={40} cy={y} r={5} style={{ fill: roleColour('c1') }} />
        ))}
        <path d="M40,80 L80,96 L80,116" fill="none" style={{ stroke: roleColour('c1') }} strokeWidth={2.5} />
        <circle cx={80} cy={96} r={5} style={{ fill: roleColour('c1') }} />
        <circle cx={80} cy={116} r={5} style={{ fill: roleColour('c1') }} />
        <DArrow pts={[[86, 112], [124, 66], [48, 62]]} role="c1" width={1.6} head={7} dashed />
        <DText x={134} y={88} lines={['return to an', 'earlier branch']} anchor="start" lh={15} />
        <DArrow pts={[[146, 130], [146, 190]]} role="ink" width={1.8} head={8} />
        <DText x={140} y={160} lines={['event log → messages']} anchor="end" />
        <DBox x={6} y={176} w={76} h={34} lines={['skill files', 'on demand']} role="c2" size={12} />
        <DBox x={6} y={222} w={76} h={34} lines={['compaction', 'summary']} role="c2" size={12} />
        <DBox x={96} y={190} w={100} h={56} lines={['Build LLM', 'input']} role="c2" bold />
        <DArrow pts={[[82, 195], [96, 205]]} role="ink" width={1.6} head={7} />
        <DArrow pts={[[82, 239], [96, 231]]} role="ink" width={1.6} head={7} />
        <DArrow pts={[[146, 246], [146, 282]]} role="ink" width={1.8} head={8} />
        <DBox x={46} y={282} w={200} h={56} lines={wrap('Model (ReAct: thought, then JSON tool call)', 28)} role="c3" />
        <DArrow pts={[[120, 338], [120, 380]]} role="ink" width={1.8} head={8} />
        <DText x={128} y={360} lines={['tool call']} anchor="start" />
        <DBox x={46} y={380} w={200} h={42} lines={['Tools: read, bash, edit, write']} role="c3" />
        <DArrow pts={[[246, 401], [268, 401], [268, 130]]} role="ink" width={1.8} head={8} />
        <text transform="translate(256 270) rotate(-90)" textAnchor="middle" fontSize={12} style={{ fill: 'var(--color-ink)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
          result appended to the log
        </text>
        <rect x={8} y={nbTop} width={264} height={nbH} rx={6} style={{ fill: roleColour('c4'), fillOpacity: 0.06, stroke: roleColour('c4') }} strokeWidth={1.5} strokeDasharray="6 4" />
        <DText x={18} y={nbTop + nbH / 2} lines={notBuilt} anchor="start" halo={false} />
        <rect x={8} y={sTop} width={264} height={sH} rx={6} style={{ fill: 'none', stroke: roleColour('c4') }} strokeWidth={2.5} />
        <DText x={18} y={sTop + sH / 2} lines={safety} anchor="start" role="c4" bold halo={false} />
      </StaticFrame>
      <Key
        items={[
          { series: 'lib-c1', text: 'Event log and tree' },
          { series: 'lib-c2', text: 'Input builder and its inputs' },
          { series: 'lib-c3', text: 'Model and tools' },
          { series: 'lib-c4', text: 'Absent features and the safety note' },
        ]}
      />
    </Fig>
  )
}

export function Ch06Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f6-1':
      return <F61 />
    case 'i6-2':
      return <I62 />
    case 'f6-2':
      return <F62 />
    case 'f6-3':
      return <F63 />
    case 'i6-1':
      return <I61 />
    case 'f6-4':
      return <F64 />
    default:
      return null
  }
}
