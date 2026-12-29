import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, useContainerWidth } from '@/components/long-form/chart-kit'
import { LegendItem, Plane, PlaneText, Poly } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine } from '@/components/library/plot-kit'
import { Fig, LegendList, Lines, NumField, Panel, PanelGrid, SDot, SquareMark, ticks } from './shared'
import { HistBars } from './plots'
import { Bars, Stems } from './plots-late'
import { niceTickList } from './math-late'
import { dec, rectPoly, type Pt } from './math-shared'
import { CE_MPC, J_RELAX, SATURATED_LQ, type CostHistogram } from './data-ch19'
import {
  EXPLICIT_BREAK,
  EXPLICIT_PIECES,
  LQ_DEFAULTS,
  LQR_DECAY,
  LQR_GAIN,
  LQR_VALUE,
  PHI,
  TRACK_LOOKAHEADS,
  TRACK_UMAX,
  clampDisplay,
  explicitMpc,
  greedyVsOptimal,
  horizonSweep,
  kktPattern,
  lqCostVsNoise,
  lqStochastic,
  mpcSummary,
  optimalTracking,
  planQP,
  rollingTracking,
  yDesired,
  type LqParams,
} from './math-ch19'

const TXT = 'fill-ink text-[12px]'
const TXT_MUTED = 'fill-ink-muted text-[11px]'
const f5 = (v: number) => dec(v, 5)

/* ───────────────────────── f19-1 ───────────────────────── */

function F191() {
  const d = useMemo(() => greedyVsOptimal(15), [])
  const pts = (y: number[]): Pt[] => d.t.map((t, i) => [t, y[i]])
  const xTicks = ticks(0, 15, 5, 0)
  return (
    <Fig
      id="f19-1"
      number="19.1"
      title="Greedy control stands still while the optimal feedback drives the state to zero."
      note="Top: state; bottom: input. Both policies start from x(0) = 1. The greedy rule ignores the effect of u(t) on later stage costs, so it never acts; the optimal rule pays a small input cost now to avoid paying x² = 1 forever."
    >
      <p className="label-mono mb-2 text-ink-muted">state x(t)</p>
      <Plane x={[-0.5, 15.5]} y={[-0.1, 1.1]} equal={false} bare aspect={0.42} maxHeight={260} label={`State x(t) for t = 0 to 15. Greedy control (u = 0): x stays at 1 for every t. Optimal feedback u = ${dec(LQR_GAIN, 6)} x: x(t) = ${dec(LQR_DECAY, 6)} to the power t, which is 1, 0.381966, 0.145898, 0.055728, 0.021286 and so on towards 0.`}>
        <TickGrid xTicks={xTicks} yTicks={ticks(0, 1, 0.5, 1)} />
        <Curve pts={pts(d.greedyX)} series="lib-c1" width={1.5} dashed />
        <Curve pts={pts(d.optimalX)} series="lib-c2" width={1.5} />
        {pts(d.greedyX).map((p) => (
          <SDot key={`g${p[0]}`} at={p} series="lib-c1" r={3.5} />
        ))}
        {pts(d.optimalX).map((p) => (
          <SquareMark key={`o${p[0]}`} at={p} series="lib-c2" s={3.5} />
        ))}
      </Plane>
      <p className="label-mono mb-2 mt-5 text-ink-muted">input u(t)</p>
      <Plane x={[-0.5, 15.5]} y={[-0.7, 0.1]} equal={false} bare aspect={0.34} maxHeight={220} label={`Input u(t) for t = 0 to 15. Greedy control applies u = 0 at every step. Optimal feedback applies u(t) = ${dec(LQR_GAIN, 6)} times ${dec(LQR_DECAY, 6)} to the power t, which is −0.618034, −0.236068, −0.090170 and so on towards 0.`}>
        <TickGrid xTicks={xTicks} yTicks={ticks(-0.6, 0, 0.2, 1)} xLabel="t" />
        <HLine y={0} dashed={false} width={1.25} />
        <Curve pts={pts(d.greedyU)} series="lib-c1" width={1.5} dashed />
        <Curve pts={pts(d.optimalU)} series="lib-c2" width={1.5} />
        {pts(d.greedyU).map((p) => (
          <SDot key={`g${p[0]}`} at={p} series="lib-c1" r={3.5} />
        ))}
        {pts(d.optimalU).map((p) => (
          <SquareMark key={`o${p[0]}`} at={p} series="lib-c2" s={3.5} />
        ))}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">greedy (u = 0; dashed, circles): J = ∞ (partial sums 1, 2, 3, …)</LegendItem>
        <LegendItem series="lib-c2">{`optimal (u = ${dec(LQR_GAIN, 6)} x; solid, squares): J = ${dec(LQR_VALUE, 6)}`}</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f19-2 ───────────────────────── */

function F192() {
  const rows = useMemo(() => horizonSweep(0.3), [])
  const ref = useMemo(() => planQP(1, 60, 0.3).cost, [])
  const series = (pick: (r: (typeof rows)[number]) => number | null): Pt[] => rows.flatMap((r) => (pick(r) === null ? [] : [[r.T, pick(r) as number] as Pt]))
  const c1 = series((r) => r.free.oneShot)
  const c2 = series((r) => r.free.mpc)
  const c3 = series((r) => r.limited.oneShot)
  const c4 = series((r) => r.limited.mpc)
  return (
    <Fig
      id="f19-2"
      number="19.2"
      title="The cost of the finite-horizon plan falls towards the infinite-horizon optimum as the horizon T grows, and MPC beats the one-shot plan."
      note="Each point is the total infinite-horizon cost obtained from x(0) = 1. Without the input limit, one-shot plans approach V = 1.618034; with |u| ≤ 0.3 they cannot even start for T < 4 and level off at the higher value 1.928889."
    >
      <Plane x={[0.5, 10.5]} y={[1.6, 2.05]} equal={false} bare aspect={0.7} maxHeight={440} label={`Total cost J against the horizon T = 1 to 10 for x(0) = 1. Without an input limit the one-shot plan costs ${c1.map((p) => dec(p[1], 4)).join(', ')} and MPC costs ${c2.slice(0, 4).map((p) => dec(p[1], 4)).join(', ')} for T = 1 to 4, then about 1.618034. With |u| ≤ 0.3 there is no plan for T = 1, 2, 3 (grey band); for T ≥ 4 the one-shot plan costs ${c3.map((p) => dec(p[1], 4)).join(', ')} and MPC costs 1.928889 for every T.`}>
        <TickGrid xTicks={ticks(1, 10, 1, 0)} yTicks={ticks(1.6, 2.05, 0.05, 2)} xLabel="horizon T" yLabel="total cost J" />
        <Poly pts={rectPoly([0.5, 3.5], [1.6, 2.05])} series="lib-ink" opacity={0.1} width={0} />
        <PlaneText at={[2, 1.64]} anchor="middle" className={TXT}>infeasible: T &lt; 4</PlaneText>
        <HLine y={PHI} width={1.25} />
        <HLine y={ref} width={1.25} />
        <PlaneText at={[10.5, ref]} anchor="end" offset={[-4, -10]} className={TXT_MUTED}>constrained optimum (horizon 60)</PlaneText>
        <PlaneText at={[10.5, PHI]} anchor="end" offset={[-4, 15]} className={TXT_MUTED}>V = 1.618034</PlaneText>
        <Curve pts={c3} series="lib-c3" width={2} dashed />
        <Curve pts={c4} series="lib-c4" width={2} dashed />
        <Curve pts={c1} series="lib-c1" width={2} />
        <Curve pts={c2} series="lib-c2" width={2} />
        {c3.map((p) => (
          <SDot key={`c3${p[0]}`} at={p} series="lib-c3" r={5} />
        ))}
        {c4.map((p) => (
          <SquareMark key={`c4${p[0]}`} at={p} series="lib-c4" s={3.5} />
        ))}
        {c1.map((p) => (
          <SDot key={`c1${p[0]}`} at={p} series="lib-c1" r={5} />
        ))}
        {c2.map((p) => (
          <SquareMark key={`c2${p[0]}`} at={p} series="lib-c2" s={3.5} />
        ))}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">unconstrained one-shot (solid, circles)</LegendItem>
        <LegendItem series="lib-c2">unconstrained MPC (solid, squares)</LegendItem>
        <LegendItem series="lib-c3">one-shot with |u| ≤ 0.3 (dashed, circles)</LegendItem>
        <LegendItem series="lib-c4">MPC with |u| ≤ 0.3 (dashed, squares)</LegendItem>
        <li>grey dashed lines: V = 1.618034 and the constrained optimum 1.928889; the grey band marks horizons with no feasible plan, so no number is drawn there</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f19-3 ───────────────────────── */

const SHADE: ('lib-ink' | 'lib-c1')[] = ['lib-ink', 'lib-c1', 'lib-ink']
const KG_LABEL = ['(0, 0.5)', '(−0.618, 0)', '(0, −0.5)']

function F193() {
  const curve: Pt[] = [[-2, 0.5], [-EXPLICIT_BREAK, 0.5], [EXPLICIT_BREAK, -0.5], [2, -0.5]]
  const ann: [number, number][] = [[-1.4, -0.3], [0, 0.56], [1.4, 0.4]]
  return (
    <Fig
      id="f19-3"
      number="19.4"
      title="Explicit MPC is a piecewise-affine function of the state: LQR feedback in the middle, saturation outside."
      note="x is the current state, u is the input applied by one-step MPC with terminal cost 1.618034 x² and limit |u| ≤ 0.5. The thin line is the unconstrained LQR feedback; the flat parts are where the limit is active."
    >
      <Plane x={[-2, 2]} y={[-0.7, 0.7]} equal={false} bare aspect={0.62} maxHeight={420} label={`The one-step MPC feedback u = φ(x) for x from −2 to 2: u = 0.5 for x ≤ −0.809017, u = −0.618034 x for |x| ≤ 0.809017, and u = −0.5 for x ≥ 0.809017. The thin dotted line is the unclipped LQR feedback −0.618034 x. Marked points: (0.4, −0.2472) and (1, −0.5).`}>
        <TickGrid xTicks={ticks(-2, 2, 1, 0)} yTicks={ticks(-0.5, 0.5, 0.5, 1)} xLabel="x" yLabel="u = φ(x)" />
        {EXPLICIT_PIECES.map((p, i) => (
          <Poly key={p.name} pts={rectPoly(p.x, [-0.7, 0.7])} series={SHADE[i]} opacity={i === 1 ? 0.1 : 0.07} width={0} />
        ))}
        <VLine x={-EXPLICIT_BREAK} dotted />
        <VLine x={EXPLICIT_BREAK} dotted />
        <PlaneText at={[-EXPLICIT_BREAK, -0.7]} anchor="end" offset={[-4, -6]} className={TXT_MUTED}>x = −0.809</PlaneText>
        <PlaneText at={[EXPLICIT_BREAK, -0.7]} anchor="start" offset={[4, -6]} className={TXT_MUTED}>x = 0.809</PlaneText>
        <Curve pts={[[-2, -LQR_GAIN * 2], [2, LQR_GAIN * 2]]} series="lib-c2" width={1.25} dotted />
        <Curve pts={curve} series="lib-c1" width={3.5} />
        {EXPLICIT_PIECES.map((p, i) => (
          <g key={`t${p.name}`}>
            <PlaneText at={[ann[i][0], ann[i][1] + 0.07]} anchor="middle" className={TXT}>{p.name}</PlaneText>
            <PlaneText at={[ann[i][0], ann[i][1] - 0.02]} anchor="middle" className={TXT_MUTED}>{KG_LABEL[i]}</PlaneText>
          </g>
        ))}
        <SDot at={[0.4, explicitMpc(0.4)]} series="lib-c4" r={5} />
        <PlaneText at={[0.4, explicitMpc(0.4)]} anchor="start" offset={[8, 16]} className={TXT}>(0.4, −0.2472)</PlaneText>
        <SDot at={[1, explicitMpc(1)]} series="lib-c4" r={5} />
        <PlaneText at={[1, explicitMpc(1)]} anchor="middle" offset={[0, 20]} className={TXT}>(1, −0.5)</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">u = φ_mpc(x), thick: three affine pieces</LegendItem>
        <LegendItem series="lib-c2">u = −0.618034 x extended over the whole axis (dotted): what the limit clips</LegendItem>
        <li>regions R1 (x ≤ −0.809), R2 (|x| ≤ 0.809), R3 (x ≥ 0.809) with (K, g) = (0, 0.5), (−0.618034, 0), (0, −0.5), where u = K x + g</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f19-4 ───────────────────────── */

function F194() {
  const pat = useMemo(() => kktPattern(2, 1, 4), [])
  const [ref, width] = useContainerWidth(480)
  const labelL = 30
  const labelT = 30
  const side = Math.max(200, Math.min(width - labelL - 8, 380))
  const cell = side / 20
  const starts = pat.sizes.reduce<number[]>((acc, s, i) => [...acc, (acc[i] ?? 0) + s], [0])
  const W = labelL + side + 8
  const H = labelT + side + 6
  const colour = (k: 'H' | 'A') => (k === 'H' ? 'var(--lib-c1)' : 'var(--lib-c2)')
  const tag = (cx: number, cy: number, text: string) => (
    <text x={labelL + cx * cell} y={labelT + cy * cell} textAnchor="middle" className="fill-ink text-[12px] font-semibold" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
      {text}
    </text>
  )
  // chain diagram
  const cw = Math.max(width, 260)
  const pad = 26
  const cx = (i: number) => pad + (i * (cw - 2 * pad)) / 4
  return (
    <Fig
      id="f19-4"
      number="19.5"
      title="The MPC planning problem is block banded: its KKT matrix has a staircase sparsity pattern."
      note="Each coloured square is a nonzero block. Everything outside the diagonal band is zero, so elimination can proceed time step by time step; the Riccati recursion is exactly this elimination."
    >
      <div ref={ref} className="w-full">
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Sparsity pattern of the 20 by 20 KKT matrix for n = 2, m = 1, T = 4, with variables ordered u0, x1, u1, x2, u2, x3, u3, x4 followed by the multipliers nu1 to nu4. The Hessian blocks are on the diagonal of the upper-left 12 by 12 part. The dynamics blocks form a staircase: block row nu_k has the identity at x_k, minus B at u_(k−1) and minus A at x_(k−1), and the transposes fill the upper right. The lower-right 8 by 8 part is zero." className="block max-w-full">
          {pat.names.map((n, i) => {
            const mid = labelL + ((starts[i] + starts[i + 1]) / 2) * cell
            const midY = labelT + ((starts[i] + starts[i + 1]) / 2) * cell
            return (
              <g key={n} className={TXT_MUTED}>
                <text data-tick x={mid} y={labelT - 5} textAnchor="start" transform={`rotate(-90 ${mid + 4} ${labelT - 5})`}>
                  {n}
                </text>
                <text data-tick x={labelL - 5} y={midY + 4} textAnchor="end">
                  {n}
                </text>
              </g>
            )
          })}
          {pat.cells.map((row, i) =>
            row.map((k, j) =>
              k ? (
                <rect
                  key={`${i}-${j}`}
                  x={labelL + starts[j] * cell + 0.5}
                  y={labelT + starts[i] * cell + 0.5}
                  width={pat.sizes[j] * cell - 1}
                  height={pat.sizes[i] * cell - 1}
                  style={{ fill: colour(k), stroke: 'var(--color-paper)' }}
                  fillOpacity={0.9}
                  strokeWidth={0.75}
                />
              ) : null,
            ),
          )}
          <g className="stroke-line" strokeWidth={0.75} fill="none">
            {starts.map((s) => (
              <g key={s}>
                <line x1={labelL + s * cell} x2={labelL + s * cell} y1={labelT} y2={labelT + side} />
                <line y1={labelT + s * cell} y2={labelT + s * cell} x1={labelL} x2={labelL + side} />
              </g>
            ))}
          </g>
          <rect x={labelL} y={labelT} width={side} height={side} className="fill-none stroke-ink-muted" strokeWidth={1.25} />
          <line x1={labelL + 12 * cell} x2={labelL + 12 * cell} y1={labelT} y2={labelT + side} className="stroke-ink-muted" strokeWidth={1.25} />
          <line y1={labelT + 12 * cell} y2={labelT + 12 * cell} x1={labelL} x2={labelL + side} className="stroke-ink-muted" strokeWidth={1.25} />
          {tag(3.2, 8.3, 'H')}
          {tag(17.2, 2.5, 'Aᵀ')}
          {tag(8.5, 13.4, 'A')}
          {tag(16, 16.2, '0')}
        </svg>
      </div>
      <p className="label-mono mb-1 mt-5 text-ink-muted">the same structure as a chain</p>
      <svg width={cw} height={96} viewBox={`0 0 ${cw} 96`} role="img" aria-label="Chain of boxes x0, x1, x2, x3, x4 joined by arrows, with the inputs u0 to u3 each feeding the arrow into the next state." className="block max-w-full">
        <defs>
          <marker id="uc08-f194-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="fill-ink-muted" />
          </marker>
        </defs>
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            <line x1={cx(k) + 17} x2={cx(k + 1) - 18} y1={66} y2={66} className="stroke-ink-muted" strokeWidth={1.5} markerEnd="url(#uc08-f194-arrow)" />
            <line x1={(cx(k) + cx(k + 1)) / 2} x2={(cx(k) + cx(k + 1)) / 2} y1={26} y2={63} className="stroke-ink-muted" strokeWidth={1.5} markerEnd="url(#uc08-f194-arrow)" />
            <text x={(cx(k) + cx(k + 1)) / 2} y={18} textAnchor="middle" className="fill-ink text-[12px]">{`u${k}`}</text>
          </g>
        ))}
        {[0, 1, 2, 3, 4].map((k) => (
          <g key={k}>
            <rect x={cx(k) - 17} y={52} width={34} height={28} rx={3} className="fill-paper stroke-ink" strokeWidth={1.5} />
            <text x={cx(k)} y={71} textAnchor="middle" className="fill-ink text-[12px]">{`x${k}`}</text>
          </g>
        ))}
      </svg>
      <LegendList>
        <LegendItem series="lib-c1">Hessian (block diagonal): H = 2 I on every variable block, shown as H</LegendItem>
        <LegendItem series="lib-c2">dynamics (block banded): A_eq (lower left, A) and its transpose (upper right, Aᵀ)</LegendItem>
        <li>white: structural zero; the lower-right 8 × 8 block (0) is the zero block of the KKT matrix; matrix size 20 × 20 = 12 variables + 8 multipliers</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f19-5 ───────────────────────── */

const T_TICKS = ticks(0, 100, 10, 0)
const LOOK_SERIES = { 8: 'lib-c2', 10: 'lib-c3', 12: 'lib-c4' } as const

function F195() {
  const opt = useMemo(() => optimalTracking(), [])
  const rolling = useMemo(() => TRACK_LOOKAHEADS.map((N) => ({ N, r: rollingTracking(N) })), [])
  const step: Pt[] = useMemo(() => [[1, 0], [29.5, 0], [29.5, 10], [69.5, 10], [69.5, 0], [100, 0]], [])
  if (!opt || rolling.some((x) => !x.r)) {
    return (
      <Fig id="f19-5" number="19.6" title="With too little look-ahead the output overshoots the pulse; about twelve steps of look-ahead nearly recover the optimum." note="Output tracking with a bounded input.">
        <p role="status">The bounded least-squares solver did not settle; the figure cannot be drawn.</p>
      </Fig>
    )
  }
  const pts = (y: number[]): Pt[] => y.map((v, i) => [i + 1, v])
  const uPts = pts(opt.u)
  return (
    <Fig
      id="f19-5"
      number="19.6"
      title="With too little look-ahead the output overshoots the pulse; about twelve steps of look-ahead nearly recover the optimum."
      note="y is the output, the horizontal axis is time. The look-ahead N is how many future steps of y_des the controller sees. The input limit is the same in all cases."
    >
      <p className="label-mono mb-2 text-ink-muted">output y(t)</p>
      <Plane x={[0, 100]} y={[-5, 15]} equal={false} bare aspect={0.6} maxHeight={400} label={`Output y(t) for t = 1 to 100 against the desired pulse (0 until t = 30, 10 for 30 ≤ t < 70, 0 afterwards). The optimal output has cost ${dec(opt.cost, 3)}, peak ${dec(Math.max(...opt.y), 2)} and minimum ${dec(Math.min(...opt.y), 2)}. Rolling look-ahead N = 8: cost ${dec(rolling[0].r!.cost, 2)}, peak ${dec(Math.max(...rolling[0].r!.y), 1)}, minimum ${dec(Math.min(...rolling[0].r!.y), 1)}. N = 10: cost ${dec(rolling[1].r!.cost, 2)}, peak ${dec(Math.max(...rolling[1].r!.y), 1)}, minimum ${dec(Math.min(...rolling[1].r!.y), 1)}. N = 12: cost ${dec(rolling[2].r!.cost, 2)}, peak ${dec(Math.max(...rolling[2].r!.y), 2)}, minimum ${dec(Math.min(...rolling[2].r!.y), 2)}.`}>
        <TickGrid xTicks={T_TICKS} yTicks={ticks(-5, 15, 5, 0)} xLabel="t" yLabel="y" />
        <Curve pts={step} muted width={2.5} />
        {rolling.map(({ N, r }) => (
          <Curve key={N} pts={pts(r!.y)} series={LOOK_SERIES[N]} width={1.75} />
        ))}
        <Curve pts={pts(opt.y)} series="lib-c1" width={2.25} />
      </Plane>
      <p className="label-mono mb-2 mt-5 text-ink-muted">optimal input u(t)</p>
      <Plane x={[0, 100]} y={[-0.12, 0.12]} equal={false} bare aspect={0.28} maxHeight={200} label="Optimal input u(t) for t = 1 to 100 with the limits +0.1 and −0.1 as dotted lines. The input leaves zero at t = 15 and sits at its bound in 35 of the 100 steps.">
        <TickGrid xTicks={T_TICKS} yTicks={ticks(-0.1, 0.1, 0.1, 1)} xLabel="t" yLabel="u" />
        <HLine y={TRACK_UMAX} dotted />
        <HLine y={-TRACK_UMAX} dotted />
        <Curve pts={uPts} series="lib-c1" width={2} />
      </Plane>
      <LegendList>
        <li className="flex items-baseline gap-2"><span className="inline-block h-0.5 w-5 shrink-0 bg-ink-muted" aria-hidden="true" /><span>desired output y_des (grey step)</span></li>
        <LegendItem series="lib-c1">{`optimal: cost ${dec(opt.cost, 3)}, peak ${dec(Math.max(...opt.y), 2)}, minimum ${dec(Math.min(...opt.y), 2)}`}</LegendItem>
        {rolling.map(({ N, r }) => (
          <LegendItem key={N} series={LOOK_SERIES[N]}>{`N = ${N}: cost ${dec(r!.cost, 2)}, peak ${dec(Math.max(...r!.y), N === 12 ? 2 : 1)}, minimum ${dec(Math.min(...r!.y), N === 12 ? 2 : 1)}`}</LegendItem>
        ))}
        <li>input limits |u| ≤ 0.1 (dotted, bottom panel); y_des(t) = {[0, 30, 40].map((t) => yDesired(t)).join(', ')} at t = 0, 30, 40 …</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f19-6 ───────────────────────── */

const HIST_TICKS = [...ticks(0, 500, 100, 0), { v: 610, label: '>600' }]

function CostPanel({ title, h, series }: { title: string; h: CostHistogram; series: 'lib-c1' | 'lib-c2' }) {
  return (
    <Panel title={title}>
      <Plane x={[0, 640]} y={[0, 140]} equal={false} bare aspect={0.45} maxHeight={260} label={`Histogram of the total cost J over 600 runs, bins of width 20 from 0 to 600 and a last bin for J above 600 holding ${h.counts[30]} runs. ${title}: mean ${dec(h.mean, 1)}, median ${dec(h.median, 1)}, maximum ${Math.round(h.max)}. A solid vertical line marks J_relax = ${dec(J_RELAX, 2)}; a dashed line marks the mean.`}>
        <TickGrid xTicks={HIST_TICKS} yTicks={ticks(0, 120, 40, 0)} xLabel="cost J" yLabel="runs" />
        <HistBars counts={h.counts} x0={0} w={20} series={series} opacity={0.75} />
        <VLine x={600} dotted />
        <VLine x={J_RELAX} dashed={false} width={2} series="lib-ink" />
        <VLine x={h.mean} width={2} series="lib-ink" />
        <PlaneText at={[J_RELAX, 133]} anchor="start" offset={[6, 0]} className={TXT}>J_relax = 41.81</PlaneText>
        <PlaneText at={[h.mean, 100]} anchor="start" offset={[6, 0]} className={TXT}>{`mean ${dec(h.mean, 1)}`}</PlaneText>
      </Plane>
    </Panel>
  )
}

function F196() {
  return (
    <Fig
      id="f19-6"
      number="19.8"
      title="Cost histograms over 600 random runs: MPC has a lighter tail than saturated LQ control, and both means sit far above the unconstrained bound."
      evidence={['SYNTHESIS']}
      note="Each bar counts runs whose total cost falls in the bin. J_relax is the exact optimal cost when the input limit is removed; every constrained policy has expected (mean) cost at least this, although about a quarter of individual runs fall below it. The long right tail comes from runs in which a large disturbance exceeds what the bounded input can correct."
    >
      <div className="space-y-6">
        <CostPanel title="saturated LQ control" h={SATURATED_LQ} series="lib-c1" />
        <CostPanel title="certainty-equivalent MPC" h={CE_MPC} series="lib-c2" />
      </div>
      <LegendList>
        <LegendItem series="lib-c1">{`saturated LQ: mean ${dec(SATURATED_LQ.mean, 1)}, median ${dec(SATURATED_LQ.median, 1)}, maximum ${Math.round(SATURATED_LQ.max)}`}</LegendItem>
        <LegendItem series="lib-c2">{`certainty-equivalent MPC: mean ${dec(CE_MPC.mean, 1)}, median ${dec(CE_MPC.median, 1)}, maximum ${Math.round(CE_MPC.max)}`}</LegendItem>
        <li>black solid line: J_relax = 41.81; black line further right: the mean; the last bar counts runs with J &gt; 600 ({SATURATED_LQ.counts[30]} and {CE_MPC.counts[30]} runs)</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i19-1 ───────────────────────── */

const MPC_DEFAULT = { z: 1, umax: 0.3, T: 6, t0: 0 }
const fmtOne = (v: number) => String(Number(v.toFixed(2)))

function I191() {
  const [z, setZ] = useState(MPC_DEFAULT.z)
  const [umax, setUmax] = useState(MPC_DEFAULT.umax)
  const [T, setT] = useState(MPC_DEFAULT.T)
  const [t0, setT0] = useState(MPC_DEFAULT.t0)
  const reset = () => {
    setZ(MPC_DEFAULT.z)
    setUmax(MPC_DEFAULT.umax)
    setT(MPC_DEFAULT.T)
    setT0(MPC_DEFAULT.t0)
  }
  const s = useMemo(() => mpcSummary(z, T, umax), [z, T, umax])
  const plan = useMemo(() => (s.run ? planQP(s.run.x[t0], T, umax) : null), [s, t0, T, umax])
  const controls = (
    <div className="mt-6 space-y-6">
      <ControlGrid max={2}>
        <NumField label="Initial state z" value={z} min={-3} max={3} step={0.1} onChange={setZ} format={fmtOne} />
        <NumField label="Input limit umax" value={umax} min={0.05} max={2} step={0.05} onChange={setUmax} format={fmtOne} />
        <NumField label="Horizon T" value={T} min={1} max={20} step={1} onChange={setT} format={(v) => String(Math.round(v))} />
        <NumField label="Plan shown at time t0" value={t0} min={0} max={29} step={1} onChange={setT0} format={(v) => String(Math.round(v))} />
      </ControlGrid>
      <div className="flex flex-wrap gap-2">
        <ResetButton onClick={reset} />
      </div>
    </div>
  )
  const head = {
    id: 'i19-1',
    number: '19.3',
    kind: 'Interactive' as const,
    title: 'Watch MPC plan, act once, and re-plan.',
    note: 'The dashed curve is the plan computed at time t0; only its first point is executed. Lower the horizon T until the message appears, or raise umax and watch the plan stop saturating.',
  }
  if (!s.feasible || !s.run || !s.plan || !s.ref || !plan) {
    return (
      <Fig {...head}>
        <p role="status" aria-live="polite" className="rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
          {`Infeasible: x(T) = 0 cannot be reached with |u| ≤ umax in T steps (need T ≥ ceil(|z|/umax) = ${s.smallestT})`}
        </p>
        {controls}
      </Fig>
    )
  }
  const xEnd = Math.max(30, t0 + T)
  const exX: Pt[] = s.run.x.slice(0, 31).map((v, t) => [t, v])
  const plX: Pt[] = plan.x.map((v, k) => [t0 + k, v])
  const exU: Pt[] = s.run.u.slice(0, 30).map((v, t) => [t, v])
  const plU: Pt[] = plan.u.map((v, k) => [t0 + k, v])
  const pad = 0.12 * Math.max(Math.abs(z), 0.5)
  const yLo = Math.min(0, z) - pad
  const yHi = Math.max(0, z) + pad
  const uMax = Math.max(umax, ...s.run.u.slice(0, 30).map(Math.abs), ...plan.u.map(Math.abs)) * 1.25
  const tX = niceTickList(yLo, yHi, 4)
  const tU = niceTickList(-uMax, uMax, 4)
  const tTicks = ticks(0, Math.floor(xEnd / 5) * 5, 5, 0)
  return (
    <Fig {...head}>
      <p className="label-mono mb-2 text-ink-muted">state x(t)</p>
      <Plane x={[-0.5, xEnd + 0.5]} y={[yLo, yHi]} equal={false} bare aspect={0.5} maxHeight={300} label={`Executed state x(t) for t = 0 to 30 (solid, with markers) and the plan made at time t0 = ${t0} (dashed) from t0 to t0 + T = ${t0 + T}. The plan reaches 0 at t0 + T; only its first step is executed. Initial state ${fmtOne(z)}, input limit ${fmtOne(umax)}, horizon ${T}.`}>
        <TickGrid xTicks={tTicks} yTicks={tX} />
        <HLine y={0} dashed={false} width={1} />
        <VLine x={t0} dotted />
        <Curve pts={plX} series="lib-c2" width={2} dashed />
        {plX.map((p) => (
          <SDot key={`p${p[0]}`} at={p} series="lib-c2" r={2.5} />
        ))}
        <Curve pts={exX} series="lib-c1" width={2} />
        {exX.map((p) => (
          <SDot key={`e${p[0]}`} at={p} series="lib-c1" r={3} />
        ))}
      </Plane>
      <p className="label-mono mb-2 mt-5 text-ink-muted">input u(t)</p>
      <Plane x={[-0.5, xEnd + 0.5]} y={[-uMax, uMax]} equal={false} bare aspect={0.4} maxHeight={260} label={`Executed input u(t) (c1 stems, t = 0 to 29) and the inputs planned at t0 = ${t0} (c2 stems, t0 to t0 + T − 1), with the limits ±${fmtOne(umax)} as dotted lines. The first planned input is ${dec(plan.u[0], 4)}.`}>
        <TickGrid xTicks={tTicks} yTicks={tU} xLabel="t" />
        <HLine y={umax} dotted />
        <HLine y={-umax} dotted />
        <HLine y={0} dashed={false} width={1} />
        <VLine x={t0} dotted />
        <Stems pts={exU} series="lib-c1" dx={-0.14} />
        <Stems pts={plU} series="lib-c2" dx={0.14} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">executed state / input (the first move of every plan)</LegendItem>
        <LegendItem series="lib-c2">plan made at t0 (dashed curve; stems drawn beside the executed ones); dotted verticals mark t0, dotted horizontals the limits ±umax</LegendItem>
      </LegendList>
      <div className="mt-6">
        <StatGrid cols={3}>
          <Stat label="One-shot plan cost J_fha(T)" value={f5(s.plan.cost)} />
          <Stat label="MPC closed-loop cost J_mpc" value={f5(s.run.cost)} />
          <Stat label="Reference cost (T = 60)" value={f5(s.ref.cost)} />
          <Stat label="Smallest feasible T" value={String(s.smallestT)} sub="ceil(|z| / umax)" />
          <Stat label="First move at t0" value={dec(plan.u[0], 4)} />
        </StatGrid>
      </div>
      {controls}
    </Fig>
  )
}

/* ───────────────────────── i19-2 ───────────────────────── */

const Q_TICK_CAP = 1e6

function I192() {
  const [p, setP] = useState<LqParams>(LQ_DEFAULTS)
  const set = (k: keyof LqParams) => (v: number) => setP((q) => ({ ...q, [k]: v }))
  const r = useMemo(() => lqStochastic(p), [p])
  const line = useMemo(() => lqCostVsNoise(p), [p])
  const head = {
    id: 'i19-2',
    number: '19.7',
    kind: 'Interactive' as const,
    title: 'Linear quadratic stochastic control: the noise changes the cost, not the gains.',
    note: 'Change W and watch q_t and J* move while every K_t stays put; change a, b, q, r or T and the gains change.',
  }
  const controls = (
    <div className="mt-6 space-y-6">
      <ControlGrid max={2}>
        <NumField label="a" value={p.a} min={0} max={2} step={0.05} onChange={set('a')} format={fmtOne} />
        <NumField label="b" value={p.b} min={0.1} max={2} step={0.1} onChange={set('b')} format={fmtOne} />
        <NumField label="q" value={p.q} min={0} max={5} step={0.1} onChange={set('q')} format={fmtOne} />
        <NumField label="r" value={p.r} min={0.1} max={5} step={0.1} onChange={set('r')} format={fmtOne} />
        <NumField label="qT" value={p.qT} min={0} max={5} step={0.1} onChange={set('qT')} format={fmtOne} />
        <NumField label="T" value={p.T} min={1} max={10} step={1} onChange={set('T')} format={(v) => String(Math.round(v))} />
        <NumField label="S (initial variance)" value={p.S} min={0} max={4} step={0.1} onChange={set('S')} format={fmtOne} />
        <NumField label="W (noise variance)" value={p.W} min={0} max={1} step={0.05} onChange={set('W')} format={fmtOne} />
      </ControlGrid>
      <div className="flex flex-wrap gap-2">
        <ResetButton onClick={() => setP(LQ_DEFAULTS)} />
      </div>
    </div>
  )
  if (r.undefinedGain) {
    return (
      <Fig {...head}>
        <p role="status" aria-live="polite" className="rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
          Gain undefined: r must be positive
        </p>
        {controls}
      </Fig>
    )
  }
  const cap = (v: number) => Math.min(Math.max(v, -Q_TICK_CAP), Q_TICK_CAP)
  const kPts: Pt[] = r.K.map((v, t) => [t, cap(v)])
  const qPts: Pt[] = r.qv.map((v, t) => [t, cap(v)])
  const kLo = Math.min(...kPts.map((q) => q[1]), -0.1) * 1.15
  const qHi = Math.max(...qPts.map((q) => q[1]), 0.1) * 1.15
  const jPts: Pt[] = line.map(([W, J]) => [W, cap(J)])
  const jHi = Math.max(...jPts.map((q) => q[1]), 0.1) * 1.1
  const jNow = cap(r.J)
  const T = p.T
  const xTicksK = ticks(0, T - 1, Math.max(1, Math.ceil(T / 8)), 0)
  const xTicksQ = ticks(0, T, Math.max(1, Math.ceil(T / 8)), 0)
  const big = [...r.P, ...r.qv, r.J].some((v) => Math.abs(v) > Q_TICK_CAP)
  return (
    <Fig {...head}>
      <PanelGrid cols={2}>
        <Panel title="K_t against t (c1)">
          <Plane x={[-0.6, T - 0.4]} y={[kLo, 0.05 * Math.abs(kLo)]} equal={false} bare aspect={0.7} maxHeight={300} label={`Bar chart of the gains K_t for t = 0 to ${T - 1}: ${r.K.map((v) => dec(v, 5)).join(', ')}. They do not depend on W.`}>
            <TickGrid xTicks={xTicksK} yTicks={niceTickList(kLo, 0.05 * Math.abs(kLo), 4)} xLabel="t" />
            <HLine y={0} dashed={false} width={1} />
            <Bars pts={kPts} series="lib-c1" />
          </Plane>
        </Panel>
        <Panel title="q_t against t (c2)">
          <Plane x={[-0.6, T + 0.6]} y={[-0.05 * qHi, qHi]} equal={false} bare aspect={0.7} maxHeight={300} label={`Bar chart of q_t for t = 0 to ${T}: ${r.qv.map((v) => dec(v, 5)).join(', ')}. They grow linearly with W.`}>
            <TickGrid xTicks={xTicksQ} yTicks={niceTickList(0, qHi, 4)} xLabel="t" />
            <Bars pts={qPts} series="lib-c2" />
          </Plane>
        </Panel>
      </PanelGrid>
      <div className="mt-6 max-w-md">
        <Panel title="J* against the noise variance W (current W marked)">
          <Plane x={[0, 1]} y={[0, jHi]} equal={false} bare aspect={0.5} maxHeight={260} label={`The optimal cost J* = P_0 S + q_0 as a function of W from 0 to 1: a straight line from ${clampDisplay(line[0][1], 5)} at W = 0 to ${clampDisplay(line[line.length - 1][1], 5)} at W = 1. The current W = ${fmtOne(p.W)} gives J* = ${clampDisplay(r.J, 5)}.`}>
            <TickGrid xTicks={ticks(0, 1, 0.25, 2)} yTicks={niceTickList(0, jHi, 4)} xLabel="W" yLabel="J*" />
            <Curve pts={jPts} series="lib-c3" width={2.25} />
            <VLine x={p.W} dotted />
            <SDot at={[p.W, jNow]} series="lib-c3" r={5} />
          </Plane>
        </Panel>
      </div>
      <div className="mt-6 overflow-x-auto rounded-sm border border-line" aria-live="polite">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="label-mono px-3 pt-2 text-left text-ink-muted">Riccati recursion</caption>
          <thead>
            <tr className="text-ink-muted">
              {['t', 'P_t', 'q_t', 'K_t'].map((h) => (
                <th key={h} scope="col" className="px-3 py-1 font-normal">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {r.P.map((P, t) => (
              <tr key={t} className="border-t border-line">
                <th scope="row" className="px-3 py-1 font-normal text-ink-muted">{t}</th>
                <td className="px-3 py-1">{clampDisplay(P, 5)}</td>
                <td className="px-3 py-1">{clampDisplay(r.qv[t], 5)}</td>
                <td className="px-3 py-1">{t < p.T ? clampDisplay(r.K[t], 5) : ''}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6">
        <StatGrid cols={4}>
          <Stat label="P_0" value={clampDisplay(r.P[0], 5)} />
          <Stat label="q_0" value={clampDisplay(r.qv[0], 5)} />
          <Stat label="K_0" value={clampDisplay(r.K[0], 5)} />
          <Stat label="J*" value={clampDisplay(r.J, 5)} emphasis />
        </StatGrid>
      </div>
      <Lines>
        {p.a > 1 ? <p>unstable plant: P_t grows with T</p> : null}
        {big ? <p>values above 1e6 are shown as “&gt; 1e6” and drawn at 1e6</p> : null}
      </Lines>
      {controls}
    </Fig>
  )
}

export function Ch19Visual({ id }: { id: string }) {
  switch (id) {
    case 'f19-1':
      return <F191 />
    case 'f19-2':
      return <F192 />
    case 'i19-1':
      return <I191 />
    case 'f19-3':
      return <F193 />
    case 'f19-4':
      return <F194 />
    case 'f19-5':
      return <F195 />
    case 'i19-2':
      return <I192 />
    case 'f19-6':
      return <F196 />
    default:
      return null
  }
}
