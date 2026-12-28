import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, boxSwatch, lineSwatch, niceTicks } from '@/components/long-form/chart-kit'
import { DragPoint, LegendItem, Plane, PlaneText, Ring, SeriesLine, Segment, fmt } from '@/components/library/viz-kit'
import { Fig2, Hint, Split } from './parts-ch07-09'
import { AreaUnder, Curve, PlaneArea, VBand, f3, f4, sampleFn } from './parts-ch10-12'
import { LegendList, Panel, PanelGrid, SeriesDot, Status } from './shared'
import {
  bitCompute,
  clampReading,
  combineNormals,
  F111,
  f111Posterior,
  F113,
  F114_LINEAR_AT_ONE,
  F114_OVERALL,
  I111_DEFAULT,
  I112_DEFAULT,
  linearEstimate,
  linearMse,
  linearOvershootStart,
  linearRomeo,
  lmsEstimate,
  mapEstimate,
  modelValid,
  normalDensity,
  overallLinear,
  overallLms,
  parallelogram,
  posteriorPlus,
  priorVariance,
  romeoMse,
  scaledLikeMinus,
  scaledLikePlus,
  sliceAt,
} from './math-ch11'

const STROKE = ['stroke-[var(--lib-c1)]', 'stroke-[var(--lib-c2)]', 'stroke-[var(--lib-c3)]', 'stroke-[var(--lib-c4)]']

/* ───────────────────────── f11-1 ───────────────────────── */

function F111Fig() {
  const post = useMemo(() => sampleFn(f111Posterior, 0, 1, 240), [])
  const { map, mean, sd } = F111
  return (
    <Fig2
      id="f11-1"
      number="11.1"
      title="Prior, likelihood and posterior for a coin with unknown bias after the tosses H, H, T, H."
      note="With a uniform prior (dashed), the posterior after three heads and one tail is 20 q³ (1 − q), the rescaled likelihood. Its peak at 0.75 is the MAP estimate; its mean 2/3 is the LMS estimate, pulled left by the long tail towards small q."
    >
      <Plane x={[0, 1]} y={[0, 2.3]} equal={false} aspect={0.7} maxHeight={420} tickStep={[0.1, 0.5]} axisLabels={['q (probability of heads)', 'density']} label="Uniform prior, rescaled likelihood and posterior density 20 q cubed times 1 minus q of a coin's heads probability q; the posterior peaks at the MAP 0.75, has mean 2 thirds, and the probability that q exceeds one half is 13 sixteenths">
        <AreaUnder f={f111Posterior} a={0.5} b={1} series="lib-c2" opacity={0.16} />
        <PlaneText at={[0.02, 1.75]} anchor="start" className="fill-ink text-[12px]">shaded: P(Q &gt; 1/2 | data)</PlaneText>
        <PlaneText at={[0.02, 1.6]} anchor="start" className="fill-ink text-[12px]">= 13/16</PlaneText>
        <Curve pts={[[0, 1], [1, 1]]} series="lib-c1" width={2} dash="7 5" />
        <Curve pts={post} series="lib-c2" width={3.5} />
        <Curve pts={post} series="lib-c3" width={1.5} dash="1.5 4" />
        <SeriesLine p={[map, 0]} d={[0, 1]} muted width={1.5} />
        <SeriesLine p={[mean, 0]} d={[0, 1]} muted dashed width={1.5} />
        <PlaneText at={[map, 2.3]} anchor="start" offset={[5, 14]} className="fill-ink text-[12px]">MAP 0.75</PlaneText>
        <PlaneText at={[mean, 2.3]} anchor="end" offset={[-5, 14]} className="fill-ink text-[12px]">mean (LMS) 0.667</PlaneText>
        <Segment a={[mean - sd, 0.14]} b={[mean + sd, 0.14]} className="stroke-ink" width={1.5} />
        <Segment a={[mean - sd, 0.08]} b={[mean - sd, 0.2]} className="stroke-ink" width={1.5} />
        <Segment a={[mean + sd, 0.08]} b={[mean + sd, 0.2]} className="stroke-ink" width={1.5} />
        <PlaneText at={[mean, 0.14]} anchor="middle" offset={[0, -10]} className="fill-ink text-[12px]">± 1 sd (0.178)</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">prior (dashed): uniform, density 1</LegendItem>
        <LegendItem series="lib-c3">rescaled likelihood (dotted; coincides with the posterior for a flat prior)</LegendItem>
        <LegendItem series="lib-c2">posterior 20 q³ (1 − q) (thick)</LegendItem>
        <li>solid vertical line: MAP 0.75; dashed vertical line: mean 2/3; bracket: mean ± one posterior standard deviation, 0.488 to 0.845</li>
      </LegendList>
    </Fig2>
  )
}

/* ───────────────────────── i11-1 ───────────────────────── */

function I111() {
  const [p, setP] = useState(I111_DEFAULT.p)
  const [lambda, setLambda] = useState(I111_DEFAULT.lambda)
  const [z, setZ] = useState(I111_DEFAULT.z)
  const r = useMemo(() => bitCompute(p, lambda, z), [p, lambda, z])
  const reset = () => {
    setP(I111_DEFAULT.p)
    setLambda(I111_DEFAULT.lambda)
    setZ(I111_DEFAULT.z)
  }
  const ymax = Math.max(p, 1 - p) * (lambda / 2) * 1.12
  const yStep = niceTicks(0, ymax, 4)[1] - niceTicks(0, ymax, 4)[0] || ymax / 4
  const postPts = useMemo(() => sampleFn((v) => posteriorPlus(p, lambda, v), -4, 4, 320, [-1, 1, ...(r.threshold !== null ? [r.threshold] : [])]), [p, lambda, r.threshold])
  const plusRegion: [number, number] | null = r.regime === 'alwaysPlus' ? [-4, 4] : r.regime === 'alwaysMinus' ? null : [Math.min(4, Math.max(-4, r.threshold ?? 0)), 4]
  return (
    <Fig2
      id="i11-1"
      number="11.2"
      kind="Interactive"
      title="Deciding which bit was sent: posterior probability and the MAP threshold for a bit in two-sided exponential noise."
      note={`The receiver sees z = x + noise. The posterior (bottom) is flat outside [−1, 1] and S-shaped inside it; the MAP rule decides +1 to the right of z*. Because −1 is more likely a priori, z* sits to the right of the midpoint 0, and the MAP error (0.0620 at the defaults) is below the midpoint rule's 0.0677.`}
    >
      <ControlGrid>
        <SliderField label="p (prior probability of +1)" value={p} min={0.01} max={0.99} step={0.01} onChange={setP} format={(v) => v.toFixed(2)} />
        <SliderField label="λ (noise rate)" value={lambda} min={0.2} max={5} step={0.1} onChange={setLambda} format={(v) => v.toFixed(1)} />
        <SliderField label="z (observed value)" value={z} min={-4} max={4} step={0.01} onChange={setZ} format={(v) => v.toFixed(2)} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <p className="label-mono mt-5 mb-1 text-ink-muted">Scaled likelihoods (prior × noise density)</p>
      <Plane x={[-4, 4]} y={[0, ymax]} equal={false} aspect={0.5} maxHeight={280} tickStep={[1, yStep]} axisLabels={['z', 'density']} label={`Scaled likelihoods for the bit +1 and the bit −1 against the received value z with p equal ${fmt(p, 2)} and lambda equal ${fmt(lambda, 1)}; the region where the +1 curve is higher is shaded`}>
        {plusRegion ? <AreaUnder f={(v) => scaledLikePlus(p, lambda, v)} a={plusRegion[0]} b={plusRegion[1]} series="lib-c1" opacity={0.18} samples={200} /> : null}
        <Curve pts={sampleFn((v) => scaledLikeMinus(p, lambda, v), -4, 4, 320, [-1, 1])} series="lib-c2" width={2.25} />
        <Curve pts={sampleFn((v) => scaledLikePlus(p, lambda, v), -4, 4, 320, [-1, 1])} series="lib-c1" width={2.25} />
        <SeriesLine p={[z, 0]} d={[0, 1]} series="lib-c4" width={1.5} dashed />
      </Plane>
      <p className="label-mono mt-4 mb-1 text-ink-muted">Posterior P(X = +1 | Z = z) — drag the marker or use the arrow keys</p>
      <Plane x={[-4, 4]} y={[0, 1]} equal={false} aspect={0.5} maxHeight={280} tickStep={[1, 0.2]} axisLabels={['z', 'P(X = +1 | Z = z)']} label={`Posterior probability of the bit +1 given the received value z; it is flat outside minus 1 to 1 and rises through one half ${r.threshold !== null ? `at z star equal ${fmt(r.threshold, 4)}` : 'never (the prior outweighs any observation)'}; marker at z equal ${fmt(z, 2)} with posterior ${f4(r.posterior)}`}>
        <SeriesLine p={[-4, 0.5]} d={[1, 0]} muted dashed width={1} />
        <SeriesLine p={[0, 0]} d={[0, 1]} muted width={1.25} dashed={false} opacity={0.55} />
        <PlaneText at={[0, 0]} anchor="end" offset={[-4, -8]} className="fill-ink-muted text-[12px]">midpoint 0</PlaneText>
        {r.threshold !== null ? (
          <g>
            <SeriesLine p={[r.threshold, 0]} d={[0, 1]} width={1.75} dashed muted />
            <PlaneText at={[r.threshold, 1]} anchor="start" offset={[5, 14]} className="fill-ink text-[12px]">z* = {f4(r.threshold)}</PlaneText>
          </g>
        ) : null}
        <Curve pts={postPts} series="lib-c3" width={2.5} />
        <DragPoint at={[z, r.posterior]} onChange={(pt) => setZ(Math.min(4, Math.max(-4, Number(pt[0].toFixed(2)))))} label="Observed value z" series="lib-c4" snap={0.01} step={0.01} shiftFactor={10} />
      </Plane>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'p · noise density at +1 (decide +1 where it is higher: shaded)' },
          { swatch: lineSwatch(STROKE[1]), label: '(1 − p) · noise density at −1' },
          { swatch: lineSwatch(STROKE[2]), label: 'posterior P(X = +1 | Z = z)' },
          { swatch: lineSwatch(STROKE[3], '5 4'), label: 'observed z' },
        ]}
      />
      {r.regime === 'alwaysMinus' ? <Status>MAP always decides −1: the prior outweighs any observation</Status> : null}
      {r.regime === 'alwaysPlus' ? <Status>MAP always decides +1: the prior outweighs any observation</Status> : null}
      <dl aria-live="polite" className="@container mt-4 grid grid-cols-1 gap-x-8 gap-y-2 text-sm @min-[30rem]:grid-cols-2">
        {[
          ['P(X = +1 | Z = z)', f4(r.posterior)],
          ['MAP decision', r.decision],
          ['threshold z*', r.threshold === null ? 'none (prior outweighs the data)' : f4(r.threshold)],
          ['P(error), MAP rule', f4(r.errMap)],
          ['P(error), threshold 0', f4(r.errMid)],
          ['P(error), ignoring the data', f4(r.errNone)],
        ].map(([k, v]) => (
          <div key={k} className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-line py-1">
            <dt className="text-ink-muted">{k}</dt>
            <dd className="font-mono text-ink">{v}</dd>
          </div>
        ))}
      </dl>
    </Fig2>
  )
}

/* ───────────────────────── f11-2 ───────────────────────── */

function LmsPlane({ L, a, x, showSlice, label }: { L: number; a: number; x?: number; showSlice?: boolean; label: string }) {
  const step = L > 8 ? 2 : 1
  const lms = useMemo<[number, number][]>(() => [[-a, 0], [a, a], [L - a, L - a], [L + a, L]], [L, a])
  const lin = useMemo<[number, number][]>(() => [[-a, linearEstimate(-a, L, a)], [L + a, linearEstimate(L + a, L, a)]], [L, a])
  const s = x === undefined ? null : sliceAt(x, L, a)
  const linX = x === undefined ? 0 : linearEstimate(x, L, a)
  const outside = lin[0][1] < 0 || lin[1][1] > L
  return (
    <Plane x={[-a - 0.5, L + a + 0.5]} y={[-1, L + 1]} equal maxHeight={420} tickStep={step} axisLabels={['x (observation)', 'θ']} label={label}>
      <PlaneArea pts={parallelogram(L, a)} series="muted" opacity={0.2} />
      <Curve pts={lms} series="lib-c1" width={3.5} />
      <Curve pts={lin} series="lib-c2" width={2.25} dash="7 5" />
      {outside ? (
        <g>
          <PlaneText at={lin[0]} anchor="start" offset={[8, 14]} className="fill-ink text-[12px]">impossible values (θ &lt; 0)</PlaneText>
          <PlaneText at={lin[1]} anchor="end" offset={[-8, -8]} className="fill-ink text-[12px]">impossible values (θ &gt; {fmt(L, 1)})</PlaneText>
        </g>
      ) : null}
      {showSlice && s && x !== undefined ? (
        <g>
          <Curve pts={[[x, s.lo], [x, s.hi]]} series="lib-c3" width={4} />
          <SeriesDot at={[x, s.lo]} series="lib-c3" r={3.5} />
          <SeriesDot at={[x, s.hi]} series="lib-c3" r={3.5} />
          <PlaneText at={[x, s.hi]} anchor="end" offset={[-8, -4]} className="fill-ink text-[12px]">θ = {fmt(s.hi, 2)}</PlaneText>
          <PlaneText at={[x, s.lo]} anchor="end" offset={[-8, 12]} className="fill-ink text-[12px]">θ = {fmt(s.lo, 2)}</PlaneText>
          <SeriesDot at={[x, s.mid]} series="lib-c1" r={4.5} />
          <PlaneText at={[x, s.mid]} anchor="start" offset={[9, -6]} className="fill-ink text-[12px]">midpoint {fmt(s.mid, 3)}</PlaneText>
          <SeriesDot at={[x, linX]} series="lib-c2" r={4.5} ring />
          <PlaneText at={[x, linX]} anchor="start" offset={[9, 14]} className="fill-ink text-[12px]">linear {fmt(linX, 3)}</PlaneText>
        </g>
      ) : null}
    </Plane>
  )
}

function F112Fig() {
  const L = 8
  const a = 1
  const lmsMse = useMemo(() => sampleFn((x) => sliceAt(x, L, a).mse, -1, 9, 200, [1, 7]), [])
  const linMse = useMemo(() => sampleFn((x) => linearMse(x, L, a), -1, 9, 200, [1, 7]), [])
  return (
    <Fig2
      id="f11-2"
      number="11.3"
      title="A uniform unknown seen through uniform noise: the joint support, the LMS curve, the linear LMS line and the conditional mean squared error."
      note="Left: the shaded band holds all possible (x, θ) pairs; the posterior for a reading x is uniform on the vertical slice, so the LMS estimate (solid) is the slice midpoint. The dashed straight line is the best linear estimator. Right: the conditional mean squared error of each estimator against the reading; averaged over readings they are 7/24 and 16/51."
    >
      <PanelGrid>
        <Panel title="possible pairs and the two estimators">
          <LmsPlane L={L} a={a} x={0.5} showSlice label="Parallelogram of possible reading and unknown pairs for theta uniform on 0 to 8 and noise uniform on minus 1 to 1, with the piecewise-linear LMS curve through (−1, 0), (1, 1), (7, 7), (9, 8), the dashed linear LMS line that leaves the band at both ends, and the slice at x equal 0.5 from 0 to 1.5 with midpoint 0.75 and linear estimate 0.706" />
        </Panel>
        <Panel title="conditional mean squared error">
          <Plane x={[-1, 9]} y={[0, 0.55]} equal={false} aspect={0.95} maxHeight={420} tickStep={[1, 0.1]} axisLabels={['x (observation)', 'conditional mean squared error']} label="Conditional mean squared error of the LMS estimate, which is (x+1) squared over 12 near the left end, one third in the middle and symmetric at the right, and of the linear estimate, which is never lower; thin horizontal lines mark the overall errors 7/24 and 16/51">
            <SeriesLine p={[-1, overallLms(L, a)]} d={[1, 0]} series="lib-c1" width={1} />
            <SeriesLine p={[-1, overallLinear(L, a)]} d={[1, 0]} series="lib-c2" width={1} dashed />
            <Curve pts={lmsMse} series="lib-c1" width={3} />
            <Curve pts={linMse} series="lib-c2" width={2.25} dash="7 5" />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">LMS: slice midpoint (thick); conditional MSE (x + 1)²/12, 1/3, (9 − x)²/12</LegendItem>
        <LegendItem series="lib-c2">linear LMS: 4 + (16/17)(x − 4) (dashed)</LegendItem>
        <LegendItem series="lib-c3">example slice at x = 0.5: θ from 0 to 1.5</LegendItem>
        <li>thin lines, right panel: E[var(Θ|X)] = 7/24 = 0.2917 (solid, LMS) and linear: 16/51 = 0.3137 (dashed)</li>
      </LegendList>
      <Hint>The LMS curve has sharp corners at x = 1 and x = 7, where the slice starts to be cut off by the prior range.</Hint>
    </Fig2>
  )
}

/* ───────────────────────── i11-2 ───────────────────────── */

function I112() {
  const [L, setL] = useState(I112_DEFAULT.L)
  const [a, setA] = useState(I112_DEFAULT.a)
  const [x, setX] = useState(I112_DEFAULT.x)
  const [moved, setMoved] = useState(false)
  const valid = modelValid(L, a)
  const [snap, setSnap] = useState({ L: I112_DEFAULT.L, a: I112_DEFAULT.a, x: I112_DEFAULT.x })
  if (valid && (snap.L !== L || snap.a !== a || snap.x !== x)) setSnap({ L, a, x })
  const view = valid ? { L, a, x } : snap
  const s = sliceAt(view.x, view.L, view.a)
  const lin = linearEstimate(view.x, view.L, view.a)
  const linOut = lin < -1e-9 || lin > view.L + 1e-9
  const pinned = Math.abs(view.x + view.a) < 1e-9 || Math.abs(view.x - (view.L + view.a)) < 1e-9
  const priorVar = priorVariance(view.L)
  const oL = overallLms(view.L, view.a)
  const oN = overallLinear(view.L, view.a)
  const setLClamped = (v: number) => {
    setL(v)
    const c = clampReading(x, v, a)
    if (c.moved) {
      setX(c.x)
      setMoved(true)
    }
  }
  const setAClamped = (v: number) => {
    setA(v)
    const c = clampReading(x, L, v)
    if (c.moved) {
      setX(c.x)
      setMoved(true)
    }
  }
  const reset = () => {
    setL(I112_DEFAULT.L)
    setA(I112_DEFAULT.a)
    setX(I112_DEFAULT.x)
    setMoved(false)
  }
  const bars: { label: string; value: number; colour: string }[] = [
    { label: 'prior variance', value: priorVar, colour: 'var(--color-ink-muted)' },
    { label: 'linear LMS MSE', value: oN, colour: 'var(--lib-c2)' },
    { label: 'LMS MSE', value: oL, colour: 'var(--lib-c1)' },
  ]
  const vals: [string, string][] = [
    ['posterior interval', `[${f3(s.lo)}, ${f3(s.hi)}]`],
    ['LMS estimate', f4(s.mid)],
    ['conditional MSE (LMS)', f4(s.mse)],
    ['linear LMS estimate', f4(lin)],
    ['conditional MSE (linear)', f4(linearMse(view.x, view.L, view.a))],
    ['overall MSE, LMS', f4(oL)],
    ['overall MSE, linear', f4(oN)],
    ['prior variance', f4(priorVar)],
  ]
  return (
    <Fig2
      id="i11-2"
      number="11.4"
      kind="Interactive"
      title="Explore LMS versus linear LMS for a uniform unknown observed through uniform noise."
      note="The band contains all possible (reading, unknown) pairs. Drag x to see the posterior slice, its midpoint (LMS) and the linear estimate; change L and a to see how the two overall errors compare with each other and with the prior variance."
    >
      <ControlGrid>
        <SliderField label="L (prior range length)" value={L} min={2} max={12} step={0.5} onChange={setLClamped} format={(v) => v.toFixed(1)} />
        <SliderField label="a (noise half-width)" value={a} min={0.1} max={3} step={0.1} onChange={setAClamped} format={(v) => v.toFixed(1)} />
        <SliderField
          label="x (observation)"
          value={Math.min(Math.max(x, -a), L + a)}
          min={-a}
          max={L + a}
          step={0.05}
          onChange={(v) => {
            setX(v)
            setMoved(false)
          }}
          format={(v) => v.toFixed(2)}
        />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      {!valid ? <Status>noise wider than half the prior range: this explorer assumes 2a ≤ L; reduce a or increase L</Status> : null}
      {moved ? <Status>x moved to the edge of the possible readings</Status> : null}
      <div className="mt-4">
        <Split
          side={
            <div>
              <p className="label-mono mb-2 text-ink-muted">overall errors</p>
              <div role="img" aria-label={`Bar chart: prior variance ${f4(priorVar)}, linear LMS overall error ${f4(oN)}, LMS overall error ${f4(oL)}`} className="space-y-3">
                {bars.map((b) => (
                  <div key={b.label}>
                    <p className="text-xs text-ink-muted">{b.label}</p>
                    <div className="h-4 w-full rounded-[2px] bg-ink-muted/10">
                      <div className="h-4 rounded-[2px]" style={{ width: `${Math.max(0, Math.min(100, (b.value / priorVar) * 100))}%`, background: b.colour }} />
                    </div>
                    <p className="font-mono text-xs text-ink">{f4(b.value)}</p>
                  </div>
                ))}
              </div>
            </div>
          }
        >
          <LmsPlane L={view.L} a={view.a} x={view.x} showSlice label={`Parallelogram of possible reading and unknown pairs for L equal ${fmt(view.L, 1)} and a equal ${fmt(view.a, 1)}, the LMS curve, the dashed linear line, and the slice at x equal ${fmt(view.x, 2)} from ${fmt(s.lo, 3)} to ${fmt(s.hi, 3)} with LMS estimate ${fmt(s.mid, 3)} and linear estimate ${fmt(lin, 3)}`} />
        </Split>
      </div>
      <Legend
        items={[
          { swatch: boxSwatch('bg-ink-muted/30'), label: 'possible (x, θ) pairs' },
          { swatch: lineSwatch(STROKE[0]), label: 'LMS (slice midpoint)' },
          { swatch: lineSwatch(STROKE[1], '5 4'), label: 'linear LMS' },
          { swatch: lineSwatch(STROKE[2]), label: 'current slice' },
        ]}
      />
      <dl aria-live="polite" className="@container mt-4 grid grid-cols-1 gap-x-8 gap-y-2 text-sm @min-[30rem]:grid-cols-2">
        {vals.map(([k, v]) => (
          <div key={k} className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-line py-1">
            <dt className="text-ink-muted">{k}</dt>
            <dd className={`font-mono ${k === 'linear LMS estimate' && linOut ? 'font-semibold text-accent' : 'text-ink'}`}>{v}</dd>
          </div>
        ))}
      </dl>
      {linOut ? <Status>linear LMS estimate {f4(lin)} is outside the possible range [0, {fmt(view.L, 1)}]</Status> : null}
      {pinned ? <Status>this reading pins Θ down exactly (conditional MSE of the LMS estimate = 0.0000)</Status> : null}
    </Fig2>
  )
}

/* ───────────────────────── f11-3 ───────────────────────── */

function F113Fig() {
  const { prior, t1, t2 } = F113
  const post = combineNormals([prior, t1, t2])
  const mid = combineNormals([prior, t1])
  const curve = (m: number, sd: number) => sampleFn((x) => normalDensity(x, m, sd), 12, 28, 240)
  const items: { series: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'; label: string }[] = [
    { series: 'lib-c1', label: `prior N(20, 2²): mean 20, sd 2, weight 0.25` },
    { series: 'lib-c2', label: 'thermometer 1 likelihood N(23, 1²): mean 23, sd 1, weight 1.00' },
    { series: 'lib-c3', label: 'thermometer 2 likelihood N(18, 2²): mean 18, sd 2, weight 0.25' },
    { series: 'lib-c4', label: `posterior N(${f3(post.mean)}, 2/3): mean 21.667, sd ${f4(post.sd)}, total weight ${post.totalWeight}` },
  ]
  return (
    <Fig2
      id="f11-3"
      number="11.5"
      title="Combining a prior with two thermometers: the posterior is narrower than every ingredient and centred at their precision-weighted average."
      note="The prior (mean 20, sd 2) and the two readings (23 with sd 1, 18 with sd 2) combine with weights 0.25, 1 and 0.25 into the posterior centred at 21.67 with variance 1/1.5 = 2/3. The poorer thermometer still narrows the posterior."
    >
      <Plane x={[12, 28]} y={[0, 0.52]} equal={false} aspect={0.55} maxHeight={420} tickStep={[2, 0.1]} axisLabels={['temperature', 'density']} label="Normal densities for the prior with mean 20, thermometer 1 with mean 23, thermometer 2 with mean 18 and the narrower posterior centred at 21.67 with standard deviation 0.82, plus a faint curve for the posterior from the prior and thermometer 1 alone centred at 22.4">
        <Curve pts={curve(mid.mean, mid.sd)} series="muted" width={1.5} dash="2 3" opacity={0.9} />
        <Curve pts={curve(prior.mean, prior.sd)} series="lib-c1" width={2} dash="7 5" />
        <Curve pts={curve(t1.mean, t1.sd)} series="lib-c2" width={2.25} />
        <Curve pts={curve(t2.mean, t2.sd)} series="lib-c3" width={2.25} />
        <Curve pts={curve(post.mean, post.sd)} series="lib-c4" width={3.75} />
        <SeriesLine p={[post.mean, 0]} d={[0, 1]} muted width={1.5} dashed />
        <PlaneText at={[post.mean, 0.52]} anchor="start" offset={[6, 14]} className="fill-ink text-[12px]">estimate 21.67, MSE 2/3</PlaneText>
        {[
          [18, 'x₂'],
          [20, 'μ'],
          [23, 'x₁'],
        ].map(([v, l]) => (
          <g key={String(l)}>
            <Segment a={[v as number, 0]} b={[v as number, 0.012]} className="stroke-ink" width={2} />
            <PlaneText at={[v as number, 0.012]} anchor="middle" offset={[0, -6]} className="fill-ink text-[12px]">{l}</PlaneText>
          </g>
        ))}
      </Plane>
      <LegendList>
        {items.map((it) => (
          <LegendItem key={it.series} series={it.series}>
            {it.label}
          </LegendItem>
        ))}
        <li>faint dotted grey: posterior from the prior and thermometer 1 only, N(22.4, 0.8), peak 0.4460</li>
      </LegendList>
    </Fig2>
  )
}

/* ───────────────────────── f11-4 ───────────────────────── */

function F114Fig() {
  const lms = useMemo(() => sampleFn(lmsEstimate, 0.005, 0.995, 240), [])
  const lin = useMemo(() => sampleFn(linearRomeo, 0, 1, 20), [])
  const mseMap = useMemo(() => sampleFn((x) => romeoMse(mapEstimate(x), x), 0.02, 0.995, 240), [])
  const mseLms = useMemo(() => sampleFn((x) => romeoMse(lmsEstimate(x), x), 0.02, 0.995, 240), [])
  const mseLin = useMemo(() => sampleFn((x) => romeoMse(linearRomeo(x), x), 0.02, 0.995, 240), [])
  const over = useMemo(() => linearOvershootStart(), [])
  const x0 = 0.4
  return (
    <Fig2
      id="f11-4"
      number="11.6"
      title="Romeo and Juliet: MAP, LMS and linear LMS estimates of the lateness bound, and their conditional mean squared errors."
      note="Left: the three estimators as functions of the observed lateness x. Right: their conditional mean squared errors. LMS (thick) is lowest everywhere; the linear line nearly matches it until it crosses θ = 1, the largest value the prior allows."
    >
      <PanelGrid>
        <Panel title="estimates of θ">
          <Plane x={[-0.03, 1.03]} y={[0, 1.2]} equal={false} aspect={0.95} maxHeight={420} tickStep={[0.1, 0.2]} axisLabels={['x (observed lateness, hours)', 'estimate of θ']} label="Three estimates of the lateness bound theta against the observed lateness x: MAP equals x, the LMS estimate (1 − x)/|ln x| rises from 0 to 1, and the linear LMS line from 0.2857 to 1.1429 crosses the largest possible theta of 1 near x equal 0.93">
            <SeriesLine p={[0, 1]} d={[1, 0]} muted width={1.25} dashed />
            <PlaneText at={[0.02, 1]} anchor="start" offset={[0, -6]} className="fill-ink-muted text-[12px]">largest possible θ</PlaneText>
            <Curve pts={[[0, 0], [1, 1]]} series="lib-c1" width={2} />
            <Curve pts={lms} series="lib-c2" width={3.5} />
            <Curve pts={lin} series="lib-c3" width={2.25} dash="7 5" />
            <Ring at={[0, 0]} series="lib-c2" r={5} width={2} />
            <Ring at={[1, 1]} series="lib-c2" r={5} width={2} />
            <SeriesDot at={[x0, mapEstimate(x0)]} series="lib-c1" r={4} />
            <PlaneText at={[x0, mapEstimate(x0)]} anchor="start" offset={[8, 16]} className="fill-ink text-[12px]">{f4(mapEstimate(x0))}</PlaneText>
            <SeriesDot at={[x0, lmsEstimate(x0)]} series="lib-c2" r={4} />
            <PlaneText at={[x0, lmsEstimate(x0)]} anchor="end" offset={[-8, -8]} className="fill-ink text-[12px]">{f4(lmsEstimate(x0))}</PlaneText>
            <SeriesDot at={[x0, linearRomeo(x0)]} series="lib-c3" r={4} />
            <PlaneText at={[x0, linearRomeo(x0)]} anchor="start" offset={[8, -2]} className="fill-ink text-[12px]">{f4(linearRomeo(x0))}</PlaneText>
          </Plane>
        </Panel>
        <Panel title="conditional mean squared error">
          <Plane x={[0.02, 1.03]} y={[0, 0.16]} equal={false} aspect={0.95} maxHeight={420} tickStep={[0.1, 0.02]} axisLabels={['x (observed lateness, hours)', 'conditional mean squared error']} label="Conditional mean squared error of the three estimators against x: MAP is highest, LMS lowest, and the linear estimate is close to LMS until x is near 1 where it stays at about 0.02 while the others fall to 0; the region where linear is worse than MAP is shaded">
            <VBand lo={over} hi={1.03} series="lib-c3" opacity={0.14} />
            <PlaneText at={[over, 0.15]} anchor="end" offset={[-5, 0]} className="fill-ink text-[12px]">linear overshoots</PlaneText>
            <Curve pts={mseMap} series="lib-c1" width={2} />
            <Curve pts={mseLms} series="lib-c2" width={3.5} />
            <Curve pts={mseLin} series="lib-c3" width={2.25} dash="7 5" />
            <Ring at={[1, 0]} series="lib-c2" r={5} width={2} />
            <Ring at={[1, F114_LINEAR_AT_ONE]} series="lib-c3" r={5} width={2} />
            <SeriesDot at={[x0, romeoMse(mapEstimate(x0), x0)]} series="lib-c1" r={4} />
            <PlaneText at={[x0, romeoMse(mapEstimate(x0), x0)]} anchor="start" offset={[8, -6]} className="fill-ink text-[12px]">{f4(romeoMse(mapEstimate(x0), x0))}</PlaneText>
            <SeriesDot at={[x0, romeoMse(lmsEstimate(x0), x0)]} series="lib-c2" r={4} />
            <PlaneText at={[x0, romeoMse(lmsEstimate(x0), x0)]} anchor="start" offset={[8, 16]} className="fill-ink text-[12px]">{f4(romeoMse(lmsEstimate(x0), x0))}</PlaneText>
            <SeriesDot at={[x0, romeoMse(linearRomeo(x0), x0)]} series="lib-c3" r={4} />
            <PlaneText at={[x0, romeoMse(linearRomeo(x0), x0)]} anchor="end" offset={[-8, -8]} className="fill-ink text-[12px]">{f4(romeoMse(linearRomeo(x0), x0))}</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">MAP: θ = x; overall MSE 1/9 = {f4(F114_OVERALL.map)}</LegendItem>
        <LegendItem series="lib-c2">LMS: (1 − x)/|ln x| (thick); overall MSE 1/3 − ln(4/3) = {f4(F114_OVERALL.lms)}</LegendItem>
        <LegendItem series="lib-c3">linear LMS: (6/7) x + 2/7 (dashed); overall MSE 1/21 = {f4(F114_OVERALL.linear)}</LegendItem>
        <li>open circles: limiting values at the ends of the plotted range (the formulas are 0/0-like at x = 1); the linear error tends to {f4(F114_LINEAR_AT_ONE)}, not 0. Marked points are at x = 0.4.</li>
      </LegendList>
    </Fig2>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch11Visual({ id }: { id: string }) {
  switch (id) {
    case 'f11-1':
      return <F111Fig />
    case 'i11-1':
      return <I111 />
    case 'f11-2':
      return <F112Fig />
    case 'i11-2':
      return <I112 />
    case 'f11-3':
      return <F113Fig />
    case 'f11-4':
      return <F114Fig />
    default:
      return null
  }
}
