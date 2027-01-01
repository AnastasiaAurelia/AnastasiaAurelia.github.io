import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { DArrow, DBox, DText, DiagramFrame, Fig, HRule, Key, Lbl, Trace, VRule, f, roleColour, type Pnt } from './shared'
import { Card, DownArrow, HBarRow, StackBar, Tag } from './blocks'
import { MarkList, NumMark, StatusLine, Swatch, tint } from './marks'
import { Frame } from './parts'
import {
  COMMANDS,
  COST_REGRADE,
  COST_RERUN,
  TRIALS,
  classify,
  confusion,
  correctedEstimate,
  costFor,
  crossingPoint,
  observedRate,
  precision,
  seAt,
  trajectoryStats,
  trialOnlySe,
  trialShare,
  varianceModel,
  verifierKind,
  type Category,
} from './math-ch10'

const money = (v: number): string => `$${v.toFixed(2)}`
const signed = (v: number, d = 3): string => (v >= 0 && Math.abs(v) > 0.5 * 10 ** -d ? '+' : '') + f(v, d)

/* ───────────────────────── f10-1 ───────────────────────── */

const FILES: { name: string; y: number; role: 'c1' | 'c2' | 'c3'; to: string }[] = [
  { name: 'instruction.md', y: 60, role: 'c1', to: 'agent' },
  { name: 'environment/Dockerfile', y: 92, role: 'c1', to: 'agent' },
  { name: 'tests/test.sh', y: 130, role: 'c2', to: 'verifier' },
  { name: 'tests/test_outputs.py', y: 160, role: 'c2', to: 'verifier' },
  { name: 'solution/solve.sh', y: 192, role: 'c3', to: 'oracle' },
]

function FileRow({ x, y, name, role, tag, size = 11.5 }: { x: number; y: number; name: string; role: 'c1' | 'c2' | 'c3'; tag?: string; size?: number }) {
  return (
    <g>
      <rect x={x} y={y - 9} width={5} height={18} style={{ fill: roleColour(role) }} />
      <text x={x + 12} y={y + 4} fontSize={size} className="font-mono" style={{ fill: 'var(--color-ink)' }}>
        {name}
      </text>
      {tag ? (
        <text x={x + 236} y={y + 4} fontSize={size} textAnchor="end" style={{ fill: 'var(--color-ink-muted)' }}>
          {tag}
        </text>
      ) : null}
    </g>
  )
}

/** Crossed-out arrow: a red arrow with an X over its middle. */
function Crossed({ pts }: { pts: [Pnt, Pnt] }) {
  const mx = (pts[0][0] + pts[1][0]) / 2
  const my = (pts[0][1] + pts[1][1]) / 2
  return (
    <g>
      <DArrow pts={pts} role="c4" width={2.2} />
      <line x1={mx - 7} y1={my - 7} x2={mx + 7} y2={my + 7} style={{ stroke: 'var(--lib-c4)' }} strokeWidth={3} />
      <line x1={mx - 7} y1={my + 7} x2={mx + 7} y2={my - 7} style={{ stroke: 'var(--lib-c4)' }} strokeWidth={3} />
    </g>
  )
}

function WideF101() {
  return (
    <>
      <Frame x={6} y={10} w={198} h={214} dashed={false} />
      <DText x={105} y={30} lines={['Task folder']} bold halo={false} size={13} />
      {FILES.map((r) => (
        <FileRow key={r.name} x={14} y={r.y} name={r.name} role={r.role} />
      ))}
      <DBox x={268} y={10} w={140} h={86} lines={['Agent container', 'agent harness', '+ model', 'bash tool']} titleLines={1} role="c1" />
      <DBox x={466} y={10} w={148} h={160} lines={['Verifier environment', 'tests/ + artefact']} titleLines={1} role="c2" />
      <DBox x={268} y={180} w={140} h={50} lines={['Oracle', '(reference run)']} titleLines={1} role="c3" />
      <DArrow pts={[[204, 60], [236, 60], [236, 40], [268, 40]]} role="c1" />
      <DArrow pts={[[204, 92], [236, 92], [236, 72], [268, 72]]} role="c1" />
      <DArrow pts={[[408, 53], [466, 53]]} role="c1" width={4.5} head={11} />
      <DArrow pts={[[204, 130], [466, 130]]} role="c2" />
      <DArrow pts={[[204, 160], [466, 160]]} role="c2" />
      <DArrow pts={[[204, 192], [236, 192], [236, 205], [268, 205]]} role="c3" />
      <DArrow pts={[[408, 205], [490, 205], [490, 170]]} role="c3" dashed />
      <Crossed pts={[[330, 126], [330, 100]]} />
      <DText x={342} y={113} lines={['never']} anchor="start" role="c4" bold size={12.5} />
      <DArrow pts={[[580, 170], [580, 208]]} role="c2" />
      <circle cx={580} cy={238} r={29} style={{ fill: tint('c2', 14), stroke: 'var(--lib-c2)' }} strokeWidth={2} />
      <DText x={580} y={238} lines={['reward']} halo={false} size={12} />
      <DText x={580} y={284} lines={['reward + logs']} halo={false} size={12} />
      <NumMark x={236} y={50} n={1} role="c1" />
      <NumMark x={236} y={82} n={2} role="c1" />
      <NumMark x={437} y={53} n={3} role="c1" />
      <NumMark x={400} y={145} n={4} role="c2" />
      <NumMark x={580} y={189} n={5} role="c2" />
      <NumMark x={243} y={225} n={6} role="c3" />
      <NumMark x={450} y={205} n={7} role="c3" />
    </>
  )
}

function NarrowF101() {
  return (
    <>
      <Frame x={4} y={4} w={252} h={170} dashed={false} />
      <DText x={130} y={22} lines={['Task folder']} bold halo={false} size={13} />
      {FILES.map((r, i) => (
        <FileRow key={r.name} x={10} y={50 + i * 25} name={r.name} role={r.role} tag={`→ ${r.to}`} size={11.5} />
      ))}
      <DBox x={4} y={210} w={120} h={56} lines={['Agent container', 'harness + model', '+ bash tool']} titleLines={1} role="c1" />
      <DBox x={136} y={210} w={120} h={56} lines={['Oracle', '(reference run)']} titleLines={1} role="c3" />
      <DBox x={4} y={296} w={252} h={64} lines={['Verifier environment', 'tests/ + artefact']} titleLines={1} role="c2" />
      <DArrow pts={[[30, 174], [30, 210]]} role="c1" />
      <DArrow pts={[[64, 174], [64, 210]]} role="c1" />
      <Crossed pts={[[100, 176], [100, 207]]} />
      <DText x={112} y={192} lines={['never']} anchor="start" role="c4" bold size={12} />
      <DArrow pts={[[196, 174], [196, 210]]} role="c3" />
      <DArrow pts={[[40, 266], [40, 296]]} role="c1" width={4.5} head={11} />
      <DArrow pts={[[196, 266], [196, 296]]} role="c3" dashed />
      <DArrow pts={[[256, 112], [268, 112], [268, 330], [256, 330]]} role="c2" />
      <DArrow pts={[[130, 360], [130, 388]]} role="c2" />
      <circle cx={130} cy={412} r={24} style={{ fill: tint('c2', 14), stroke: 'var(--lib-c2)' }} strokeWidth={2} />
      <DText x={130} y={412} lines={['reward']} halo={false} size={11.5} />
      <DText x={164} y={412} lines={['reward + logs']} anchor="start" halo={false} size={12} />
      <NumMark x={47} y={192} n={1} role="c1" />
      <NumMark x={81} y={192} n={2} role="c1" />
      <NumMark x={214} y={192} n={6} role="c3" />
      <NumMark x={58} y={281} n={3} role="c1" />
      <NumMark x={214} y={281} n={7} role="c3" />
      <NumMark x={268} y={222} n={4} role="c2" />
      <NumMark x={148} y={374} n={5} role="c2" />
    </>
  )
}

function F101() {
  return (
    <Fig
      id="f10-1"
      number="10.1"
      title="The life of one trial: what the agent's container receives, what is held back, and what the verifier sees."
      evidence={['SYNTHESIS']}
      note="Arrows show which files travel where. The agent works only with the instruction and the machine built from the Dockerfile; the tests join at grading time, so the agent cannot read or edit them. The oracle path checks that a correct answer is accepted."
    >
      <DiagramFrame
        w={620}
        h={300}
        minWidth={620}
        maxWidth={640}
        label="Task folder with five files: instruction.md and environment/Dockerfile go to the agent container; tests/test.sh and tests/test_outputs.py are brought into the verifier environment at grading time and never enter the agent container; solution/solve.sh feeds only the oracle. The agent container passes its artefact or final state to the verifier, which writes a reward and logs. The oracle must score full reward."
        narrow={{ w: 280, h: 446, maxWidth: 440, children: <NarrowF101 /> }}
      >
        <WideF101 />
      </DiagramFrame>
      <MarkList
        items={[
          'prompt: instruction.md is given to the agent as its task.',
          'builds machine: environment/Dockerfile builds the agent’s container.',
          'artefact / final state (thick arrow): the only thing that crosses from the agent to the verifier.',
          'brought in at grading time: tests/test.sh and tests/test_outputs.py join the verifier; the crossed red arrow marks where they never go: into the agent’s container.',
          'reward + logs: the verifier writes a reward and its logs.',
          'solution/solve.sh feeds only the oracle (reference run).',
          'dashed: the oracle’s result goes to the verifier and must score full reward.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i10-1 ───────────────────────── */

const poly = (c: ChartCtx, pts: [number, number][]): string => pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${c.sx(x).toFixed(2)},${c.sy(y).toFixed(2)}`).join('') + 'Z'

function I101() {
  const [p, setP] = useState(0.3)
  const [s, setS] = useState(0.9)
  const [t, setT] = useState(0.9)
  const reset = () => {
    setP(0.3)
    setS(0.9)
    setT(0.9)
  }
  const kind = verifierKind(s, t)
  const obs = observedRate(p, s, t)
  const pStar = crossingPoint(s, t)
  const prec = precision(p, s, t)
  const corr = correctedEstimate(obs, s, t)
  const cm = confusion(p, s, t)
  const line = (x: number) => observedRate(x, s, t)
  const diag: [number, number][] = [[0, 0], [1, 1]]
  const lineEnds: [number, number][] = [[0, line(0)], [1, line(1)]]
  return (
    <Fig
      id="i10-1"
      number="10.2"
      kind="Interactive"
      title="How a leaky verifier distorts the score you read off the leaderboard."
      note="Horizontal: the true success rate; vertical: the pass rate the benchmark reports. Sensitivity s is the fraction of real successes the verifier passes; specificity t is the fraction of real failures it fails. The line crosses the diagonal at p*, below which the benchmark inflates."
    >
      <ControlGrid max={3}>
        <SliderField label="True success rate p" value={p} min={0} max={1} step={0.01} format={(v) => f(v, 2)} onChange={setP} />
        <SliderField label="Sensitivity s" value={s} min={0} max={1} step={0.01} format={(v) => f(v, 2)} onChange={setS} />
        <SliderField label="Specificity t" value={t} min={0} max={1} step={0.01} format={(v) => f(v, 2)} onChange={setT} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[0, 1]}
          y={[0, 1]}
          xTicks={(w) => (w < 430 ? [0, 0.2, 0.4, 0.6, 0.8, 1] : [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1])}
          yTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]}
          xFormat={(v) => f(v, 1)}
          yFormat={(v) => f(v, 1)}
          xLabel="true success rate p"
          yLabel="observed pass rate"
          height={(w) => Math.round(Math.min(400, Math.max(280, w * 0.75)))}
          label={`Observed pass rate against true success rate. Dashed diagonal y equals p. Line from ${f(line(0), 3)} at p equals 0 to ${f(line(1), 3)} at p equals 1. ${pStar === null ? 'No crossing point.' : `Crossing at p star ${f(pStar, 3)}.`} Current p ${f(p, 2)} gives observed ${f(obs, 3)}.`}
        >
          {(c: ChartCtx) => (
            <g>
              {kind === 'normal' || kind === 'anti' ? (
                <g>
                  {pStar !== null && pStar > 0 ? <path d={poly(c, [[0, line(0)], [pStar, pStar], [0, 0]])} style={{ fill: 'var(--lib-c4)' }} fillOpacity={0.2} /> : null}
                  {pStar !== null && pStar < 1 ? <path d={poly(c, [[pStar, pStar], [1, line(1)], [1, 1]])} style={{ fill: 'var(--lib-c3)' }} fillOpacity={0.2} /> : null}
                </g>
              ) : kind === 'noInfo' ? (
                <path d={poly(c, [[0, line(0)], [1, line(1)], [1, 1], [0, 0]])} style={{ fill: 'var(--lib-c3)' }} fillOpacity={0.15} />
              ) : null}
              <Trace pts={diag} c={c} series="muted" dashed width={1.75} />
              <Trace pts={lineEnds} c={c} series="lib-c1" width={3} />
              <VRule c={c} x={p} y0={0} y1={obs} series="lib-c2" />
              <HRule c={c} y={obs} x0={0} x1={p} series="lib-c2" />
              <circle cx={c.sx(p)} cy={c.sy(obs)} r={5.5} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
              {pStar !== null ? (
                <g>
                  <circle cx={c.sx(pStar)} cy={c.sy(pStar)} r={6} style={{ fill: 'var(--lib-c4)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
                  <Lbl c={c} at={[pStar, pStar]} dx={10} dy={20} series="lib-c4" bold>
                    p*
                  </Lbl>
                </g>
              ) : null}
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'observed = (1 − t) + p(s + t − 1)' },
          { series: 'lib-ink', text: 'diagonal: observed = p (dashed)' },
          { series: 'lib-c2', text: 'current p' },
          { series: 'lib-c4', text: 'inflation (line above diagonal) and p*' },
          { series: 'lib-c3', text: 'deflation (line below)' },
        ]}
      />
      {kind === 'noInfo' ? <StatusLine tone="warn">The verifier carries no information: observed rate does not depend on p; correction undefined</StatusLine> : null}
      {kind === 'anti' ? <StatusLine tone="warn">Worse than a coin flip: the verifier is anti-correlated with success</StatusLine> : null}
      {kind === 'perfect' ? <StatusLine>Perfect verifier: no p* is needed, the line is the diagonal</StatusLine> : null}
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="Observed pass rate" value={f(obs, 3)} />
          <Stat label="Gap = observed − p" value={signed(obs - p)} />
          <Stat label="Precision" value={prec === null ? 'no passes' : f(prec, 3)} />
          <Stat label="Crossing point p*" value={kind === 'perfect' ? 'any p' : pStar === null ? '—' : f(pStar, 3)} />
          <Stat label="Corrected estimate" value={kind === 'noInfo' ? '—' : corr === null ? 'unreliable' : f(corr, 3)} />
        </StatGrid>
      </div>
      <div className="mt-4 max-w-md">
        <p className="label-mono mb-1 text-ink-muted">Expected confusion matrix, N = 200 trials</p>
        <table className="w-full border-collapse text-center text-sm text-ink">
          <thead>
            <tr className="text-ink-muted">
              <th className="p-1 text-left font-normal"> </th>
              <th className="p-1 font-normal">verifier passes</th>
              <th className="p-1 font-normal">verifier fails</th>
            </tr>
          </thead>
          <tbody aria-live="polite">
            <tr>
              <th className="p-1 text-left font-normal text-ink-muted">truly succeeded</th>
              <td className="border border-line p-2 font-mono" style={{ background: tint('c2', 18) }}>TP {f(cm.tp, 1)}</td>
              <td className="border border-line p-2 font-mono" style={{ background: tint('c4', 18) }}>FN {f(cm.fn, 1)}</td>
            </tr>
            <tr>
              <th className="p-1 text-left font-normal text-ink-muted">truly failed</th>
              <td className="border border-line p-2 font-mono" style={{ background: tint('c4', 18) }}>FP {f(cm.fp, 1)}</td>
              <td className="border border-line p-2 font-mono" style={{ background: tint('c2', 18) }}>TN {f(cm.tn, 1)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f10-2 ───────────────────────── */

const STAGES: { n: number; label: string; note: string; w: number; role: 'c1' | 'c2' | 'c3' | 'c4' }[] = [
  { n: 1, label: 'Static checks', note: 'lint, anti-patterns', w: 880, role: 'c1' },
  { n: 2, label: 'Agent judge on the task', note: 'underspecified or hackable?', w: 740, role: 'c1' },
  { n: 3, label: 'Oracle agent (reference solution must pass)', note: 'solvable? verifier accepts a correct answer', w: 600, role: 'c2' },
  { n: 4, label: 'Frontier agents + agent judge on trajectories', note: 'are failures fair?', w: 460, role: 'c3' },
  { n: 5, label: 'Cheat agents (must fail)', note: 'can a pass be faked?', w: 320, role: 'c4' },
]

function F102() {
  const group = (title: string, items: typeof STAGES) => (
    <div className="min-w-0 border-l-4 pl-3" style={{ borderColor: 'var(--color-line-strong, currentColor)' }}>
      <p className="label-mono mb-2 text-ink-muted">{title}</p>
      <div className="space-y-1">
        {items.map((s, i) => (
          <div key={s.n}>
            <HBarRow label={`${s.n} ${s.label}`} note={s.note} pct={(s.w / 880) * 100} role={s.role} />
            {i < items.length - 1 ? <DownArrow /> : null}
          </div>
        ))}
      </div>
    </div>
  )
  return (
    <Fig
      id="f10-2"
      number="10.3"
      title="A task is released only after surviving five increasingly expensive checks."
      evidence={['SYNTHESIS']}
      note="Stages run from cheapest at the top to most expensive at the bottom. A defect that slips past one stage may be caught by a later one of a different kind. The pipeline follows the lecture's task QA slide."
    >
      <div role="group" aria-label="Five stages in order: static checks, agent judge on the task, oracle agent, frontier agents with agent judge on trajectories, cheat agents; then the released versioned task. Stages 1 and 2 find problems by reading; stages 3 to 5 find problems by running.">
        {group('Find problems by reading', STAGES.slice(0, 2))}
        <DownArrow />
        {group('Find problems by running', STAGES.slice(2))}
        <DownArrow />
        <Card role="muted" title="Released task (versioned)" />
      </div>
    </Fig>
  )
}

/* ───────────────────────── i10-2 ───────────────────────── */

const KS = Array.from({ length: 20 }, (_, i) => i + 1)

function I102() {
  const [g0, setG0] = useState(30)
  const [g1, setG1] = useState(29)
  const [gh, setGh] = useState(30)
  const [k, setK] = useState(1)
  const reset = () => {
    setG0(30)
    setG1(29)
    setGh(30)
    setK(1)
  }
  const m = useMemo(() => varianceModel({ g0, g1, gh }), [g0, g1, gh])
  const curves = useMemo(
    () => (m ? { se: KS.map((kk) => [kk, seAt(m, kk)] as [number, number]), trial: KS.map((kk) => [kk, trialOnlySe(m, kk)] as [number, number]) } : null),
    [m],
  )
  const ymax = m ? Math.max(0.07, Math.ceil(seAt(m, 1) * 105) / 100) : 0.07
  const share = m ? trialShare(m, k) : 0
  return (
    <Fig
      id="i10-2"
      number="10.4"
      kind="Interactive"
      title="How much of a benchmark score's uncertainty comes from trials, and how much from tasks."
      note="The three groups are tasks the agent never solves, always solves, and solves half the time. With one trial per task the variance is the Bernoulli value pbar(1 − pbar)/n; more trials lower only the trial share."
    >
      <ControlGrid max={2}>
        <SliderField label="Tasks with p = 0 (never solved)" value={g0} min={0} max={200} step={1} format={(v) => String(v)} onChange={setG0} />
        <SliderField label="Tasks with p = 1 (always solved)" value={g1} min={0} max={200} step={1} format={(v) => String(v)} onChange={setG1} />
        <SliderField label="Tasks with p = 0.5" value={gh} min={0} max={200} step={1} format={(v) => String(v)} onChange={setGh} />
        <SliderField label="Trials per task k" value={k} min={1} max={20} step={1} format={(v) => String(v)} onChange={setK} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      {!m || !curves ? (
        <StatusLine tone="warn">Add at least one task</StatusLine>
      ) : (
        <>
          {gh === 0 ? <StatusLine>Trials add nothing: every task is deterministic</StatusLine> : null}
          <div className="mt-4">
            <ChartPlot
              x={[1, 20]}
              y={[0, ymax]}
              xTicks={(w) => (w < 430 ? [1, 5, 10, 15, 20] : [1, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20])}
              yTicks={niceTicks(0, ymax, 5)}
              xFormat={(v) => String(v)}
              yFormat={(v) => f(v, 2)}
              xLabel="trials per task k"
              yLabel="standard error"
              height={(w) => Math.round(Math.min(360, Math.max(260, w * 0.6)))}
              label={`Standard error of the benchmark score against trials per task k from 1 to 20. Total standard error falls from ${f(seAt(m, 1), 4)} at k equals 1 to ${f(seAt(m, 20), 4)} at k equals 20 and never goes below the floor ${f(m.floorSe, 4)}. Trial-only standard error falls to ${f(trialOnlySe(m, 20), 4)}. Selected k is ${k}.`}
            >
              {(c: ChartCtx) => (
                <g>
                  <HRule c={c} y={m.floorSe} series="lib-c4" width={2} />
                  <Trace pts={curves.trial} c={c} series="lib-c2" width={2.25} />
                  <Trace pts={curves.se} c={c} series="lib-c1" width={3} />
                  <VRule c={c} x={k} series="lib-ink" />
                  <circle cx={c.sx(k)} cy={c.sy(seAt(m, k))} r={5.5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
                </g>
              )}
            </ChartPlot>
          </div>
          <Key
            items={[
              { series: 'lib-c1', text: 'standard error SE(k)' },
              { series: 'lib-c4', text: 'floor: task sampling only (dashed)' },
              { series: 'lib-c2', text: 'trial-only standard error' },
              { series: 'lib-ink', text: 'selected k' },
            ]}
          />
          <div className="mt-4">
            <p className="label-mono mb-1 text-ink-muted">Share of variance at k = {k}</p>
            <StackBar
              label={`Share of variance at k equals ${k}: trials ${f(share * 100, 1)} percent, tasks ${f((1 - share) * 100, 1)} percent`}
              parts={[
                { frac: share, role: 'c2', text: `trials ${f(share * 100, 1)}%` },
                { frac: 1 - share, role: 'c4', text: `tasks ${f((1 - share) * 100, 1)}%` },
              ]}
            />
            <p className="mt-1 text-sm text-ink-muted">
              <Swatch role="c2">trials {f(share * 100, 1)}%</Swatch> · <Swatch role="c4">tasks {f((1 - share) * 100, 1)}%</Swatch>
            </p>
          </div>
          <div className="mt-4">
            <StatGrid cols={4}>
              <Stat label="Tasks n" value={String(m.n)} />
              <Stat label="pbar" value={f(m.pbar, 4)} />
              <Stat label="σp²" value={f(m.sigma2, 4)} />
              <Stat label="E[p(1 − p)]" value={f(m.epq, 4)} />
              <Stat label={`SE at k = ${k}`} value={f(seAt(m, k), 4)} />
              <Stat label="Floor SE" value={f(m.floorSe, 4)} />
              <Stat label="95% half-width 1.96 SE" value={f(1.96 * seAt(m, k), 4)} />
              <Stat label="Variance share due to trials" value={`${f(share * 100, 1)}%`} />
            </StatGrid>
          </div>
        </>
      )}
    </Fig>
  )
}

/* ───────────────────────── f10-3 ───────────────────────── */

const CHANGES: { role: 'c1' | 'c2' | 'c3'; triple: [string, string, string]; hi: 0 | 1 | 2; badge: string; items: string[]; cost: string }[] = [
  { role: 'c1', triple: ['x+1', 'y', 'z'], hi: 0, badge: 'rerun', items: ['new task', 'fix underspecified prompt', 'fix overspecified prompt', 'modify data and tools', 'adjust agent resources'], cost: `$${costFor('rerun').toFixed(2)}` },
  { role: 'c2', triple: ['x', 'y+1', 'z'], hi: 1, badge: 'regrade', items: ['fix overly strict verifier', 'eliminate reward hacks', 're-tune a judge', 'reduce verifier flakiness', 'adjust verifier resources', 'report extra metrics', 'change the reward'], cost: `$${costFor('regrade').toFixed(2)}` },
  { role: 'c3', triple: ['x', 'y', 'z+1'], hi: 2, badge: 'reuse', items: ['update documentation', 'fix oracle flakiness', 'pin moving dependencies', 'fix typo in prompt'], cost: `$${costFor('reuse')}` },
]

function F103() {
  return (
    <Fig
      id="f10-3"
      number="10.5"
      title="Three kinds of change to a benchmark, and what each forces you to redo."
      evidence={['SYNTHESIS', 'FORMAL MODEL']}
      note={`The cost row uses illustrative prices of ${COST_RERUN.toFixed(2)} dollars per agent trial and ${COST_REGRADE.toFixed(2)} dollars per regrade. The lecture's examples are listed under each column. Regrading is only possible because the final state of every trial was saved.`}
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-4 @min-[36rem]:grid-cols-3">
          {CHANGES.map((c) => (
            <Card key={c.badge} role={c.role} className="flex flex-col gap-2">
              <p className="font-mono text-base text-ink" aria-label={`version ${c.triple.join(', ')}`}>
                (
                {c.triple.map((part, i) => (
                  <span key={i}>
                    <span className={i === c.hi ? 'rounded-sm px-1 font-bold' : undefined} style={i === c.hi ? { background: tint(c.role, 35) } : undefined}>
                      {part}
                    </span>
                    {i < 2 ? ', ' : ''}
                  </span>
                ))}
                )
              </p>
              <p>
                <Tag role={c.role}>{c.badge}</Tag>
              </p>
              <ul className="list-disc space-y-0.5 pl-5">
                {c.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
              <div className="mt-auto border-t border-line pt-2 text-ink-muted">
                <p>
                  Cost for {TRIALS} trials (illustrative): <span className="font-mono font-semibold text-ink">{c.cost}</span>
                </p>
                <div role="img" aria-label={`Cost bar for ${c.badge}: ${c.cost} of ${money(costFor('rerun'))}`} className="mt-1 h-2 rounded-sm" style={{ width: `${Math.max(1.5, (costFor(c.badge as 'rerun' | 'regrade' | 'reuse') / costFor('rerun')) * 100)}%`, background: roleColour(c.role) }} />
              </div>
            </Card>
          ))}
        </div>
        <p className="mt-3 text-sm leading-snug text-ink @min-[36rem]:ml-[33.3%]">
          <span aria-hidden>↑ </span>regrade and reuse: stored artefacts are enough (no new trials).
        </p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f10-4 ───────────────────────── */

const CAT_ROLE: Record<Category, 'c1' | 'c2' | 'c3'> = { inspect: 'c1', edit: 'c2', test: 'c3' }

function F104() {
  const st = useMemo(() => trajectoryStats(COMMANDS), [])
  const parts = (['inspect', 'edit', 'test'] as Category[]).map((cat) => ({ cat, frac: st.share[cat] }))
  return (
    <Fig
      id="f10-4"
      number="10.6"
      title="A 12-step trajectory as a coloured timeline, with the exploration-to-implementation transition marked."
      evidence={['SYNTHESIS']}
      note="Each cell is one bash command. Colours come from the classification rule in Section 10.11: leading program ls, cat and grep are inspect, sed edits, pytest tests. The dashed outline marks one definition of the transition; a different definition would move it."
    >
      <div className="@container">
        <ol className="grid grid-cols-2 gap-2 @min-[22rem]:grid-cols-3 @min-[34rem]:grid-cols-4 @min-[44rem]:grid-cols-6" aria-label="Twelve steps in order">
          {COMMANDS.map((cmd, i) => {
            const cat = classify(cmd)
            const role = CAT_ROLE[cat]
            const first = st.firstEdit === i + 1
            const repeat = i === 8 || i === 9
            return (
              <li key={i} className="min-w-0 rounded-sm border-2 px-2 py-1.5 text-sm leading-snug text-ink" style={{ background: tint(role, 24), borderColor: first ? 'var(--lib-c4)' : roleColour(role), borderStyle: first ? 'dashed' : 'solid' }}>
                <p className="font-semibold">
                  {i + 1} <span className="font-normal text-ink-muted">{cat}</span>
                </p>
                <p className="break-words font-mono text-xs">{cmd}</p>
                {first ? <p className="mt-1 text-xs font-semibold" style={{ color: 'var(--lib-c4)' }}>transition</p> : null}
                {repeat ? <p className="mt-1 text-xs text-ink-muted">repeat</p> : null}
              </li>
            )
          })}
        </ol>
      </div>
      <p className="mt-2 text-sm leading-snug text-ink">
        Transition: first edit, step {st.firstEdit} of {COMMANDS.length} ({f(st.transition, 1)}). Steps 9 and 10 repeat the same command.
      </p>
      <div className="mt-4">
        <p className="label-mono mb-1 text-ink-muted">Effort shares</p>
        <div role="img" aria-label={`Stacked bar: inspect ${f(st.share.inspect, 3)}, edit ${f(st.share.edit, 3)}, test ${f(st.share.test, 3)}`} className="flex h-9 w-full overflow-hidden rounded-sm border border-line-strong">
          {parts.map((p) => (
            <div key={p.cat} className="flex items-center justify-center font-mono text-xs text-ink" style={{ width: `${p.frac * 100}%`, background: tint(CAT_ROLE[p.cat], 35), borderRight: '1px solid var(--color-paper)' }}>
              {f(p.frac, 3)}
            </div>
          ))}
        </div>
        <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
          <Swatch role="c1">inspect (5/12)</Swatch>
          <Swatch role="c2">edit (3/12)</Swatch>
          <Swatch role="c3">test (4/12)</Swatch>
        </p>
      </div>
    </Fig>
  )
}

/** Dispatcher for chapter 10 ids. */
export function Ch10Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f10-1':
      return <F101 />
    case 'i10-1':
      return <I101 />
    case 'f10-2':
      return <F102 />
    case 'i10-2':
      return <I102 />
    case 'f10-3':
      return <F103 />
    case 'f10-4':
      return <F104 />
    default:
      return null
  }
}
