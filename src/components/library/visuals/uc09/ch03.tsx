import { useId, useMemo, useRef, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, StrictSliderField } from '@/components/library/viz-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { Area, BandRect, BarLayer, Curve, Fig, HaloText, Hint, Panel, PanelGrid, STROKE, Seg, SelectField, Status, ChoiceRow, VLine, boxSw, fx, sample, seriesColour, thousands, tidy, usd } from './shared'
import {
  EVENT_LABEL,
  F31,
  F33,
  F34,
  F35,
  I31_DEFAULT,
  I32_DEFAULT,
  I32_NS,
  QUARTILE_Z,
  centralArea,
  densityHistogram,
  drawNormal,
  f33B,
  fmtNormalProb,
  fractionBelow,
  gaussCdf,
  gaussPdf,
  i31,
  i32Normal,
  i32Uniform,
  normCdf,
  normInv,
  normPdf,
  uniformPdf,
  type EventType,
  type I31Result,
  type Model,
} from './math-ch03'

const f4 = (v: number) => v.toFixed(4)

/** Polygon under f between a and b (closed down to the axis). */
const under = (f: (x: number) => number, a: number, b: number, n = 120): [number, number][] => [[a, 0], ...sample(f, a, b, n), [b, 0]]

/** An L-shaped guide: from `from` across to `corner`, then down to `to`, with an arrowhead at `to`. */
function Guide({ c, from, corner, to, series = 'lib-c2', width = 1.75 }: { c: ChartCtx; from: [number, number]; corner: [number, number]; to: [number, number]; series?: 'lib-c1' | 'lib-c2' | 'lib-c3'; width?: number }) {
  const [x1, y1] = [c.sx(from[0]), c.sy(from[1])]
  const [x2, y2] = [c.sx(corner[0]), c.sy(corner[1])]
  const [x3, y3] = [c.sx(to[0]), c.sy(to[1])]
  const col = seriesColour(series)
  return (
    <g>
      <path d={`M${x1},${y1} L${x2},${y2} L${x3},${y3 - 4}`} className="fill-none" style={{ stroke: col }} strokeWidth={width} strokeLinejoin="round" />
      <path d={`M${x3 - 5},${y3 - 9} L${x3},${y3} L${x3 + 5},${y3 - 9} Z`} style={{ fill: col }} />
    </g>
  )
}

const xTicksThin = (ticks: number[]) => (w: number) => (w < 420 ? ticks.filter((_, i) => i % 2 === 0) : ticks)

/* ───────────────────────── f3-1 ───────────────────────── */

function F31Fig() {
  const { slice, outside } = F31
  const ticks = [300, 350, 400, 450, 500, 550, 600, 650, 700]
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="The yogurt density is a flat rectangle, and a probability is a slice of its area."
      note="The horizontal axis is the quantity sold in ounces and the height is probability per ounce. The shaded slice is a quarter of the rectangle, so its probability is 1/4; the band below 400 has no area at all."
    >
      <ChartPlot
        x={[300, 700]}
        y={[0, 0.007]}
        xTicks={xTicksThin(ticks)}
        yTicks={[0, 0.005]}
        yFormat={(v) => v.toFixed(3)}
        xLabel="quantity sold (ounces)"
        yLabel="density (per ounce)"
        height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.5)))}
        label="Uniform density on 400 to 600 ounces with height 0.005. The slice from 450 to 500 is shaded and has probability 50 times 0.005 equals 0.25. The band from 300 to 350 lies outside the support and has area 0."
      >
        {(c) => (
          <g>
            <BandRect c={c} x={[400, 600]} y={[0, 0.005]} series="lib-c1" opacity={0.14} />
            <BandRect c={c} x={slice} y={[0, 0.005]} series="lib-c1" opacity={0.8} />
            <Seg c={c} a={[slice[0], 0]} b={[slice[0], 0.0057]} dash="5 4" width={1.25} />
            <Seg c={c} a={[slice[1], 0]} b={[slice[1], 0.0057]} dash="5 4" width={1.25} />
            <Curve c={c} pts={[[300, 0], [400, 0]]} series="lib-c1" width={2.5} />
            <Curve c={c} pts={[[400, 0.005], [600, 0.005]]} series="lib-c1" width={2.5} />
            <Curve c={c} pts={[[600, 0], [700, 0]]} series="lib-c1" width={2.5} />
            <Seg c={c} a={[400, 0]} b={[400, 0.005]} series="lib-c1" dash="3 3" width={1.25} />
            <Seg c={c} a={[600, 0]} b={[600, 0.005]} series="lib-c1" dash="3 3" width={1.25} />
            {[400, 600].map((x) => (
              <g key={x}>
                <circle cx={c.sx(x)} cy={c.sy(0.005)} r={4.5} style={{ fill: seriesColour('lib-c1'), stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
                <circle cx={c.sx(x)} cy={c.sy(0)} r={4.5} style={{ fill: 'var(--color-paper)', stroke: seriesColour('lib-c1') }} strokeWidth={2} />
              </g>
            ))}
            <rect x={c.sx(outside[0])} y={c.box.b - 9} width={c.sx(outside[1]) - c.sx(outside[0])} height={9} style={{ fill: 'none', stroke: seriesColour('lib-c2') }} strokeWidth={2} strokeDasharray="4 3" />
            <HaloText x={c.sx(302)} y={c.sy(0.0017)} series="lib-c2" size={12}>
              P = 0
            </HaloText>
            <HaloText x={c.sx(302)} y={c.sy(0.0017) + 14} series="lib-c2" size={12}>
              (outside the support)
            </HaloText>
            <HaloText x={c.sx(475)} y={c.sy(0.0061)} anchor="middle" size={12} bold>
              P = 50 × 0.005 = 0.25
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: boxSw(0, true), label: 'density 0.005 on 400 to 600' },
          { swatch: boxSw(0), label: 'slice 450 to 500' },
          { swatch: <span className="block h-3 w-5 rounded-[2px] border-2 border-dashed" style={{ borderColor: 'var(--lib-c2)' }} />, label: 'band 300 to 350: no area' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

function F32Fig() {
  const hatchId = useId().replace(/:/g, '')
  const phi = (z: number) => normPdf(z)
  const bands = [
    { lo: 2, hi: 3, op: 0.22 },
    { lo: 1, hi: 2, op: 0.4 },
    { lo: 0, hi: 1, op: 0.7 },
  ]
  const label = (z: number) => `${(centralArea(z) * 100).toFixed(2)}%`
  return (
    <Fig
      id="f3-2"
      number="3.2"
      title="The standard Normal curve and how much probability sits within one, two and three standard deviations."
      note="The axis is z, the number of standard deviations from the mean; the height is the density. The areas depend only on z, not on the original units."
    >
      <ChartPlot
        x={[-4, 4]}
        y={[0, 0.45]}
        xTicks={[-4, -3, -2, -1, 0, 1, 2, 3, 4]}
        yTicks={[0, 0.1, 0.2, 0.3, 0.4]}
        yFormat={(v) => v.toFixed(1)}
        xLabel="z (standard deviations from the mean)"
        yLabel="density"
        padBottom={50}
        height={(w) => Math.round(Math.min(430, Math.max(330, w * 0.62)))}
        label="Standard Normal curve with shaded bands: within one standard deviation 68.27 percent, within two 95.45 percent, within three 99.73 percent. The two tails beyond plus and minus 2 are hatched, each 0.0228 and together 0.0455. Dotted lines mark the quartiles at z equal to plus and minus 0.6745."
      >
        {(c) => (
          <g>
            <defs>
              <pattern id={hatchId} width={6} height={6} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <line x1={0} y1={0} x2={0} y2={6} style={{ stroke: seriesColour('lib-c2') }} strokeWidth={2.2} />
              </pattern>
            </defs>
            {bands.map((b) => (
              <g key={b.lo}>
                <Area c={c} pts={under(phi, b.lo, b.hi)} series="lib-c1" opacity={b.op} />
                <Area c={c} pts={under(phi, -b.hi, -b.lo)} series="lib-c1" opacity={b.op} />
              </g>
            ))}
            {[
              [2, 4],
              [-4, -2],
            ].map(([a, b]) => (
              <path key={a} d={under(phi, a, b, 80).map(([x, y], i) => `${i ? 'L' : 'M'}${c.sx(x)},${c.sy(y)}`).join('') + 'Z'} style={{ fill: `url(#${hatchId})` }} />
            ))}
            <Curve c={c} pts={sample(phi, -4, 4, 240)} series="lib-c1" width={2.5} />
            <VLine c={c} x={QUARTILE_Z} dash="2 4" width={1.5} />
            <VLine c={c} x={-QUARTILE_Z} dash="2 4" width={1.5} />
            <HaloText x={c.sx(3.95)} y={c.sy(0.2)} anchor="end" series="lib-c2" size={12}>
              each 0.0228,
            </HaloText>
            <HaloText x={c.sx(3.95)} y={c.sy(0.2) + 14} anchor="end" series="lib-c2" size={12}>
              total 0.0455
            </HaloText>
            {[1, 2, 3].map((z, i) => {
              const y = c.box.b + 26 + i * 15
              return (
                <g key={z}>
                  <path d={`M${c.sx(-z)},${y - 4} V${y} H${c.sx(z)} V${y - 4}`} className="fill-none stroke-ink-muted" strokeWidth={1.25} />
                  <HaloText x={c.sx(0)} y={y + 4} anchor="middle" size={11} bold>
                    {label(z)}
                  </HaloText>
                </g>
              )
            })}
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: boxSw(0), label: '|z| < 1: 0.6827' },
          { swatch: <span className="block h-3 w-5 rounded-[2px] bg-[var(--lib-c1)] opacity-40" />, label: '1 ≤ |z| < 2: 0.2718' },
          { swatch: boxSw(0, true), label: '2 ≤ |z| < 3: 0.0428' },
          { swatch: <span className="block h-3 w-5 rounded-[2px] border" style={{ borderColor: 'var(--lib-c2)', background: 'repeating-linear-gradient(45deg, var(--lib-c2) 0 2px, transparent 2px 6px)' }} />, label: 'two-sigma tails (|z| ≥ 2)' },
          { swatch: lineSwatch('stroke-ink-muted', '2 4'), label: 'z = ±0.6745 (quartiles, central area 0.5)' },
        ]}
      />
      <Hint>The part beyond |z| = 3 holds 0.0027 and is left unshaded.</Hint>
    </Fig>
  )
}

/* ───────────────────────── f3-3 ───────────────────────── */

function F33Fig() {
  const { mu, sigma } = F33
  const f = (x: number) => gaussPdf(x, mu, sigma)
  const b = f33B()
  const ticks = [-15000, -10000, -5000, 0, 5000, 10000, 15000, 20000, 25000, 30000, 35000]
  return (
    <Fig
      id="f3-3"
      number="3.3"
      title="Two events on the e-store revenue curve: losing money, and beating $9,500."
      note="The horizontal axis is net revenue in dollars. The red sliver on the left is the probability of a loss day under the model; the light region on the right is the probability of exceeding 9,500. Same curve in both cases, different areas."
    >
      <ChartPlot
        x={[-15000, 35000]}
        y={[0, 0.00007]}
        xTicks={xTicksThin(ticks)}
        xFormat={(v) => v.toLocaleString('en-US').replace('-', '−')}
        yTicks={[0, 0.00002, 0.00004, 0.00006]}
        yFormat={(v) => String(Math.round(v * 1e5))}
        xLabel="net revenue ($)"
        yLabel="density (×10⁻⁵ per dollar)"
        height={(w) => Math.round(Math.min(360, Math.max(280, w * 0.55)))}
        label="Normal curve for revenue with mean 10,000 and standard deviation 6,500. The region below 0 is shaded and has probability 0.062; the region above 9,500 has probability 0.531. A dashed line at 8,353 marks the value beaten on 60 percent of days."
      >
        {(c) => (
          <g>
            <Area c={c} pts={under(f, 9500, 35000, 200)} series="lib-c1" opacity={0.2} />
            <Area c={c} pts={under(f, -15000, 0, 100)} series="lib-c2" opacity={0.6} />
            <Curve c={c} pts={sample(f, -15000, 35000, 300)} series="lib-c1" width={2.5} />
            <VLine c={c} x={0} dash="2 4" />
            <VLine c={c} x={9500} dash="2 4" />
            <VLine c={c} x={mu} width={2} muted={false} />
            <VLine c={c} x={b} series="lib-c3" dash="6 4" width={1.75} />
            <HaloText x={c.sx(mu) + 6} y={c.sy(0.000066)} size={12} bold>
              mean 10,000
            </HaloText>
            <HaloText x={c.sx(-14500)} y={c.sy(0.000042)} series="lib-c2" size={12}>
              P(X &lt; 0) = 0.062
            </HaloText>
            <HaloText x={c.sx(34500)} y={c.sy(0.000012)} anchor="end" series="lib-c1" size={12}>
              P(X &gt; 9500) = 0.531
            </HaloText>
            <HaloText x={c.sx(b) - 6} y={c.sy(0.000058)} anchor="end" series="lib-c3" size={12}>
              b = 8,353:
            </HaloText>
            <HaloText x={c.sx(b) - 6} y={c.sy(0.000058) + 14} anchor="end" series="lib-c3" size={12}>
              beaten 60% of days
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend
        items={[
          { swatch: boxSw(1), label: 'loss days: P(X < 0) = 0.062' },
          { swatch: boxSw(0, true), label: 'exceeds 9,500: P(X > 9500) = 0.531' },
          { swatch: lineSwatch('stroke-ink-muted', '2 4'), label: 'x = 0 and x = 9,500' },
          { swatch: lineSwatch(STROKE[2], '6 4'), label: `b = ${thousands(b)}: P(X > b) = 0.60` },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── inputs for i3-1 ───────────────────────── */

/** A plain real-number field: commit on blur or Enter, unparseable text reverts with a worded message. */
function NumberField({ label, value, onChange }: { label: string; value: number; onChange: (v: number) => void }) {
  const id = useId()
  const [draft, setDraft] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const commit = (raw: string) => {
    const v = Number(raw.replace(/[,\s$]/g, '').replace('−', '-'))
    if (raw.trim() === '' || !Number.isFinite(v)) setError(`${label} must be a number`)
    else {
      setError(null)
      onChange(v)
    }
    setDraft(null)
  }
  return (
    <div className="grid min-w-0 content-start gap-2">
      <label htmlFor={id} className="text-sm leading-snug text-ink">
        {label}
      </label>
      <input
        id={id}
        type="text"
        inputMode="decimal"
        value={draft ?? String(value)}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={(e) => commit(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit((e.target as HTMLInputElement).value)
          if (e.key === 'Escape') {
            setDraft(null)
            setError(null)
          }
        }}
        aria-invalid={error ? true : undefined}
        className="w-32 max-w-full rounded-sm border border-line-strong bg-paper px-2 py-1.5 font-mono text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
      />
      <p role="status" aria-live="polite" className={`text-xs text-accent ${error ? '' : 'sr-only'}`}>
        {error ?? ''}
      </p>
    </div>
  )
}

const pct = (v: number) => (v < 0.00005 ? '< 0.01%' : `${(v * 100).toFixed(2)}%`)

/* ───────────────────────── i3-1 ───────────────────────── */

function I31Fig() {
  const [model, setModel] = useState<Model>(I31_DEFAULT.model)
  const [event, setEvent] = useState<EventType>(I31_DEFAULT.event)
  const [mu, setMu] = useState(I31_DEFAULT.mu)
  const [sigma, setSigma] = useState(I31_DEFAULT.sigma)
  const [c, setC] = useState(I31_DEFAULT.c)
  const [d, setD] = useState(I31_DEFAULT.d)
  const [uc, setUc] = useState(450)
  const [ud, setUd] = useState(500)
  const [k, setK] = useState(I31_DEFAULT.k)
  const [p, setP] = useState(I31_DEFAULT.p)
  const [ua, setUa] = useState(I31_DEFAULT.ua)
  const [ub, setUb] = useState(I31_DEFAULT.ub)
  const normal = model === 'normal'

  // Slider axis: mu ± 4 sigma (Normal) or the support padded by half its width (uniform)
  const uValid = ub > ua
  const uPad = uValid ? (ub - ua) * 0.5 : 100
  const cLo = normal ? mu - 4 * sigma : ua - uPad
  const cHi = normal ? mu + 4 * sigma : (uValid ? ub : ua + 200) + uPad
  const step = normal ? 100 : Math.max(0.01, 10 ** Math.floor(Math.log10(Math.max(1e-9, cHi - cLo) / 100)))
  const snap = (v: number) => Math.round(v / step) * step
  const sLo = snap(cLo)
  const sHi = snap(cHi)
  const cVal = Math.min(sHi, Math.max(sLo, normal ? c : uc))
  const dVal = Math.min(sHi, Math.max(sLo, normal ? d : ud))
  const setCx = normal ? setC : setUc
  const setDx = normal ? setD : setUd

  const live = i31({ model, event, mu, sigma, c: cVal, d: dVal, k, p, ua, ub })
  // The plot always shows the last valid parameters (an invalid entry keeps the previous plot and shows its message).
  const snapshot = useRef<{ res: I31Result; normal: boolean; mu: number; sigma: number; ua: number; ub: number; event: EventType; k: number; lo: number; hi: number } | null>(null)
  if (!live.invalid) snapshot.current = { res: live, normal, mu, sigma, ua, ub, event, k, lo: cLo, hi: cHi }
  const V = snapshot.current ?? { res: live, normal, mu, sigma, ua, ub, event, k, lo: cLo, hi: cHi }
  const r = V.res
  const shown = r
  const ok = !r.invalid
  const lo = V.lo
  const hi = V.hi
  const reset = () => {
    setModel(I31_DEFAULT.model)
    setEvent(I31_DEFAULT.event)
    setMu(I31_DEFAULT.mu)
    setSigma(I31_DEFAULT.sigma)
    setC(I31_DEFAULT.c)
    setD(I31_DEFAULT.d)
    setUc(450)
    setUd(500)
    setK(I31_DEFAULT.k)
    setP(I31_DEFAULT.p)
    setUa(I31_DEFAULT.ua)
    setUb(I31_DEFAULT.ub)
  }

  const dens = (x: number) => (V.normal ? gaussPdf(x, V.mu, V.sigma) : uniformPdf(x, V.ua, V.ub))
  const peak = V.normal ? 1 / (Math.max(V.sigma, 1e-9) * Math.sqrt(2 * Math.PI)) : 1 / Math.max(V.ub - V.ua, 1e-9)
  const ymax = peak * 1.18
  const curve = useMemo<[number, number][]>(() => {
    if (!ok) return []
    if (V.normal) return sample((x) => gaussPdf(x, V.mu, V.sigma), lo, hi, 260)
    return [[lo, 0], [V.ua, 0], [V.ua, peak], [V.ub, peak], [V.ub, 0], [hi, 0]]
  }, [ok, V.normal, V.mu, V.sigma, V.ua, V.ub, lo, hi, peak])
  const regions = ok
    ? r.regions
        .map(([a, b]) => [Math.max(a, lo), Math.min(b, hi)] as [number, number])
        .filter(([a, b]) => b > a)
    : []
  const thresholds = !ok ? [] : V.event === 'between' ? [r.c, r.d] : V.event === 'tails' ? (V.normal ? [V.mu - V.k * V.sigma, V.mu + V.k * V.sigma] : []) : V.event === 'inverse' ? (r.inverse ? [r.inverse.x] : []) : [r.c]

  const zOf = (x: number) => (x - V.mu) / V.sigma

  return (
    <Fig
      id="i3-1"
      number="3.4"
      kind="Interactive"
      title="Probability and quantile explorer for a Normal (or uniform) model."
      note="Change the mean, spread and the event; the shaded area is the probability. In the inverse mode the same curve is read backwards, from a probability to a value."
    >
      <ChoiceRow<Model> label="Model" value={model} onChange={setModel} options={[{ value: 'normal', label: 'Normal N(μ, σ²)' }, { value: 'uniform', label: 'Uniform U(a, b)' }]} />
      <div className="mt-4 max-w-sm">
        <SelectField label="Event" value={event} onChange={(v) => setEvent(v as EventType)} options={(Object.keys(EVENT_LABEL) as EventType[]).map((e) => ({ value: e, label: EVENT_LABEL[e] }))} />
      </div>
      <div className="mt-4">
        {normal ? (
          <ControlGrid>
            <SliderField label="Mean μ" value={mu} min={-50000} max={50000} step={100} onChange={setMu} format={(v) => usd(v)} unit="$" />
            <StrictSliderField name="Standard deviation" message="Standard deviation must be positive" invalidMessage="Standard deviation must be positive" label="Standard deviation σ" value={sigma} min={100} max={20000} step={100} onChange={setSigma} format={(v) => usd(v)} unit="$" />
            {event === 'gt' || event === 'lt' || event === 'between' ? <SliderField label={event === 'between' ? 'Lower end c' : 'Threshold c'} value={cVal} min={sLo} max={sHi} step={step} onChange={setCx} format={(v) => usd(v)} unit="$" /> : null}
            {event === 'between' ? <SliderField label="Upper end d" value={dVal} min={sLo} max={sHi} step={step} onChange={setDx} format={(v) => usd(v)} unit="$" /> : null}
            {event === 'tails' ? <SliderField label="Number of standard deviations k" value={k} min={0.5} max={4} step={0.1} onChange={setK} format={(v) => v.toFixed(1)} /> : null}
            {event === 'inverse' ? <SliderField label="Probability p = P(X ≤ x)" value={p} min={0.01} max={0.99} step={0.01} onChange={setP} format={(v) => v.toFixed(2)} /> : null}
          </ControlGrid>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-4 @min-[30rem]:grid-cols-2">
              <NumberField label="Lower end a" value={ua} onChange={setUa} />
              <NumberField label="Upper end b" value={ub} onChange={setUb} />
            </div>
            <div className="mt-4">
              <ControlGrid>
                {event === 'gt' || event === 'lt' || event === 'between' ? <SliderField label={event === 'between' ? 'Lower end c' : 'Threshold c'} value={cVal} min={sLo} max={sHi} step={step} onChange={setCx} format={(v) => String(Number(v.toFixed(2)))} /> : null}
                {event === 'between' ? <SliderField label="Upper end d" value={dVal} min={sLo} max={sHi} step={step} onChange={setDx} format={(v) => String(Number(v.toFixed(2)))} /> : null}
                {event === 'tails' ? <SliderField label="Number of standard deviations k" value={k} min={0.5} max={4} step={0.1} onChange={setK} format={(v) => v.toFixed(1)} /> : null}
                {event === 'inverse' ? <SliderField label="Probability p = P(X ≤ x)" value={p} min={0.01} max={0.99} step={0.01} onChange={setP} format={(v) => v.toFixed(2)} /> : null}
              </ControlGrid>
            </div>
          </>
        )}
      </div>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      {live.invalid ? <Status>{live.message}</Status> : null}
      <div className="mt-4">
        <ChartPlot
          x={[lo, hi]}
          y={[0, ymax]}
          xTicks={xTicksThin(tidy(lo, hi, 6))}
          xFormat={(v) => (Math.abs(v) >= 1000 ? v.toLocaleString('en-US').replace('-', '−') : String(Number(v.toFixed(2))).replace('-', '−'))}
          yTicks={[0, peak]}
          yFormat={(v) => (v === 0 ? '0' : v.toPrecision(2))}
          xLabel={normal ? 'x (dollars)' : 'x'}
          yLabel="density"
          height={() => 290}
          label={`${normal ? `Normal density with mean ${thousands(mu)} and standard deviation ${thousands(sigma)}` : `Uniform density on ${ua} to ${ub}`}; the shaded area for the event ${EVENT_LABEL[event]} is ${ok && r.probability !== null ? f4(r.probability) : 'not available'}.`}
        >
          {(cc) => (
            <g>
              {regions.map(([a, b], i) => (
                <Area key={i} c={cc} pts={under(dens, a, b, 160)} series="lib-c2" opacity={0.5} />
              ))}
              <Curve c={cc} pts={curve} series="lib-c1" width={2.5} />
              {thresholds
                .filter((t) => t >= lo && t <= hi)
                .map((t, i) => (
                  <VLine key={i} c={cc} x={t} series="lib-c3" dash="6 4" width={1.75} />
                ))}
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend items={[{ swatch: lineSwatch(STROKE[0]), label: 'density' }, { swatch: boxSw(1, true), label: `shaded event ${EVENT_LABEL[event]}` }, { swatch: lineSwatch(STROKE[2], '6 4'), label: 'thresholds' }]} />
      {V.normal && ok ? (
        <div className="mt-4 max-w-md">
          <Panel title="Standard Normal inset: the same area in z-scores">
            <ChartPlot
              x={[-4, 4]}
              y={[0, 0.45]}
              xTicks={[-4, -2, 0, 2, 4]}
              yTicks={[0, 0.2, 0.4]}
              yFormat={(v) => v.toFixed(1)}
              xLabel="z"
              height={() => 190}
              label={`Standard Normal curve with the same event shaded in z-scores; probability ${r.probability !== null ? f4(r.probability) : 'not available'}.`}
            >
              {(cc) => (
                <g>
                  {r.regions.map(([a, b], i) => {
                    const za = Math.max(-4, Math.min(4, zOf(a)))
                    const zb = Math.max(-4, Math.min(4, zOf(b)))
                    return zb > za ? <Area key={i} c={cc} pts={under(normPdf, za, zb, 120)} series="lib-c2" opacity={0.5} /> : null
                  })}
                  <Curve c={cc} pts={sample(normPdf, -4, 4, 160)} series="lib-c1" width={2} />
                  {thresholds
                    .map(zOf)
                    .filter((z) => z >= -4 && z <= 4)
                    .map((z, i) => (
                      <VLine key={i} c={cc} x={z} series="lib-c3" dash="6 4" width={1.5} />
                    ))}
                </g>
              )}
            </ChartPlot>
          </Panel>
        </div>
      ) : null}
      {ok ? (
        <div className="mt-3">
          <StatGrid cols={3}>
            {normal && event !== 'inverse' && shown.z !== null ? <Stat label={event === 'tails' ? 'z = k' : 'z-score of c: (c − μ)/σ'} value={fx(shown.z, 4)} /> : null}
            {normal && event === 'between' && shown.zd !== null ? <Stat label="z-score of d" value={fx(shown.zd, 4)} /> : null}
            {event === 'inverse' && shown.inverse ? (
              <>
                <Stat label="x with P(X ≤ x) = p" value={normal ? shown.inverse.x.toFixed(2) : shown.inverse.x.toFixed(2)} emphasis />
                {shown.inverse.z !== null ? <Stat label="z_p" value={fx(shown.inverse.z, 4)} /> : null}
                <Stat label="Upper tail P(X > x)" value={fmtNormalProb(1 - (shown.probability ?? 0), !normal)} />
              </>
            ) : shown.probability !== null ? (
              <Stat label={EVENT_LABEL[event].replace('c', fx(shown.c, 0)).replace(/d(?!\w)/, fx(shown.d, 0))} value={`${fmtNormalProb(shown.probability, !normal)} (${pct(shown.probability)})`} emphasis />
            ) : null}
            {normal && shown.pLoss !== null ? <Stat label="P(X < 0)" value={fmtNormalProb(shown.pLoss)} /> : null}
          </StatGrid>
        </div>
      ) : null}
      {ok && shown.note ? <Status>{shown.note}</Status> : null}
      {ok && !normal && shown.outside ? <Status>outside the support: the model says this cannot happen</Status> : null}
      {ok && !normal ? <Hint>z-scores apply to the Normal model; the uniform probability is the overlap of the event with the support divided by b − a.</Hint> : null}
    </Fig>
  )
}

/* ───────────────────────── f3-4 ───────────────────────── */

function F34Fig() {
  const { mu, sigma } = F34
  const F = (x: number) => gaussCdf(x, mu, sigma)
  const q = [0.25, 0.5, 0.75].map((pp) => ({ p: pp, x: mu + sigma * normInv(pp) }))
  const names = ['q 0.25 = 43.26', 'median = 50', 'q 0.75 = 56.74']
  const iqr = q[2].x - q[0].x
  const ticks = [15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85]
  return (
    <Fig
      id="f3-4"
      number="3.5"
      title="Reading quantiles from the cumulative distribution function of daily gold production."
      note="The vertical axis is the probability of producing at most x tons. Quantiles run the picture backwards, from probability to value. The curve is steepest at the mean, where most days are."
    >
      <ChartPlot
        x={[15, 85]}
        y={[0, 1]}
        xTicks={xTicksThin(ticks)}
        yTicks={[0, 0.25, 0.5, 0.75, 1]}
        yFormat={(v) => v.toFixed(2)}
        xLabel="daily production (tons)"
        yLabel="P(production ≤ x)"
        height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.6)))}
        label="Cumulative distribution function of daily gold production, Normal with mean 50 and standard deviation 10 tons. Guides read the 0.25, 0.5 and 0.75 quantiles: 43.26, 50 and 56.74 tons; the middle half spans 13.49 tons. The values at 30 and 70 tons are 0.0228 and 0.9772."
      >
        {(c) => (
          <g>
            <BandRect c={c} x={[q[0].x, q[2].x]} y={[0, 0.035]} series="lib-c2" opacity={0.45} />
            <Curve c={c} pts={sample(F, 15, 85, 240)} series="lib-c1" width={2.75} />
            {q.map((g, i) => (
              <g key={g.p}>
                <Guide c={c} from={[15, g.p]} corner={[g.x, g.p]} to={[g.x, 0.035]} />
                <HaloText x={c.sx(g.x) - 6} y={c.sy(g.p) - 8} anchor="end" series="lib-c2" size={12}>
                  {names[i]}
                </HaloText>
              </g>
            ))}
            {[30, 70].map((x) => (
              <g key={x}>
                <Seg c={c} a={[x, 0]} b={[x, F(x)]} dash="2 4" width={1.25} />
                <circle cx={c.sx(x)} cy={c.sy(F(x))} r={4.5} style={{ fill: 'var(--color-paper)', stroke: seriesColour('lib-c1') }} strokeWidth={2} />
              </g>
            ))}
            <HaloText x={c.sx(30) + 7} y={c.sy(F(30)) - 8} size={12}>
              0.0228
            </HaloText>
            <HaloText x={c.sx(70) + 7} y={c.sy(F(70)) + 17} size={12}>
              0.9772
            </HaloText>
            <HaloText x={c.sx(q[2].x) + 8} y={c.sy(0.1)} series="lib-c2" size={12}>
              middle half,
            </HaloText>
            <HaloText x={c.sx(q[2].x) + 8} y={c.sy(0.1) + 14} series="lib-c2" size={12}>
              IQR {iqr.toFixed(2)}
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend items={[{ swatch: lineSwatch(STROKE[0]), label: 'F(x) = Φ((x − 50)/10)' }, { swatch: lineSwatch(STROKE[1]), label: 'guide from probability to value' }, { swatch: boxSw(1, true), label: 'middle half of days' }]} />
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

function I32Fig() {
  const [u, setU] = useState(I32_DEFAULT.u)
  const [n, setN] = useState<number>(I32_DEFAULT.n)
  const [t, setT] = useState(I32_DEFAULT.t)
  const [drawn, setDrawn] = useState<number | null>(null)
  const xu = i32Uniform(u)
  const zu = normInv(u)
  const xn = i32Normal(u)
  const draws = useMemo(() => (drawn ? drawNormal(drawn) : []), [drawn])
  const frac = fractionBelow(draws, t)
  const model = normCdf((t - 10000) / 6500)
  const hist = useMemo(() => densityHistogram(draws, -13000, 33000, 40), [draws])
  const reset = () => {
    setU(I32_DEFAULT.u)
    setN(I32_DEFAULT.n)
    setT(I32_DEFAULT.t)
    setDrawn(null)
  }
  const density = (x: number) => gaussPdf(x, 10000, 6500)
  const ymax = Math.max(density(10000), ...hist.density) * 1.15
  return (
    <Fig
      id="i3-2"
      number="3.6"
      kind="Interactive"
      title="One random number, two models: how a quantile function turns a uniform draw into a value."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="A small u lands in the left tail and a large u in the right tail of both models. With more draws the fraction below the threshold settles near the model probability."
    >
      <ControlGrid>
        <StrictSliderField name="u" message="u must be strictly between 0 and 1" invalidMessage="u must be strictly between 0 and 1" label="Uniform draw u" value={u} min={0.001} max={0.999} step={0.001} onChange={setU} format={(v) => v.toFixed(3)} />
        <SliderField label="Threshold t for the Normal panel" value={t} min={-10000} max={30000} step={500} onChange={setT} format={(v) => usd(v)} unit="$" />
        <SelectField label="Number of draws N" value={String(n)} onChange={(v) => setN(Number(v))} options={I32_NS.map((v) => ({ value: String(v), label: thousands(v) }))} />
      </ControlGrid>
      <div className="mt-3">
        <ButtonRow>
          <ActionButton onClick={() => setDrawn(n)}>Draw many</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <div className="mt-4">
        <PanelGrid cols={2}>
          <Panel title="Uniform U(400, 600) ounces">
            <ChartPlot x={[380, 620]} y={[0, 1]} xTicks={[400, 450, 500, 550, 600]} yTicks={[0, 0.25, 0.5, 0.75, 1]} yFormat={(v) => v.toFixed(2)} xLabel="x (ounces)" yLabel="cumulative probability" height={() => 250} label={`Cumulative distribution of the uniform model on 400 to 600. A guide from u = ${u.toFixed(3)} reaches x = ${xu.toFixed(2)} ounces.`}>
              {(c) => (
                <g>
                  <Curve c={c} pts={[[380, 0], [400, 0], [600, 1], [620, 1]]} series="lib-c1" width={2.75} />
                  <Guide c={c} from={[380, u]} corner={[xu, u]} to={[xu, 0.02]} />
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Normal N(10,000, 6,500²) dollars">
            <ChartPlot x={[-13000, 33000]} y={[0, 1]} xTicks={xTicksThin([-10000, 0, 10000, 20000, 30000])} xFormat={(v) => v.toLocaleString('en-US').replace('-', '−')} yTicks={[0, 0.25, 0.5, 0.75, 1]} yFormat={(v) => v.toFixed(2)} xLabel="x (dollars)" yLabel="cumulative probability" height={() => 250} label={`Cumulative distribution of the Normal model with mean 10,000 and standard deviation 6,500. A guide from u = ${u.toFixed(3)} reaches z = ${fx(zu, 4)}, x = ${xn.toFixed(2)} dollars.`}>
              {(c) => (
                <g>
                  <Curve c={c} pts={sample((x) => gaussCdf(x, 10000, 6500), -13000, 33000, 200)} series="lib-c2" width={2.75} />
                  <Guide c={c} from={[-13000, u]} corner={[xn, u]} to={[xn, 0.02]} series="lib-c1" />
                </g>
              )}
            </ChartPlot>
          </Panel>
        </PanelGrid>
      </div>
      <div className="mt-4">
        <p className="mb-2 text-sm text-ink">{drawn ? `Histogram of ${thousands(drawn)} Normal draws (seed 15060) with the model density` : 'Press “Draw many” to draw values and compare them with the model density'}</p>
        <ChartPlot
          x={[-13000, 33000]}
          y={[0, ymax]}
          xTicks={xTicksThin([-10000, 0, 10000, 20000, 30000])}
          xFormat={(v) => v.toLocaleString('en-US').replace('-', '−')}
          yTicks={[0, density(10000)]}
          yFormat={(v) => (v === 0 ? '0' : v.toExponential(1))}
          xLabel="x (dollars)"
          yLabel="density"
          height={() => 230}
          label={drawn ? `Histogram of ${drawn} seeded Normal draws with the model density overlaid; ${frac !== null ? f4(frac) : 'no'} of the draws are below the threshold ${t}.` : 'Empty histogram with the Normal model density; no draws yet.'}
        >
          {(c) => (
            <g>
              {drawn ? <BarLayer c={c} bars={hist.centres.map((x, i) => ({ x, h: hist.density[i] }))} width={hist.width * 0.96} series="lib-c1" opacity={0.45} /> : null}
              <Curve c={c} pts={sample(density, -13000, 33000, 240)} series="lib-c2" width={2.5} />
              <VLine c={c} x={t} series="lib-c3" dash="6 4" width={1.75} />
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend items={[{ swatch: boxSw(0), label: 'uniform model' }, { swatch: boxSw(1), label: 'Normal model' }, { swatch: boxSw(0, true), label: 'histogram of draws' }, { swatch: lineSwatch(STROKE[2], '6 4'), label: 'threshold t' }]} />
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="Uniform x = 400 + 200u" value={`${xu.toFixed(2)} ounces`} />
          <Stat label="z_u = Φ⁻¹(u)" value={fx(zu, 4)} />
          <Stat label="Normal x = 10,000 + 6,500 z_u" value={usd(xn, 2)} />
          <Stat label={`Fraction of draws below ${usd(t)}`} value={frac === null ? 'no draws yet' : f4(frac)} emphasis />
          <Stat label="Model probability Φ((t − 10,000)/6,500)" value={f4(model)} />
          <Stat label="Difference" value={frac === null ? '—' : fx(frac - model, 4)} />
        </StatGrid>
      </div>
      {drawn !== null && drawn <= 100 ? <Status>small samples vary a lot</Status> : null}
    </Fig>
  )
}

/* ───────────────────────── f3-5 ───────────────────────── */

function F35Fig() {
  const { a, b, mu, sigma } = F35
  const fN = (x: number) => gaussPdf(x, mu, sigma)
  const ticks = [300, 350, 400, 450, 500, 550, 600, 650, 700]
  return (
    <Fig
      id="f3-5"
      number="3.7"
      title="Same mean and spread, different tails: a uniform and a Normal model of yogurt sales."
      note="Both models have mean 500 and standard deviation 57.74 ounces. The uniform stops at 600; the Normal keeps going. Which one is better depends on the process, not on the mean and spread."
    >
      <ChartPlot
        x={[300, 700]}
        y={[0, 0.008]}
        xTicks={xTicksThin(ticks)}
        yTicks={[0, 0.002, 0.004, 0.006, 0.008]}
        yFormat={(v) => v.toFixed(3)}
        xLabel="quantity sold (ounces)"
        yLabel="density (per ounce)"
        height={(w) => Math.round(Math.min(360, Math.max(280, w * 0.55)))}
        label="A uniform density on 400 to 600 with height 0.005 and a Normal density with mean 500 and standard deviation 57.735 and peak 0.00691. Both have the same mean and spread. Beyond 580 the uniform has probability 0.1000 and the Normal 0.0829; beyond 600 the uniform has 0 and the Normal 0.0416."
      >
        {(c) => (
          <g>
            <BandRect c={c} x={[a, b]} y={[0, 0.005]} series="lib-c1" opacity={0.14} />
            <BandRect c={c} x={[580, 600]} y={[0, 0.005]} series="lib-c1" opacity={0.7} />
            <Area c={c} pts={under(fN, 580, 700, 100)} series="lib-c2" opacity={0.4} />
            <Curve c={c} pts={[[300, 0], [a, 0], [a, 0.005], [b, 0.005], [b, 0], [700, 0]]} series="lib-c1" width={2.5} />
            <Curve c={c} pts={sample(fN, 300, 700, 300)} series="lib-c2" width={2.5} />
            <VLine c={c} x={580} dash="5 4" width={1.25} />
            <VLine c={c} x={600} dash="5 4" width={1.25} />
            <HaloText x={c.sx(580) - 4} y={c.sy(0.0076)} anchor="end" size={12}>
              580
            </HaloText>
            <HaloText x={c.sx(600) + 4} y={c.sy(0.0076)} size={12}>
              600
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Legend items={[{ swatch: boxSw(0), label: 'Uniform U(400, 600)' }, { swatch: boxSw(1), label: `Normal N(500, ${sigma.toFixed(3)}²)` }]} />
      <div className="mt-3 grid grid-cols-[minmax(0,1.2fr)_repeat(2,minmax(0,1fr))] rounded-sm border border-line-strong text-sm" role="table" aria-label="Tail probabilities of the two models">
        {['Tail', 'Uniform', 'Normal', 'P(X > 580)', '0.1000', '0.0829', 'P(X > 600)', '0', '0.0416'].map((t, i) => (
          <div key={i} className={`px-2 py-1.5 ${i < 3 ? 'font-semibold text-ink' : i % 3 === 0 ? 'text-ink' : 'font-mono text-ink-muted'}`}>
            {t}
          </div>
        ))}
      </div>
      <Hint>Peak of the Normal: 0.00691 at 500; the uniform has height 0.005.</Hint>
    </Fig>
  )
}

export function Ch03Visual({ id }: { id: string }) {
  switch (id) {
    case 'f3-1':
      return <F31Fig />
    case 'f3-2':
      return <F32Fig />
    case 'f3-3':
      return <F33Fig />
    case 'i3-1':
      return <I31Fig />
    case 'f3-4':
      return <F34Fig />
    case 'i3-2':
      return <I32Fig />
    case 'f3-5':
      return <F35Fig />
    default:
      return null
  }
}
