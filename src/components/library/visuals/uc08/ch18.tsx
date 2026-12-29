import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, Dot, LegendItem, Plane, PlaneText, Poly, PolyLine, Ring } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn } from '@/components/library/plot-kit'
import { LogRealSliderField } from '../uc03/shared'
import { Fig, LegendList, Lines, LogPlot, NumField, Panel, PanelGrid, SDot, Segments, ticks } from './shared'
import { ErrorBar, TriangleMark, logPts } from './plots'
import { dec, logTicks, sig, type Pt } from './math-shared'
import {
  ALPHA_RANGE,
  COVERAGE_DRO,
  COVERAGE_M,
  COVERAGE_NOMINAL,
  COVERAGE_SAA,
  CVAR_01,
  EPS_DEFAULT,
  EPS_MAX,
  EPS_MIN,
  METHODS,
  METHOD_NAME,
  PF_CORNER,
  SIGN_DEFAULT,
  SIGN_FLOOR,
  SIGN_N_RANGE,
  TRUE_TAIL,
  VAR_01,
  bestExp,
  bestHinge,
  binomHalfPmf,
  cantelliBound,
  coverageErr,
  exactTail,
  expBound,
  expMajorant,
  hinge,
  hingeBound,
  hoeffdingBound,
  kappaCvar,
  kappaExact,
  kappaMgf,
  logSpace,
  methodResult,
  normPdf,
  normalApprox,
  pfLevel,
  pfMean,
  signAxisMax,
  signFacts,
  type Method,
} from './math-ch18'

const TXT = 'fill-ink text-[12px]'
const TXT_MUTED = 'fill-ink-muted text-[11px]'
const MCOLOUR: Record<Method, 'lib-c1' | 'lib-c2' | 'lib-c3'> = { exact: 'lib-c1', cvar: 'lib-c2', mgf: 'lib-c3' }

/* ───────────────────────── f18-1 ───────────────────────── */

const HINGES: { alpha: number; dashed?: boolean; dotted?: boolean }[] = [{ alpha: 0.5 }, { alpha: 1, dashed: true }, { alpha: 2, dotted: true }]

function F181() {
  const bh = useMemo(() => bestHinge(), [])
  const be = useMemo(() => bestExp(), [])
  const hingeCurve = useMemo(() => sampleFn(hingeBound, ALPHA_RANGE[0], ALPHA_RANGE[1], 240), [])
  const expCurve = useMemo(() => sampleFn(expBound, ALPHA_RANGE[0], ALPHA_RANGE[1], 240), [])
  return (
    <Fig
      id="f18-1"
      number="18.1"
      title="Convex majorants of the step function, and the probability bounds they give for a Gaussian loss."
      note="Left: the step function (black) and convex functions lying above it; every such function bounds the probability of error. Right: for Z ~ N(−2, 1) the hinge bound is minimized at α = 0.428 with value 0.0580, the exponential bound at α = 0.5 with value 0.1353; both stay above the true 0.0228."
    >
      <PanelGrid>
        <Panel title="majorants of the step 1(z ≥ 0)">
          <Plane x={[-3, 2]} y={[0, 2.5]} equal={false} bare aspect={0.8} maxHeight={380} label="The step function 1(z ≥ 0) in black, with a filled dot at (0, 1) and an open dot at (0, 0); the hinges [1 + z/α]₊ for α = 0.5 (solid), 1 (dashed) and 2 (dotted), each passing through (0, 1); and the exponential e^z for α = 1, which passes through (0, 1) and equals 0.0498 at z = −3. All lie on or above the step.">
            <TickGrid xTicks={ticks(-3, 2, 1, 0)} yTicks={ticks(0, 2.5, 0.5, 1)} xLabel="z" />
            {HINGES.map((h) => (
              <Curve key={h.alpha} pts={[[-3, 0], [-h.alpha, 0], [2, hinge(2, h.alpha)]]} series="lib-c2" width={2} dashed={h.dashed} dotted={h.dotted} />
            ))}
            <Curve pts={sampleFn((z) => expMajorant(z, 1), -3, 1, 200)} series="lib-c3" width={2.25} />
            <PolyLine pts={[[-3, 0], [0, 0]]} series="lib-ink" width={2.5} />
            <PolyLine pts={[[0, 1], [2, 1]]} series="lib-ink" width={2.5} />
            <Ring at={[0, 0]} series="lib-ink" r={4.5} width={2} />
            <Dot at={[0, 1]} r={4.5} />
            <PlaneText at={[0.75, 2.5]} anchor="start" offset={[5, 14]} className={TXT}>α = 0.5</PlaneText>
            <PlaneText at={[1.5, 2.5]} anchor="start" offset={[4, 14]} className={TXT}>α = 1</PlaneText>
            <PlaneText at={[2, 2]} anchor="end" offset={[-6, -6]} className={TXT}>α = 2</PlaneText>
            <PlaneText at={[-3, 0.0498]} anchor="start" offset={[6, -16]} series="lib-c3">exp</PlaneText>
          </Plane>
          <LegendList>
            <li className="flex items-baseline gap-2"><span className="inline-block h-0.5 w-5 shrink-0 bg-ink" aria-hidden="true" /><span>step 1(z ≥ 0)</span></li>
            <LegendItem series="lib-c2">hinge [1 + z/α]₊: solid α = 0.5, dashed α = 1, dotted α = 2</LegendItem>
            <LegendItem series="lib-c3">exponential e^(z/α), α = 1</LegendItem>
          </LegendList>
        </Panel>
        <Panel title="bounds for Z ~ N(−2, 1) against the scale α">
          <Plane x={ALPHA_RANGE} y={[0, 0.7]} equal={false} bare aspect={0.8} maxHeight={380} label="Two probability bounds on Prob(Z ≥ 0) for Z ~ N(−2, 1) as functions of the scale α from 0.3 to 4. The hinge bound has its minimum 0.0580 at α = 0.428; the exponential bound has its minimum 0.1353 at α = 0.5. A dashed line marks the true value Φ(−2) = 0.0228.">
            <TickGrid xTicks={ticks(0.5, 4, 0.5, 1)} yTicks={ticks(0, 0.7, 0.1, 1)} xLabel="α" />
            <HLine y={TRUE_TAIL} series="lib-c4" width={1.5} />
            <PlaneText at={[ALPHA_RANGE[1], TRUE_TAIL]} anchor="end" offset={[-4, -6]} series="lib-c4">{`true Φ(−2) = ${dec(TRUE_TAIL, 4)}`}</PlaneText>
            <Curve pts={hingeCurve} series="lib-c2" width={2.25} />
            <Curve pts={expCurve} series="lib-c3" width={2.25} />
            <SDot at={[bh.x, bh.f]} series="lib-c2" r={5} />
            <SDot at={[be.x, be.f]} series="lib-c3" r={5} />
            <PlaneText at={[bh.x, bh.f]} anchor="start" offset={[10, 16]} className={TXT}>{`best hinge ${dec(bh.f, 4)} at α = ${dec(bh.x, 3)}`}</PlaneText>
            <PlaneText at={[be.x, be.f]} anchor="start" offset={[12, -8]} className={TXT}>{`best exponential ${dec(be.f, 4)} at α = ${dec(be.x, 1)}`}</PlaneText>
          </Plane>
          <LegendList>
            <LegendItem series="lib-c2">hinge bound ((α − 2)Φ(α − 2) + φ(α − 2))/α</LegendItem>
            <LegendItem series="lib-c3">exponential bound exp(−2/α + 1/(2α²))</LegendItem>
            <LegendItem series="lib-c4">true value Φ(−2) = 0.0228 (dashed reference)</LegendItem>
          </LegendList>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f18-2 ───────────────────────── */

function F182() {
  const dens = useMemo(() => sampleFn(normPdf, -3.5, 3.5, 300), [])
  const tail: Pt[] = useMemo(() => [[VAR_01, 0], ...sampleFn(normPdf, VAR_01, 3.5, 120)], [])
  return (
    <Fig
      id="f18-2"
      number="18.2"
      title="VaR is the edge of the worst 10% of outcomes; CVaR is their average."
      note="The standard normal density with its upper 10% tail shaded. VaR at level 0.1 is the left edge of the tail; CVaR is the average of the tail, φ(z₀.₁)/0.1 = 1.7550, which is the balance point of the shaded region."
    >
      <Plane x={[-3.5, 3.5]} y={[0, 0.42]} equal={false} bare aspect={0.5} maxHeight={380} label={`The standard normal density on [−3.5, 3.5] with the upper 10% tail shaded. A dashed line at z = ${dec(VAR_01, 4)} is the VaR; a solid line at z = ${dec(CVAR_01, 4)}, with a triangle at its foot, is the CVaR, the mean of the shaded tail.`}>
        <TickGrid xTicks={ticks(-3, 3, 1, 0)} yTicks={ticks(0, 0.4, 0.1, 1)} xLabel="z" />
        <Poly pts={tail} series="lib-c2" opacity={0.35} width={0} />
        <Curve pts={dens} series="lib-c1" width={2} />
        <Segments segs={[[[VAR_01, 0], [VAR_01, normPdf(VAR_01)]]]} series="lib-c3" dashed width={2} />
        <Segments segs={[[[CVAR_01, 0], [CVAR_01, 0.42 * 0.6]]]} series="lib-c4" width={2.25} />
        <TriangleMark at={[CVAR_01, 0]} series="lib-c4" r={7} />
        <PlaneText at={[VAR_01, 0.035]} anchor="end" offset={[-6, 0]} series="lib-c3">{`VaR = ${dec(VAR_01, 4)}`}</PlaneText>
        <PlaneText at={[CVAR_01, 0.42 * 0.6]} anchor="start" offset={[8, -4]} series="lib-c4">{`CVaR = ${dec(CVAR_01, 4)}`}</PlaneText>
        <PlaneText at={[2.7, 0.07]} anchor="middle" className={TXT}>worst 10% (ε = 0.1)</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">density φ(z) of N(0, 1)</LegendItem>
        <LegendItem series="lib-c2">shaded: the worst 10% of outcomes (area 0.1)</LegendItem>
        <LegendItem series="lib-c3">VaR = 1.2816: the left edge of the tail (dashed)</LegendItem>
        <LegendItem series="lib-c4">CVaR = 1.7550: the mean of the shaded tail, φ(1.2816)/0.1; the triangle is its balance point</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f18-3 ───────────────────────── */

const EPS_PTS = logSpace(1e-6, 0.5, 220)
const kappaCurve = (f: (e: number) => number): Pt[] => EPS_PTS.map((e) => [Math.log10(e), f(e)])
const EPS_TICKS = [...logTicks(-6, -1, 1), { v: Math.log10(0.5), label: '0.5' }]

function F183() {
  const exact = useMemo(() => kappaCurve(kappaExact), [])
  const cvar = useMemo(() => kappaCurve(kappaCvar), [])
  const mgf = useMemo(() => kappaCurve(kappaMgf), [])
  const x05 = Math.log10(0.05)
  return (
    <Fig
      id="f18-3"
      number="18.3"
      title="Three safety multipliers for a Gaussian linear constraint, as functions of the allowed failure probability."
      note="Each method turns the constraint into “mean + κ × standard deviation ≤ level”. The exact Gaussian multiplier (c1) is the smallest; CVaR (c2) and the moment-generating-function bound (c3) are safe but larger. At ε = 0.05 the multipliers are 1.645, 2.063 and 2.448."
    >
      <Plane x={[-6, Math.log10(0.5)]} y={[0, 5.5]} equal={false} bare aspect={0.62} maxHeight={420} label="The multipliers κ against the allowed failure probability ε on a logarithmic axis from 10⁻⁶ to 0.5. In every case exact < CVaR < MGF. At ε = 0.05 they are 1.6449, 2.0627 and 2.4477; at 10⁻⁶ they are 4.7534, 4.9483 and 5.2565.">
        <TickGrid xTicks={EPS_TICKS} yTicks={ticks(0, 5, 1, 0)} xLabel="allowed failure probability ε (log scale)" yLabel="multiplier κ" />
        <Curve pts={mgf} series="lib-c3" width={2.25} />
        <Curve pts={cvar} series="lib-c2" width={2.25} />
        <Curve pts={exact} series="lib-c1" width={2.25} />
        {([['lib-c1', kappaExact], ['lib-c2', kappaCvar], ['lib-c3', kappaMgf]] as const).map(([s, f]) => (
          <g key={s}>
            <SDot at={[x05, f(0.05)]} series={s} r={5} />
            <PlaneText at={[x05, f(0.05)]} anchor="start" offset={[9, 4]} className={TXT}>{dec(f(0.05), 3)}</PlaneText>
          </g>
        ))}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">exact Φ⁻¹(1−ε)</LegendItem>
        <LegendItem series="lib-c2">CVaR φ(z_ε)/ε</LegendItem>
        <LegendItem series="lib-c3">MGF √(2 ln 1/ε)</LegendItem>
        <li>dots: the values at ε = 0.05</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i18-1 ───────────────────────── */

const THETAS = Array.from({ length: 201 }, (_, i) => i / 200)
const fmtEps = (v: number) => String(Number(v.toFixed(3)))
const EPS_MESSAGE = 'ε must be between 0.001 and 0.5; ε > 0.5 makes the exact constraint non-convex; maximum is 0.5'

function I181() {
  const [eps, setEps] = useState(EPS_DEFAULT)
  const [shown, setShown] = useState<Record<Method, boolean>>({ exact: true, cvar: true, mgf: true })
  const res = useMemo(() => METHODS.map((m) => methodResult(m, eps)), [eps])
  const curves = useMemo(() => res.map((r) => THETAS.map((t) => [t, pfLevel(t, r.kappa)] as Pt)), [res])
  const mean = useMemo(() => THETAS.map((t) => [t, pfMean(t)] as Pt), [])
  const reset = () => {
    setEps(EPS_DEFAULT)
    setShown({ exact: true, cvar: true, mgf: true })
  }
  const f4 = (v: number) => dec(v, 4)
  const rows: [string, (r: (typeof res)[number]) => string][] = [
    ['κ', (r) => f4(r.kappa)],
    ['allocation θ⋆', (r) => f4(r.theta)],
    ['guaranteed level t⋆', (r) => f4(r.t)],
    ['mean m(θ⋆)', (r) => f4(r.mean)],
    ['standard deviation s(θ⋆)', (r) => f4(r.sd)],
    ['true failure Φ(−κ)', (r) => sig(r.failure, 4)],
    ['ratio ε/Φ(−κ)', (r) => dec(r.ratio, 2)],
  ]
  return (
    <Fig
      id="i18-1"
      number="18.4"
      kind="Interactive"
      title="Two-asset portfolio under a 1 − ε return guarantee: exact, CVaR and MGF formulations."
      note="Each curve is the guaranteed return level m(θ) − κ s(θ) for one formulation; its peak is the optimal allocation. Changing ε moves all three κ's; the data of the two assets stay fixed. The true probability of falling below the guaranteed level is Φ(−κ) for every allocation."
    >
      <Plane x={[0, 1]} y={[0.6, 1.13]} equal={false} bare aspect={0.62} maxHeight={440} label={`Guaranteed return level m(θ) − κ s(θ) against the allocation θ in asset 1, for ε = ${fmtEps(eps)}. ${res.map((r) => `${METHOD_NAME[r.method]}: κ = ${f4(r.kappa)}, best θ = ${f4(r.theta)}, level ${f4(r.t)}`).join('; ')}. The dashed grey line is the mean return.`}>
        <TickGrid xTicks={ticks(0, 1, 0.1, 1)} yTicks={ticks(0.6, 1.1, 0.05, 2)} xLabel="allocation θ in asset 1" yLabel="guaranteed return level" />
        <Curve pts={mean} muted dashed width={1.5} />
        <PlaneText at={[0.55, pfMean(0.55)]} anchor="middle" offset={[0, -8]} className={TXT_MUTED}>mean return (κ = 0)</PlaneText>
        {res.map((r, i) =>
          shown[r.method] ? (
            <g key={r.method}>
              <Curve pts={curves[i]} series={MCOLOUR[r.method]} width={2.25} />
              <Segments segs={[[[r.theta, 0.6], [r.theta, r.t]]]} series={MCOLOUR[r.method]} dashed width={1.25} />
              <SDot at={[r.theta, r.t]} series={MCOLOUR[r.method]} r={5} />
            </g>
          ) : null,
        )}
      </Plane>
      <LegendList>
        {res.map((r) => (
          <LegendItem key={r.method} series={MCOLOUR[r.method]}>{`${METHOD_NAME[r.method]}: κ = ${f4(r.kappa)}`}</LegendItem>
        ))}
        <li>dashed grey: the mean return m(θ) = 1.04 + 0.08θ; dots with drop lines: each maximizer</li>
      </LegendList>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <LogRealSliderField label="Allowed failure probability ε" value={eps} min={EPS_MIN} max={EPS_MAX} step={0.001} onChange={setEps} format={fmtEps} rangeMessage={EPS_MESSAGE} hint="Logarithmic slider; type any value from 0.001 to 0.5." />
        </ControlGrid>
        <ButtonRow label="Show methods">
          {METHODS.map((m) => (
            <ActionButton key={m} pressed={shown[m]} onClick={() => setShown({ ...shown, [m]: !shown[m] })}>{`show ${METHOD_NAME[m]}`}</ActionButton>
          ))}
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <div className="mt-4 overflow-hidden rounded-sm border border-line" aria-live="polite">
        <table className="w-full border-collapse text-left text-sm">
          <caption className="label-mono px-3 pt-2 text-left text-ink-muted">{`results at ε = ${fmtEps(eps)}`}</caption>
          <thead>
            <tr className="text-ink-muted">
              <th scope="col" className="px-3 py-1 font-normal"><span className="sr-only">quantity</span></th>
              {res.map((r) => (
                <th key={r.method} scope="col" className="px-3 py-1 font-normal">{METHOD_NAME[r.method]}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, f]) => (
              <tr key={name} className="border-t border-line">
                <th scope="row" className="px-3 py-1 font-normal text-ink-muted">{name}</th>
                {res.map((r) => (
                  <td key={r.method} className="px-3 py-1">{f(r)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Lines>
        {res.map((r) => (
          <div key={r.method}>
            {r.corner ? <p>{`${METHOD_NAME[r.method]}: corner: all in asset 1 (κ ≤ c/√a = ${f4(PF_CORNER)})`}</p> : null}
            {r.zeroKappa ? <p>{`${METHOD_NAME[r.method]}: κ = 0: the guarantee is only the median; t* = mean`}</p> : null}
          </div>
        ))}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── i18-2 ───────────────────────── */

const fmtP = (v: number) => (v < SIGN_FLOOR ? '< 1e-8' : sig(v, 4))
const floorExp = Math.log10(SIGN_FLOOR)

function I182() {
  const [n, setN] = useState<number>(SIGN_DEFAULT.n)
  const [t, setT] = useState<number>(SIGN_DEFAULT.t)
  const changeN = (v: number) => {
    setN(v)
    if (t > v) setT(v)
  }
  const reset = () => {
    setN(SIGN_DEFAULT.n)
    setT(SIGN_DEFAULT.t)
  }
  const tMax = signAxisMax(n)
  const pmf = useMemo(() => binomHalfPmf(n), [n])
  const grid = useMemo(() => Array.from({ length: Math.round(tMax / 0.05) + 1 }, (_, i) => Math.min(tMax, i * 0.05)), [tMax])
  const exact = useMemo(() => logPts(grid.map((x) => [x, x > n ? 0 : exactTail(n, x, pmf)] as const), floorExp), [grid, n, pmf])
  const hoeff = useMemo(() => logPts(grid.map((x) => [x, hoeffdingBound(n, x)] as const), floorExp), [grid, n])
  const cant = useMemo(() => logPts(grid.map((x) => [x, cantelliBound(n, x)] as const), floorExp), [grid, n])
  const norm = useMemo(() => logPts(grid.map((x) => [x, normalApprox(n, x)] as const), floorExp), [grid, n])
  const f = signFacts(n, t)
  return (
    <Fig
      id="i18-2"
      number="18.5"
      kind="Interactive"
      title="How good are tail bounds? A sum of random signs against Hoeffding, Cantelli and the normal approximation."
      note="The exact probability that a sum of n random signs reaches t (steps), with three ways of estimating it. Hoeffding and Cantelli are guaranteed upper bounds; the normal approximation is close but can fall below the truth."
    >
      <LogPlot x={[0, tMax]} yExp={[floorExp, 0]} xTicks={niceTicks0(tMax)} xLabel="threshold t" yLabel="probability" aspect={0.62} maxHeight={420} label={`Tail probability of a sum of n = ${n} random signs against the threshold t from 0 to ${tMax}, on a logarithmic axis from 10⁻⁸ to 1: exact (steps), Hoeffding, Cantelli and the normal approximation. At t = ${t}: exact ${fmtP(f.exact)}, Hoeffding ${fmtP(f.hoeffding)}, Cantelli ${fmtP(f.cantelli)}, normal ${fmtP(f.normal)}.`}>
        <Poly pts={[...exact, ...hoeff.slice().reverse()]} series="lib-ink" opacity={0.12} width={0} />
        <Curve pts={cant} series="lib-c3" width={2} />
        <Curve pts={hoeff} series="lib-c2" width={2} />
        <Curve pts={norm} series="lib-c4" width={2} dashed />
        <Curve pts={exact} series="lib-c1" width={2.25} />
        <VLine x={t} width={1.5} />
      </LogPlot>
      <LegendList>
        <LegendItem series="lib-c1">exact Prob(Sₙ ≥ t), a step function</LegendItem>
        <LegendItem series="lib-c2">Hoeffding exp(−t²/(2n)); the grey band is its slack above the exact tail</LegendItem>
        <LegendItem series="lib-c3">Cantelli n/(n + t²)</LegendItem>
        <LegendItem series="lib-c4">normal approximation Φ(−t/√n), dashed: not a bound</LegendItem>
        <li>vertical line: the current threshold t; probabilities below 10⁻⁸ are drawn at the axis floor</li>
      </LegendList>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <NumField label="n (number of signs)" value={n} min={SIGN_N_RANGE[0]} max={SIGN_N_RANGE[1]} step={1} onChange={changeN} format={(v) => String(Math.round(v))} />
          <NumField label="threshold t" value={t} min={0} max={n} step={1} onChange={setT} format={(v) => String(Math.round(v))} />
        </ControlGrid>
        <ButtonRow label="Reset">
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        {f.exceeds ? <p>exact = 0 (t exceeds the largest possible sum n)</p> : <p>{`exact tail = ${fmtP(f.exact)}`}</p>}
        <p>{`Hoeffding = ${fmtP(f.hoeffding)}`}</p>
        <p>{`Cantelli = ${fmtP(f.cantelli)}`}</p>
        <p>{`normal approximation = ${fmtP(f.normal)}`}</p>
        {f.ratio !== null ? <p>{`ratio Hoeffding/exact = ${Number(f.ratio.toPrecision(2))}`}</p> : null}
        {f.normalBelow ? <p>normal approximation is below the truth here: it is not a bound</p> : null}
      </Lines>
    </Fig>
  )
}

/** Integer ticks 0 … tMax (about six). */
function niceTicks0(tMax: number) {
  const step = [1, 2, 5, 10, 20].find((s) => tMax / s <= 7) ?? 20
  return ticks(0, Math.floor(tMax / step) * step, step, 0)
}

/* ───────────────────────── f18-4 ───────────────────────── */

const M_LOG = COVERAGE_M.map((m) => Math.log10(m))

function F184() {
  const saa: Pt[] = COVERAGE_SAA.map((c, i) => [M_LOG[i], c])
  const dro: Pt[] = COVERAGE_DRO.map((c, i) => [M_LOG[i], c])
  return (
    <Fig
      id="f18-4"
      number="18.6"
      title="How often does the certified portfolio return really hold? SAA versus distributionally robust certificates."
      evidence={['SYNTHESIS']}
      note="For each sample size, 4000 simulated data sets; a data set counts as covered if the true expected return of the chosen portfolio is at least the value the method certified. SAA certifies its own sample mean and is right at most about half the time; the distributionally robust certificate climbs to the nominal 95%."
    >
      <Plane x={[Math.log10(14), Math.log10(7500)]} y={[0, 1]} equal={false} bare aspect={0.62} maxHeight={420} label={`Coverage against the number of samples m on a log axis, at m = ${COVERAGE_M.join(', ')}. SAA coverage: ${COVERAGE_SAA.join(', ')}. Distributionally robust coverage: ${COVERAGE_DRO.join(', ')}. A dashed line marks the nominal 0.95.`}>
        <TickGrid xTicks={COVERAGE_M.map((m) => ({ v: Math.log10(m), label: String(m) }))} yTicks={ticks(0, 1, 0.1, 1)} xLabel="number of samples m (log scale)" yLabel="coverage" />
        <HLine y={COVERAGE_NOMINAL} width={1.5} />
        <PlaneText at={[Math.log10(7500), COVERAGE_NOMINAL]} anchor="end" offset={[-4, -6]} className={TXT_MUTED}>nominal 0.95</PlaneText>
        {COVERAGE_M.map((_, i) => (
          <g key={i}>
            <ErrorBar x={M_LOG[i]} lo={COVERAGE_SAA[i] - coverageErr(COVERAGE_SAA[i])} hi={COVERAGE_SAA[i] + coverageErr(COVERAGE_SAA[i])} series="lib-c3" width={1.25} />
            <ErrorBar x={M_LOG[i]} lo={COVERAGE_DRO[i] - coverageErr(COVERAGE_DRO[i])} hi={COVERAGE_DRO[i] + coverageErr(COVERAGE_DRO[i])} series="lib-c1" width={1.25} />
          </g>
        ))}
        <Curve pts={saa} series="lib-c3" width={2.25} />
        <Curve pts={dro} series="lib-c1" width={2.25} />
        {saa.map((p) => (
          <SDot key={`s${p[0]}`} at={p} series="lib-c3" r={4.5} />
        ))}
        {dro.map((p) => (
          <SDot key={`d${p[0]}`} at={p} series="lib-c1" r={4.5} />
        ))}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c3">SAA certificate: from 0.178 at m = 20 to 0.501 at m = 5000</LegendItem>
        <LegendItem series="lib-c1">χ² DRO (Markowitz-type) certificate: from 0.829 to 0.947</LegendItem>
        <li>vertical axis: fraction of data sets with true mean ≥ certified value; error bars ±1.96√(c(1 − c)/4000); grey dashed line: nominal 0.95</li>
      </LegendList>
    </Fig>
  )
}

export function Ch18Visual({ id }: { id: string }) {
  switch (id) {
    case 'f18-1':
      return <F181 />
    case 'f18-2':
      return <F182 />
    case 'f18-3':
      return <F183 />
    case 'i18-1':
      return <I181 />
    case 'i18-2':
      return <I182 />
    case 'f18-4':
      return <F184 />
    default:
      return null
  }
}

