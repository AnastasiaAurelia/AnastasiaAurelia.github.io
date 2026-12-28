import { Fragment, memo, useId, useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, Toggle, lineSwatch } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, Plane, PlaneText, Poly, PolyLine, SeriesLine, WidthBox } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { SeriesDot } from '../uc02/shared'
import { BandRect, BarLayer, BoxClip, Curve, Fig, HaloText, Hint, LogSliderField, Panel, PanelGrid, STROKE, SW, Status, Tag, VLine, fx, sample, useSvgId } from './shared'
import {
  F24,
  GRID_POINTS,
  I21_DEFAULT,
  I21_MAX_HORIZON,
  I21_MAX_PATHS,
  binomialStaircase,
  binomialWithin196,
  chebyshev,
  cltApprox,
  exactDeviation,
  expSupGap,
  expWithin196,
  expZCdf,
  expZCurve,
  fmtBound,
  fmtProb4,
  fractionOutside,
  g,
  hoeffding,
  imageDensity,
  linearImageDensity,
  normCdf,
  normPdf,
  plotKs,
  runningAverage,
  simulatePaths,
  staircaseGap,
  type Staircase,
  type PathBundle,
} from './math-ch02'
import { binomPmfArray } from '../uc02/math-ch10'

const boxSw = (i: number) => <span className={`block h-3 w-5 rounded-[2px] ${SW[i]}`} />

/* ───────────────────────── f2-1: implication graph ───────────────────────── */

type Seg = string | { sup: string } | { sub: string }
const Txt = ({ x, y, parts, size = 14, anchor = 'middle', bold, muted }: { x: number; y: number; parts: Seg[]; size?: number; anchor?: 'start' | 'middle' | 'end'; bold?: boolean; muted?: boolean }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={bold ? 600 : 400} className={muted ? 'fill-ink-muted' : 'fill-ink'}>
    {parts.map((p, i) =>
      typeof p === 'string' ? (
        <Fragment key={i}>{p}</Fragment>
      ) : 'sup' in p ? (
        <Fragment key={i}>
          <tspan dy={-size * 0.4} fontSize={size * 0.75}>{p.sup}</tspan>
          <tspan dy={size * 0.4}>{'\u200b'}</tspan>
        </Fragment>
      ) : (
        <Fragment key={i}>
          <tspan dy={size * 0.25} fontSize={size * 0.75}>{p.sub}</tspan>
          <tspan dy={-size * 0.25}>{'\u200b'}</tspan>
        </Fragment>
      ),
    )}
  </text>
)

interface Node {
  cx: number
  cy: number
  w: number
  h: number
  s: 'lib-c1' | 'lib-c2' | 'lib-c3'
  parts: Seg[]
  label: string
}

function GraphBox({ n, size }: { n: Node; size: number }) {
  return (
    <g>
      <rect x={n.cx - n.w / 2} y={n.cy - n.h / 2} width={n.w} height={n.h} rx={9} style={{ fill: `var(--${n.s})`, fillOpacity: 0.16, stroke: `var(--${n.s})` }} strokeWidth={2} />
      <Txt x={n.cx} y={n.cy + size * 0.35} parts={n.parts} size={size} bold />
    </g>
  )
}

function GraphArrow({ pts, id, kind = 'ink', double }: { pts: [number, number][]; id: string; kind?: 'ink' | 'c3' | 'muted'; double?: boolean }) {
  const d = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x},${y}`).join('')
  const stroke = kind === 'c3' ? 'var(--lib-c3)' : kind === 'muted' ? 'var(--color-ink-muted)' : 'var(--color-ink)'
  return <path d={d} className="fill-none" style={{ stroke }} strokeWidth={kind === 'muted' ? 2 : 1.75} strokeDasharray={kind === 'c3' ? '6 4' : undefined} markerEnd={`url(#${id}-${kind})`} markerStart={double ? `url(#${id}-${kind})` : undefined} />
}

function CrossMark({ x, y, r = 9 }: { x: number; y: number; r?: number }) {
  return (
    <g className="stroke-ink-muted" strokeWidth={2.5}>
      <circle cx={x} cy={y} r={r + 3} className="fill-paper" strokeWidth={0} />
      <line x1={x - r} y1={y - r} x2={x + r} y2={y + r} />
      <line x1={x - r} y1={y + r} x2={x + r} y2={y - r} />
    </g>
  )
}

function ArrowDefs({ id }: { id: string }) {
  const defs: [string, string][] = [
    ['ink', 'var(--color-ink)'],
    ['c3', 'var(--lib-c3)'],
    ['muted', 'var(--color-ink-muted)'],
  ]
  return (
    <defs>
      {defs.map(([k, fill]) => (
        <marker key={k} id={`${id}-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" style={{ fill }} />
        </marker>
      ))}
    </defs>
  )
}

const Lq: Seg[] = ['L', { sup: 'q' }, ', q large']

function GraphWide({ id }: { id: string }) {
  const nodes: Node[] = [
    { cx: 85, cy: 62, w: 150, h: 44, s: 'lib-c1', parts: Lq, label: 'L^q, q large' },
    { cx: 270, cy: 62, w: 80, h: 44, s: 'lib-c1', parts: ['L', { sup: '2' }], label: 'L^2' },
    { cx: 420, cy: 62, w: 80, h: 44, s: 'lib-c1', parts: ['L', { sup: '1' }], label: 'L^1' },
    { cx: 420, cy: 230, w: 130, h: 56, s: 'lib-c2', parts: ['in probability'], label: 'in probability' },
    { cx: 650, cy: 230, w: 120, h: 56, s: 'lib-c3', parts: ['in distribution'], label: 'in distribution' },
    { cx: 110, cy: 340, w: 130, h: 44, s: 'lib-c1', parts: ['almost surely'], label: 'almost surely' },
  ]
  return (
    <svg viewBox="0 0 720 400" role="img" aria-label={GRAPH_LABEL} className="lib-viz mx-auto block h-auto w-full select-none" style={{ maxWidth: 720 }}>
      <ArrowDefs id={id} />
      {nodes.map((n) => (
        <GraphBox key={n.label} n={n} size={14} />
      ))}
      <Txt x={240} y={24} parts={['Jensen: L', { sup: 'p' }, ' ⇒ L', { sup: 'q' }, ' for q ≤ p']} size={14} />
      <GraphArrow id={id} pts={[[160, 62], [230, 62]]} />
      <GraphArrow id={id} pts={[[310, 62], [380, 62]]} />
      <Txt x={195} y={96} parts={['Theorem 2.2(2)']} size={13} muted />
      <Txt x={345} y={96} parts={['Theorem 2.2(2)']} size={13} muted />
      <GraphArrow id={id} pts={[[420, 84], [420, 202]]} />
      <Txt x={432} y={140} parts={['Markov']} size={13} anchor="start" />
      <Txt x={432} y={158} parts={['Theorem 2.2(2)']} size={13} anchor="start" muted />
      <GraphArrow id={id} pts={[[175, 332], [355, 250]]} />
      <Txt x={250} y={326} parts={['continuity of P']} size={13} anchor="start" />
      <Txt x={250} y={344} parts={['Theorem 2.2(1)']} size={13} anchor="start" muted />
      <GraphArrow id={id} pts={[[485, 218], [590, 218]]} />
      <Txt x={538} y={186} parts={['cdf sandwich']} size={13} />
      <Txt x={538} y={204} parts={['Theorem 2.2(3)']} size={13} muted />
      <GraphArrow id={id} pts={[[590, 244], [485, 244]]} kind="c3" />
      <Txt x={538} y={272} parts={['only if the limit']} size={13} />
      <Txt x={538} y={289} parts={['is a constant c']} size={13} />
      <Txt x={538} y={306} parts={['Theorem 2.2(4)']} size={13} muted />
      <GraphArrow id={id} pts={[[252, 84], [132, 318]]} kind="muted" double />
      <CrossMark x={192} y={201} />
      <Txt x={170} y={150} parts={['no implication']} size={13} anchor="end" />
      <Txt x={170} y={167} parts={['either way']} size={13} anchor="end" />
      <Txt x={170} y={184} parts={['(Worked example 2.2;']} size={13} anchor="end" muted />
      <Txt x={170} y={201} parts={['independent X', { sub: 'n' }]} size={13} anchor="end" muted />
      <Txt x={170} y={218} parts={['with P(X', { sub: 'n' }, ' = 1) = 1/n)']} size={13} anchor="end" muted />
    </svg>
  )
}

function GraphNarrow({ id }: { id: string }) {
  const nodes: Node[] = [
    { cx: 95, cy: 34, w: 110, h: 36, s: 'lib-c1', parts: Lq, label: 'L^q, q large' },
    { cx: 95, cy: 104, w: 110, h: 36, s: 'lib-c1', parts: ['L', { sup: '2' }], label: 'L^2' },
    { cx: 95, cy: 174, w: 110, h: 36, s: 'lib-c1', parts: ['L', { sup: '1' }], label: 'L^1' },
    { cx: 95, cy: 290, w: 100, h: 36, s: 'lib-c2', parts: ['in probability'], label: 'in probability' },
    { cx: 232, cy: 290, w: 104, h: 36, s: 'lib-c3', parts: ['in distribution'], label: 'in distribution' },
    { cx: 95, cy: 400, w: 100, h: 36, s: 'lib-c1', parts: ['almost surely'], label: 'almost surely' },
  ]
  return (
    <svg viewBox="0 0 290 520" role="img" aria-label={GRAPH_LABEL} className="lib-viz mx-auto block h-auto w-full select-none" style={{ maxWidth: 340 }}>
      <ArrowDefs id={id} />
      {nodes.map((n) => (
        <GraphBox key={n.label} n={n} size={12} />
      ))}
      <Txt x={165} y={26} parts={['Jensen:']} size={12} anchor="start" />
      <Txt x={165} y={41} parts={['L', { sup: 'p' }, ' ⇒ L', { sup: 'q' }]} size={12} anchor="start" />
      <Txt x={165} y={56} parts={['for q ≤ p']} size={12} anchor="start" />
      <GraphArrow id={id} pts={[[95, 54], [95, 84]]} />
      <GraphArrow id={id} pts={[[95, 124], [95, 154]]} />
      <Txt x={105} y={74} parts={['Thm 2.2(2)']} size={12} anchor="start" muted />
      <Txt x={105} y={144} parts={['Thm 2.2(2)']} size={12} anchor="start" muted />
      <GraphArrow id={id} pts={[[95, 194], [95, 270]]} />
      <Txt x={105} y={226} parts={['Markov']} size={12} anchor="start" />
      <Txt x={105} y={241} parts={['Thm 2.2(2)']} size={12} anchor="start" muted />
      <GraphArrow id={id} pts={[[146, 282], [178, 282]]} />
      <Txt x={162} y={254} parts={['cdf sandwich']} size={12} />
      <Txt x={175} y={268} parts={['Thm 2.2(3)']} size={12} muted anchor="middle" />
      <GraphArrow id={id} pts={[[180, 298], [146, 298]]} kind="c3" />
      <Txt x={232} y={326} parts={['only if the limit']} size={12} />
      <Txt x={232} y={340} parts={['is a constant c']} size={12} />
      <Txt x={232} y={354} parts={['Thm 2.2(4)']} size={12} muted />
      <GraphArrow id={id} pts={[[95, 380], [95, 312]]} />
      <Txt x={105} y={338} parts={['continuity of P']} size={12} anchor="start" />
      <Txt x={105} y={353} parts={['Thm 2.2(1)']} size={12} anchor="start" muted />
      <GraphArrow id={id} pts={[[40, 104], [18, 104], [18, 400], [40, 400]]} kind="muted" double />
      <CrossMark x={18} y={252} r={8} />
      <Txt x={145} y={448} parts={['no implication either way']} size={12} />
      <Txt x={145} y={464} parts={['(Worked example 2.2; independent']} size={12} muted />
      <Txt x={145} y={480} parts={['X', { sub: 'n' }, ' with P(X', { sub: 'n' }, ' = 1) = 1/n)']} size={12} muted />
    </svg>
  )
}

const GRAPH_LABEL = 'Implication graph of the modes of convergence. L to the q implies L squared implies L one (Jensen). L one implies convergence in probability (Markov, Theorem 2.2 item 2). Almost sure convergence implies convergence in probability (continuity of P, Theorem 2.2 item 1). Convergence in probability implies convergence in distribution (cdf sandwich, Theorem 2.2 item 3). Convergence in distribution implies convergence in probability only if the limit is a constant c (Theorem 2.2 item 4). There is no implication either way between almost sure and L squared convergence (Worked example 2.2).'

function F21Fig() {
  const id = useId().replace(/:/g, '')
  return (
    <Fig
      id="f2-1"
      number="2.1"
      title="How the four modes of convergence imply one another."
      note="Each arrow means “implies” and is proved in Section 2.4. Convergence in distribution is the weakest mode and the one the CLT provides; the dashed arrow (distribution to a constant implies probability) is what makes Slutsky's theorem and the delta method work."
    >
      <WidthBox>{(w) => (w >= 560 ? <GraphWide id={id} /> : <GraphNarrow id={id} />)}</WidthBox>
      <Hint>Solid arrows: implications. Dashed arrow: holds only when the limit is a constant. The grey double arrow with a cross: neither implies the other.</Hint>
    </Fig>
  )
}

/* ───────────────────────── i2-1 ───────────────────────── */

const PathsLayer = memo(function PathsLayer({ bundle, ks, box }: { bundle: PathBundle; ks: number[]; box: { l: number; r: number; t: number; b: number } }) {
  const ds = useMemo(() => {
    const lg = Math.log10(bundle.horizon)
    const xs = ks.map((k) => (box.l + (Math.log10(k) / lg) * (box.r - box.l)).toFixed(1))
    const out: string[] = []
    for (let i = 0; i < bundle.paths; i++) {
      let d = ''
      for (let j = 0; j < ks.length; j++) {
        const y = box.t + (1 - runningAverage(bundle, i, ks[j])) * (box.b - box.t)
        d += `${j ? 'L' : 'M'}${xs[j]},${y.toFixed(1)}`
      }
      out.push(d)
    }
    return out
  }, [bundle, ks, box])
  return (
    <g className="fill-none stroke-ink-muted" strokeWidth={1} strokeOpacity={bundle.paths > 60 ? 0.28 : 0.5}>
      {ds.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </g>
  )
})

function I21Fig() {
  const [p, setP] = useState<number>(I21_DEFAULT.p)
  const [eps, setEps] = useState<number>(I21_DEFAULT.eps)
  const [paths, setPaths] = useState<number>(I21_DEFAULT.paths)
  const [horizon, setHorizon] = useState<number>(I21_DEFAULT.horizon)
  const [nRaw, setNRaw] = useState<number>(I21_DEFAULT.n)
  const [seed, setSeed] = useState<number>(I21_DEFAULT.seed)
  const clipId = useSvgId()
  const n = Math.min(nRaw, horizon)
  const bundle = useMemo(() => simulatePaths(p, paths, horizon, seed), [p, paths, horizon, seed])
  const ks = useMemo(() => plotKs(horizon), [horizon])
  const sigma = Math.sqrt(p * (1 - p))
  const pmf = useMemo(() => binomPmfArray(n, p), [n, p])
  const exact = exactDeviation(n, p, eps, pmf)
  const frac = fractionOutside(bundle, p, n, eps)
  const cheb = fmtBound(chebyshev(n, p, eps))
  const hoef = fmtBound(hoeffding(n, eps))
  const clt = fmtBound(cltApprox(n, p, eps))
  const funnel = useMemo(() => ks.map((k) => [Math.log10(k), 2 * sigma / Math.sqrt(k)] as [number, number]), [ks, sigma])
  const reset = () => {
    setP(I21_DEFAULT.p)
    setEps(I21_DEFAULT.eps)
    setPaths(I21_DEFAULT.paths)
    setHorizon(I21_DEFAULT.horizon)
    setNRaw(I21_DEFAULT.n)
    setSeed(1)
  }
  const lg = Math.log10(horizon)
  const decades = Array.from({ length: Math.floor(lg) + 1 }, (_, i) => i)
  return (
    <Fig
      id="i2-1"
      number="2.2"
      kind="Interactive"
      title="Running averages of coin flips are squeezed toward the mean."
      note="Each grey line is one sequence of running averages; the shaded band is p ± ε and the thin funnel is p ± 2σ/√k. Move the inspection time to the right: the fraction of paths outside the band falls toward 0, as the law of large numbers says, and the exact probability can be compared with Chebyshev, Hoeffding and the CLT."
    >
      <ControlGrid>
        <SliderField label="Success probability p" value={p} min={0.05} max={0.95} step={0.01} onChange={setP} format={(v) => v.toFixed(2)} />
        <SliderField label="Band half-width ε" value={eps} min={0.01} max={0.2} step={0.01} onChange={setEps} format={(v) => v.toFixed(2)} />
        <SliderField label="Number of paths M" value={paths} min={1} max={I21_MAX_PATHS} step={1} onChange={setPaths} format={(v) => String(v)} />
        <SliderField label="Horizon N" value={horizon} min={100} max={I21_MAX_HORIZON} step={100} onChange={(v) => { setHorizon(v); setNRaw((x) => Math.min(x, v)) }} format={(v) => String(v)} />
        <SliderField label="Inspection time n" value={n} min={1} max={horizon} step={1} onChange={setNRaw} format={(v) => String(v)} />
      </ControlGrid>
      <ButtonRow>
        <ActionButton onClick={() => setSeed((s) => s + 1)}>New paths</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <ChartPlot x={[0, lg]} y={[0, 1]} xTicks={decades} xFormat={(v) => String(Math.round(10 ** v))} yTicks={[0, 0.25, 0.5, 0.75, 1]} xLabel="k (number of flips, logarithmic)" yLabel="running average" height={(w) => Math.min(380, Math.max(250, w * 0.6))} label={`Running averages of ${paths} sequences of coin flips with p = ${p.toFixed(2)} on a logarithmic horizontal axis up to ${horizon}, inside the band p plus or minus ${eps.toFixed(2)}; the vertical line marks the inspection time ${n}`}>
          {(c) => (
            <g>
              <BoxClip c={c} id={clipId} />
              <g clipPath={`url(#${clipId})`}>
                <BandRect c={c} x={[0, lg]} y={[p - eps, p + eps]} series="lib-c3" opacity={0.15} />
                <PathsLayer bundle={bundle} ks={ks} box={c.box} />
                <Curve c={c} pts={funnel.map(([x, h]) => [x, p + h])} series="muted" width={1.25} />
                <Curve c={c} pts={funnel.map(([x, h]) => [x, p - h])} series="muted" width={1.25} />
                <line x1={c.box.l} x2={c.box.r} y1={c.sy(p)} y2={c.sy(p)} className="stroke-ink" strokeWidth={1.5} strokeDasharray="6 4" />
                <VLine c={c} x={Math.log10(n)} series="lib-c2" width={2} />
              </g>
              <HaloText x={Math.min(c.box.r - 2, c.sx(Math.log10(n)) + 5)} y={c.box.t + 14} anchor={c.sx(Math.log10(n)) > c.box.r - 40 ? 'end' : 'start'} series="lib-c2" size={12}>n = {n}</HaloText>
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-ink-muted'), label: 'running average of one path' },
          { swatch: lineSwatch('stroke-ink', '6 4'), label: 'mean p' },
          { swatch: boxSw(2), label: 'band p ± ε' },
          { swatch: lineSwatch('stroke-ink-muted'), label: 'funnel p ± 2σ/√k' },
          { swatch: lineSwatch(STROKE[1]), label: 'inspection time n' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label={`Paths with |X̄ₙ − p| ≥ ε (of ${paths})`} value={fx(frac, 2)} sub={paths === 1 ? 'one path: 0 or 1' : undefined} />
        <Stat label="Exact P(|K/n − p| ≥ ε)" value={fmtProb4(exact)} emphasis />
        <Stat label="Chebyshev p(1 − p)/(nε²)" value={cheb.text} sub={cheb.vacuous ? '(> 1: no information)' : undefined} />
        <Stat label="Hoeffding 2exp(−2nε²)" value={hoef.text} sub={hoef.vacuous ? '(> 1: no information)' : undefined} />
        <Stat label="CLT 2(1 − Φ(ε√n/σ))" value={clt.text} sub={clt.vacuous ? '(> 1: no information)' : undefined} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

const XR: [number, number] = [-3.5, 3.5]

/** Right-continuous staircase path restricted to [-3.5, 3.5]. */
function staircasePts(s: Staircase): [number, number][] {
  const pts: [number, number][] = []
  let cur = 0
  for (let k = 0; k < s.x.length; k++) if (s.x[k] < XR[0]) cur = s.after[k]
  pts.push([XR[0], cur])
  for (let k = 0; k < s.x.length; k++) {
    if (s.x[k] < XR[0] || s.x[k] > XR[1]) continue
    pts.push([s.x[k], cur])
    cur = s.after[k]
    pts.push([s.x[k], cur])
  }
  pts.push([XR[1], cur])
  return pts
}

function DoubleArrowV({ x, y0, y1, colour = 'var(--lib-c3)' }: { x: number; y0: number; y1: number; colour?: string }) {
  const dir = y1 >= y0 ? 1 : -1
  const head = (y: number, d: number) => `${x},${y} ${x - 4},${y + d * 8} ${x + 4},${y + d * 8}`
  return (
    <g style={{ stroke: colour, fill: colour }} strokeWidth={2}>
      <line x1={x} x2={x} y1={y0 + dir * 2} y2={y1 - dir * 2} />
      <polygon points={head(y0, dir)} strokeWidth={0} />
      <polygon points={head(y1, -dir)} strokeWidth={0} />
    </g>
  )
}

function StaircasePanel({ n, p }: { n: number; p: number }) {
  const s = useMemo(() => binomialStaircase(n, p), [n, p])
  const stair = useMemo(() => staircasePts(s), [s])
  const gap = useMemo(() => staircaseGap(s), [s])
  const phi = useMemo(() => sample(normCdf, XR[0], XR[1], 200), [])
  const phiAt = normCdf(gap.at)
  const left = gap.at > 0
  return (
    <Panel title={`n = ${n}`}>
      <ChartPlot x={XR} y={[0, 1]} xTicks={(w) => (w < 300 ? [-3, 0, 3] : [-3, -2, -1, 0, 1, 2, 3])} yTicks={[0, 0.5, 1]} xLabel="x" height={() => 220} label={`Cdf of the standardized binomial for n = ${n}, p = 0.3 as a staircase against the standard Gaussian cdf; the largest vertical gap is ${gap.gap.toFixed(4)}`}>
        {(c) => (
          <g>
            <Curve c={c} pts={phi} series="lib-c2" />
            <Curve c={c} pts={stair} series="lib-c1" width={2} />
            <DoubleArrowV x={c.sx(gap.at)} y0={c.sy(gap.fn)} y1={c.sy(phiAt)} />
            <HaloText x={c.sx(gap.at) + (left ? -8 : 8)} y={c.sy((gap.fn + phiAt) / 2) + (left ? 30 : -22)} anchor={left ? 'end' : 'start'} series="lib-c3" size={12}>gap {gap.gap.toFixed(4)}</HaloText>
          </g>
        )}
      </ChartPlot>
    </Panel>
  )
}

function F22Fig() {
  return (
    <Fig
      id="f2-2"
      number="2.3"
      title="The cdf of a standardized binomial approaches the Gaussian cdf as n grows."
      note="Each panel compares the exact cdf of the standardized number of successes with the standard Gaussian cdf. As n grows the steps become smaller and more numerous and the largest gap shrinks; this is what the CLT means by convergence in distribution."
    >
      <PanelGrid cols={3}>
        {[3, 30, 300].map((n) => (
          <StaircasePanel key={n} n={n} p={0.3} />
        ))}
      </PanelGrid>
      <Legend items={[{ swatch: lineSwatch(STROKE[0]), label: 'cdf of Zₙ' }, { swatch: lineSwatch(STROKE[1]), label: 'Φ' }, { swatch: lineSwatch(STROKE[2]), label: 'largest vertical gap' }]} />
    </Fig>
  )
}

/* ───────────────────────── i2-2 ───────────────────────── */

function I22Fig() {
  const [dist, setDist] = useState('bernoulli')
  const [p, setP] = useState(0.3)
  const [n, setN] = useState(30)
  const isB = dist === 'bernoulli'
  const reset = () => {
    setDist('bernoulli')
    setP(0.3)
    setN(30)
  }
  const s = useMemo(() => (isB ? binomialStaircase(n, p) : null), [isB, n, p])
  const gapB = useMemo(() => (s ? staircaseGap(s) : null), [s])
  const gapE = useMemo(() => (isB ? null : expSupGap(n)), [isB, n])
  const gap = isB ? gapB!.gap : gapE!
  const within = s ? binomialWithin196(s) : expWithin196(n)
  const sigma = isB ? Math.sqrt(n * p * (1 - p)) : 1
  const warn = isB && (n * p < 1 || n * (1 - p) < 1)
  const phiTop = useMemo(() => sample(normPdf, -4, 4, 200), [])
  const phiBot = useMemo(() => sample(normCdf, -4, 4, 200), [])
  const bars = useMemo(() => (s ? s.x.map((x, k) => ({ x, h: s.pmf[k] * sigma, w: 1 / sigma })).filter((b) => b.x > -4.5 && b.x < 4.5) : []), [s, sigma])
  const stair = useMemo(() => (s ? staircasePts4(s) : []), [s])
  const curve = useMemo(() => (isB ? [] : expZCurve(n, 400)), [isB, n])
  const cdfCurve = useMemo(() => (isB ? [] : sample((x) => expZCdf(n, x), -4, 4, 240)), [isB, n])
  let ymax = 0.45
  for (const b of bars) ymax = Math.max(ymax, b.h * 1.1)
  for (const [, y] of curve) ymax = Math.max(ymax, y * 1.1)
  const yt = ymax > 1.2 ? [0, 0.5, 1, 1.5] : ymax > 0.7 ? [0, 0.25, 0.5, 0.75, 1].filter((v) => v <= ymax) : [0, 0.1, 0.2, 0.3, 0.4]
  const xt = [-4, -3, -2, -1, 0, 1, 2, 3, 4]
  return (
    <Fig
      id="i2-2"
      number="2.4"
      kind="Interactive"
      title="How large must n be for the central limit theorem?"
      note="The bars or curve show the exact distribution of the standardized average; the smooth curve is the standard Gaussian. Increase n and watch the gap shrink; move p toward 0 and watch how much larger n has to be."
    >
      <ControlGrid>
        <Toggle label="Distribution of one observation" value={dist} onChange={setDist} options={[{ value: 'bernoulli', label: 'Bernoulli' }, { value: 'exponential', label: 'Exponential(1)' }]} />
        {isB ? <SliderField label="Success probability p" value={p} min={0.01} max={0.99} step={0.01} onChange={setP} format={(v) => v.toFixed(2)} /> : null}
        <LogSliderField label="Sample size n" value={n} min={1} max={2000} onChange={setN} />
      </ControlGrid>
      <ButtonRow>
        <ResetButton onClick={reset} />
      </ButtonRow>
      {warn ? <Status>fewer than one expected success (or failure): the Gaussian approximation is not meaningful</Status> : null}
      <div className="mt-4 space-y-6">
        <Panel title={isB ? 'Probability histogram of Zₙ (area = probability)' : 'Density of Zₙ'}>
          <ChartPlot x={[-4, 4]} y={[0, ymax]} xTicks={xt} yTicks={yt} xLabel="x" yLabel="density" height={() => 230} label={`${isB ? `Probability histogram of the standardized binomial with n = ${n} and p = ${p.toFixed(2)}` : `Density of the standardized average of ${n} Exponential(1) variables`} against the standard Gaussian density`}>
            {(c) => (
              <g>
                {isB ? <BarLayer c={c} bars={bars} width={1 / sigma} series="lib-c1" opacity={0.6} /> : <Curve c={c} pts={curve} series="lib-c1" width={2.25} />}
                <Curve c={c} pts={phiTop} series="lib-c2" width={2} dash="6 4" />
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Cdf of Zₙ against Φ">
          <ChartPlot x={[-4, 4]} y={[0, 1]} xTicks={xt} yTicks={[0, 0.5, 1]} xLabel="x" yLabel="cdf" height={() => 230} label={`Cdf of the standardized average for n = ${n} against the standard Gaussian cdf`}>
            {(c) => (
              <g>
                <Curve c={c} pts={phiBot} series="lib-c2" width={2} dash="6 4" />
                <Curve c={c} pts={isB ? stair : cdfCurve} series="lib-c1" width={2.25} />
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend items={[{ swatch: lineSwatch(STROKE[0]), label: 'exact distribution of Zₙ' }, { swatch: lineSwatch(STROKE[1], '6 4'), label: 'standard Gaussian' }]} />
      <StatGrid cols={3}>
        <Stat label="Largest cdf gap sup |P(Zₙ ≤ x) − Φ(x)|" value={fmtProb4(gap)} emphasis />
        <Stat label="Exact P(|Zₙ| ≤ 1.96)" value={fmtProb4(within)} sub="the Gaussian value is 0.95" />
        {isB ? <Stat label="Expected successes np" value={(n * p).toFixed(1)} /> : null}
      </StatGrid>
      <Hint>{isB ? 'Bernoulli: the gap is read at both sides of every jump of the cdf.' : `Exponential: the gap is the largest difference on a grid of ${GRID_POINTS.toLocaleString('en-US')} points of [−6, 6].`}</Hint>
    </Fig>
  )
}

function staircasePts4(s: Staircase): [number, number][] {
  const pts: [number, number][] = []
  let cur = 0
  for (let k = 0; k < s.x.length; k++) if (s.x[k] < -4) cur = s.after[k]
  pts.push([-4, cur])
  for (let k = 0; k < s.x.length; k++) {
    if (s.x[k] < -4 || s.x[k] > 4) continue
    pts.push([s.x[k], cur])
    cur = s.after[k]
    pts.push([s.x[k], cur])
  }
  pts.push([4, cur])
  return pts
}

/* ───────────────────────── f2-3 ───────────────────────── */

const F23 = { n: 124, p: 0.5 }
const lg10 = (v: number) => Math.log10(Math.max(v, 1e-12))

function F23Fig() {
  const clipId = useSvgId()
  const pts = useMemo(() => {
    const e = sample((x) => x, 0.01, 0.25, 240).map(([x]) => x)
    return {
      cheb: e.map((x) => [x, lg10(chebyshev(F23.n, F23.p, x))] as [number, number]),
      hoef: e.map((x) => [x, lg10(hoeffding(F23.n, x))] as [number, number]),
      clt: e.map((x) => [x, lg10(cltApprox(F23.n, F23.p, x))] as [number, number]),
    }
  }, [])
  const pmf = useMemo(() => binomPmfArray(F23.n, F23.p), [])
  const exactStair = useMemo(() => {
    const ds = Array.from({ length: 63 }, (_, j) => j / 124).filter((d) => d > 0.01 && d <= 0.25)
    const out: [number, number][] = [[0.01, lg10(exactDeviation(124, 0.5, 0.01, pmf))]]
    for (const d of ds) {
      out.push([d, lg10(exactDeviation(124, 0.5, d, pmf))])
      out.push([d, lg10(exactDeviation(124, 0.5, d + 1e-7, pmf))])
    }
    out.push([0.25, lg10(exactDeviation(124, 0.5, 0.25, pmf))])
    return out
  }, [pmf])
  const marks = [0.05, 0.1, 0.15, 0.2]
  const rows = marks.map((e) => ({ e, cheb: chebyshev(124, 0.5, e), hoef: hoeffding(124, e), clt: cltApprox(124, 0.5, e), exact: exactDeviation(124, 0.5, e, pmf) }))
  const fmtVal = (v: number) => (v >= 0.01 ? v.toPrecision(3).replace(/0+$/, '').replace(/\.$/, '') : v >= 0.0001 ? v.toPrecision(3) : v.toFixed(7))
  const top = Math.log10(2)
  return (
    <Fig
      id="f2-3"
      number="2.5"
      title="Three ways to bound or approximate the probability that 124 fair coin flips miss one half by at least epsilon."
      note="The vertical axis is logarithmic. Both bounds lie above the exact probability, as bounds must; the CLT curve threads through the exact staircase. Hoeffding's exponential decay overtakes Chebyshev's 1/ε² decay for ε above about 0.09."
    >
      <ChartPlot x={[0.01, 0.25]} y={[-7, top]} xTicks={[0.05, 0.1, 0.15, 0.2, 0.25]} xFormat={(v) => v.toFixed(2)} yTicks={[-7, -6, -5, -4, -3, -2, -1, 0]} yFormat={(v) => (v === 0 ? '1' : `1e−${-v}`)} xLabel="ε" yLabel="probability (log scale)" height={(w) => Math.min(420, Math.max(290, w * 0.7))} label="Logarithmic plot against epsilon from 0.01 to 0.25 of the Chebyshev bound, the Hoeffding bound, the Gaussian approximation and the exact binomial staircase for 124 fair coin flips; the region above probability 1 is shaded because a bound there says nothing">
        {(c) => (
          <g>
            <BoxClip c={c} id={clipId} />
            <g clipPath={`url(#${clipId})`}>
              <BandRect c={c} x={[0.01, 0.25]} y={[0, top]} series="muted" opacity={0.18} />
              <line x1={c.box.l} x2={c.box.r} y1={c.sy(0)} y2={c.sy(0)} className="stroke-ink-muted" strokeWidth={1.25} />
              <Curve c={c} pts={pts.cheb} series="lib-c1" />
              <Curve c={c} pts={pts.hoef} series="lib-c2" />
              <Curve c={c} pts={pts.clt} series="lib-c3" />
              <Curve c={c} pts={exactStair} series="lib-c4" width={2} />
              {rows.map((r) => (
                <g key={r.e}>
                  <SeriesFixed c={c} x={r.e} y={lg10(r.cheb)} s="lib-c1" />
                  <SeriesFixed c={c} x={r.e} y={lg10(r.hoef)} s="lib-c2" />
                  <SeriesFixed c={c} x={r.e} y={lg10(r.clt)} s="lib-c3" />
                  <SeriesFixed c={c} x={r.e} y={lg10(r.exact)} s="lib-c4" />
                </g>
              ))}
            </g>
            <Tag c={c} x={0.25} y={0.12} anchor="end" size={12}>bound says nothing (above 1)</Tag>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Chebyshev 1/(4nε²)' },
          { swatch: lineSwatch(STROKE[1]), label: 'Hoeffding 2exp(−2nε²)' },
          { swatch: lineSwatch(STROKE[2]), label: 'CLT 2(1 − Φ(2ε√n))' },
          { swatch: lineSwatch(STROKE[3]), label: 'exact binomial' },
        ]}
      />
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-0 border-collapse text-left text-sm text-ink" aria-label="Values at the four marked points">
          <caption className="label-mono pb-2 text-left text-ink-muted">Values at the marked points</caption>
          <thead>
            <tr className="border-b border-line-strong text-ink-muted">
              <th className="py-1 pr-2 font-normal">ε</th>
              <th className="py-1 pr-2 font-normal">Cheb.</th>
              <th className="py-1 pr-2 font-normal">Hoeff.</th>
              <th className="py-1 pr-2 font-normal">CLT</th>
              <th className="py-1 font-normal">exact</th>
            </tr>
          </thead>
          <tbody className="font-mono">
            {rows.map((r) => (
              <tr key={r.e} className="border-b border-line">
                <td className="py-1 pr-2">{r.e.toFixed(2)}</td>
                <td className="py-1 pr-2">{fmtVal(r.cheb)}</td>
                <td className="py-1 pr-2">{fmtVal(r.hoef)}</td>
                <td className="py-1 pr-2">{fmtVal(r.clt)}</td>
                <td className="py-1">{fmtVal(r.exact)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

function SeriesFixed({ c, x, y, s }: { c: { sx: (v: number) => number; sy: (v: number) => number }; x: number; y: number; s: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4' }) {
  return <circle cx={c.sx(x)} cy={c.sy(y)} r={4} style={{ fill: `var(--${s})`, stroke: 'var(--color-paper)' }} strokeWidth={1} />
}

/* ───────────────────────── f2-4 ───────────────────────── */

function F24Fig() {
  const X: [number, number] = [2.5, 6]
  const Y: [number, number] = [0.15, 0.4]
  const bellH = 0.04
  const xBell = useMemo(() => sample((x) => Y[0] + (bellH * normPdf((x - 4) / 0.5)) / normPdf(0), 2.5, 6, 200), [])
  const xShade = useMemo(() => [[3.5, Y[0]] as [number, number], ...sample((x) => Y[0] + (bellH * normPdf((x - 4) / 0.5)) / normPdf(0), 3.5, 4.5, 60), [4.5, Y[0]] as [number, number]], [])
  const sideScale = 0.55 / linearImageDensity(0.25)
  const sideLin = useMemo(() => Array.from({ length: 201 }, (_, i) => { const y = Y[0] + ((Y[1] - Y[0]) * i) / 200; return [X[0] + sideScale * linearImageDensity(y), y] as [number, number] }), [sideScale])
  const sideExact = useMemo(() => Array.from({ length: 201 }, (_, i) => { const y = Y[0] + ((Y[1] - Y[0]) * i) / 200; return [X[0] + sideScale * imageDensity(y), y] as [number, number] }), [sideScale])
  return (
    <Fig
      id="f2-4"
      number="2.6"
      title="The delta method is linearization: near theta, g(x) = 1/x is almost a straight line."
      note="The horizontal bell is the approximate distribution of the average waiting time; mapping it through g(x) = 1/x gives the distribution of the rate estimate. Within the bell the curve is nearly straight, so the image is nearly a bell with standard deviation |g′(θ)| times the original; the slight asymmetry is the curvature that vanishes as n grows."
    >
      <Plane x={X} y={Y} equal={false} aspect={0.8} maxHeight={440} tickStep={[0.5, 0.05]} axisLabels={['T̄ₙ', 'g']} label="The curve y equals one over x for x from 2.5 to 6 with its tangent line at x equal 4, a Gaussian bell along the horizontal axis centred at 4 with standard deviation 0.5, and two sideways bells along the vertical axis for the image: the linearised Gaussian centred at 0.25 with standard deviation 0.03125 and the exact image of the bell under one over x">
        <Poly pts={xShade} series="lib-c3" opacity={0.3} />
        <PolyLine pts={xBell} series="lib-c3" width={2} />
        <PolyLine pts={sideExact} series="lib-c3" width={2} />
        <PolyLine pts={sideLin} series="lib-c2" width={2} dashed />
        {[3.5, 4.5].map((x) => (
          <g key={x}>
            <PolyLine pts={[[x, Y[0]], [x, g(x)], [X[0], g(x)]]} series="lib-ink" width={1} dashed opacity={0.6} />
            <SeriesDot at={[x, g(x)]} series="lib-c1" r={3.5} />
          </g>
        ))}
        <PolyLine pts={Array.from({ length: 141 }, (_, i) => { const x = 2.5 + (3.5 * i) / 140; return [x, g(x)] as [number, number] })} series="lib-c1" width={2.5} />
        <SeriesLine p={[4, 0.25]} d={[1, -1 / 16]} series="lib-c2" dashed width={2} />
        <SeriesDot at={[4, 0.25]} series="lib-ink" r={4.5} />
        <PlaneText at={[4, 0.25]} anchor="start" offset={[8, -10]} className="fill-ink text-[12px]">g(θ) = 0.25</PlaneText>
        <PlaneText at={[4, Y[0] + bellH]} anchor="middle" offset={[0, -8]} className="fill-ink text-[12px]">θ = 4</PlaneText>
        <PlaneText at={[3.5, g(3.5)]} anchor="start" offset={[8, -9]} className="fill-ink text-[12px]">1/3.5 = 0.2857</PlaneText>
        <PlaneText at={[4.5, g(4.5)]} anchor="start" offset={[9, -9]} className="fill-ink text-[12px]">1/4.5 = 0.2222</PlaneText>
      </Plane>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'g(x) = 1/x' },
          { swatch: lineSwatch(STROKE[1], '5 4'), label: 'tangent at 4 (slope g′(4) = −1/16); linearised image N(0.25, 0.03125²)' },
          { swatch: lineSwatch(STROKE[2]), label: 'N(4, 0.5²) for T̄ₙ and the exact image of 1/T̄ₙ' },
        ]}
      />
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <li>λ = 0.25, θ = 4, n = 64, σ = 4: sd of T̄ₙ = 0.5 → sd of the rate estimate |g′(4)| · 0.5 = 0.03125.</li>
        <li>1/3.5 = 0.2857 is 0.0357 above 0.25; 1/4.5 = 0.2222 is 0.0278 below 0.25.</li>
      </ul>
      <StatGrid cols={3}>
        <Stat label="θ = 1/λ" value={String(F24.theta)} />
        <Stat label="slope g′(4)" value="−1/16" sub={fx(F24.slope, 4)} />
        <Stat label="sd 0.5 → sd" value={F24.sdY.toFixed(5)} />
      </StatGrid>
    </Fig>
  )
}

export function Ch02Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f2-1':
      return <F21Fig />
    case 'i2-1':
      return <I21Fig />
    case 'f2-2':
      return <F22Fig />
    case 'i2-2':
      return <I22Fig />
    case 'f2-3':
      return <F23Fig />
    case 'f2-4':
      return <F24Fig />
    default:
      return null
  }
}
