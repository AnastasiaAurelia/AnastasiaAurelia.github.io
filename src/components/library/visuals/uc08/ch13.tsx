import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, LegendItem, Plane, PlaneText, Poly, PolyLine, Segment, usePlane } from '@/components/library/viz-kit'
import { HLine, TickGrid, VLine } from '@/components/library/plot-kit'
import { CLine, CrossMark, Fig, LegendList, Lines, NumField, Panel, PanelGrid, SDot, ticks } from './shared'
import { circlePoly, dec, type Pt } from './math-shared'
import {
  F132_EPS,
  F133_N,
  F133_NOISE_SD,
  F134_DATA,
  F134_K,
  F134_KLNN,
  F134_N,
  F134_TRIALS,
  I131_DEFAULT,
  I132_C,
  I132_DEFAULT,
  I132_GAMMA_MAX,
  LN11,
  cardinalitySteps,
  f133Reconstructions,
  i131State,
  i132State,
  smallestGamma,
  surrogate,
  surrogateSlope,
  tangent,
  type Recon,
} from './math-ch13'

const TXT = 'fill-ink text-[12px]'
const TXT_MUTED = 'fill-ink-muted text-[11px]'
const GREY = 'fill-ink-muted'

/* ───────────────────────── f13-1 ───────────────────────── */

function F131() {
  return (
    <Fig
      id="f13-1"
      number="13.3"
      title="The straight line |t| is the best convex underestimator of the cardinality function on [−1, 1]."
      note="The dots show where the envelope touches cardinality: only at t = 0 and at the ends ±R of the box. Enlarging the box from R = 1 to R = 2 halves the slope, so at t = 0.5 the underestimate drops from 0.5 to 0.25: the lower bound of Section 13.5 weakens as R grows."
    >
      <Plane x={[-2.3, 2.3]} y={[-0.15, 1.35]} equal={false} bare aspect={0.6} maxHeight={400} label="Cardinality of t (0 at t = 0, 1 elsewhere) with its convex envelopes |t| on [−1, 1] and |t|/2 on [−2, 2]. Both envelopes touch cardinality at t = 0 and at the ends of their box; at t = 0.5 the envelopes are 0.5 and 0.25.">
        <TickGrid xTicks={ticks(-2, 2, 0.5, 1)} yTicks={ticks(0, 1.25, 0.25, 2)} xLabel="t" yLabel="y" />
        {[-2, -1, 1, 2].map((x) => <VLine key={x} x={x} dashed width={1.25} />)}
        <PlaneText at={[1, 1.35]} anchor="middle" offset={[0, 14]} className={TXT_MUTED}>edge of box R = 1</PlaneText>
        <PlaneText at={[-1, 1.35]} anchor="middle" offset={[0, 14]} className={TXT_MUTED}>edge of box R = 1</PlaneText>
        <PlaneText at={[2, 1.2]} anchor="end" offset={[-4, 0]} className={TXT_MUTED}>R = 2</PlaneText>
        <PlaneText at={[-2, 1.2]} anchor="start" offset={[4, 0]} className={TXT_MUTED}>R = 2</PlaneText>
        <PolyLine pts={[[-2, 1], [0, 1]]} series="lib-c1" width={3} />
        <PolyLine pts={[[0, 1], [2, 1]]} series="lib-c1" width={3} />
        <SDot at={[0, 1]} series="lib-c1" r={5} ring />
        <SDot at={[0, 0]} series="lib-c1" r={5} />
        <PolyLine pts={[[-2, 1], [0, 0], [2, 1]]} series="lib-c3" width={2.5} />
        <PolyLine pts={[[-1, 1], [0, 0], [1, 1]]} series="lib-c2" width={2.5} />
        {([[-1, 1], [1, 1]] as Pt[]).map((p) => <SDot key={p[0]} at={p} series="lib-c2" r={4.5} />)}
        {([[-2, 1], [2, 1]] as Pt[]).map((p) => <SDot key={p[0]} at={p} series="lib-c3" r={4.5} />)}
        <SDot at={[0.5, 0.5]} series="lib-c2" r={4.5} />
        <SDot at={[0.5, 0.25]} series="lib-c3" r={4.5} />
        <Segment a={[0.5, 0.25]} b={[0.5, 0.5]} className="stroke-ink" width={2} />
        <PlaneText at={[0.5, 0.375]} anchor="start" offset={[8, 4]} className={TXT}>halved</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">card(t): 0 at t = 0 (filled dot) and 1 for every t ≠ 0 (open circle at the jump)</LegendItem>
        <LegendItem series="lib-c2">|t| on [−1, 1] (envelope for R = 1)</LegendItem>
        <LegendItem series="lib-c3">|t|/2 on [−2, 2] (envelope for R = 2)</LegendItem>
        <li>bracket at t = 0.5: R = 2 halves the value (0.5 → 0.25)</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f13-2 ───────────────────────── */

function F132() {
  const s1 = surrogateSlope(1)
  const s2 = surrogateSlope(0.1)
  return (
    <Fig
      id="f13-2"
      number="13.4"
      title="A concave surrogate for cardinality lies under its tangent, and the tangent's slope is the next weight."
      note={<>Both tangents sit above the curve everywhere, touching it only at the dot: minimising a tangent can only move the true surrogate downwards. The steeper tangent belongs to the smaller current value z<sub>k</sub> = 0.1, and a steeper tangent is a larger weight w = 1/(ε + z<sub>k</sub>) (the slopes shown are w divided by ln 11).</>}
    >
      <Plane x={[0, 3]} y={[-0.1, 1.9]} equal={false} bare aspect={0.62} maxHeight={420} label={`The surrogate h(z) = ln(1 + 10 z)/ln 11 (ε = ${F132_EPS}) with cardinality as a grey step, and its tangents at z = 1 (slope ${dec(s1, 3)}, dashed) and at z = 0.1 (slope ${dec(s2, 3)}, dotted). Both tangents lie above the curve and touch it at the dot.`}>
        <TickGrid xTicks={ticks(0, 3, 0.5, 1)} yTicks={ticks(0, 1.75, 0.25, 2)} xLabel="z" />
        <Segment a={[0, 1]} b={[3, 1]} className="stroke-ink-muted" width={2} />
        <GreyDots />
        <CLine p={[1, tangent(1, 1)]} d={[1, s1]} series="lib-c2" dash="7 5" width={2} />
        <CLine p={[0.1, tangent(0.1, 0.1)]} d={[1, s2]} series="lib-c3" dash="2 4" width={2.5} />
        <PolyLine pts={Array.from({ length: 241 }, (_, i) => [0.0125 * i, surrogate(0.0125 * i)] as Pt)} series="lib-c1" width={2.75} />
        <SDot at={[1, 1]} series="lib-c2" r={5} />
        <SDot at={[0.1, surrogate(0.1)]} series="lib-c3" r={5} />
        <PlaneText at={[1, 1]} anchor="start" offset={[10, 20]} className={TXT}>{`slope ${dec(s1, 3)}`}</PlaneText>
        <PlaneText at={[0.45, 1.88]} anchor="start" offset={[8, 12]} className={TXT}>{`slope ${dec(s2, 3)}`}</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-ink">card(z): grey step, open circle at (0, 1), filled dot at (0, 0)</LegendItem>
        <LegendItem series="lib-c1">h(z) = ln(1 + z/ε)/ln(1 + 1/ε) with ε = 0.1, so h(0) = 0 and h(1) = 1 (ln 11 = {dec(LN11, 4)})</LegendItem>
        <LegendItem series="lib-c2">tangent at z<sub>k</sub> = 1 (dashed): slope {dec(s1, 3)} = new weight (up to scale)</LegendItem>
        <LegendItem series="lib-c3">tangent at z<sub>k</sub> = 0.1 (dotted): slope {dec(s2, 3)}: a small entry gets a big weight; touches h at (0.1, {dec(surrogate(0.1), 3)})</LegendItem>
      </LegendList>
    </Fig>
  )
}

/** Open circle at (0, 1) and filled grey dot at (0, 0): the cardinality jump markers. */
function GreyDots() {
  const { sx, sy } = usePlane()
  return (
    <g>
      <circle cx={sx(0)} cy={sy(1)} r={5} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink-muted)' }} strokeWidth={2} />
      <circle cx={sx(0)} cy={sy(0)} r={5} className={GREY} style={{ stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
    </g>
  )
}

/* ───────────────────────── f13-3 ───────────────────────── */

const F133_YT = ticks(-1, 2, 1, 0)

function SignalPlane({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Plane x={[1, F133_N]} y={[-1.5, 2.5]} equal={false} bare aspect={0.8} maxHeight={260} label={label}>
      <TickGrid xTicks={ticks(0, 300, 100, 0).filter((t) => t.v >= 1)} yTicks={F133_YT} />
      {children}
    </Plane>
  )
}

const xy = (v: number[]): Pt[] => v.map((y, i) => [i + 1, y] as Pt)

function ReconPanel({ title, r, truth, kind }: { title: string; r: Recon; truth: number[]; kind: 'TV' | 'ℓ2' }) {
  return (
    <Panel
      title={title}
      footer={
        <>
          <span className="block font-mono">{`jumps ${r.jumps} · RMS ${dec(r.rms, 3)}`}</span>
          {r.overSmoothed && kind === 'TV' ? <span className="block font-semibold text-ink">over-smoothed: plateaus merged, RMS above the noise level {F133_NOISE_SD}</span> : null}
        </>
      }
    >
      <SignalPlane label={`${kind} reconstruction, ${title}: ${r.jumps} differences above 0.001, RMS error ${dec(r.rms, 3)}${r.overSmoothed && kind === 'TV' ? ', over-smoothed' : ''}. The true signal is drawn in light blue.`}>
        <PolyLine pts={xy(truth)} series="lib-c1" width={1.5} opacity={0.35} />
        <PolyLine pts={xy(r.x)} series="lib-c1" width={2} />
      </SignalPlane>
    </Panel>
  )
}

function F133() {
  const d = useMemo(() => f133Reconstructions(), [])
  return (
    <Fig
      id="f13-3"
      number="13.5"
      title="Total-variation reconstruction removes noise and keeps the jumps; ℓ2 smoothing cannot do both."
      note="Row 2 is total-variation reconstruction, row 3 is the ℓ2 analogue, each at three strengths. TV flattens the noise on each plateau while the three true jumps stay sharp; the ℓ2 rows trade noise for blur. The data, signal and noise are identical in every panel."
      evidence={['SYNTHESIS']}
    >
      <div className="space-y-8">
        <Panel title="data: true signal x and corrupted signal x + v (n = 300, noise σ = 0.3)" footer={<span className="font-mono">true jumps: 3</span>}>
          <SignalPlane label="The true piecewise-constant signal (plateaus 1.0, −0.5, 1.5, 0.2 with jumps after i = 80, 150, 230) and the same signal corrupted by Gaussian noise with standard deviation 0.3, drawn as grey dots.">
            <NoiseDots y={d.cor} />
            <PolyLine pts={xy(d.truth)} series="lib-c1" width={2.25} />
          </SignalPlane>
        </Panel>
        <PanelGrid cols={3}>
          {['0.3', '3', '30'].map((g) => <ReconPanel key={g} title={`TV, γ = ${g}`} r={d.tv[g]} truth={d.truth} kind="TV" />)}
        </PanelGrid>
        <PanelGrid cols={3}>
          {['1', '30', '1000'].map((g) => <ReconPanel key={g} title={`ℓ2, γ₂ = ${g}`} r={d.l2[g]} truth={d.truth} kind="ℓ2" />)}
        </PanelGrid>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">reconstruction (dark) over the true signal (light); grey dots: the corrupted data</LegendItem>
        <li>jumps = number of i with |x̂ᵢ − x̂ᵢ₊₁| &gt; 10⁻³; RMS = root-mean-square error to the true signal. ℓ2 smoothing never produces exact plateaus, so its jump count stays high even when it looks smooth.</li>
      </LegendList>
    </Fig>
  )
}

function NoiseDots({ y }: { y: number[] }) {
  const { sx, sy } = usePlane()
  return (
    <g className={GREY} opacity={0.65}>
      {y.map((v, i) => <circle key={i} cx={sx(i + 1)} cy={sy(v)} r={1.6} />)}
    </g>
  )
}

/* ───────────────────────── f13-4 ───────────────────────── */

function F134() {
  const pts: Pt[] = F134_DATA.map(([m, s]) => [m, s / F134_TRIALS])
  return (
    <Fig
      id="f13-4"
      number="13.6"
      title={`How many random measurements does ℓ1 need to recover a ${F134_K}-sparse vector in ${F134_N} dimensions?`}
      note="Each point is 40 random problems with a Gaussian measurement matrix; “success” means the ℓ1 minimiser equals the true sparse vector to within 10⁻⁶. The transition region brackets k ln n. This is an illustration, not a theorem: the sharp threshold and the constant C are not determined by the experiment."
      evidence={['SYNTHESIS']}
    >
      <Plane x={[4, 26]} y={[-0.05, 1.08]} equal={false} bare aspect={0.6} maxHeight={400} label={`Fraction of exact ℓ1 recoveries out of 40 random trials against the number of measurements m for n = 40, k = 3: ${F134_DATA.map(([m, s]) => `m = ${m}: ${s}/40`).join('; ')}. A dashed vertical line marks k ln n = ${dec(F134_KLNN, 2)} and a dotted line marks 0.9.`}>
        <TickGrid xTicks={F134_DATA.map(([m]) => ({ v: m, label: String(m) }))} yTicks={ticks(0, 1, 0.25, 2)} xLabel="measurements m" yLabel="fraction recovered" />
        <HLine y={0.9} dotted width={1.5} />
        <VLine x={F134_KLNN} series="lib-c3" dashed width={2} />
        <PlaneText at={[F134_KLNN, 1.08]} anchor="start" offset={[6, 14]} className={TXT}>{`k ln n = ${dec(F134_KLNN, 2)}`}</PlaneText>
        <PolyLine pts={pts} series="lib-c1" width={2.5} />
        {F134_DATA.map(([m, s], i) => (
          <g key={m}>
            <SDot at={pts[i]} series="lib-c1" r={4.5} />
            <PlaneText at={pts[i]} anchor="middle" offset={[0, s === 0 ? -10 : m >= 18 ? 18 : -10]} className={TXT}>{`${s}/40`}</PlaneText>
          </g>
        ))}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">fraction of the 40 trials with exact recovery (counts printed at each point)</LegendItem>
        <LegendItem series="lib-c3">dashed: k ln n = 3 ln 40 = {dec(F134_KLNN, 2)}; dotted grey: 0.9</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i13-1 ───────────────────────── */

const I131_WIN: [number, number] = [-3, 3]
const r2 = (v: number) => Math.round(v * 100) / 100

function I131() {
  const [a1, setA1] = useState(I131_DEFAULT.a1)
  const [a2, setA2] = useState(I131_DEFAULT.a2)
  const [b, setB] = useState(I131_DEFAULT.b)
  const [balls, setBalls] = useState(true)
  const s = useMemo(() => i131State(a1, a2, b), [a1, a2, b])
  const reset = () => {
    setA1(I131_DEFAULT.a1)
    setA2(I131_DEFAULT.a2)
    setB(I131_DEFAULT.b)
    setBalls(true)
  }
  const pt = (p: [number, number] | null) => (p ? `(${dec(p[0], 2)}, ${dec(p[1], 2)})` : '—')
  const live = s.kind === 'unique' || s.kind === 'tie' || s.kind === 'origin'
  const diamond: Pt[] = [[s.r, 0], [0, s.r], [-s.r, 0], [0, -s.r]]
  const sparse = (s.kind === 'unique' || s.kind === 'tie') && s.card1 === 1
  return (
    <Fig
      id="i13-1"
      number="13.1"
      kind="Interactive"
      title="Why ℓ1 finds sparse points: the diamond meets the line at a corner."
      note="The line is a₁x₁ + a₂x₂ = b. The diamond and the disc are the smallest ℓ1 and ℓ2 balls that touch it. The diamond has corners on the axes, so it touches the line at a corner (a point with a zero coordinate), whereas the disc touches at the foot of the perpendicular."
    >
      <Plane x={I131_WIN} y={I131_WIN} tickStep={1} axisLabels={['x₁', 'x₂']} maxHeight={440} label={`The line ${dec(a1, 1)} x1 + ${dec(a2, 1)} x2 = ${dec(b, 1)} with the smallest ℓ1 ball (diamond) and ℓ2 ball (disc) touching it. ${s.kind === 'empty' ? 'The line is empty.' : s.kind === 'everything' ? 'Every point satisfies the equation.' : `The ℓ1 minimiser is ${pt(s.x1)}${s.x1b ? ` to ${pt(s.x1b)}` : ''}; the ℓ2 minimiser is ${pt(s.x2)}.`}`}>
        {live && balls && s.r > 0 ? (
          <>
            <Poly pts={circlePoly([0, 0], s.rho)} series="lib-c3" opacity={0.15} width={1.75} />
            <Poly pts={diamond} series="lib-c2" opacity={0.15} width={1.75} />
          </>
        ) : null}
        {(s.kind === 'unique' || s.kind === 'tie') && s.x2 ? <CLine p={s.x2} d={[-a2, a1]} series="lib-c1" width={2.5} /> : null}
        {s.kind === 'origin' ? <CLine p={[0, 0]} d={[-a2, a1]} series="lib-c1" width={2.5} /> : null}
        {s.kind === 'tie' && s.x1 && s.x1b ? <PolyLine pts={[s.x1, s.x1b]} series="lib-c2" width={5} /> : null}
        {live && s.x2 ? <SDot at={s.x2} series="lib-c3" r={5.5} /> : null}
        {live && s.x1 ? <SDot at={s.x1} series="lib-c2" r={5.5} /> : null}
        {s.kind === 'tie' && s.x1b ? <SDot at={s.x1b} series="lib-c2" r={5.5} /> : null}
        {live && s.x2 && s.kind !== 'origin' ? <PlaneText at={s.x2} anchor="start" offset={[9, 16]} series="lib-c3">ℓ2</PlaneText> : null}
        {live && s.x1 ? <PlaneText at={s.x1} anchor="start" offset={[9, -9]} series="lib-c2">ℓ1</PlaneText> : null}
        {sparse && s.x1 ? <PlaneText at={s.x1} anchor="start" offset={[9, 8]} className={TXT}>sparse: one coordinate is zero</PlaneText> : null}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">the line a₁x₁ + a₂x₂ = b</LegendItem>
        <LegendItem series="lib-c2">ℓ1 ball (diamond) of radius r = |b| / max|aⱼ| and the ℓ1 minimiser</LegendItem>
        <LegendItem series="lib-c3">ℓ2 ball (disc) of radius ρ = |b| / ‖a‖₂ and the ℓ2 minimiser</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <ControlGrid max={3}>
          <NumField label="a₁" value={a1} min={-3} max={3} step={0.1} onChange={(v) => setA1(r2(v))} format={(v) => dec(v, 1)} />
          <NumField label="a₂" value={a2} min={-3} max={3} step={0.1} onChange={(v) => setA2(r2(v))} format={(v) => dec(v, 1)} />
          <NumField label="b" value={b} min={-4} max={4} step={0.1} onChange={(v) => setB(r2(v))} format={(v) => dec(v, 1)} />
        </ControlGrid>
        <ButtonRow label="Display">
          <ActionButton pressed={balls} onClick={() => setBalls((v) => !v)}>show balls</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        {s.kind === 'empty' ? <p className="font-semibold">No solution: the line is empty</p> : null}
        {s.kind === 'everything' ? <p className="font-semibold">Every point satisfies the equation; the minimiser of both norms is the origin</p> : null}
        {s.kind === 'origin' ? <p className="font-semibold">b = 0: both minimisers are the origin (cardinality 0) and both balls have radius 0</p> : null}
        {s.kind === 'tie' ? <p className="font-semibold">Tie: the ℓ1 minimiser is a segment; both endpoints are sparse</p> : null}
        {live ? (
          <>
            <p>{s.kind === 'tie' ? `ℓ1 minimisers x⁽¹⁾: the segment from ${pt(s.x1)} to ${pt(s.x1b)}, cardinality ${s.card1} at each endpoint` : `ℓ1 minimiser x⁽¹⁾ = ${pt(s.x1)}, cardinality ${s.card1}`}</p>
            <p>{`ℓ2 minimiser x⁽²⁾ = b·a/(aᵀa) = ${pt(s.x2)}, cardinality ${s.card2}`}</p>
            <p>{`‖x⁽¹⁾‖₁ = |b|/max|aⱼ| = ${dec(s.l1norm1, 3)} · ‖x⁽²⁾‖₁ = ${dec(s.l1norm2, 3)} · ‖x⁽²⁾‖₂ = |b|/‖a‖₂ = ${dec(s.l2norm2, 3)}`}</p>
          </>
        ) : null}
        {s.outside ? <p className="font-semibold">A minimiser lies outside the window [−3, 3]²: the drawing is clipped at the border; the exact coordinates are printed above.</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── i13-2 ───────────────────────── */

const BAR_OFF = [-0.27, 0, 0.27]
const BAR_W = 0.23

function GroupBars({ state, showPolished }: { state: ReturnType<typeof i132State>; showPolished: boolean }) {
  const { sx, sy } = usePlane()
  const bar = (i: number, slot: number, v: number, fill: string, opacity = 1) => {
    const cx = i + 1 + BAR_OFF[slot]
    if (v === 0) return <CrossMark key={`${i}-${slot}`} at={[cx, 0]} series={slot === 1 ? 'lib-c1' : 'lib-c2'} size={5} />
    const x0 = sx(cx - BAR_W / 2)
    const x1 = sx(cx + BAR_W / 2)
    return <rect key={`${i}-${slot}`} x={x0} y={Math.min(sy(0), sy(v))} width={x1 - x0} height={Math.abs(sy(v) - sy(0))} style={{ fill, opacity }} />
  }
  return (
    <g>
      {I132_C.map((c, i) => bar(i, 0, c, 'var(--color-ink-muted)', 0.55))}
      {state.xhat.map((v, i) => bar(i, 1, v, 'var(--lib-c1)'))}
      {showPolished ? state.polished.map((v, i) => bar(i, 2, v, 'var(--lib-c2)')) : null}
    </g>
  )
}

function I132() {
  const [gamma, setGamma] = useState(I132_DEFAULT.gamma)
  const [k, setK] = useState(I132_DEFAULT.k)
  const [polish, setPolish] = useState(true)
  const s = useMemo(() => i132State(gamma), [gamma])
  const steps = useMemo(() => {
    const out: Pt[] = [[0, 4]]
    for (const st of cardinalitySteps()) out.push([st.gamma, out[out.length - 1][1]], [st.gamma, st.card])
    out.push([I132_GAMMA_MAX, 0])
    return out
  }, [])
  const kGamma = smallestGamma(k)
  const reset = () => {
    setGamma(I132_DEFAULT.gamma)
    setK(I132_DEFAULT.k)
    setPolish(true)
  }
  const vec = (v: number[]) => `(${v.map((t) => dec(t, 2)).join(', ')})`
  return (
    <Fig
      id="i13-2"
      number="13.2"
      kind="Interactive"
      title="Soft thresholding as a regularisation path: entries die one by one, and polishing undoes the shrinkage."
      note="Bars show the data, the soft-thresholded ℓ1 solution and the polished solution for A = I. Moving γ to the right shrinks every surviving bar by the same amount and removes the shortest bars first; the polished bars equal the data on the surviving support."
    >
      <Plane x={[0.4, 4.6]} y={[-3.5, 3.5]} equal={false} bare aspect={0.6} maxHeight={380} label={`Grouped bars for the four entries at γ = ${dec(gamma, 2)}: data ${vec(I132_C)}, ℓ1 solution ${vec(s.xhat)}${polish ? `, polished ${vec(s.polished)}` : ''}. Zero entries are drawn as a small cross on the axis.`}>
        <TickGrid xTicks={[1, 2, 3, 4].map((i) => ({ v: i, label: `i = ${i}` }))} yTicks={ticks(-3, 3, 1, 0)} />
        <Segment a={[0.4, 0]} b={[4.6, 0]} className="stroke-ink" width={1.25} />
        <GroupBars state={s} showPolished={polish} />
      </Plane>
      <LegendList>
        <li className="flex items-center gap-2"><span aria-hidden="true" className="inline-block h-2.5 w-5 rounded-[2px] bg-ink-muted opacity-60" />data c</li>
        <LegendItem series="lib-c1">ℓ1 solution x̂ (soft thresholding of c)</LegendItem>
        <LegendItem series="lib-c2">polished x̃ (least squares on the support), drawn when “show polished” is on</LegendItem>
        <li>a small cross on the axis marks an entry that is exactly zero</li>
      </LegendList>
      <p className="label-mono mt-5 mb-1 text-ink-muted">cardinality of x̂ as a function of γ</p>
      <Plane x={[0, I132_GAMMA_MAX]} y={[-0.4, 4.4]} equal={false} bare aspect={0.3} maxHeight={170} label={`Step function card(x̂) of γ from 0 to 3.5: 4 up to γ = 0.4, then 3, 2 (from 1.5), 1 (from 2.2) and 0 from γ = 3. The marker is at γ = ${dec(gamma, 2)}, cardinality ${s.card}.`}>
        <TickGrid xTicks={ticks(0, 3.5, 0.5, 1)} yTicks={ticks(0, 4, 1, 0)} xLabel="γ" />
        <PolyLine pts={steps} series="lib-c1" width={2.5} />
        <VLine x={gamma} dashed width={1.25} />
        <SDot at={[gamma, s.card]} series="lib-c4" r={6} />
      </Plane>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <NumField label="γ" value={gamma} min={0} max={I132_GAMMA_MAX} step={0.05} onChange={(v) => setGamma(Math.round(v * 100) / 100)} format={(v) => dec(v, 2)} />
          <NumField label="target cardinality k" value={k} min={0} max={4} step={1} onChange={(v) => setK(Math.round(v))} format={(v) => String(Math.round(v))} />
        </ControlGrid>
        <ButtonRow label="Actions">
          <ActionButton pressed={polish} onClick={() => setPolish((v) => !v)}>show polished</ActionButton>
          <ActionButton onClick={() => setGamma(kGamma)}>{`Set γ to the smallest value meeting k (γ = ${dec(kGamma, 2)})`}</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>{`x̂ = ${vec(s.xhat)} · card(x̂) = ${s.card}`}</p>
        <p>{`J(γ) = ½‖x̂ − c‖² + γ‖x̂‖₁ = ${dec(s.fit, 2)} + ${dec(s.penalty, 2)} = ${dec(s.J, 2)}`}</p>
        <p>{`‖x̂ − c‖² = ${dec(s.err, 2)} · ‖x̃ − c‖² = ${dec(s.errPolished, 2)} (polished ${vec(s.polished)})`}</p>
        <p>{`smallest γ for k = ${k}: ${dec(kGamma, 2)} (display only; γ does not move until you press the button)`}</p>
        {s.card === 0 ? <p className="font-semibold">all entries removed</p> : null}
        {gamma === 0 ? <p>γ = 0: x̂ = c, card 4, J = 0</p> : null}
        {s.onThreshold.length ? <p className="font-semibold">{`boundary: entry ${s.onThreshold.map((i) => i + 1).join(', ')} is exactly at the threshold (|cᵢ| = γ), so it is zero`}</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch13Visual({ id }: { id: string }) {
  switch (id) {
    case 'i13-1':
      return <I131 />
    case 'i13-2':
      return <I132 />
    case 'f13-1':
      return <F131 />
    case 'f13-2':
      return <F132 />
    case 'f13-3':
      return <F133 />
    case 'f13-4':
      return <F134 />
    default:
      return null
  }
}
