import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { ActionButton, ButtonRow, DragPoint, LegendItem, ParamPlot, Plane, PlaneText, Poly, PolyLine, Segment, StrictSliderField, fmt, usePlane, type Vec2 } from '@/components/library/viz-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { Badge, Fig, Lines, MarkerSwatch, Panel, PanelGrid, PlaneMarker } from './shared'
import { Area, ClipBox, HRule, Trace, VRule, sample } from './chart'
import { NoteBox } from './draw'
import { BarsChart } from './bars'
import {
  F101,
  F103_POINTS,
  F105,
  I101_DEFAULT,
  I101_N,
  I102_DEFAULT,
  LIMIT_HALF_WIDTH,
  ar1Acf,
  ar1Path,
  ar1Shocks,
  ar1Stats,
  ar2AcfBars,
  arma11AcfBars,
  armaPath,
  armaState,
  f101Data,
  f101Drift,
  f102Data,
  firstEscape,
  forecast,
  halfWidth,
  ma1AcfBars,
  modulus,
  psi11,
  sampleAcf,
  ar1AcfBars,
  type C2,
} from './math-ch10'

const range = (a: number, b: number) => `Allowed range: ${a} to ${b}`
const fmtC = (z: C2, d = 4) => (Math.abs(z.im) < 1e-12 ? fmt(z.re, d) : `${fmt(z.re, d)} ± ${fmt(Math.abs(z.im), d)}i`)

/* ───────────── f10-1 ───────────── */

function F101Fig() {
  const d = useMemo(() => f101Data(), [])
  const T = F101.months
  const t0 = useMemo(() => Array.from({ length: T + 1 }, (_, i) => i), [T])
  const price = t0.map((t) => [t, d.y[t]] as [number, number])
  const logp = t0.map((t) => [t, d.logY[t]] as [number, number])
  const drift = [[0, f101Drift(0)], [T, f101Drift(T)]] as [number, number][]
  const rets = d.x.map((v, i) => [i + 1, v] as [number, number])
  const yMax = Math.max(...d.y) * 1.05
  const logLo = Math.floor(Math.min(...d.logY, f101Drift(0)) - 0.2)
  const logHi = Math.ceil(Math.max(...d.logY) + 0.1)
  const lim = Math.max(0.15, Math.ceil(Math.max(...d.x.map(Math.abs)) / 0.05) * 0.05)
  const xTicks = (w: number) => Array.from({ length: Math.floor(T / (w < 420 ? 48 : 24)) + 1 }, (_, i) => i * (w < 420 ? 48 : 24))
  const h = (w: number) => Math.min(250, Math.max(180, w * 0.38))
  const sd2 = [F101.mean - 2 * F101.sd, F101.mean + 2 * F101.sd]
  return (
    <Fig
      id="f10-1"
      number="10.1"
      evidence="SYNTHESIS"
      title="A price, its logarithm and its log returns: only the last is a candidate for stationarity."
      note="Simulated monthly prices with i.i.d. log returns (mean 0.8%, standard deviation 4% per month). The level of the price and the size of its swings both grow; on the log scale the growth is a straight line; the log returns fluctuate around a constant level with constant spread."
    >
      <div className="space-y-6">
        <Panel title="Price Yₜ">
          <ChartPlot x={[0, T]} y={[0, yMax]} xTicks={xTicks} yTicks={niceTicks(0, yMax, 4)} xLabel="t (months)" yLabel="Yₜ" height={h} label={`Simulated price path Y_t from 100 over 240 months, reaching a maximum of ${fmt(Math.max(...d.y), 0)}; both the level and the size of the swings grow.`}>
            {(c) => <Trace pts={price} c={c} series="lib-c1" width={2} />}
          </ChartPlot>
        </Panel>
        <Panel title="Log price log Yₜ">
          <ChartPlot x={[0, T]} y={[logLo, logHi]} xTicks={xTicks} yTicks={niceTicks(logLo, logHi, 4)} xLabel="t (months)" yLabel="log Yₜ" height={h} label="Logarithm of the price path with the dashed straight drift line log 100 + 0.008 t from 4.6052 to 6.5252; the path wiggles around the line with steady spread.">
            {(c) => (
              <g>
                <Trace pts={logp} c={c} series="lib-c1" width={2} />
                <Trace pts={drift} c={c} series="lib-c3" width={2} dashed />
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Log return Xₜ = log(Yₜ/Yₜ₋₁)">
          <ChartPlot x={[0, T]} y={[-lim, lim]} xTicks={xTicks} yTicks={niceTicks(-lim, lim, 5)} xLabel="t (months)" yLabel="Xₜ" height={h} label="Monthly log returns fluctuating around the solid mean line 0.008 with dotted lines at 0.008 plus and minus two standard deviations, −0.072 and 0.088.">
            {(c) => (
              <g>
                <HRule c={c} y={F101.mean} series="lib-c3" dashed={false} width={1.5} />
                <HRule c={c} y={sd2[0]} series="lib-c3" dashed={false} dotted width={1.5} />
                <HRule c={c} y={sd2[1]} series="lib-c3" dashed={false} dotted width={1.5} />
                <Trace pts={rets} c={c} series="lib-c2" width={1} />
                {rets.map(([t, v]) => (
                  <circle key={t} cx={c.sx(t)} cy={c.sy(v)} r={1.8} style={{ fill: 'var(--lib-c2)' }} />
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Price and log price (simulated, seed {d.seed})</LegendItem>
        <LegendItem series="lib-c3">Dashed: drift log 100 + 0.008 t. Bottom panel: solid = mean 0.008, dotted = mean ± 2(0.04), i.e. −0.072 and 0.088</LegendItem>
        <LegendItem series="lib-c2">Monthly log returns</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────── f10-2 ───────────── */

function F102Fig() {
  const { r, band, outside } = useMemo(() => f102Data(), [])
  return (
    <Fig
      id="f10-2"
      number="10.2"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="The sample ACF of 200 white-noise values, with the 5% significance bands."
      note={<>Bars are sample autocorrelations of simulated Gaussian white noise; dashed lines are <InlineMath latex="\pm1.96/\sqrt{T-k}" />, the lecture&rsquo;s 5% bands for a single lag. Bars inside the bands are consistent with zero autocorrelation; a few outside are expected by chance when many lags are inspected.</>}
    >
      <BarsChart
        values={r}
        first={1}
        y={[-0.3, 0.3]}
        yTicks={[-0.3, -0.2, -0.1, 0, 0.1, 0.2, 0.3]}
        x={[0.5, 20.5]}
        yLabel="r_k"
        colourOf={(i) => (outside.includes(i + 1) ? 'lib-c4' : 'lib-c1')}
        label={`Sample autocorrelations of 200 white-noise values at lags 1 to 20 with dashed step-line bands of about plus and minus 0.14; ${outside.length === 0 ? 'every bar lies inside its band' : `lag${outside.length > 1 ? 's' : ''} ${outside.join(', ')} fall${outside.length > 1 ? '' : 's'} outside`}.`}
        overlay={(c) => (
          <g>
            <Trace pts={band.flatMap((b, i) => [[i + 0.5, b], [i + 1.5, b]] as [number, number][])} c={c} series="lib-c2" width={1.5} dashed />
            <Trace pts={band.flatMap((b, i) => [[i + 0.5, -b], [i + 1.5, -b]] as [number, number][])} c={c} series="lib-c2" width={1.5} dashed />
            {outside.map((k) => (
              <HaloText key={k} x={c.sx(k)} y={c.sy(r[k - 1]) + (r[k - 1] > 0 ? -6 : 14)} anchor="middle" size={11} series="lib-c4" bold>
                {k}
              </HaloText>
            ))}
          </g>
        )}
      />
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Sample ACF r_k, k = 1 … 20 (T = 200)</LegendItem>
        <LegendItem series="lib-c2">±1.96/√(T − k): {fmt(band[0], 5)} at k = 1, {fmt(band[19], 5)} at k = 20</LegendItem>
        {outside.length ? <LegendItem series="lib-c4">Outside its band: lag{outside.length > 1 ? 's' : ''} {outside.join(', ')}</LegendItem> : null}
      </ul>
      <NoteBox>Expected number of bars outside the bands: 20 × 0.05 = 1. Observed here: {outside.length}.</NoteBox>
    </Fig>
  )
}

/* ───────────── i10-1 ───────────── */

function I101() {
  const [st, setSt] = useState(I101_DEFAULT)
  const set = (p: Partial<typeof st>) => setSt((s) => ({ ...s, ...p }))
  const { phi, mu, sigma, seed } = st
  const eta = useMemo(() => ar1Shocks(seed), [seed])
  const s = useMemo(() => ar1Stats(phi, sigma), [phi, sigma])
  const x = useMemo(() => ar1Path(phi, mu, sigma, eta), [phi, mu, sigma, eta])
  const sacf = useMemo(() => [1, ...sampleAcf(x, 20)], [x])
  const escape = firstEscape(x, mu, sigma)
  const dev = Math.max(...x.map((v) => Math.abs(v - mu)))
  const scale = Math.min(50 * sigma, Math.max(4 * (s.sigmaX ?? sigma), dev))
  const lo = mu - scale
  const hi = mu + scale
  const path = x.map((v, t) => [t, Math.min(hi, Math.max(lo, v))] as [number, number])
  const statusText = { 'mean-reverting': 'Stationary, mean-reverting', oscillating: 'Stationary, oscillating', white: 'White noise', unit: 'Unit root: random walk (non-stationary)', explosive: 'Explosive (non-stationary)' }[s.status]
  const undef = 'not defined (non-stationary)'
  const half = !s.stationary ? undef : s.status === 'white' ? '0 (no persistence)' : s.status === 'oscillating' ? `${fmt(s.halfLife ?? 0, 2)} (half-life of the envelope)` : fmt(s.halfLife ?? 0, 2)
  const band = s.sigmaX === null ? null : s.sigmaX
  return (
    <Fig
      id="i10-1"
      number="10.3"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="One sequence of shocks driven through an AR(1) recursion: change φ and watch persistence, oscillation and explosion."
      note={<>The same 200 shocks drive every path; only <InlineMath latex="\phi" /> changes. The bars show the theoretical autocorrelations <InlineMath latex="\phi^j" />, the hollow markers the sample autocorrelations of the path. Near <InlineMath latex="\phi = 1" /> the swings become long and lazy; at <InlineMath latex="\phi = 1" /> the process is a random walk and no stationary variance exists.</>}
    >
      <div className="mb-3 flex flex-wrap items-center gap-2" aria-live="polite">
        <Badge strong>{statusText}</Badge>
        {escape !== null ? <Badge>path leaves the plotting range at t = {escape}</Badge> : null}
      </div>
      <PanelGrid>
        <Panel title="Path Xₜ">
          <ChartPlot x={[0, I101_N]} y={[lo, hi]} xTicks={[0, 50, 100, 150, 200]} yTicks={niceTicks(lo, hi, 5)} xLabel="t" yLabel="Xₜ" height={(w) => Math.min(320, Math.max(220, w * 0.6))} label={`AR(1) path with phi = ${fmt(phi, 2)}, mean ${fmt(mu, 1)} and sigma ${fmt(sigma, 1)} for 200 steps; ${statusText}${band !== null ? ', with the mean line and the band of two stationary standard deviations' : ''}.`}>
            {(c) => (
              <g>
                <ClipBox c={c}>
                  {band !== null ? <Area pts={[[0, mu - 2 * band], [I101_N, mu - 2 * band], [I101_N, mu + 2 * band], [0, mu + 2 * band]]} c={c} series="lib-c3" opacity={0.15} /> : null}
                  <HRule c={c} y={mu} series="lib-c3" dashed width={1.5} />
                  <Trace pts={path} c={c} series="lib-c1" width={1.75} />
                </ClipBox>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="ACF: theory (bars) and sample (hollow)">
          <BarsChart
            values={s.stationary ? ar1Acf(phi) : []}
            series="lib-c2"
            x={[-0.5, 20.5]}
            height={(w) => Math.min(320, Math.max(220, w * 0.6))}
            yLabel="ρ(j)"
            xLabel="lag j"
            label={`Theoretical autocorrelations phi to the power j for lags 0 to 20${s.stationary ? '' : ' (hidden: the process is non-stationary)'} with the sample autocorrelations of the displayed path as hollow markers.`}
            overlay={(c) => (
              <g>
                {sacf.map((v, j) => (
                  <circle key={j} cx={c.sx(j)} cy={c.sy(Math.max(-1, Math.min(1, v)))} r={4} style={{ stroke: 'var(--lib-c4)', fill: 'var(--color-paper)' }} strokeWidth={2} />
                ))}
              </g>
            )}
          />
          {!s.stationary ? <p className="mt-1 text-sm text-ink-muted">Sample ACF of a non-stationary path: not an estimate of anything.</p> : null}
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Path Xₜ (seed {seed})</LegendItem>
        <LegendItem series="lib-c3">Mean μ{band !== null ? ' and the band μ ± 2σₓ (shaded)' : ' (band hidden: no stationary variance)'}</LegendItem>
        <LegendItem series="lib-c2">Theoretical ACF ρ(j) = φʲ</LegendItem>
        <LegendItem series="lib-c4">Sample ACF of the displayed path</LegendItem>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="φ" message={range(-1.2, 1.2)} label="φ" value={phi} min={-1.2} max={1.2} step={0.01} format={(v) => fmt(v, 2)} onChange={(v) => set({ phi: v })} />
          <StrictSliderField name="μ" message={range(-5, 5)} label="μ" value={mu} min={-5} max={5} step={0.1} format={(v) => fmt(v, 1)} onChange={(v) => set({ mu: v })} />
          <StrictSliderField name="σ" message={range(0.1, 3)} label="σ" value={sigma} min={0.1} max={3} step={0.1} format={(v) => fmt(v, 1)} onChange={(v) => set({ sigma: v })} />
        </ControlGrid>
        <ButtonRow>
          <ActionButton onClick={() => set({ seed: seed + 1 })}>New shocks</ActionButton>
          <ResetButton onClick={() => setSt(I101_DEFAULT)} />
        </ButtonRow>
      </div>
      <div className="mt-4" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label="Root of 1 − φz" value={s.root === null ? 'none' : fmt(s.root, 4)} />
          <Stat label="γ(0)" value={s.gamma0 === null ? undef : fmt(s.gamma0, 4)} />
          <Stat label="σₓ" value={s.sigmaX === null ? undef : fmt(s.sigmaX, 4)} />
          <Stat label="ρ(1), ρ(2), ρ(3)" value={s.rho === null ? undef : s.rho.map((v) => fmt(v, 4)).join(', ')} />
          <Stat label="Half-life log 0.5 / log|φ|" value={half} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── AR(2) stability plane (f10-3, i10-2) ───────────── */

const PARABOLA: Vec2[] = sample((x) => -(x * x) / 4, -2, 2, 80)
const REAL_REGION: Vec2[] = [[0, 1], [2, -1], ...PARABOLA.slice().reverse(), [-2, -1]]
const COMPLEX_REGION: Vec2[] = [...PARABOLA, [2, -1], [-2, -1]]

function StabilityPlane({ label, children }: { label: string; children?: ReactNode }) {
  return (
    <Plane x={[-2.5, 2.5]} y={[-1.5, 1.5]} tickStep={[0.5, 0.5]} axisLabels={['φ₁', 'φ₂']} label={label}>
      <Poly pts={REAL_REGION} series="lib-c1" opacity={0.2} width={0} />
      <Poly pts={COMPLEX_REGION} series="lib-c2" opacity={0.2} width={0} />
      <Segment a={[-2, -1]} b={[2, -1]} className="stroke-ink" width={2} />
      <Segment a={[2, -1]} b={[0, 1]} className="stroke-ink" width={2} />
      <Segment a={[0, 1]} b={[-2, -1]} className="stroke-ink" width={2} />
      <PolyLine pts={PARABOLA} series="lib-c2" width={2} dashed />
      <PlaneText at={[1.85, 1.15]} anchor="middle" className="fill-ink-muted text-[12px]">non-stationary</PlaneText>
      <PlaneText at={[-1.85, 1.15]} anchor="middle" className="fill-ink-muted text-[12px]">non-stationary</PlaneText>
      {children}
    </Plane>
  )
}

const LABEL_OFFSET: Record<string, Vec2> = { A: [9, -8], B: [-4, 18], C: [9, -8], D: [9, -8], E: [9, -8], F: [10, 16], G: [-15, -8] }

function PointLetter({ at, children, offset }: { at: Vec2; children: string; offset: Vec2 }) {
  const { sx, sy } = usePlane()
  return (
    <text x={sx(at[0]) + offset[0]} y={sy(at[1]) + offset[1]} className="fill-ink text-[12px] font-semibold" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
      {children}
    </text>
  )
}

function F103Fig() {
  return (
    <Fig
      id="f10-3"
      number="10.4"
      title="The AR(2) stationarity triangle, split by the parabola where the roots turn complex."
      note="Each point is a pair of AR(2) coefficients used in the chapter. Inside the triangle the model is stationary; below the dashed parabola its characteristic roots are complex and the autocorrelations oscillate while decaying; outside the triangle at least one root is on or inside the unit circle."
    >
      <StabilityPlane label="The phi-1 phi-2 plane with the stationarity triangle with corners (−2, −1), (2, −1) and (0, 1), the dashed parabola phi-2 = −phi-1 squared over 4 touching the bottom corners, the region above the parabola shaded as real roots and the region below as complex roots, and seven labelled points A to G; only D at (0.5, 0.6) is outside the triangle.">
        {F103_POINTS.map((p) => (
          <g key={p.name}>
            <PlaneMarker at={p.at} shape={p.stationary ? 'circle' : 'ring'} series={p.stationary ? 'lib-c3' : 'lib-c4'} size={5} title={`${p.name}: (${fmt(p.at[0], 2)}, ${fmt(p.at[1], 2)}) ${p.text}`} />
            <PointLetter at={p.at} offset={LABEL_OFFSET[p.name]}>{p.name}</PointLetter>
          </g>
        ))}
      </StabilityPlane>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Inside the triangle, above the parabola: real roots, mixed geometric decay</LegendItem>
        <LegendItem series="lib-c2">Inside the triangle, below the parabola: complex roots, damped oscillation (dashed: φ₂ = −φ₁²/4)</LegendItem>
        <li>Unshaded outside the triangle: non-stationary.</li>
      </ul>
      <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1 text-sm leading-snug text-ink @min-[32rem]:grid-cols-2">
        {F103_POINTS.map((p) => (
          <li key={p.name} className="flex items-baseline gap-2">
            <MarkerSwatch shape={p.stationary ? 'circle' : 'ring'} series={p.stationary ? 'lib-c3' : 'lib-c4'} />
            <span>
              <strong>{p.name}</strong> ({fmt(p.at[0], 2)}, {fmt(p.at[1], 2)}): {p.text}
            </span>
          </li>
        ))}
      </ul>
    </Fig>
  )
}

/* ───────────── f10-4 ───────────── */

function F104Fig() {
  const ar1 = useMemo(() => ar1AcfBars(0.8), [])
  const ma1 = useMemo(() => ma1AcfBars(0.8), [])
  const arma = useMemo(() => arma11AcfBars(0.8, -0.5), [])
  const ar2 = useMemo(() => ar2AcfBars(1.2, -0.5), [])
  const common = { first: 0, x: [-0.5, 20.5] as [number, number], yLabel: 'ρ_k', height: (w: number) => Math.min(260, Math.max(190, w * 0.42)) }
  return (
    <Fig
      id="f10-4"
      number="10.5"
      title="Four theoretical ACF patterns to recognise: geometric decay, cut-off, small start with slow decay, damped wave."
      note="Theoretical autocorrelations, not sample estimates. The patterns are the basis of the identification rules in the table below the figure: AR models decay, MA models cut off, mixtures decay after a start set by both parts."
    >
      <PanelGrid>
        <Panel title="AR(1), φ = 0.8" footer="geometric decay">
          <BarsChart {...common} values={ar1} series="lib-c1" label="Theoretical ACF of an AR(1) with phi 0.8: 1, 0.8, 0.64, 0.512 and so on, decaying geometrically." />
        </Panel>
        <Panel title="MA(1), θ = 0.8" footer="cut-off after lag 1">
          <BarsChart {...common} values={ma1} series="lib-c2" label="Theoretical ACF of an MA(1) with theta 0.8: 1, then 0.4878 at lag 1 and exactly zero from lag 2 on." />
        </Panel>
        <Panel
          title="ARMA(1,1), φ = 0.8, θ = −0.5"
          footer={
            <>
              small start, then geometric decay. Hollow markers: AR(1) with φ = 0.4, ρ_k = 0.4ᵏ, which dies out much faster.
            </>
          }
        >
          <BarsChart
            {...common}
            values={arma}
            series="lib-c3"
            label="Theoretical ACF of an ARMA(1,1) with phi 0.8 and theta −0.5: 1, 0.4, 0.32, 0.256, decaying slowly; hollow markers show the AR(1) with phi 0.4 whose autocorrelations 0.4 to the k die out much faster."
            overlay={(c) => (
              <g>
                {Array.from({ length: 20 }, (_, i) => i + 1).map((k) => (
                  <circle key={k} cx={c.sx(k)} cy={c.sy(0.4 ** k)} r={3.5} style={{ stroke: 'var(--lib-ink)', fill: 'var(--color-paper)' }} strokeWidth={1.75} />
                ))}
              </g>
            )}
          />
        </Panel>
        <Panel title="AR(2), φ₁ = 1.2, φ₂ = −0.5" footer="damped wave (pseudo-period 11.27)">
          <BarsChart {...common} values={ar2} series="lib-c4" label="Theoretical ACF of an AR(2) with phi-1 1.2 and phi-2 −0.5: 1, 0.8, 0.46, 0.152, then negative from lag 4 and positive again from lag 10, a damped wave with pseudo-period 11.27." />
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────── i10-2 ───────────── */

type Arma = { p1: number; p2: number; th: number }
const PRESETS: { name: string; v: Arma }[] = [
  { name: 'AR(1)', v: { p1: 0.8, p2: 0, th: 0 } },
  { name: 'MA(1)', v: { p1: 0, p2: 0, th: 0.8 } },
  { name: 'ARMA(1,1) of WE 10.10', v: { p1: 0.8, p2: 0, th: -0.5 } },
  { name: 'AR(2) of WE 10.7', v: { p1: 1.2, p2: -0.5, th: 0 } },
]

function I102() {
  const [m, setM] = useState<Arma>({ p1: I102_DEFAULT.p1, p2: I102_DEFAULT.p2, th: I102_DEFAULT.th })
  const set = (p: Partial<Arma>) => setM((s) => ({ ...s, ...p }))
  const st = useMemo(() => armaState(m.p1, m.p2, m.th), [m])
  const sim = useMemo(() => armaPath(m.p1, m.p2, m.th), [m])
  const th = st.theory
  const sim200 = sim.x.map((v, i) => [i + 1, v] as [number, number])
  const lo = Math.min(...sim.x)
  const hi = Math.max(...sim.x)
  const pad = (hi - lo) * 0.08 || 1
  const arStatus = st.stationary ? 'stationary' : 'non-stationary (a root on or inside the unit circle)'
  const maStatus = st.maOnUnit ? 'MA root on the unit circle' : st.invertible ? 'invertible' : 'not invertible'
  const kindText = st.roots.length === 0 ? 'no AR roots' : st.kind === 'complex' ? 'complex AR roots' : st.kind === 'repeated' ? 'repeated real root' : 'real AR roots'
  const inView = (z: C2) => Math.abs(z.re) <= 3 && Math.abs(z.im) <= 3
  const hidden = st.roots.filter((z) => !inView(z)).length + (st.maRoot !== null && Math.abs(st.maRoot) > 3 ? 1 : 0)
  const maxAbsRho = th ? Math.max(...th.rho.map(Math.abs)) : 0
  const bars = th && Number.isFinite(maxAbsRho) ? th : null
  const undef = 'not defined'
  const rowH = (w: number) => Math.min(260, Math.max(190, w * 0.42))
  return (
    <Fig
      id="i10-2"
      number="10.6"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="An ARMA(2,1) laboratory: drag the AR coefficients around the triangle, set the MA coefficient, and read the ACF, PACF and roots."
      note={<>The point sets the AR coefficients, the slider the MA coefficient. Theoretical ACF and PACF are computed from the model, not from the simulated path. Watch the PACF drop to zero after lag 2 when <InlineMath latex="\theta_1 = 0" />, and the ACF drop to zero after lag 1 when both AR coefficients are zero.</>}
    >
      <div className="mb-3 flex flex-wrap items-center gap-2" aria-live="polite">
        <Badge strong>{arStatus}</Badge>
        <Badge>{maStatus}</Badge>
        <Badge>{kindText}</Badge>
        {st.common ? <Badge>common factor: the model reduces to a lower order</Badge> : null}
      </div>
      <PanelGrid>
        <Panel title="AR coefficients (φ₁, φ₂): drag the point">
          <StabilityPlane label={`The phi-1 phi-2 plane with the stationarity triangle and parabola and a draggable point at (${fmt(m.p1, 2)}, ${fmt(m.p2, 2)}); the model is ${arStatus}.`}>
            <DragPoint at={[m.p1, m.p2]} onChange={(p) => set({ p1: p[0], p2: p[1] })} label="AR coefficients (φ₁, φ₂)" series="lib-c1" snap={0.01} step={0.01} shiftFactor={10} />
          </StabilityPlane>
        </Panel>
        <Panel title="Roots in the complex plane (unit circle)" footer={hidden > 0 ? `${hidden} root${hidden > 1 ? 's' : ''} outside the plotted square, see the readouts.` : undefined}>
          <Plane x={[-3, 3]} y={[-3, 3]} tickStep={1} label={`Complex plane from −3 to 3 with the unit circle, ${st.roots.length} AR root${st.roots.length === 1 ? '' : 's'} drawn as crosses and ${st.maRoot === null ? 'no MA root' : 'the MA root as a hollow circle'}.`}>
            <ParamPlot p={(t) => [Math.cos(t), Math.sin(t)]} t={[0, 2 * Math.PI]} muted width={1.75} />
            {st.roots.filter(inView).map((z, i) => (
              <PlaneMarker key={i} at={[z.re, z.im]} shape="cross" series="lib-c4" size={5} title={`AR root ${fmtC(z)}`} />
            ))}
            {st.maRoot !== null && Math.abs(st.maRoot) <= 3 ? <PlaneMarker at={[st.maRoot, 0]} shape="ring" series="lib-c2" size={5} title={`MA root ${fmt(st.maRoot, 4)}`} /> : null}
          </Plane>
        </Panel>
        <Panel title="Theoretical ACF ρₖ, lags 0–20" footer={!st.stationary ? 'not defined: the model is non-stationary' : !st.invertible ? 'the same ACF is produced by θ₁ → 1/θ₁ with a rescaled σ²' : undefined}>
          <BarsChart values={bars ? bars.rho : []} first={0} x={[-0.5, 20.5]} series="lib-c2" yLabel="ρₖ" height={rowH} label={`Theoretical autocorrelation function of the ARMA(2,1) at lags 0 to 20${bars ? '' : ' (not defined: the model is non-stationary)'}.`} />
        </Panel>
        <Panel title="Theoretical PACF φₖₖ, lags 1–20" footer={!st.stationary ? 'not defined: the model is non-stationary' : undefined}>
          <BarsChart values={bars ? bars.pacf : []} first={1} x={[0.5, 20.5]} series="lib-c3" yLabel="φₖₖ" height={rowH} label={`Theoretical partial autocorrelation function at lags 1 to 20${bars ? '' : ' (not defined: the model is non-stationary)'}.`} />
        </Panel>
        <Panel title={`Simulated path (200 steps${st.stationary ? '' : ', non-stationary path'})`} footer={sim.clipped ? 'clipped at ±1000' : undefined}>
          <ChartPlot x={[1, 200]} y={[lo - pad, hi + pad]} xTicks={[1, 50, 100, 150, 200]} yTicks={niceTicks(lo - pad, hi + pad, 5)} xLabel="t" yLabel="Xₜ" height={rowH} label={`Simulated path of the model for 200 steps after a burn-in of 100${st.stationary ? '' : '; labelled non-stationary path'}.`}>
            {(c) => (
              <ClipBox c={c}>
                <Trace pts={sim200} c={c} series="lib-c1" width={1.5} />
              </ClipBox>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Draggable point (φ₁, φ₂) and the simulated path (seed 40404, 100 burn-in values discarded)</LegendItem>
        <LegendItem series="lib-c2">Theoretical ACF; hollow circle: MA root −1/θ₁</LegendItem>
        <LegendItem series="lib-c3">Theoretical PACF</LegendItem>
        <LegendItem series="lib-c4">Crosses: AR roots of 1 − φ₁z − φ₂z²</LegendItem>
      </ul>
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="φ₁" message={range(-2.5, 2.5)} label="φ₁" value={m.p1} min={-2.5} max={2.5} step={0.01} format={(v) => fmt(v, 2)} onChange={(v) => set({ p1: v })} />
          <StrictSliderField name="φ₂" message={range(-1.5, 1.5)} label="φ₂" value={m.p2} min={-1.5} max={1.5} step={0.01} format={(v) => fmt(v, 2)} onChange={(v) => set({ p2: v })} />
          <StrictSliderField name="θ₁" message={range(-1.5, 1.5)} label="θ₁" value={m.th} min={-1.5} max={1.5} step={0.01} format={(v) => fmt(v, 2)} onChange={(v) => set({ th: v })} />
        </ControlGrid>
        <ButtonRow label="Presets">
          {PRESETS.map((p) => (
            <ActionButton key={p.name} onClick={() => setM(p.v)} pressed={p.v.p1 === m.p1 && p.v.p2 === m.p2 && p.v.th === m.th}>
              {p.name}
            </ActionButton>
          ))}
          <ResetButton onClick={() => setM({ p1: I102_DEFAULT.p1, p2: I102_DEFAULT.p2, th: I102_DEFAULT.th })} />
        </ButtonRow>
      </div>
      <Lines>
        {!st.stationary ? <p role="status">Non-stationary (a root on or inside the unit circle): ACF, PACF and γ(0) are not defined; the path is still simulated and shown as a non-stationary path.</p> : null}
        {st.maOnUnit ? <p role="status">MA root on the unit circle. The same ACF is produced by θ₁ → 1/θ₁ with a rescaled σ².</p> : null}
        {!st.invertible && !st.maOnUnit ? <p role="status">Not invertible. The same ACF is produced by θ₁ → 1/θ₁ with a rescaled σ².</p> : null}
        {st.kind === 'repeated' && st.roots.length > 0 ? <p role="status">Discriminant exactly 0: repeated real root.</p> : null}
        {sim.clipped ? <p role="status">The non-stationary path is clipped at ±10³.</p> : null}
      </Lines>
      <div className="mt-3" aria-live="polite">
        <StatGrid cols={3}>
          <Stat label="AR roots" value={st.roots.length === 0 ? 'none' : st.roots.length === 2 && st.kind === 'complex' ? fmtC(st.roots[0]) : st.roots.map((z) => fmt(z.re, 4)).join(', ')} sub={st.roots.length ? `modulus ${st.roots.map((z) => fmt(modulus(z), 4)).filter((v, i, a) => a.indexOf(v) === i).join(', ')}` : undefined} />
          <Stat label="MA root −1/θ₁" value={st.maRoot === null ? 'none (θ₁ = 0)' : fmt(st.maRoot, 4)} sub={st.maRoot === null ? undefined : `modulus ${fmt(Math.abs(st.maRoot), 4)}`} />
          <Stat label="Discriminant φ₁² + 4φ₂" value={fmt(st.discriminant, 4)} />
          <Stat label="γ(0)" value={th ? fmt(th.gamma0, 4) : undef} />
          <Stat label="ρ₁ … ρ₅" value={th ? th.rho.slice(1, 6).map((v) => fmt(v, 4)).join(', ') : undef} />
          <Stat label="φ₁₁, φ₂₂, φ₃₃" value={th ? th.pacf.slice(0, 3).map((v) => fmt(v, 4)).join(', ') : undef} />
          <Stat label="Pseudo-period" value={st.period !== null ? fmt(st.period, 2) : st.kind === 'complex' ? '—' : 'roots not complex'} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────── f10-5 ───────────── */

function F105Fig() {
  const H = F105.horizon
  const hist = F105.history.map((v, i) => [i - 23, v] as [number, number])
  const fc: [number, number][] = [[0, F105.history[23]], ...Array.from({ length: H }, (_, i) => [i + 1, forecast(i + 1)] as [number, number])]
  const upper: [number, number][] = [[0, F105.history[23]], ...Array.from({ length: H }, (_, i) => [i + 1, forecast(i + 1) + halfWidth(i + 1)] as [number, number])]
  const lower: [number, number][] = [[0, F105.history[23]], ...Array.from({ length: H }, (_, i) => [i + 1, forecast(i + 1) - halfWidth(i + 1)] as [number, number])]
  const dots = fc.slice(1)
  return (
    <Fig
      id="f10-5"
      number="10.7"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Forecasting an ARMA(1,1): point forecasts revert to the mean while the 95% band widens toward its limit."
      note="The last 24 values of a synthetic ARMA(1,1) path and the forecasts from time T (Worked example 10.14). The shaded band is the 95% prediction interval under Gaussian shocks; it ignores parameter-estimation error. Far ahead, the forecast is the mean and the band is the unconditional spread."
    >
      <ChartPlot
        x={[-23, 12]}
        y={[-1, 5]}
        xTicks={(w) => (w < 420 ? [-20, -10, 0, 10] : [-20, -15, -10, -5, 0, 5, 10])}
        yTicks={[-1, 0, 1, 2, 3, 4, 5]}
        xLabel="time relative to T"
        yLabel="Xₜ"
        height={(w) => Math.min(380, Math.max(260, w * 0.58))}
        label={`Last 24 values of a synthetic ARMA(1,1) path up to time T, then twelve forecasts starting at 2.25 and approaching the mean 2, with a widening 95 percent band whose half-width grows from 1.96 toward the limit ${fmt(LIMIT_HALF_WIDTH, 4)}.`}
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              <Area pts={[...upper, ...[...lower].reverse()]} c={c} series="lib-c2" opacity={0.25} />
              <HRule c={c} y={F105.mu} series="lib-c3" dashed width={1.5} />
              <HRule c={c} y={F105.mu + LIMIT_HALF_WIDTH} series="lib-c3" dashed={false} dotted width={1.75} />
              <HRule c={c} y={F105.mu - LIMIT_HALF_WIDTH} series="lib-c3" dashed={false} dotted width={1.75} />
              <VRule c={c} x={0} series="muted" dashed={false} dotted width={1.5} />
              <Trace pts={hist} c={c} series="lib-c1" width={2} />
              <Trace pts={fc} c={c} series="lib-c2" width={2} />
            </ClipBox>
            {hist.map(([t, v]) => (
              <circle key={t} cx={c.sx(t)} cy={c.sy(v)} r={3} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={1} />
            ))}
            {dots.map(([t, v]) => (
              <circle key={t} cx={c.sx(t)} cy={c.sy(v)} r={3.5} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1} />
            ))}
            <HaloText x={c.sx(1) + 8} y={c.sy(2.25) - 10} size={11} series="lib-c2" bold>{'X̂_{T+1} = 2.25'}</HaloText>
            <HaloText x={c.sx(12)} y={c.sy(2 + LIMIT_HALF_WIDTH) - 6} anchor="end" size={11} series="lib-c3" bold>limit 2 ± {fmt(LIMIT_HALF_WIDTH, 3)}</HaloText>
            <HaloText x={c.sx(0) - 5} y={c.box.t + 14} anchor="end" size={11} series="muted">T</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Synthetic history, times T − 23 … T</LegendItem>
        <LegendItem series="lib-c2">Forecasts X̂_(T+h) = 2 + 0.25 · 0.8^(h−1), h = 1 … 12, and the 95% band X̂ ± 1.96 √MSE(h) (half-widths {fmt(halfWidth(1), 4)}, {fmt(halfWidth(2), 4)}, {fmt(halfWidth(3), 4)}, …)</LegendItem>
        <LegendItem series="lib-c3">Dashed: mean μ = 2. Dotted: limiting band 2 ± {fmt(LIMIT_HALF_WIDTH, 4)}</LegendItem>
        <li>Wold weights ψ₀ = 1, ψⱼ = 0.3 · 0.8^(j−1), so ψ₁ = {fmt(psi11(1), 1)}.</li>
      </ul>
    </Fig>
  )
}

export function Ch10Visual({ id }: { id: string }) {
  switch (id) {
    case 'f10-1':
      return <F101Fig />
    case 'f10-2':
      return <F102Fig />
    case 'i10-1':
      return <I101 />
    case 'f10-3':
      return <F103Fig />
    case 'f10-4':
      return <F104Fig />
    case 'i10-2':
      return <I102 />
    case 'f10-5':
      return <F105Fig />
    default:
      return null
  }
}
