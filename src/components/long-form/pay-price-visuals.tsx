import { useMemo, useState } from 'react'
import {
  bargain,
  BENEFIT_LOAD_ECEC_2026,
  breakevenVolumeChange,
  ceiling,
  cumulativePayGap,
  effectiveHourly,
  equivalentWage,
  expectedGain,
  freelanceRate,
  lifetimeGap,
  optimalAskUniform,
  optimalPriceConstElasticity,
  pAcceptUniform,
  profit,
  profitConstElasticity,
  realValueToday,
} from '@/lib/pricing-math'
import {
  AXIS_LABEL,
  ChartFrame,
  ControlGrid,
  Figure,
  Legend,
  NOTE,
  ResetButton,
  SliderField,
  Stat,
  StatGrid,
  TICK,
  Toggle,
  boxSwatch,
  fmtPct,
  fmtUsd,
  fmtUsdShort,
  lineSwatch,
  linear,
  niceTicks,
  useContainerWidth,
} from './chart-kit'
import { PAY_PRICE_FIGURE_NUMBERS as NUM } from './pay-price-visual-ids'

/**
 * Native figures and calculators for "Your Pay Is a Price. Who Set It?".
 * Every number is computed live from src/lib/pricing-math.ts, which is checked
 * against the private Python reference model (parity tests). Lena, Theo and
 * all defaults are hypothetical; POWERSTAR is Dolan and Simon's illustrative
 * company. Nothing here is a forecast or individual advice.
 */

const P = 'pp'

/** Lena (hypothetical): floor, next-best candidate's pay, value advantage. */
export const LENA = { floor: 70000, altPrice: 74000, advantage: 9000, lo: 68000, hi: 92000 }

const pct0 = (v: number) => fmtPct(v, 0)
const fmtRate = (v: number) =>
  Number.isFinite(v) ? `$${v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '—'
const pct1 = (v: number) => fmtPct(v, 1)
const signedPct = (v: number, d = 1) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${fmtPct(Math.abs(v), d)}`

/* ------------------------------------------------ Figure: three layers */

function ThreeLayers() {
  const C = ceiling(LENA.altPrice, LENA.advantage)
  const mid = bargain(LENA.floor, C, 0.5)
  return (
    <Figure
      idPrefix={`${P}-vas`}
      number={NUM.vas}
      title="Where a price comes from: the buyer's value sets the ceiling, your alternative sets the floor, and bargaining sets the share"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note={
        <>
          Lena's hypothetical offer. Ceiling = next-best candidate's pay ($74,000) + Lena's value advantage ($9,000), after
          Anderson, Kumar and Narus's value equation. Floor = what her current employer will match. The even split is the
          symmetric Nash bargaining solution.
        </>
      }
    >
      <ChartFrame
        label={`Number line from $60,000 to $90,000. Lena's floor is ${fmtUsd(LENA.floor)}, the firm's alternative costs ${fmtUsd(LENA.altPrice)}, her value advantage lifts the firm's ceiling to ${fmtUsd(C)}. The ${fmtUsd(C - LENA.floor)} between floor and ceiling is the surplus; an even split pays ${fmtUsd(mid.price ?? 0)}.`}
        height={(w) => (w < 520 ? 260 : 220)}
      >
        {(w, h) => {
          const narrow = w < 520
          const m = { l: 16, r: 16 }
          const x = linear(60000, 90000, m.l, w - m.r)
          const axisY = h - 34
          const bandY = narrow ? 120 : 96
          return (
            <>
              <line x1={m.l} x2={w - m.r} y1={axisY} y2={axisY} className="stroke-line-strong" />
              {[60000, 65000, 70000, 75000, 80000, 85000, 90000].map((t) => (
                <g key={t}>
                  <line x1={x(t)} x2={x(t)} y1={axisY} y2={axisY + 5} className="stroke-line-strong" />
                  <text x={x(t)} y={axisY + 20} textAnchor="middle" className={TICK}>
                    {fmtUsdShort(t)}
                  </text>
                </g>
              ))}
              {/* surplus band */}
              <rect x={x(LENA.floor)} y={bandY} width={x(C) - x(LENA.floor)} height={34} className="fill-accent-soft stroke-accent" />
              <text x={(x(LENA.floor) + x(C)) / 2} y={bandY + 22} textAnchor="middle" className={NOTE}>
                Surplus {fmtUsdShort(C - LENA.floor)}
              </text>
              {/* value advantage bracket */}
              <line x1={x(LENA.altPrice)} x2={x(C)} y1={bandY - 22} y2={bandY - 22} className="stroke-ink" strokeWidth={1.5} />
              <line x1={x(LENA.altPrice)} x2={x(LENA.altPrice)} y1={bandY - 28} y2={bandY - 16} className="stroke-ink" />
              <line x1={x(C)} x2={x(C)} y1={bandY - 28} y2={bandY - 16} className="stroke-ink" />
              <text x={(x(LENA.altPrice) + x(C)) / 2} y={bandY - 32} textAnchor="middle" className={TICK}>
                Value advantage +{fmtUsdShort(LENA.advantage)}
              </text>
              {/* markers */}
              {[
                { v: LENA.floor, t: 'Floor', s: 'her alternative', cls: 'stroke-ink' },
                { v: LENA.altPrice, t: 'Next-best', s: 'candidate', cls: 'stroke-ink-muted' },
                { v: C, t: 'Ceiling', s: 'firm’s maximum', cls: 'stroke-ink' },
              ].map((k, i) => (
                <g key={k.t}>
                  <line x1={x(k.v)} x2={x(k.v)} y1={bandY + 34} y2={axisY} className={k.cls} strokeDasharray={i === 1 ? '4 4' : undefined} />
                  <text
                    x={x(k.v)}
                    y={narrow ? bandY + 52 + (i === 1 ? 26 : 0) : bandY + 52}
                    textAnchor={i === 0 ? 'end' : i === 2 ? 'start' : 'middle'}
                    dx={i === 0 ? -4 : i === 2 ? 4 : 0}
                    className="fill-ink text-[12px] font-semibold"
                  >
                    {k.t}
                  </text>
                  <text
                    x={x(k.v)}
                    y={narrow ? bandY + 66 + (i === 1 ? 26 : 0) : bandY + 66}
                    textAnchor={i === 0 ? 'end' : i === 2 ? 'start' : 'middle'}
                    dx={i === 0 ? -4 : i === 2 ? 4 : 0}
                    className={TICK}
                  >
                    {k.s}
                  </text>
                </g>
              ))}
              {/* even split */}
              <circle cx={x(mid.price ?? 0)} cy={bandY + 17} r={5} className="fill-accent" />
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: boxSwatch('bg-accent-soft'), label: 'Surplus to be divided (share)' },
          { swatch: lineSwatch('stroke-ink'), label: 'Floor and ceiling (alternatives and value)' },
          { swatch: boxSwatch('bg-accent'), label: `Even split: ${fmtUsd(mid.price ?? 0)}` },
        ]}
      />
    </Figure>
  )
}

/* ------------------------------------------- Interactive: bargaining zone */

function BargainingZone() {
  const [floor, setFloor] = useState(LENA.floor)
  const [alt, setAlt] = useState(LENA.altPrice)
  const [adv, setAdv] = useState(LENA.advantage)
  const [share, setShare] = useState(0.5)
  const C = ceiling(alt, adv)
  const b = bargain(floor, C, share)
  const lo = Math.min(floor, C, alt) - 5000
  const hi = Math.max(floor, C, alt) + 5000
  return (
    <Figure
      idPrefix={`${P}-zone`}
      number={NUM.zone}
      kind="Interactive"
      title="The bargaining zone: move the value, the alternatives or the share, and see where the salary lands"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Ceiling = next-best candidate’s pay + your value advantage (Equation 1). Pay = floor + share × (ceiling − floor)
          (Equation 2). If the ceiling is below your floor there is no agreement worth making. Annual salary, hypothetical
          defaults (Lena).
        </>
      }
    >
      <ControlGrid max={2}>
        <SliderField label="Your best alternative (your floor)" value={floor} min={30000} max={200000} step={500} onChange={setFloor} format={fmtUsd} unit="USD/yr" />
        <SliderField label="What the firm’s next-best candidate would cost" value={alt} min={30000} max={200000} step={500} onChange={setAlt} format={fmtUsd} unit="USD/yr" />
        <SliderField label="Your value advantage over that candidate" value={adv} min={-30000} max={60000} step={500} onChange={setAdv} format={fmtUsd} unit="USD/yr" />
        <SliderField label="Your share of the surplus" value={share} min={0} max={1} step={0.05} onChange={setShare} format={pct0} unit="%" inputScale={100} />
      </ControlGrid>
      <StatGrid cols={4} className="mt-5">
        <Stat label="Firm’s ceiling" value={fmtUsd(C)} sub="Next-best + advantage" />
        <Stat label="Surplus" value={b.deal ? fmtUsd(b.surplus) : 'None'} sub={b.deal ? 'Ceiling − floor' : 'Ceiling is below your floor'} />
        <Stat emphasis label="Your pay" value={b.deal ? fmtUsd(b.price ?? 0) : 'No deal'} sub={b.deal ? `${pct0(share)} of the surplus` : 'Take your alternative'} />
        <Stat label="Left on the table" value={b.deal ? fmtUsd(b.leftOnTable ?? 0) : '—'} sub="Per year, versus the ceiling" />
      </StatGrid>
      <div className="mt-5">
        <ChartFrame
          label={b.deal ? `Zone from ${fmtUsd(floor)} to ${fmtUsd(C)}; agreed pay ${fmtUsd(b.price ?? 0)}.` : `No zone: the ceiling ${fmtUsd(C)} is below the floor ${fmtUsd(floor)}.`}
          height={() => 120}
        >
          {(w, h) => {
            const x = linear(lo, hi, 16, w - 16)
            const y = 40
            return (
              <>
                <line x1={16} x2={w - 16} y1={y + 30} y2={y + 30} className="stroke-line-strong" />
                {niceTicks(lo, hi, w < 480 ? 3 : 5).map((t) => (
                  <text key={t} x={x(t)} y={h - 8} textAnchor="middle" className={TICK}>
                    {fmtUsdShort(t)}
                  </text>
                ))}
                {b.deal ? (
                  <>
                    <rect x={x(floor)} y={y} width={Math.max(1, x(C) - x(floor))} height={24} className="fill-accent-soft stroke-accent" />
                    <rect x={x(floor)} y={y} width={Math.max(0, x(b.price ?? floor) - x(floor))} height={24} className="fill-accent/60" />
                    <line x1={x(b.price ?? 0)} x2={x(b.price ?? 0)} y1={y - 8} y2={y + 32} className="stroke-ink" strokeWidth={2} />
                  </>
                ) : (
                  <rect x={x(C)} y={y} width={Math.max(1, x(floor) - x(C))} height={24} className="fill-line" />
                )}
                <text x={x(floor)} y={y - 12} textAnchor="middle" className={TICK}>
                  Floor
                </text>
                <text x={x(C)} y={y - 12} textAnchor="middle" className={TICK}>
                  Ceiling
                </text>
              </>
            )
          }}
        </ChartFrame>
        <Legend
          items={[
            { swatch: boxSwatch('bg-accent/60'), label: 'Surplus you capture' },
            { swatch: boxSwatch('bg-accent-soft'), label: 'Surplus left with the employer' },
            { swatch: boxSwatch('bg-line'), label: 'Gap when no deal is possible' },
          ]}
        />
      </div>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setFloor(LENA.floor)
            setAlt(LENA.altPrice)
            setAdv(LENA.advantage)
            setShare(0.5)
          }}
        />
      </div>
    </Figure>
  )
}

/* --------------------------------------------- Interactive: the ask */

function AskUnderUncertainty() {
  const [floor, setFloor] = useState(LENA.floor)
  const [lo, setLo] = useState(LENA.lo)
  const [span, setSpan] = useState(LENA.hi - LENA.lo)
  const [ask, setAsk] = useState(75000)
  const hi = lo + span
  const star = optimalAskUniform(floor, lo, hi)
  const feasible = floor < hi
  const askC = Math.min(Math.max(ask, Math.min(floor, lo)), hi)
  return (
    <Figure
      idPrefix={`${P}-ask`}
      number={NUM.ask}
      kind="Interactive"
      title="How much to ask when you do not know their limit: the expected gain of every possible first number"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Their ceiling is assumed equally likely anywhere in your range; a single take-it-or-leave-it ask (the harshest case,
          since real negotiations allow counteroffers). Expected gain = (ask − floor) × chance of acceptance; best ask =
          (top of range + floor) ÷ 2, never below the bottom of the range (Equation 3). The “chance of acceptance” figures
          are this model’s assumed probabilities under a uniform prior, not measured acceptance rates from any study. If
          your floor is at or above the top of your range, no ask can both clear your floor and have any chance of being
          accepted.
        </>
      }
    >
      <ControlGrid max={2}>
        <SliderField label="Your floor" value={floor} min={30000} max={200000} step={500} onChange={setFloor} format={fmtUsd} unit="USD/yr" />
        <SliderField label="Lowest they might be willing to pay" value={lo} min={30000} max={200000} step={500} onChange={setLo} format={fmtUsd} unit="USD/yr" />
        <SliderField label="Width of your uncertainty about their limit" value={span} min={1000} max={80000} step={500} onChange={setSpan} format={fmtUsd} unit="USD/yr" />
        <SliderField label="The number you plan to ask for" value={ask} min={30000} max={280000} step={500} onChange={setAsk} format={fmtUsd} unit="USD/yr" />
      </ControlGrid>
      <StatGrid cols={4} className="mt-5">
        <Stat
          emphasis
          label="Best ask"
          value={feasible ? fmtUsd(star) : 'No feasible deal'}
          sub={feasible ? `Accepted ${pct1(pAcceptUniform(star, lo, hi))} of the time` : 'Your floor is at or above their highest possible payment'}
        />
        <Stat label="Its expected gain" value={fmtUsd(expectedGain(star, floor, lo, hi))} sub="Per year, over your floor" />
        <Stat label="Your ask" value={fmtUsd(askC)} sub={`Accepted ${pct1(pAcceptUniform(askC, lo, hi))} of the time`} />
        <Stat label="Your ask’s expected gain" value={fmtUsd(expectedGain(askC, floor, lo, hi))} sub={askC <= floor ? 'At or below your floor' : 'Per year'} />
      </StatGrid>
      <div className="mt-5">
        <ChartFrame
          label={`Expected gain rises then falls as the ask increases from ${fmtUsd(lo)} to ${fmtUsd(hi)}; it peaks at ${fmtUsd(star)}.`}
          height={(w) => Math.min(300, Math.max(220, w * 0.4))}
        >
          {(w, h) => {
            const m = { l: 52, r: 44, t: 14, b: 40 }
            const a0 = Math.min(lo, floor) - span * 0.1
            const a1 = hi + span * 0.1
            const x = linear(a0, a1, m.l, w - m.r)
            const gmax = Math.max(1, expectedGain(star, floor, lo, hi)) * 1.15
            const y = linear(0, gmax, h - m.b, m.t)
            const yp = linear(0, 1, h - m.b, m.t)
            const N = 120
            const pts = (f: (a: number) => number, yy: (v: number) => number) =>
              Array.from({ length: N + 1 }, (_, i) => {
                const a = a0 + ((a1 - a0) * i) / N
                return `${x(a)},${yy(f(a))}`
              }).join(' ')
            return (
              <>
                {niceTicks(0, gmax, 4).map((t) => (
                  <g key={t}>
                    <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" />
                    <text x={m.l - 6} y={y(t) + 4} textAnchor="end" className={TICK}>
                      {fmtUsdShort(t)}
                    </text>
                  </g>
                ))}
                {[0, 0.5, 1].map((t) => (
                  <text key={t} x={w - m.r + 6} y={yp(t) + 4} className={TICK}>
                    {pct0(t)}
                  </text>
                ))}
                {niceTicks(a0, a1, w < 480 ? 3 : 5).map((t) => (
                  <text key={t} x={x(t)} y={h - m.b + 18} textAnchor="middle" className={TICK}>
                    {fmtUsdShort(t)}
                  </text>
                ))}
                <text x={(m.l + w - m.r) / 2} y={h - 6} textAnchor="middle" className={AXIS_LABEL}>
                  Amount asked (per year)
                </text>
                <polyline points={pts((a) => pAcceptUniform(a, lo, hi), yp)} fill="none" className="stroke-ink-muted" strokeDasharray="5 4" strokeWidth={1.5} />
                <polyline points={pts((a) => expectedGain(a, floor, lo, hi), y)} fill="none" className="stroke-accent" strokeWidth={2.5} />
                <line x1={x(star)} x2={x(star)} y1={m.t} y2={h - m.b} className="stroke-accent" strokeDasharray="3 3" />
                <circle cx={x(askC)} cy={y(expectedGain(askC, floor, lo, hi))} r={5} className="fill-ink" />
              </>
            )
          }}
        </ChartFrame>
        <Legend
          items={[
            { swatch: lineSwatch('stroke-accent'), label: 'Expected gain over your floor (left axis)' },
            { swatch: lineSwatch('stroke-ink-muted'), label: 'Chance the ask is accepted (right axis)' },
            { swatch: boxSwatch('bg-ink'), label: 'Your ask' },
          ]}
        />
      </div>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setFloor(LENA.floor)
            setLo(LENA.lo)
            setSpan(LENA.hi - LENA.lo)
            setAsk(75000)
          }}
        />
      </div>
    </Figure>
  )
}

/* -------------------------------------- Interactive: lifetime pay gap */

const GAP_PRESETS = {
  b22: { gap: 5000, age: 22, claim: 784192 },
  b30: { gap: 15000, age: 30, claim: 1519486 },
  b40: { gap: 7000, age: 40, claim: 381067 },
} as const

function LifetimeGap() {
  const [preset, setPreset] = useState<string>('b22')
  const [gap, setGap] = useState(5000)
  const [age, setAge] = useState(22)
  const [g, setG] = useState(0.03)
  const [r, setR] = useState(0.03)
  const [infl, setInfl] = useState(0.03)
  const [mode, setMode] = useState('persist')
  const [half, setHalf] = useState(8)
  const n = Math.max(1, 65 - age + 1)
  const decay = mode === 'persist' ? 0 : 1 - 0.5 ** (1 / half)
  const nominal = lifetimeGap(gap, g, r, n, decay)
  const real = realValueToday(nominal, infl, n)
  const payOnly = cumulativePayGap(gap, g, n, decay)
  const p = GAP_PRESETS[preset as keyof typeof GAP_PRESETS]
  const matchesBook = p && p.gap === gap && p.age === age && g === 0.03 && r === 0.03 && mode === 'persist'
  const series = useMemo(() => {
    const out: { age: number; nom: number; real: number }[] = []
    for (let t = 1; t <= n; t++) {
      const v = lifetimeGap(gap, g, r, t, decay)
      out.push({ age: age + t - 1, nom: v, real: realValueToday(v, infl, t) })
    }
    return out
  }, [gap, g, r, n, decay, age, infl])
  const choose = (k: string) => {
    setPreset(k)
    const q = GAP_PRESETS[k as keyof typeof GAP_PRESETS]
    setGap(q.gap)
    setAge(q.age)
    setG(0.03)
    setR(0.03)
    setMode('persist')
  }
  return (
    <Figure
      idPrefix={`${P}-gap`}
      number={NUM.gap}
      kind="Interactive"
      title="What one negotiation is worth by 65: Babcock and Laschever’s examples, re-computed in nominal and real terms"
      evidence={['FORMAL MODEL', 'PRACTITIONER']}
      note={
        <>
          Each year’s pay difference is invested at year end, from the starting age to 65 inclusive (the convention that
          reproduces the book’s figures). Real value = nominal ÷ (1 + inflation)^years, deflating the full number of years
          from today to the valuation point — in today’s (starting-year) dollars. The “gap halves” option models later
          raises and job changes partly closing the gap. Hypothetical; not a forecast.
        </>
      }
    >
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <Toggle
          label="Book example"
          value={preset}
          onChange={choose}
          options={[
            { value: 'b22', label: 'Age 22: +$5,000' },
            { value: 'b30', label: 'MBA at 30: +$15,000' },
            { value: 'b40', label: 'Age 40: +$7,000' },
          ]}
        />
        <Toggle
          label="Does the gap last?"
          value={mode}
          onChange={setMode}
          options={[
            { value: 'persist', label: 'Gap persists' },
            { value: 'decay', label: 'Gap halves over time' },
          ]}
        />
      </div>
      <ControlGrid>
        <SliderField label="Extra pay negotiated in the first year" value={gap} min={0} max={50000} step={500} onChange={setGap} format={fmtUsd} unit="USD/yr" />
        <SliderField label="Age at the negotiation" value={age} min={18} max={64} step={1} onChange={(v) => setAge(Math.round(v))} format={(v) => `${v}`} unit="years" />
        <SliderField label="Annual raises (nominal)" value={g} min={0} max={0.08} step={0.0025} onChange={setG} format={(v) => fmtPct(v, 2)} unit="%" inputScale={100} />
        <SliderField label="Return on the invested difference (nominal)" value={r} min={0} max={0.1} step={0.0025} onChange={setR} format={(v) => fmtPct(v, 2)} unit="%" inputScale={100} />
        <SliderField label="Inflation" value={infl} min={0} max={0.08} step={0.0025} onChange={setInfl} format={(v) => fmtPct(v, 2)} unit="%" inputScale={100} />
        {mode === 'decay' ? (
          <SliderField label="Years for the gap to halve" value={half} min={2} max={40} step={1} onChange={(v) => setHalf(Math.round(v))} format={(v) => `${v} years`} unit="years" />
        ) : null}
      </ControlGrid>
      <StatGrid cols={4} className="mt-5">
        <Stat emphasis label="Invested difference at 65" value={fmtUsd(nominal)} sub={matchesBook ? `Book: ${fmtUsd(p.claim)}` : 'Future (nominal) dollars'} />
        <Stat label="Same, in starting-year dollars" value={fmtUsd(real)} sub={`Deflated at ${fmtPct(infl, 1)} a year`} />
        <Stat label="Extra pay received" value={fmtUsd(payOnly)} sub="If none of it is invested (nominal)" />
        <Stat label="Years of deposits" value={`${n}`} sub={`Ages ${age} to 65`} />
      </StatGrid>
      <div className="mt-5">
        <ChartFrame label={`Invested difference grows to ${fmtUsd(nominal)} by 65, or ${fmtUsd(real)} in starting-year dollars.`} height={(w) => Math.min(300, Math.max(220, w * 0.4))}>
          {(w, h) => {
            const m = { l: 56, r: 16, t: 12, b: 40 }
            const x = linear(age, 65, m.l, w - m.r)
            const ymax = Math.max(1, ...series.map((s) => s.nom)) * 1.08
            const y = linear(0, ymax, h - m.b, m.t)
            const line = (k: 'nom' | 'real') => series.map((s) => `${x(s.age)},${y(s[k])}`).join(' ')
            return (
              <>
                {niceTicks(0, ymax, 4).map((t) => (
                  <g key={t}>
                    <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" />
                    <text x={m.l - 6} y={y(t) + 4} textAnchor="end" className={TICK}>
                      {fmtUsdShort(t)}
                    </text>
                  </g>
                ))}
                {niceTicks(age, 65, w < 480 ? 3 : 5).map((t) => (
                  <text key={t} x={x(t)} y={h - m.b + 18} textAnchor="middle" className={TICK}>
                    {t}
                  </text>
                ))}
                <text x={(m.l + w - m.r) / 2} y={h - 6} textAnchor="middle" className={AXIS_LABEL}>
                  Age
                </text>
                <polyline points={line('nom')} fill="none" className="stroke-accent" strokeWidth={2.5} />
                <polyline points={line('real')} fill="none" className="stroke-ink" strokeWidth={2} strokeDasharray="5 4" />
              </>
            )
          }}
        </ChartFrame>
        <Legend
          items={[
            { swatch: lineSwatch('stroke-accent'), label: 'Future (nominal) dollars' },
            { swatch: lineSwatch('stroke-ink'), label: 'Starting-year dollars' },
          ]}
        />
      </div>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            choose('b22')
            setInfl(0.03)
            setHalf(8)
          }}
        />
      </div>
    </Figure>
  )
}

/* -------------------------------------- Interactive: price leverage */

const POWERSTAR = { price: 100, cost: 60, volume: 1_000_000, fixed: 30_000_000 }

function PriceLeverage() {
  const [price, setPrice] = useState(POWERSTAR.price)
  const [cost, setCost] = useState(POWERSTAR.cost)
  const [volume, setVolume] = useState(POWERSTAR.volume)
  const [fixed, setFixed] = useState(POWERSTAR.fixed)
  const [dp, setDp] = useState(0.1)
  const [dq, setDq] = useState(0)
  const margin = price > 0 ? (price - cost) / price : 0
  const base = profit(price, cost, volume, fixed)
  const after = profit(price * (1 + dp), cost, volume * (1 + dq), fixed)
  const be = breakevenVolumeChange(dp, margin) ?? NaN
  const change = base !== 0 ? (after - base) / Math.abs(base) : NaN
  return (
    <Figure
      idPrefix={`${P}-lev`}
      number={NUM.leverage}
      kind="Interactive"
      title="Price is the strongest profit lever: how much volume a price change must win, or can afford to lose"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Defaults are Dolan and Simon’s illustrative POWERSTAR company. Profit = volume × (price − unit cost) − fixed costs.
          Break-even volume change = −Δp ÷ (margin + Δp), where margin = (price − unit cost) ÷ price (Equation 5).
        </>
      }
    >
      <ControlGrid>
        <SliderField label="Price per unit" value={price} min={1} max={500} step={1} onChange={setPrice} format={fmtUsd} unit="USD" />
        <SliderField label="Variable cost per unit" value={cost} min={0} max={400} step={1} onChange={setCost} format={fmtUsd} unit="USD" />
        <SliderField label="Units sold per year" value={volume} min={10000} max={5_000_000} step={10000} onChange={setVolume} format={(v) => Math.round(v).toLocaleString('en-US')} unit="units" />
        <SliderField label="Fixed costs per year" value={fixed} min={0} max={200_000_000} step={500000} onChange={setFixed} format={fmtUsdShort} unit="USD" />
        <SliderField label="Price change" value={dp} min={-0.3} max={0.3} step={0.01} onChange={setDp} format={(v) => signedPct(v, 0)} unit="%" inputScale={100} />
        <SliderField label="Volume change you expect" value={dq} min={-0.6} max={1} step={0.01} onChange={setDq} format={(v) => signedPct(v, 0)} unit="%" inputScale={100} />
      </ControlGrid>
      <StatGrid cols={4} className="mt-5">
        <Stat label="Contribution margin" value={pct1(margin)} sub="(Price − unit cost) ÷ price" />
        <Stat label="Profit before" value={fmtUsdShort(base)} sub="Per year" />
        <Stat emphasis label="Profit after" value={fmtUsdShort(after)} sub={Number.isFinite(change) ? `${signedPct(change, 0)} versus before` : 'Base profit is zero'} />
        <Stat label="Break-even volume change" value={Number.isFinite(be) ? signedPct(be, 1) : 'Not defined'} sub={Number.isFinite(be) ? 'Keeps contribution unchanged' : 'Price at or below unit cost'} />
      </StatGrid>
      <div className="mt-5">
        <ChartFrame label="Break-even volume change against price change for contribution margins of 20%, 40% and 60%, and for the current margin." height={(w) => Math.min(320, Math.max(230, w * 0.45))}>
          {(w, h) => {
            const m = { l: 52, r: 16, t: 12, b: 40 }
            const x = linear(-0.3, 0.3, m.l, w - m.r)
            const y = linear(-0.6, 1.0, h - m.b, m.t)
            const curve = (mg: number) => {
              const pts: string[] = []
              for (let i = 0; i <= 120; i++) {
                const d = -0.3 + (0.6 * i) / 120
                if (mg + d <= 0.02) continue
                const v = breakevenVolumeChange(d, mg)
                if (v === null || v > 1.0 || v < -0.6) continue
                pts.push(`${x(d)},${y(v)}`)
              }
              return pts.join(' ')
            }
            return (
              <>
                {[-0.5, 0, 0.5, 1].map((t) => (
                  <g key={t}>
                    <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'stroke-line-strong' : 'stroke-line'} />
                    <text x={m.l - 6} y={y(t) + 4} textAnchor="end" className={TICK}>
                      {signedPct(t, 0)}
                    </text>
                  </g>
                ))}
                {[-0.3, -0.15, 0, 0.15, 0.3].map((t) => (
                  <text key={t} x={x(t)} y={h - m.b + 18} textAnchor="middle" className={TICK}>
                    {signedPct(t, 0)}
                  </text>
                ))}
                <line x1={x(0)} x2={x(0)} y1={m.t} y2={h - m.b} className="stroke-line-strong" />
                <text x={(m.l + w - m.r) / 2} y={h - 6} textAnchor="middle" className={AXIS_LABEL}>
                  Price change
                </text>
                {[0.2, 0.4, 0.6].map((mg) => (
                  <polyline key={mg} points={curve(mg)} fill="none" className="stroke-ink-muted" strokeWidth={1.25} strokeDasharray="4 4" />
                ))}
                {margin > 0 ? <polyline points={curve(margin)} fill="none" className="stroke-accent" strokeWidth={2.5} /> : null}
                {Number.isFinite(be) && be <= 1 && be >= -0.6 ? <circle cx={x(dp)} cy={y(be)} r={5} className="fill-accent" /> : null}
                {dq <= 1 && dq >= -0.6 ? <circle cx={x(dp)} cy={y(dq)} r={4} className="fill-ink" /> : null}
              </>
            )
          }}
        </ChartFrame>
        <Legend
          items={[
            { swatch: lineSwatch('stroke-accent'), label: `Your margin (${pct0(margin)})` },
            { swatch: lineSwatch('stroke-ink-muted'), label: 'Margins of 20%, 40%, 60% (top to bottom on the left)' },
            { swatch: boxSwatch('bg-ink'), label: 'Your expected volume change: above the curve, profit rises' },
          ]}
        />
      </div>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setPrice(POWERSTAR.price)
            setCost(POWERSTAR.cost)
            setVolume(POWERSTAR.volume)
            setFixed(POWERSTAR.fixed)
            setDp(0.1)
            setDq(0)
          }}
        />
      </div>
    </Figure>
  )
}

/* ---------------------------------------- Interactive: elasticity */

function Elasticity() {
  const [cost, setCost] = useState(60)
  const [eps, setEps] = useState(2.5)
  const [price, setPrice] = useState(90)
  const pstar = optimalPriceConstElasticity(cost, eps)
  const pmax = profitConstElasticity(pstar, cost, eps)
  const share = Number.isFinite(pmax) && pmax > 0 ? profitConstElasticity(price, cost, eps) / pmax : NaN
  return (
    <Figure
      idPrefix={`${P}-el`}
      number={NUM.elasticity}
      kind="Interactive"
      title="The best price depends on how sensitive buyers are: profit across prices under constant elasticity"
      evidence={['FORMAL MODEL', 'EMPIRICAL']}
      note={
        <>
          Demand Q = A·p^−ε (constant elasticity ε &gt; 1). Best price p* = unit cost × ε ÷ (ε − 1); best margin = 1 ÷ ε
          (Equation 6). Tellis’s review of 367 estimates found a mean of 1.76 (via Dolan and Simon). Profit shown relative to
          its maximum; the curve is a local approximation, not a demand forecast.
        </>
      }
    >
      <ControlGrid>
        <SliderField label="Unit cost" value={cost} min={1} max={300} step={1} onChange={setCost} format={fmtUsd} unit="USD" />
        <SliderField label="Price elasticity (absolute value)" value={eps} min={1.1} max={6} step={0.05} onChange={setEps} format={(v) => v.toFixed(2)} unit="ε" />
        <SliderField label="Your current price" value={price} min={1} max={1000} step={1} onChange={setPrice} format={fmtUsd} unit="USD" />
      </ControlGrid>
      <StatGrid className="mt-5">
        <Stat emphasis label="Best price" value={fmtUsd(pstar)} sub={`Margin ${pct1(1 / eps)}`} />
        <Stat label="Your price earns" value={Number.isFinite(share) ? (share > 0 ? pct1(share) : 'A loss') : '—'} sub="Of the maximum possible profit" />
        <Stat label="Your price vs best" value={signedPct(price / pstar - 1, 0)} sub={price < pstar ? 'Below the best price' : price > pstar ? 'Above the best price' : 'At the best price'} />
      </StatGrid>
      <div className="mt-5">
        <ChartFrame label={`Profit peaks at ${fmtUsd(pstar)}; your price of ${fmtUsd(price)} earns ${Number.isFinite(share) ? pct0(Math.max(0, share)) : 'n/a'} of the maximum.`} height={(w) => Math.min(300, Math.max(220, w * 0.4))}>
          {(w, h) => {
            const m = { l: 48, r: 16, t: 12, b: 40 }
            const p0 = cost
            const p1 = Math.max(pstar * 2.2, price * 1.1)
            const x = linear(p0, p1, m.l, w - m.r)
            const y = linear(0, 1.05, h - m.b, m.t)
            const pts = Array.from({ length: 160 }, (_, i) => {
              const p = p0 + ((p1 - p0) * (i + 1)) / 160
              return `${x(p)},${y(Math.max(0, profitConstElasticity(p, cost, eps) / pmax))}`
            }).join(' ')
            return (
              <>
                {[0, 0.25, 0.5, 0.75, 1].map((t) => (
                  <g key={t}>
                    <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" />
                    <text x={m.l - 6} y={y(t) + 4} textAnchor="end" className={TICK}>
                      {pct0(t)}
                    </text>
                  </g>
                ))}
                {niceTicks(p0, p1, w < 480 ? 3 : 5).map((t) => (
                  <text key={t} x={x(t)} y={h - m.b + 18} textAnchor="middle" className={TICK}>
                    {fmtUsdShort(t)}
                  </text>
                ))}
                <text x={(m.l + w - m.r) / 2} y={h - 6} textAnchor="middle" className={AXIS_LABEL}>
                  Price
                </text>
                <polyline points={pts} fill="none" className="stroke-accent" strokeWidth={2.5} />
                <line x1={x(pstar)} x2={x(pstar)} y1={m.t} y2={h - m.b} className="stroke-accent" strokeDasharray="3 3" />
                {price > p0 && price <= p1 && Number.isFinite(share) ? <circle cx={x(price)} cy={y(Math.max(0, share))} r={5} className="fill-ink" /> : null}
              </>
            )
          }}
        </ChartFrame>
        <Legend
          items={[
            { swatch: lineSwatch('stroke-accent'), label: 'Profit as a share of its maximum' },
            { swatch: boxSwatch('bg-ink'), label: 'Your current price' },
          ]}
        />
      </div>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setCost(60)
            setEps(2.5)
            setPrice(90)
          }}
        />
      </div>
    </Figure>
  )
}

/* --------------------------------------- Interactive: freelance rate */

const THEO = { wage: 64064, load: BENEFIT_LOAD_ECEC_2026, overhead: 8000, weeks: 46, hours: 40, util: 0.6 }

function FreelanceRate() {
  const [wage, setWage] = useState(THEO.wage)
  const [load, setLoad] = useState(Number(THEO.load.toFixed(4)))
  const [overhead, setOverhead] = useState(THEO.overhead)
  const [weeks, setWeeks] = useState(THEO.weeks)
  const [hours, setHours] = useState(THEO.hours)
  const [util, setUtil] = useState(THEO.util)
  const [planned, setPlanned] = useState(Number(((2 * THEO.wage) / 2080).toFixed(2)))
  const required = freelanceRate(wage, load, overhead, weeks, hours, util)
  const oldHourly = wage / 2080
  const billable = weeks * hours * util
  const equiv = equivalentWage(planned, load, overhead, weeks, hours, util)
  return (
    <Figure
      idPrefix={`${P}-rate`}
      number={NUM.rate}
      kind="Interactive"
      title="The freelancer’s true hourly rate: what it takes to replace a salary, its benefits and the hours nobody pays for"
      evidence={['FORMAL MODEL', 'EMPIRICAL']}
      note={
        <>
          Required rate = (wage × (1 + benefit load) + overheads) ÷ (weeks × hours × billable share) (Equation 7). Default
          benefit load 42.9% = $14.22 ÷ $33.17, BLS private-industry employer costs, September 2026; default wage = 2026
          median ($1,232 × 52). Overheads, weeks, hours and billable share are illustrative assumptions. Before tax; not tax
          advice.
        </>
      }
    >
      <ControlGrid>
        <SliderField label="Salary you are replacing" value={wage} min={10000} max={400000} step={1000} onChange={setWage} format={fmtUsd} unit="USD/yr" />
        <SliderField label="Benefits as a share of wages" value={load} min={0} max={1} step={0.005} onChange={setLoad} format={pct1} unit="%" inputScale={100} />
        <SliderField label="Business overheads" value={overhead} min={0} max={100000} step={500} onChange={setOverhead} format={fmtUsd} unit="USD/yr" />
        <SliderField label="Working weeks per year" value={weeks} min={20} max={52} step={1} onChange={(v) => setWeeks(Math.round(v))} format={(v) => `${v}`} unit="weeks" />
        <SliderField label="Working hours per week" value={hours} min={5} max={80} step={1} onChange={(v) => setHours(Math.round(v))} format={(v) => `${v}`} unit="hours" />
        <SliderField label="Share of hours a client pays for" value={util} min={0.1} max={1} step={0.05} onChange={setUtil} format={pct0} unit="%" inputScale={100} />
        <SliderField label="Hourly rate you plan to charge" value={planned} min={5} max={500} step={0.1} onChange={setPlanned} format={fmtRate} unit="USD/hr" />
      </ControlGrid>
      <StatGrid cols={4} className="mt-5">
        <Stat emphasis label="Rate needed" value={Number.isFinite(required) ? `${fmtRate(required)}/h` : '—'} sub={`${(required / oldHourly).toFixed(2)}× your old hourly pay`} />
        <Stat label="Old hourly pay" value={`${fmtRate(oldHourly)}/h`} sub="Salary ÷ 2,080 paid hours" />
        <Stat label="Billable hours" value={Math.round(billable).toLocaleString('en-US')} sub="Per year" />
        <Stat label="Your planned rate equals" value={fmtUsd(equiv)} sub={equiv < wage ? `A salary of ${pct0(Math.max(0, equiv) / wage)} of the one replaced` : 'At least the salary replaced'} />
      </StatGrid>
      <div className="mt-5">
        <ChartFrame label={`Rate needed ${fmtRate(required)} per hour versus old hourly pay ${fmtRate(oldHourly)} and planned rate ${fmtRate(planned)}.`} height={() => 150}>
          {(w) => {
            const rows = [
              { k: 'Old hourly pay', v: oldHourly, cls: 'fill-line-strong' },
              { k: 'Planned rate', v: planned, cls: 'fill-ink' },
              { k: 'Rate needed', v: required, cls: 'fill-accent' },
            ]
            const max = Math.max(...rows.map((r) => (Number.isFinite(r.v) ? r.v : 0))) * 1.15 || 1
            const lab = w < 480 ? 96 : 120
            const x = linear(0, max, lab, w - 64)
            return rows.map((r, i) => (
              <g key={r.k}>
                <text x={0} y={30 + i * 42} className={NOTE}>
                  {r.k}
                </text>
                <rect x={lab} y={16 + i * 42} width={Math.max(1, x(Number.isFinite(r.v) ? r.v : 0) - lab)} height={20} className={r.cls} />
                <text x={x(Number.isFinite(r.v) ? r.v : 0) + 6} y={31 + i * 42} className={TICK}>
                  {fmtRate(r.v)}
                </text>
              </g>
            ))
          }}
        </ChartFrame>
      </div>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setWage(THEO.wage)
            setLoad(Number(THEO.load.toFixed(4)))
            setOverhead(THEO.overhead)
            setWeeks(THEO.weeks)
            setHours(THEO.hours)
            setUtil(THEO.util)
            setPlanned(Number(((2 * THEO.wage) / 2080).toFixed(2)))
          }}
        />
      </div>
    </Figure>
  )
}

/* --------------------------------- Interactive: time versus value */

function TimeVsValue() {
  const [value, setValue] = useState(150000)
  const [alpha, setAlpha] = useState(0.1)
  const [rate, setRate] = useState(90)
  const [hours, setHours] = useState(120)
  const fee = value * alpha
  return (
    <Figure
      idPrefix={`${P}-val`}
      number={NUM.value}
      kind="Interactive"
      title="Selling time punishes getting faster; pricing on value rewards it"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Hourly fee = rate × hours. Value fee = share × value to the client, independent of hours; effective hourly = value
          fee ÷ hours. Hypothetical project; estimating the client’s value credibly is the hard part and is not modelled.
        </>
      }
    >
      <ControlGrid>
        <SliderField label="Value of the project to the client" value={value} min={0} max={1_000_000} step={5000} onChange={setValue} format={fmtUsd} unit="USD" />
        <SliderField label="Share of that value you can credibly charge" value={alpha} min={0} max={0.5} step={0.01} onChange={setAlpha} format={pct0} unit="%" inputScale={100} />
        <SliderField label="Your hourly rate" value={rate} min={10} max={500} step={5} onChange={setRate} format={fmtUsd} unit="USD/hr" />
        <SliderField label="Hours the project takes you" value={hours} min={1} max={400} step={1} onChange={(v) => setHours(Math.round(v))} format={(v) => `${v}`} unit="hours" />
      </ControlGrid>
      <StatGrid cols={4} className="mt-5">
        <Stat label="Billed by the hour" value={fmtUsd(rate * hours)} sub={`${hours} h × ${fmtUsd(rate)}`} />
        <Stat emphasis label="Priced on value" value={fmtUsd(fee)} sub={`${pct0(alpha)} of ${fmtUsdShort(value)}`} />
        <Stat label="Effective hourly (value)" value={`${fmtRate(effectiveHourly(fee, hours))}/h`} sub="Value fee ÷ hours" />
        <Stat label="Client keeps" value={fmtUsd(value - fee)} sub="Under value pricing" />
      </StatGrid>
      <div className="mt-5">
        <ChartFrame label={`As hours fall, the hourly fee falls while the value fee stays at ${fmtUsd(fee)}.`} height={(w) => Math.min(300, Math.max(220, w * 0.4))}>
          {(w, h) => {
            const m = { l: 56, r: 16, t: 12, b: 40 }
            const hmax = Math.max(200, hours * 1.5)
            const x = linear(0, hmax, m.l, w - m.r)
            const ymax = Math.max(fee, rate * hmax) * 1.08 || 1
            const y = linear(0, ymax, h - m.b, m.t)
            return (
              <>
                {niceTicks(0, ymax, 4).map((t) => (
                  <g key={t}>
                    <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" />
                    <text x={m.l - 6} y={y(t) + 4} textAnchor="end" className={TICK}>
                      {fmtUsdShort(t)}
                    </text>
                  </g>
                ))}
                {niceTicks(0, hmax, w < 480 ? 3 : 5).map((t) => (
                  <text key={t} x={x(t)} y={h - m.b + 18} textAnchor="middle" className={TICK}>
                    {t}
                  </text>
                ))}
                <text x={(m.l + w - m.r) / 2} y={h - 6} textAnchor="middle" className={AXIS_LABEL}>
                  Hours the project takes
                </text>
                <line x1={x(0)} y1={y(0)} x2={x(hmax)} y2={y(rate * hmax)} className="stroke-ink-muted" strokeWidth={2} />
                <line x1={x(0)} y1={y(fee)} x2={x(hmax)} y2={y(fee)} className="stroke-accent" strokeWidth={2.5} />
                <line x1={x(hours)} x2={x(hours)} y1={m.t} y2={h - m.b} className="stroke-ink" strokeDasharray="3 3" />
              </>
            )
          }}
        </ChartFrame>
        <Legend
          items={[
            { swatch: lineSwatch('stroke-ink-muted'), label: 'Fee billed by the hour' },
            { swatch: lineSwatch('stroke-accent'), label: 'Fee priced on value' },
            { swatch: lineSwatch('stroke-ink'), label: 'Your hours' },
          ]}
        />
      </div>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setValue(150000)
            setAlpha(0.1)
            setRate(90)
            setHours(120)
          }}
        />
      </div>
    </Figure>
  )
}

/* --------------------------------------------- Figure: diagnosis */

const DIAG = [
  {
    k: '1',
    t: 'Is the ceiling low? (Value)',
    test: 'Would the buyer’s next-best option do almost as well for less? Can you show, in money, what you add?',
    fix: 'Build scarce skills, move to buyers who value them more, document value (Anderson et al.). Negotiation cannot raise a ceiling.',
  },
  {
    k: '2',
    t: 'Is the floor low? (Alternatives)',
    test: 'Do you have a real alternative — another offer, client or option — that you would take?',
    fix: 'Create alternatives before negotiating: applications, a second client, savings that let you wait. A better floor also strengthens every ask.',
  },
  {
    k: '3',
    t: 'Is your share small? (Bargaining)',
    test: 'Is there a zone between floor and ceiling that you are not capturing? Do you know roughly where their limit is?',
    fix: 'Buy information (pay data, peers, recruiters), set a target above your floor, decide who goes first by how much you know (Equation 3), expect counteroffers.',
  },
  {
    k: '4',
    t: 'Are you selling the wrong unit? (Pricing model)',
    test: 'Does getting better or faster lower your income? Are all buyers paying one price?',
    fix: 'Price outcomes rather than hours where value is measurable; offer options or versions for buyers who value the work differently.',
  },
]

function Diagnosis() {
  return (
    <Figure
      idPrefix={`${P}-dx`}
      number={NUM.diagnosis}
      title="Before negotiating, diagnose which layer of the price is binding"
      evidence={['SYNTHESIS']}
      note="This article’s framework, ordered from the layer that negotiation cannot fix to the one it can. General education, not career or legal advice."
    >
      <div className="@container">
        <ol className="grid gap-3 @min-[30rem]:grid-cols-2">
          {DIAG.map((s) => (
            <li key={s.k} className="rounded-sm border border-line-strong bg-paper px-4 py-3">
              <p className="text-[0.95rem] font-medium text-ink">
                <span className="label-mono mr-2 text-accent">{s.k}</span>
                {s.t}
              </p>
              <p className="mt-1 text-sm leading-snug text-ink-muted">
                <span className="font-medium text-ink">Test: </span>
                {s.test}
              </p>
              <p className="mt-1 text-sm leading-snug text-ink-muted">
                <span className="font-medium text-ink">Remedy: </span>
                {s.fix}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Figure>
  )
}

/* ------------------------------------------------------------- dispatch */

export function PayPriceVisual({ id }: { id: string }) {
  switch (id) {
    case 'vas':
      return <ThreeLayers />
    case 'zone':
      return <BargainingZone />
    case 'ask':
      return <AskUnderUncertainty />
    case 'gap':
      return <LifetimeGap />
    case 'leverage':
      return <PriceLeverage />
    case 'elasticity':
      return <Elasticity />
    case 'rate':
      return <FreelanceRate />
    case 'value':
      return <TimeVsValue />
    case 'diagnosis':
      return <Diagnosis />
    default:
      return null
  }
}

/* ------------------------------------------------------- Cover illustration */

/**
 * Original cover: a number line of possible salaries with the buyer's ceiling,
 * your floor and the surplus between them, drawn from Lena's hypothetical
 * example. Theme-aware (tokens only); labels scale with the container.
 */
export function PayPriceCover() {
  const [ref, cw] = useContainerWidth(1200)
  const fs = Math.max(18, Math.min(40, (11 * 1200) / Math.max(cw, 1)))
  const W = 1200
  const H = 440
  const C = ceiling(LENA.altPrice, LENA.advantage)
  const x = linear(60000, 90000, 60, W - 60)
  const shares = [0, 0.25, 0.5, 0.75, 1]
  return (
    <figure className="mt-10" ref={ref}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="pp-cover-desc" className="block h-auto w-full rounded-sm border border-line bg-paper">
        <desc id="pp-cover-desc">
          Illustration: a salary scale from $60,000 to $90,000. A floor at {fmtUsd(LENA.floor)} and a ceiling at {fmtUsd(C)}
          bound a band of {fmtUsd(C - LENA.floor)}; five possible agreed salaries inside the band show how much depends on
          the share each side captures.
        </desc>
        <rect x={x(LENA.floor)} y={120} width={x(C) - x(LENA.floor)} height={200} className="fill-accent-soft" />
        {shares.map((s, i) => {
          const v = LENA.floor + s * (C - LENA.floor)
          return <line key={i} x1={x(v)} x2={x(v)} y1={140 + i * 8} y2={300 - i * 8} className="stroke-accent" strokeWidth={i === 2 ? 5 : 2} opacity={i === 2 ? 1 : 0.5} />
        })}
        <line x1={x(LENA.floor)} x2={x(LENA.floor)} y1={90} y2={350} className="stroke-ink" strokeWidth={2.5} />
        <line x1={x(C)} x2={x(C)} y1={90} y2={350} className="stroke-ink" strokeWidth={2.5} />
        <line x1={60} x2={W - 60} y1={350} y2={350} className="stroke-line-strong" />
        <text x={x(LENA.floor) - 12} y={100} textAnchor="end" className="fill-ink font-mono" fontSize={fs}>
          your floor
        </text>
        <text x={x(C) + 12} y={100} className="fill-ink font-mono" fontSize={fs}>
          their ceiling
        </text>
        <text x={(x(LENA.floor) + x(C)) / 2} y={350 + fs * 1.6} textAnchor="middle" className="fill-accent font-mono" fontSize={fs}>
          the share is negotiated
        </text>
      </svg>
      <figcaption className="mt-2 text-sm text-ink-faint">Cover: the space between a floor and a ceiling, drawn from the article’s hypothetical example.</figcaption>
    </figure>
  )
}
