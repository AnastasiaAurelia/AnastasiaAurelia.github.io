import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, type ChartCtx } from '@/components/library/prob-kit'
import { DArrow, DBox, DText, Fig, HRule, HatchDef, Key, Lbl, Lines, Panel, PanelGrid, Reading, StaticFrame, Trace, VRule, f, roleColour, type Pnt, type Role } from './shared'
import { SBar } from '../uc11/draw'
import { ActionButton, HATCH_BG, StatusLine, tint } from './marks'
import { Frame } from './parts'
import { mulberry32 } from './math-ch08'
import {
  DEFAULT_HISTORY,
  GEPA_SCORES,
  HEADROOM,
  OPD_ADVANTAGES,
  RL_ILLUSTRATIVE,
  advantages,
  allEqual,
  average,
  beliefsFrom,
  betaMean,
  betaSample,
  betaSd,
  columnMax,
  curve as betaCurve,
  densityCeiling,
  dominatedBy,
  gradientStatus,
  leader,
  mean,
  minDetectableGain,
  objective,
  objectiveCurve,
  paretoProbabilities,
  stdev,
  totalExamples,
  wouldExceedLimit,
  type Belief,
  type InstrKey,
  type Minibatch,
  type SdMode,
} from './math-ch09'

const SER: ('lib-c1' | 'lib-c2' | 'lib-c3')[] = ['lib-c1', 'lib-c2', 'lib-c3']
const narrowChart = (c: ChartCtx, limit = 470) => c.width < limit

/* ───────────────────────── f9-1 ───────────────────────── */

const P_CURVES: { p: number; series: 'lib-c1' | 'lib-c2' | 'lib-c3'; width: number }[] = [
  { p: 0.5, series: 'lib-c2', width: 2 },
  { p: 0.9, series: 'lib-c3', width: 2 },
  { p: 0.62, series: 'lib-c1', width: 3.5 },
]

function F91() {
  const curves = useMemo(
    () => P_CURVES.map((s) => ({ ...s, pts: Array.from({ length: 976 }, (_, i) => [25 + i, minDetectableGain(25 + i, s.p)] as [number, number]) })),
    [],
  )
  const A: [number, number] = [200, minDetectableGain(200, 0.62)]
  const B: [number, number] = [283, minDetectableGain(283, 0.62)]
  return (
    <Fig
      id="f9-1"
      number="9.1"
      title="How large a gain can a dev set detect?"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Each curve gives the smallest improvement that two evaluations on n examples can distinguish from noise. With a baseline of 0.62 and 200 examples, the 8-point headroom of Worked example 9.1 lies below the curve and is invisible; about 283 examples are needed."
    >
      <ChartPlot
        x={[25, 1000]}
        y={[0, 0.3]}
        xTicks={(w) => (w < 430 ? [200, 400, 600, 800, 1000] : [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000])}
        yTicks={[0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3]}
        yFormat={(v) => f(v, 2)}
        xLabel="dev-set size n (examples per evaluation)"
        yLabel="minimum detectable gain"
        label="Minimum detectable gain 1.96 times the square root of 2p(1 minus p) over n, for n from 25 to 1000 and baseline accuracy p of 0.5, 0.62 and 0.9. At n 100 the values are 0.1386, 0.1345 and 0.0832. A dashed line marks headroom 0.08. Point A on the 0.62 curve: n 200, 0.0951, above the headroom. Point B: n 283, 0.0800, where the curve crosses the headroom."
        height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.7)))}
      >
        {(c: ChartCtx) => (
          <g>
            {curves.map((s) => (
              <Trace key={s.p} pts={s.pts} c={c} series={s.series} width={s.width} />
            ))}
            <HRule c={c} y={HEADROOM} series="lib-c4" />
            <Lbl c={c} at={[1000, HEADROOM]} dx={-4} dy={-7} anchor="end" series="lib-c4" bold>{narrowChart(c) ? 'headroom 0.08' : 'headroom 0.08 (Worked example 9.1)'}</Lbl>
            {[A, B].map((pt, i) => (
              <g key={i}>
                <line x1={c.sx(pt[0])} x2={c.sx(pt[0])} y1={c.sy(pt[1])} y2={c.sy(0)} style={{ stroke: 'var(--color-ink-muted)' }} strokeDasharray="3 3" strokeWidth={1.25} />
                <circle cx={c.sx(pt[0])} cy={c.sy(pt[1])} r={5.5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
              </g>
            ))}
            <HaloText x={c.sx(A[0]) - 9} y={c.sy(A[1]) - 12} anchor="end" bold>A</HaloText>
            <HaloText x={c.sx(B[0]) + 9} y={c.sy(B[1]) + 20} anchor="start" bold>B</HaloText>
            {!narrowChart(c) ? (
              <>
                <HaloText x={c.sx(A[0]) + 4} y={c.sy(0.2)} anchor="start" size={12}>A: n = 200: 0.095 &gt; headroom</HaloText>
                <HaloText x={c.sx(B[0]) + 14} y={c.sy(0.065) + 6} anchor="start" size={12}>B: n = 283: crosses headroom</HaloText>
              </>
            ) : null}
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'baseline accuracy p = 0.62 (thick)' },
          { series: 'lib-c2', text: 'p = 0.5' },
          { series: 'lib-c3', text: 'p = 0.9' },
          { series: 'lib-c4', text: 'headroom 0.08 (dashed)' },
        ]}
      />
      <Reading
        items={[
          `A: n = 200 gives a minimum detectable gain of ${f(A[1], 3)}, above the headroom of 0.08, so the gain cannot be certified.`,
          `B: n = 283 gives ${f(B[1], 4)}: the curve crosses the headroom.`,
          'Check values at n = 100: 0.1386 (p = 0.5), 0.1345 (p = 0.62), 0.0832 (p = 0.9). At n = 25 and p = 0.5: 0.2772.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i9-1 ───────────────────────── */

const I = ['I1', 'I2', 'I3']
const D = ['D1', 'D2', 'D3']

function BeliefPanel({ title, names, group, mark, label }: { title: string; names: string[]; group: Belief[]; mark: number; label: string }) {
  const ymax = useMemo(() => densityCeiling(group), [group])
  const curves = useMemo(() => group.map(betaCurve), [group])
  const yt = ymax <= 3 ? Array.from({ length: Math.floor(ymax / 0.5) + 1 }, (_, i) => i * 0.5).filter((_, i, a) => a.length <= 7 || i % 2 === 0) : niceTicks(0, ymax, 4)
  return (
    <Panel title={title}>
      <ChartPlot
        x={[0, 1]}
        y={[0, ymax]}
        xTicks={[0, 0.25, 0.5, 0.75, 1]}
        yTicks={yt}
        xFormat={(v) => f(v, 2)}
        yFormat={(v) => f(v, 1)}
        xLabel="success rate q"
        yLabel="density"
        label={label}
        height={() => 250}
      >
        {(c: ChartCtx) => (
          <g>
            {curves.map((pts, j) => (
              <Trace key={j} pts={pts} c={c} series={SER[j]} width={j === mark ? 4 : 2} opacity={mark >= 0 && j !== mark ? 0.75 : 1} />
            ))}
            {group.map((b, j) => (
              <line key={`m${j}`} x1={c.sx(betaMean(b))} x2={c.sx(betaMean(b))} y1={c.box.b} y2={c.box.b - 12} style={{ stroke: `var(--${SER[j]})` }} strokeWidth={3} />
            ))}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-muted">
        {names.map((n, j) => (
          <li key={n} className="inline-flex items-center gap-1.5">
            <span aria-hidden className="inline-block h-1 w-5" style={{ background: `var(--${SER[j]})`, height: j === mark ? 5 : 2 }} />
            <span className={j === mark ? 'font-semibold text-ink' : undefined}>{n}{j === mark ? ' (latest)' : ''}</span>
          </li>
        ))}
      </ul>
    </Panel>
  )
}

function I91() {
  const [history, setHistory] = useState<Minibatch[]>(DEFAULT_HISTORY)
  const [iSel, setISel] = useState<InstrKey>(0)
  const [dSel, setDSel] = useState<InstrKey>(1)
  const [B, setB] = useState(5)
  const [k, setK] = useState(4)
  const [reduced, setReduced] = useState(false)
  const [msg, setMsg] = useState('')
  const [seed, setSeed] = useState(0)
  const [draws, setDraws] = useState<{ I: number[]; D: number[] } | null>(null)
  const beliefs = useMemo(() => beliefsFrom(history), [history])
  const last = history[history.length - 1]
  const blocked = wouldExceedLimit(beliefs, iSel, dSel, B)
  const li = leader(beliefs.I)
  const ld = leader(beliefs.D)
  const reset = () => {
    setHistory(DEFAULT_HISTORY)
    setISel(0)
    setDSel(1)
    setB(5)
    setK(4)
    setReduced(false)
    setMsg('')
    setSeed(0)
    setDraws(null)
  }
  const onB = (v: number) => {
    setB(v)
    if (k > v) {
      setK(v)
      setReduced(true)
    }
  }
  const suggest = () => {
    const rand = mulberry32(seed * 104729 + 7)
    setSeed((s) => s + 1)
    setDraws({ I: beliefs.I.map((b) => betaSample(b, rand)), D: beliefs.D.map((b) => betaSample(b, rand)) })
  }
  const argmax = (a: number[]) => a.reduce((best, v, j) => (v > a[best] ? j : best), 0)
  const rows: { name: string; b: Belief }[] = [...beliefs.I.map((b, j) => ({ name: I[j], b })), ...beliefs.D.map((b, j) => ({ name: D[j], b }))]
  return (
    <Fig
      id="i9-1"
      number="9.2"
      kind="Interactive"
      title="MIPROv2-style beliefs: how minibatch results move a Bayesian surrogate."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Each curve is the current belief about the success rate of one instruction (left) or one demonstration set (right). Recording a minibatch shifts one curve in each panel; curves built from few examples are wide and overlap, so the search must keep trying alternatives."
    >
      <div className="flex flex-wrap gap-x-6 gap-y-3">
        <Toggle label="Instruction" value={String(iSel)} onChange={(v) => setISel(Number(v) as InstrKey)} options={I.map((n, j) => ({ value: String(j), label: n }))} />
        <Toggle label="Demo set" value={String(dSel)} onChange={(v) => setDSel(Number(v) as InstrKey)} options={D.map((n, j) => ({ value: String(j), label: n }))} />
      </div>
      <div className="mt-4">
        <ControlGrid max={2}>
          <SliderField label="Batch size B" value={B} min={1} max={20} step={1} unit="examples" format={(v) => String(v)} onChange={onB} />
          <div className="min-w-0">
            <SliderField label="Successes k" value={Math.min(k, B)} min={0} max={B} step={1} format={(v) => String(v)} onChange={(v) => { setK(v); setReduced(false) }} />
            {reduced ? <p className="mt-1 text-sm text-ink" role="status">Successes reduced to the batch size</p> : null}
          </div>
        </ControlGrid>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <ActionButton
          disabled={blocked}
          onClick={() => {
            setHistory((h) => [...h, { i: iSel, d: dSel, k: Math.min(k, B), B }])
            setMsg('')
          }}
        >
          Record minibatch
        </ActionButton>
        <ActionButton
          onClick={() => {
            if (history.length === 0) setMsg('Nothing to undo')
            else {
              setHistory((h) => h.slice(0, -1))
              setMsg('')
            }
          }}
        >
          Undo last
        </ActionButton>
        <ActionButton onClick={suggest}>Suggest next pair (Thompson)</ActionButton>
        <ResetButton onClick={reset} />
      </div>
      {blocked ? <StatusLine tone="warn">History limit reached: press Reset</StatusLine> : null}
      {msg ? <StatusLine>{msg}</StatusLine> : null}

      <div className="mt-6">
        <PanelGrid cols={2}>
          <BeliefPanel
            title="Instruction beliefs"
            names={I}
            group={beliefs.I}
            mark={last ? last.i : -1}
            label={`Beta densities for the three instructions: ${beliefs.I.map((b, j) => `${I[j]} Beta(${b.a}, ${b.b}) mean ${f(betaMean(b), 3)}`).join('; ')}.`}
          />
          <BeliefPanel
            title="Demonstration-set beliefs"
            names={D}
            group={beliefs.D}
            mark={last ? last.d : -1}
            label={`Beta densities for the three demonstration sets: ${beliefs.D.map((b, j) => `${D[j]} Beta(${b.a}, ${b.b}) mean ${f(betaMean(b), 3)}`).join('; ')}.`}
          />
        </PanelGrid>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm text-ink">
          <caption className="label-mono pb-1 text-left text-ink-muted">Beliefs</caption>
          <thead>
            <tr className="border-b border-line-strong text-ink-muted">
              <th className="py-1 pr-3 font-normal">Item</th>
              <th className="py-1 pr-3 font-normal">Belief</th>
              <th className="py-1 pr-3 font-normal">Mean</th>
              <th className="py-1 font-normal">Std dev</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-b border-line">
                <td className="py-1 pr-3 font-semibold">{r.name}</td>
                <td className="py-1 pr-3 font-mono">Beta({r.b.a}, {r.b.b})</td>
                <td className="py-1 pr-3 font-mono">{f(betaMean(r.b), 3)}</td>
                <td className="py-1 font-mono">{f(betaSd(r.b), 3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Lines>
        <p>
          Leading pair by mean: ({I[li.index]}, {D[ld.index]}){li.tie || ld.tie ? ' · tie' : ''}
        </p>
        <p>
          Pending minibatch: ({I[iSel]}, {D[dSel]}) with {Math.min(k, B)} successes of {B}; press Record minibatch to apply it
        </p>
        <p>Total examples recorded: {totalExamples(history)}</p>
        {draws ? (
          <p>
            Thompson draws: {draws.I.map((v, j) => `${I[j]} ${f(v, 3)}`).join(', ')}; {draws.D.map((v, j) => `${D[j]} ${f(v, 3)}`).join(', ')}. Suggested pair: ({I[argmax(draws.I)]}, {D[argmax(draws.D)]}) — illustrative, no belief changed.
          </p>
        ) : null}
      </Lines>
      <div className="mt-3">
        <p className="label-mono mb-1 text-ink-muted">Recorded minibatches</p>
        {history.length === 0 ? (
          <p className="text-sm text-ink-muted">None.</p>
        ) : (
          <ol className="flex flex-wrap gap-2 text-sm text-ink">
            {history.map((h, j) => (
              <li key={j} className="rounded-sm border px-2 py-1 font-mono" style={{ borderColor: j === history.length - 1 ? 'var(--lib-c4)' : 'var(--color-line-strong, currentColor)', borderWidth: j === history.length - 1 ? 2 : 1 }}>
                ({I[h.i]}, {D[h.d]}) {h.k}/{h.B}
              </li>
            ))}
          </ol>
        )}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f9-2 ───────────────────────── */

const CYCLE = ['sample', 'slot into program', 'minibatch', 'run and score', 'update beliefs']

function F92() {
  const mean3 = (g: Belief[]) => g.map((b) => f(betaMean(b), 3))
  const b = beliefsFrom(DEFAULT_HISTORY)
  const iM = mean3(b.I)
  const dM = mean3(b.D)
  const y2 = 230
  const y3 = 458
  const cyc0 = y3 + 180
  const H = cyc0 + CYCLE.length * 40 + 20
  return (
    <Fig
      id="f9-2"
      number="9.3"
      title="MIPROv2 in three steps: bootstrap, propose, search."
      evidence={['SYNTHESIS']}
      note="Steps 1 and 2 create candidates; step 3 chooses among them. The numbers in the beliefs table are the posterior means of Worked example 9.5."
    >
      <StaticFrame
        w={280}
        h={H}
        maxWidth={380}
        label={`MIPROv2 in three boxes. Step 1, bootstrap demonstrations: a training input, an LM program and a metric produce traces; good traces are kept as demonstration sets D1 to DN and the rest discarded. Step 2, grounded instruction proposal: a program summary, data summary, successful traces and a prompting tip feed a proposal LM that emits instructions I1 to IN. Step 3, search, repeated num_batches times with a full evaluation every few iterations: posterior means I1 ${iM[0]}, I2 ${iM[1]}, I3 ${iM[2]}; D1 ${dM[0]}, D2 ${dM[1]}, D3 ${dM[2]}; the cycle is sample, slot into program, minibatch, run and score, update beliefs.`}
      >
        {/* step 1 */}
        <Frame x={2} y={2} w={276} h={204} role="c1" dashed={false} />
        <DText x={12} y={18} lines={['1  Bootstrap demonstrations']} anchor="start" bold role="c1" halo={false} />
        <DBox x={10} y={30} w={80} h={36} lines={['Training', 'input']} role="muted" />
        <DBox x={100} y={30} w={80} h={36} lines={['LM', 'program']} role="c1" />
        <DBox x={190} y={30} w={80} h={36} lines={['Metric']} role="c4" />
        <DArrow pts={[[50, 66], [50, 80], [140, 80], [140, 90]]} width={1.5} head={7} />
        <DArrow pts={[[140, 66], [140, 90]]} width={1.5} head={7} />
        <DArrow pts={[[230, 66], [230, 80], [140, 80], [140, 90]]} width={1.5} head={7} />
        <DBox x={60} y={90} w={160} h={30} lines={['Run and score traces']} role="c1" fill={0.06} />
        <DArrow pts={[[90, 120], [70, 150]]} role="c2" width={2.2} head={8} />
        <DText x={34} y={140} lines={['keep']} role="c2" bold />
        <DArrow pts={[[190, 120], [210, 150]]} role="muted" width={1.8} head={8} dashed />
        <DText x={250} y={140} lines={['discard']} role="muted" />
        <DBox x={10} y={150} w={130} h={44} lines={['Demonstration', 'sets D1 … DN']} role="c1" />
        <DBox x={160} y={150} w={110} h={44} lines={['Discarded', 'traces']} role="muted" fill={0.04} dashed />
        <DArrow pts={[[140, 206], [140, y2]]} role="ink" width={1.8} head={8} />
        {/* step 2 */}
        <Frame x={2} y={y2} w={276} h={204} role="c2" dashed={false} />
        <DText x={12} y={y2 + 16} lines={['2  Grounded instruction proposal']} anchor="start" bold role="c2" halo={false} />
        <DBox x={10} y={y2 + 28} w={126} h={28} lines={['Program summary']} role="c2" fill={0.06} />
        <DBox x={144} y={y2 + 28} w={126} h={28} lines={['Data summary']} role="c2" fill={0.06} />
        <DBox x={10} y={y2 + 62} w={126} h={28} lines={['Successful traces']} role="c2" fill={0.06} />
        <DBox x={144} y={y2 + 62} w={126} h={28} lines={['Prompting tip']} role="c2" fill={0.06} />
        <DArrow pts={[[140, y2 + 94], [140, y2 + 112]]} width={1.6} head={8} />
        <DBox x={70} y={y2 + 112} w={140} h={30} lines={['Proposal LM']} role="c2" />
        <DArrow pts={[[140, y2 + 142], [140, y2 + 160]]} width={1.6} head={8} />
        <DBox x={10} y={y2 + 160} w={78} h={32} lines={['I1']} role="c2" />
        <DBox x={101} y={y2 + 160} w={78} h={32} lines={['I2']} role="c2" />
        <DBox x={192} y={y2 + 160} w={78} h={32} lines={['… IN']} role="c2" />
        <DArrow pts={[[140, y2 + 204], [140, y3]]} role="ink" width={1.8} head={8} />
        {/* step 3 */}
        <Frame x={2} y={y3} w={276} h={H - y3 - 4} role="c3" dashed={false} />
        <DText x={12} y={y3 + 16} lines={['3  Search']} anchor="start" bold role="c3" halo={false} />
        <DText x={12} y={y3 + 48} lines={['repeat num_batches times;', 'full evaluation every few iterations']} anchor="start" role="muted" halo={false} lh={15} />
        <DText x={10} y={y3 + 82} lines={['Instructions']} anchor="start" bold halo={false} />
        <DText x={150} y={y3 + 82} lines={['Demo sets']} anchor="start" bold halo={false} />
        {[0, 1, 2].map((j) => (
          <g key={j}>
            <DText x={10} y={y3 + 102 + j * 18} lines={[`I${j + 1}: ${iM[j]}`]} anchor="start" halo={false} />
            <DText x={150} y={y3 + 102 + j * 18} lines={[`D${j + 1}: ${dM[j]}`]} anchor="start" halo={false} />
          </g>
        ))}
        <DText x={140} y={y3 + 150} lines={['posterior means (Worked example 9.5)']} role="muted" halo={false} />
        {CYCLE.map((t, j) => (
          <g key={t}>
            <DBox x={30} y={cyc0 + j * 40} w={190} h={28} lines={[`${j + 1}. ${t}`]} role={j === 3 ? 'c4' : 'c3'} fill={0.1} />
            {j < CYCLE.length - 1 ? <DArrow pts={[[125, cyc0 + j * 40 + 28], [125, cyc0 + (j + 1) * 40]]} width={1.5} head={7} /> : null}
          </g>
        ))}
        <DArrow pts={[[220, cyc0 + 4 * 40 + 14], [262, cyc0 + 4 * 40 + 14], [262, cyc0 + 14], [220, cyc0 + 14]]} role="c3" width={2} head={8} />
      </StaticFrame>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demonstrations (step 1)' },
          { series: 'lib-c2', text: 'Instructions (step 2); “keep” arrow' },
          { series: 'lib-c3', text: 'Search loop (step 3)' },
          { series: 'lib-c4', text: 'Metric, and the run-and-score step' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f9-3 ───────────────────────── */

const GEPA_STEPS = [['Select a candidate', '(Pareto)'], ['Pick a module'], ['Run minibatch,', 'collect traces'], ['Feedback text'], ['Reflect and rewrite', 'the instruction'], ['Accept if better: evaluate', 'on validation, add to pool']]

function F93() {
  const m = GEPA_SCORES
  const best = columnMax(m)
  const prob = paretoProbabilities(m)
  const heat = (v: number) => `color-mix(in srgb, var(--lib-c1) ${Math.round(v * 80)}%, var(--color-paper))`
  const cols = 'grid-cols-[2rem_repeat(5,minmax(0,1fr))_3.4rem] @min-[30rem]:grid-cols-[2rem_repeat(5,minmax(0,1fr))_3.4rem_4.2rem]'
  const bh = 40
  const gap = 22
  return (
    <Fig
      id="f9-3"
      number="9.4"
      title="GEPA keeps every candidate that is best somewhere."
      evidence={['SYNTHESIS']}
      note="Outlined cells are the best score on each validation instance. A greedy rule would always choose C2, the best average; GEPA samples C1 more often because it is best on three instances."
    >
      <PanelGrid cols={2}>
        <Panel title="Scores on five validation instances">
          <div className="@container">
            <div role="table" aria-label="Candidate scores by validation instance" className="text-xs text-ink @min-[30rem]:text-sm">
              <div role="row" className={`grid ${cols} gap-1 pb-1 text-ink-muted`}>
                <span role="columnheader" className="sr-only">Candidate</span>
                {[1, 2, 3, 4, 5].map((j) => (
                  <span key={j} role="columnheader" className="text-center">#{j}</span>
                ))}
                <span role="columnheader" className="text-center">average</span>
                <span role="columnheader" className="hidden text-center @min-[30rem]:block">P(select)</span>
              </div>
              {m.map((row, i) => {
                const dom = dominatedBy(m, i)
                return (
                  <div key={i} className="mb-1">
                    <div role="row" className={`grid ${cols} items-stretch gap-1`} style={dom !== null ? { background: HATCH_BG } : undefined}>
                      <span role="rowheader" className="flex items-center font-semibold">C{i}</span>
                      {row.map((v, j) => {
                        const top = Math.abs(v - best[j]) < 1e-12
                        return (
                          <span
                            key={j}
                            role="cell"
                            className="rounded-sm py-1.5 text-center font-mono"
                            style={{ background: heat(v), outline: top ? '3px solid var(--lib-c4)' : undefined, outlineOffset: top ? -2 : undefined }}
                          >
                            {f(v, 1)}
                          </span>
                        )
                      })}
                      <span role="cell" className="flex items-center justify-center font-mono">{f(average(row), 2)}</span>
                      <span role="cell" className="hidden items-center justify-center font-mono @min-[30rem]:flex">{f(prob[i], 1)}</span>
                    </div>
                    {dom !== null ? <p className="px-1 pt-0.5 text-ink-muted">C{i} dominated by C{dom}</p> : null}
                  </div>
                )
              })}
            </div>
            <p className="mt-2 text-sm leading-snug text-ink-muted @min-[30rem]:hidden">
              P(select): {prob.map((p, i) => `C${i} ${f(p, 1)}`).join(', ')}
            </p>
            <p className="mt-2 text-sm leading-snug text-ink-muted">Frontier {'{'}C1, C2{'}'}: selection probabilities 0.6 and 0.4.</p>
          </div>
        </Panel>
        <Panel title="The GEPA loop">
          <StaticFrame
            w={280}
            h={6 * bh + 5 * gap + 12}
            maxWidth={320}
            label="GEPA loop with six steps: select a candidate by Pareto rule; pick a module; run a minibatch and collect traces; read the feedback text; reflect and rewrite the instruction; accept if better, evaluate on the validation set and add to the pool. An arrow returns from the last step to the first."
          >
            {GEPA_STEPS.map((l, j) => (
              <g key={j}>
                <DBox x={14} y={6 + j * (bh + gap)} w={232} h={bh} lines={l} role={j === 0 ? 'c1' : j === 5 ? 'c2' : 'c3'} fill={0.12} />
                {j < 5 ? <DArrow pts={[[130, 6 + j * (bh + gap) + bh], [130, 6 + (j + 1) * (bh + gap)]]} width={1.6} head={8} /> : null}
              </g>
            ))}
            <DArrow pts={[[246, 6 + 5 * (bh + gap) + bh / 2], [270, 6 + 5 * (bh + gap) + bh / 2], [270, 6 + bh / 2], [246, 6 + bh / 2]]} role="c3" width={2} head={8} />
          </StaticFrame>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Score: darker is higher (0 to 1)' },
          { series: 'lib-c4', text: 'Outlined: best on that instance' },
          { series: 'lib-ink', text: 'Hatched rows: dominated candidates' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i9-2 ───────────────────────── */

const R_DEFAULT = [1, 0, 0, 1, 0, 0]
const STATUS_TEXT = {
  'all-equal': 'All rewards equal: zero advantage, this group gives no gradient',
  'zero-advantage': 'zero advantage: no gradient',
  boundary: 'at the clip boundary',
  clipped: 'clipped: zero gradient',
  flows: 'gradient flows',
} as const

function I92() {
  const [r, setR] = useState<number[]>(R_DEFAULT)
  const [mode, setMode] = useState<SdMode>('population')
  const [j, setJ] = useState(0)
  const [rho, setRho] = useState(1.3)
  const [eps, setEps] = useState(0.2)
  const reset = () => {
    setR(R_DEFAULT)
    setMode('population')
    setJ(0)
    setRho(1.3)
    setEps(0.2)
  }
  const eq = allEqual(r)
  const m = mean(r)
  const sd = eq ? 0 : stdev(r, mode)
  const A = useMemo(() => advantages(r, mode), [r, mode])
  const Aj = A[j]
  const o = objective(Aj, rho, eps)
  const term = eq ? 0 : o.term
  const status = gradientStatus(Aj, rho, eps, eq)
  const cv = useMemo(() => objectiveCurve(Aj, eps), [Aj, eps])
  const sum = A.reduce((t, v) => t + v, 0)
  const msq = A.reduce((t, v) => t + v * v, 0) / A.length
  const yvals = cv.pts.map((p) => p[1])
  let lo = Math.min(0, ...yvals)
  let hi = Math.max(0, ...yvals)
  if (hi - lo < 1e-6) {
    lo = -1
    hi = 1
  }
  const pad = (hi - lo) * 0.1
  const yt = niceTicks(lo - pad, hi + pad, 5)
  const yLo = Math.min(lo - pad, yt[0])
  const yHi = Math.max(hi + pad, yt[yt.length - 1])
  const runs: { pts: [number, number][]; flat: boolean }[] = []
  cv.pts.forEach((p, idx) => {
    if (idx === 0) return
    const flat = cv.flat[idx - 1]
    const lastRun = runs[runs.length - 1]
    if (lastRun && lastRun.flat === flat) lastRun.pts.push(p)
    else runs.push({ flat, pts: [cv.pts[idx - 1], p] })
  })
  return (
    <Fig
      id="i9-2"
      number="9.5"
      kind="Interactive"
      title="GRPO's group advantage and the clipped objective."
      note="Bars show each output's advantage, its reward standardized within the group; the curve shows the clipped objective for one output as its probability ratio changes. Dashed segments are where the clip removes the gradient."
    >
      <ControlGrid>
        {r.map((v, i) => (
          <SliderField key={i} label={`Reward r${i + 1}`} value={v} min={0} max={1} step={0.05} format={(x) => f(x, 2)} onChange={(x) => setR((a) => a.map((y, k) => (k === i ? x : y)))} />
        ))}
      </ControlGrid>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
        <Toggle label="Standard deviation" value={mode} onChange={(v) => setMode(v as SdMode)} options={[{ value: 'population', label: 'population' }, { value: 'sample', label: 'sample' }]} />
        <Toggle label="Selected output j" value={String(j)} onChange={(v) => setJ(Number(v))} options={r.map((_, i) => ({ value: String(i), label: String(i + 1) }))} />
      </div>
      <div className="mt-4">
        <ControlGrid max={2}>
          <SliderField label="Ratio rho" value={rho} min={0.5} max={1.5} step={0.01} format={(x) => f(x, 2)} onChange={setRho} />
          <SliderField label="Epsilon" value={eps} min={0.05} max={0.4} step={0.01} format={(x) => f(x, 2)} onChange={setEps} />
        </ControlGrid>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <ActionButton onClick={() => setR([1, 1, 1, 1, 1, 1])}>All correct</ActionButton>
        <ResetButton onClick={reset} />
      </div>

      <p className="label-mono mb-2 mt-6 text-ink-muted">Advantage of each output</p>
      <ChartPlot
        x={[0.5, 6.5]}
        y={[-2.5, 2.5]}
        xTicks={[1, 2, 3, 4, 5, 6]}
        yTicks={[-2, -1, 0, 1, 2]}
        yFormat={(v) => f(v, 0)}
        xLabel="Output j"
        yLabel="Advantage"
        label={`Advantages of the six outputs: ${A.map((a, i) => `output ${i + 1} reward ${f(r[i], 2)} advantage ${f(a, 4)}`).join('; ')}. Output ${j + 1} is selected.`}
        height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.6)))}
      >
        {(c: ChartCtx) => {
          const wide = c.width >= 480
          return (
            <g>
              <HRule c={c} y={0} series="lib-ink" dashed={false} width={1.5} />
              {A.map((a, i) => (
                <g key={i}>
                  <SBar c={c} x={i + 1} w={0.6} to={a} series={a >= 0 ? 'lib-c1' : 'lib-c2'} opacity={i === j ? 1 : 0.6} />
                  {i === j ? <rect x={c.sx(i + 1 - 0.3)} y={Math.min(c.sy(0), c.sy(a))} width={c.sx(i + 1.3) - c.sx(i + 1 - 0.3)} height={Math.max(2, Math.abs(c.sy(a) - c.sy(0)))} fill="none" style={{ stroke: 'var(--color-ink)' }} strokeWidth={2} /> : null}
                  {wide ? (
                    <text x={c.sx(i + 1)} y={a >= 0 ? c.sy(0) + 16 : c.sy(0) - 18} textAnchor="middle" fontSize={12} style={{ fill: 'var(--color-ink)' }}>
                      <tspan x={c.sx(i + 1)}>{f(a, 4)}</tspan>
                      <tspan x={c.sx(i + 1)} dy={14}>r = {f(r[i], 2)}</tspan>
                    </text>
                  ) : (
                    <text transform={`translate(${c.sx(i + 1) + 4} ${a >= 0 ? c.sy(0) + 8 : c.sy(0) - 8}) rotate(-90)`} textAnchor={a >= 0 ? 'end' : 'start'} fontSize={12} style={{ fill: 'var(--color-ink)' }}>
                      {f(a, 4)} (r = {f(r[i], 2)})
                    </text>
                  )}
                </g>
              ))}
            </g>
          )
        }}
      </ChartPlot>

      <p className="label-mono mb-2 mt-6 text-ink-muted">Objective term for output {j + 1} against the ratio</p>
      <ChartPlot
        x={[0.5, 1.5]}
        y={[yLo, yHi]}
        xTicks={[0.5, 0.75, 1, 1.25, 1.5]}
        yTicks={yt}
        xFormat={(v) => f(v, 2)}
        yFormat={(v) => f(v, 1)}
        xLabel="probability ratio rho"
        yLabel="objective term"
        label={`Clipped objective term for output ${j + 1} with advantage ${f(Aj, 4)} against rho from 0.5 to 1.5, with the clip interval ${f(1 - eps, 2)} to ${f(1 + eps, 2)} shaded. Current rho ${f(rho, 2)}: objective term ${f(term, 4)}. Status: ${STATUS_TEXT[status]}.`}
        height={() => 260}
      >
        {(c: ChartCtx) => (
          <g>
            <rect x={c.sx(1 - eps)} y={c.box.t} width={c.sx(1 + eps) - c.sx(1 - eps)} height={c.box.b - c.box.t} style={{ fill: 'var(--lib-c3)', fillOpacity: 0.12 }} />
            {runs.map((rn, i) => (
              <Trace key={i} pts={rn.pts} c={c} series="lib-c3" width={2.75} dashed={rn.flat} />
            ))}
            <circle cx={c.sx(rho)} cy={c.sy(term)} r={6.5} style={{ fill: 'var(--lib-c4)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Positive advantage' },
          { series: 'lib-c2', text: 'Negative advantage' },
          { series: 'lib-c3', text: 'Objective term; dashed where the clip removes the gradient; shaded band = clip interval' },
          { series: 'lib-c4', text: 'Current ratio' },
        ]}
      />

      {eq ? <StatusLine tone="warn">All rewards equal: zero advantage, this group gives no gradient</StatusLine> : null}
      <Lines>
        <p>Mean = {f(m, 4)}</p>
        <p>Standard deviation ({mode}) = {f(sd, 4)}</p>
        <p>Advantages: {A.map((a) => f(a, 4)).join(', ')}</p>
        <p>Sum of advantages = {f(sum, 4)}</p>
        <p>Mean of squared advantages = {f(msq, 4)}</p>
      </Lines>
      <Lines>
        <p className="font-semibold">Output {j + 1}</p>
        <p>Advantage Â = {f(Aj, 4)}</p>
        <p>ρÂ = {f(eq ? 0 : o.unclipped, 4)}</p>
        <p>Clipped term = {f(eq ? 0 : o.clipped, 4)}</p>
        <p>Objective term = {f(term, 4)}</p>
        <p>Gradient status: {STATUS_TEXT[status]}</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f9-4 ───────────────────────── */

function Model({ x, y, w, h, lines, trained, dashed }: { x: number; y: number; w: number; h: number; lines: string[]; trained?: boolean; dashed?: boolean }) {
  return <DBox x={x} y={y} w={w} h={h} lines={lines} role={trained ? 'c1' : 'muted'} fill={trained ? 0.45 : 0} dashed={dashed} titleLines={1} />
}
const Up = (a: Pnt, b: Pnt, role: Role = 'ink') => <DArrow pts={[a, b]} role={role} width={1.5} head={7} />

function F94() {
  return (
    <Fig
      id="f9-4"
      number="9.6"
      title="PPO needs four models and per-token advantages; GRPO needs three and a group."
      evidence={['SYNTHESIS']}
      note="Trained models are filled; frozen ones are outlined. In PPO the KL penalty enters the per-token reward and a value model supplies per-token baselines; in GRPO the group's mean reward is the baseline and the KL is a separate per-token term in the loss."
    >
      <PanelGrid cols={2}>
        <Panel
          title="PPO"
          footer={
            <>
              <p className="font-semibold text-ink">4 models in memory, 2 trained</p>
              <p>Exercise 15 (7-billion-parameter models, 2 bytes per frozen and 16 per trained parameter): 252 GB.</p>
            </>
          }
        >
          <StaticFrame w={280} h={470} maxWidth={360} label="PPO pipeline. Question q goes to the trained Policy Model, which produces output o. The frozen Reference Model gives a KL per token and the frozen Reward Model gives one reward for the entire output; they combine into a per-token reward. The trained Value Model gives a per-token value. A GAE box turns these into advantages A1 to AT.">
            <DBox x={100} y={4} w={80} h={26} lines={['question q']} role="muted" fill={0.04} />
            {Up([140, 30], [140, 52])}
            <Model x={70} y={52} w={140} h={42} lines={['Policy Model', '(trained)']} trained />
            {Up([140, 94], [140, 116])}
            <DBox x={100} y={116} w={80} h={26} lines={['output o']} role="muted" fill={0.04} />
            {Up([120, 142], [68, 176])}
            {Up([160, 142], [212, 176])}
            <Model x={6} y={176} w={124} h={44} lines={['Reference Model', '(frozen)']} />
            <Model x={150} y={176} w={124} h={44} lines={['Reward Model', '(frozen)']} />
            {Up([68, 220], [108, 282])}
            {Up([212, 220], [172, 282])}
            <DText x={60} y={254} lines={['KL per token']} role="ink" />
            <DText x={222} y={252} lines={['one reward for', 'entire output']} role="ink" />
            <DBox x={60} y={282} w={160} h={30} lines={['per-token reward']} role="c3" />
            {Up([112, 312], [112, 392])}
            <Model x={150} y={330} w={124} h={44} lines={['Value Model', '(trained)']} trained />
            {Up([212, 374], [172, 392])}
            <DText x={228} y={392} lines={['per-token value']} role="ink" />
            <DBox x={50} y={392} w={180} h={44} lines={['GAE', 'advantages A1 … AT']} role="c3" titleLines={1} />
          </StaticFrame>
        </Panel>
        <Panel
          title="GRPO"
          footer={
            <>
              <p className="font-semibold text-ink">3 models in memory, 1 trained</p>
              <p>Exercise 15: 140 GB (126 GB with a programmatic verifier).</p>
            </>
          }
        >
          <StaticFrame w={280} h={470} maxWidth={360} label="GRPO pipeline. Question q goes to the trained Policy Model, which produces a group of outputs o1 to oG. A frozen reward model or verifier, which may be a program, gives rewards r1 to rG. A group z-score step gives advantages A-hat 1 to A-hat G. The frozen Reference Model gives a token-level KL that feeds directly into the loss together with the advantages.">
            <DBox x={100} y={4} w={80} h={26} lines={['question q']} role="muted" fill={0.04} />
            {Up([140, 30], [140, 52])}
            <Model x={70} y={52} w={140} h={42} lines={['Policy Model', '(trained)']} trained />
            {Up([140, 94], [140, 116])}
            <DBox x={60} y={116} w={160} h={34} lines={['group of outputs', 'o1 … oG']} role="muted" fill={0.04} />
            {Up([100, 150], [70, 184])}
            {Up([180, 150], [212, 184])}
            <Model x={6} y={184} w={132} h={62} lines={['Reward Model or', 'verifier (frozen)', 'may be a program']} dashed />
            <Model x={156} y={184} w={118} h={46} lines={['Reference Model', '(frozen)']} />
            {Up([70, 246], [70, 272])}
            <DBox x={20} y={272} w={100} h={28} lines={['r1 … rG']} role="muted" fill={0.04} />
            {Up([70, 300], [70, 322])}
            <DBox x={10} y={322} w={120} h={28} lines={['group z-score']} role="c3" />
            {Up([70, 350], [70, 372])}
            <DBox x={10} y={372} w={120} h={28} lines={['Â1 … ÂG']} role="c3" />
            {Up([70, 400], [70, 424])}
            <DArrow pts={[[212, 230], [212, 424]]} role="ink" width={1.5} head={7} />
            <DText x={226} y={330} lines={['token-level', 'KL']} anchor="middle" role="ink" />
            <DBox x={20} y={424} w={240} h={30} lines={['Loss']} role="c4" />
          </StaticFrame>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Trained model (filled)' },
          { series: 'lib-ink', text: 'Frozen model (outlined; dashed = may be a program)' },
          { series: 'lib-c3', text: 'Derived quantity' },
          { series: 'lib-c4', text: 'Loss' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f9-5 ───────────────────────── */

function F95() {
  const grid: { key: string; role: Role | null; text: string; sub?: string }[] = [
    { key: 'sft', role: 'c1', text: 'SFT', sub: 'dense signal on the teacher’s sequences' },
    { key: 'rl', role: 'c2', text: 'RL', sub: 'sparse reward on the student’s own sequences' },
    { key: 'opd', role: 'c3', text: 'On-policy distillation', sub: 'dense teacher grades on the student’s own sequences' },
    { key: 'none', role: null, text: '(not used here)' },
  ]
  const [sft, rl, opd, none] = grid
  const Cell = ({ c }: { c: (typeof grid)[number] }) => (
    <div
      className="min-w-0 rounded-sm border px-2 py-2 text-sm leading-snug text-ink"
      style={{ borderColor: c.role ? roleColour(c.role) : 'var(--color-line-strong, currentColor)', background: c.role ? tint(c.role, 18) : HATCH_BG, borderWidth: c.key === 'opd' ? 3 : 1 }}
    >
      <span className="block font-semibold">{c.text}</span>
      {c.sub ? <span className="block text-ink-muted">{c.sub}</span> : null}
    </div>
  )
  const tokens = [1, 2, 3, 4]
  return (
    <Fig
      id="f9-5"
      number="9.7"
      title="Off-policy or on-policy, sparse or dense: where on-policy distillation sits."
      evidence={['SYNTHESIS']}
      note="SFT learns dense targets on the teacher's sequences, RL sparse rewards on the student's own sequences, and on-policy distillation dense teacher grades on the student's own sequences. In the example, almost all the blame falls on the one token where the student diverged from the teacher."
    >
      <PanelGrid cols={2}>
        <Panel title="A. Where each method sits">
          <div className="@container">
            <p className="label-mono mb-1 text-ink-muted">training sequences from:</p>
            <div className="grid grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,1fr)] gap-1.5">
              <span />
              <span className="text-sm font-semibold text-ink">teacher (off-policy)</span>
              <span className="text-sm font-semibold text-ink">student (on-policy)</span>
              <span className="self-center text-sm font-semibold text-ink">signal: dense (every token)</span>
              <Cell c={sft} />
              <Cell c={opd} />
              <span className="self-center text-sm font-semibold text-ink">signal: sparse (one per episode)</span>
              <Cell c={none} />
              <Cell c={rl} />
            </div>
          </div>
        </Panel>
        <Panel title="B. Per-token advantage −ln(π_θ / π_T), Worked example 9.12">
          <ChartPlot
            x={[0.5, 9.5]}
            y={[-2.5, 0.5]}
            xTicks={[1, 2, 3, 4, 6, 7, 8, 9]}
            xFormat={(v) => String(v <= 4 ? v : v - 5)}
            yTicks={[-2.5, -2, -1.5, -1, -0.5, 0, 0.5]}
            yFormat={(v) => f(v, 1)}
            xLabel="token position"
            yLabel="per-token advantage"
            label={`Per-token advantages. On-policy distillation, tokens 1 to 4: ${OPD_ADVANTAGES.map((v) => f(v, 4)).join(', ')}. Token 3 is highlighted: the student chose a token the teacher gives 0.05. RL for comparison, illustrative: the same advantage ${RL_ILLUSTRATIVE} for every token.`}
            height={(w) => Math.round(Math.min(340, Math.max(280, w * 0.75)))}
          >
            {(c: ChartCtx) => (
              <g>
                <HatchDef id="uc64-f95-hatch" series="muted" />
                <HRule c={c} y={0} series="lib-ink" dashed={false} width={1.5} />
                <VRule c={c} x={5} y0={-2.5} y1={0.5} series="muted" dotted />
                {tokens.map((t, i) => {
                  const v = OPD_ADVANTAGES[i]
                  return (
                    <g key={t}>
                      <SBar c={c} x={t} w={0.7} to={v} series={t === 3 ? 'lib-c4' : 'lib-c3'} opacity={0.9} />
                      <HaloText x={c.sx(t)} y={v >= 0 ? c.sy(v) - 5 : c.sy(v) + 15} anchor="middle" size={11} bold={t === 3}>{f(v, 4)}</HaloText>
                    </g>
                  )
                })}
                {tokens.map((t) => (
                  <rect key={`rl${t}`} x={c.sx(t + 5 - 0.35)} y={c.sy(0)} width={c.sx(t + 5 + 0.35) - c.sx(t + 5 - 0.35)} height={c.sy(RL_ILLUSTRATIVE) - c.sy(0)} style={{ fill: 'url(#uc64-f95-hatch)', stroke: 'var(--color-ink-muted)' }} strokeWidth={1.25} />
                ))}
                <HaloText x={c.sx(7.5)} y={c.sy(-1.15)} anchor="middle" size={11}>−0.5 each</HaloText>
                <HaloText x={c.sx(7.5)} y={c.sy(-1.15) + 14} anchor="middle" size={11}>(illustrative)</HaloText>
              </g>
            )}
          </ChartPlot>
          <Key
            items={[
              { series: 'lib-c3', text: 'On-policy distillation (tokens 1 to 4)' },
              { series: 'lib-c4', text: 'Token 3: student chose a token the teacher gives 0.05' },
              { series: 'lib-ink', text: 'Hatched: RL, same advantage for every token (illustrative)' },
            ]}
          />
        </Panel>
      </PanelGrid>
      <Reading items={[`Per-token advantages for tokens 1 to 4: ${OPD_ADVANTAGES.map((v) => f(v, 4)).join(', ')}. RL gives one value to all four tokens.`]} />
    </Fig>
  )
}

/** Dispatcher for chapter 9 figures. */
export function Ch09Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f9-1':
      return <F91 />
    case 'i9-1':
      return <I91 />
    case 'f9-2':
      return <F92 />
    case 'f9-3':
      return <F93 />
    case 'i9-2':
      return <I92 />
    case 'f9-4':
      return <F94 />
    case 'f9-5':
      return <F95 />
    default:
      return null
  }
}
