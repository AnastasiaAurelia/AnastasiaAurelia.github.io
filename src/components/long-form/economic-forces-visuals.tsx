import { useMemo, useState } from 'react'
import {
  arbitragePath,
  cobbDouglasMrs,
  commonsEquilibrium,
  contractCurvePoint,
  panicContractionComparison,
  ricardoGains,
  unequalExchangeTerms,
} from '@/lib/economic-forces-math'
import {
  AXIS_LABEL,
  ChartFrame,
  ControlGrid,
  Figure,
  SliderField,
  Stat,
  StatGrid,
  TICK,
  fmtPct,
  linear,
  niceTicks,
  useContainerWidth,
} from './chart-kit'
import { ECONOMIC_FORCES_FIGURE_NUMBERS as NUM } from './economic-forces-visual-ids'

/**
 * Native figures and calculators for "The Invisible Forces That Run the World".
 * Every number is computed live from src/lib/economic-forces-math.ts, which is checked against
 * the private Python reference model (parity tests, verification/verify_all.py). All five models
 * are independently derived (see the article's own equations), not transcribed from any single
 * book's figures.
 */

const fmt2 = (v: number) => (Number.isFinite(v) ? v.toFixed(2) : '—')
const fmtRatio = (v: number) => (Number.isFinite(v) ? `${v.toFixed(2)}×` : '—')

/* --------------------------------------------------- Figure 1: three layers (static diagram) */

function ThreeLayersDiagram() {
  const layers = [
    { k: 'Expectations', t: 'Nobody can see the future, and prices have to be set anyway.' },
    { k: 'Institutions', t: 'Before any price is quoted, somebody already decided who may deal, on what terms.' },
    { k: 'Power & distribution', t: 'Once the rules are set, somebody still has to win and somebody still has to lose.' },
  ]
  return (
    <Figure
      idPrefix="ef-layers"
      number={NUM['three-layers-diagram']}
      title="Not one invisible hand — three separate mechanisms, each with its own failure mode"
      evidence={['SYNTHESIS']}
      note="The article's own organizing thesis, not one of the fifteen books' own diagrams."
    >
      <div className="@container">
        <ol className="grid gap-3 @min-[34rem]:grid-cols-3">
          {layers.map((l, i) => (
            <li key={l.k} className="rounded-sm border border-line-strong bg-paper px-4 py-3">
              <p className="text-[0.95rem] font-medium text-ink">
                <span className="label-mono mr-2 text-accent">{i + 1}</span>
                {l.k}
              </p>
              <p className="mt-1 text-sm leading-snug text-ink-muted">{l.t}</p>
            </li>
          ))}
        </ol>
      </div>
    </Figure>
  )
}

/* --------------------------------------------------- Figure 2: Kirzner/Shackle arbitrage game */

function ArbitrageGame() {
  const [alertness, setAlertness] = useState(0.35)
  const [gap0, setGap0] = useState(10)
  const [shockRound, setShockRound] = useState(-1)
  const rounds = 16

  const path = useMemo(() => {
    const p = arbitragePath(gap0, alertness, rounds, shockRound, 3.0)
    return [{ gapBefore: gap0, profitCaptured: 0, gapAfter: gap0 }, ...p]
  }, [gap0, alertness, shockRound])

  const finalGap = path[path.length - 1].gapAfter
  const totalCaptured = gap0 + (shockRound >= 0 && shockRound < rounds ? path[shockRound + 1].gapBefore - path[shockRound].gapAfter : 0) - finalGap

  return (
    <Figure
      idPrefix="ef-arbitrage"
      number={NUM['arbitrage-discovery-game']}
      kind="Interactive"
      title="Spot the mispricing: how fast does an alert market close a price gap?"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Gap closes geometrically at rate α each round (Kirzner). A surprise shock (Shackle) reopens it by 3×. Model:
          verification/model.py::arbitrage_path.
        </>
      }
    >
      <ControlGrid max={3}>
        <SliderField
          label="Entrepreneurial alertness (α)"
          value={alertness}
          min={0}
          max={0.9}
          step={0.01}
          onChange={setAlertness}
          format={fmtPct}
          inputScale={100}
          unit="%"
          hint="0 = nobody notices the gap (Lachmann/Shackle limit). Near 90% = almost instant closure (idealized Kirzner limit)."
        />
        <SliderField
          label="Starting price gap"
          value={gap0}
          min={1}
          max={20}
          step={0.5}
          onChange={setGap0}
          format={(v) => `$${v.toFixed(1)}`}
          unit="$"
          hint="The mispricing between Market A and Market B at round 0."
        />
        <SliderField
          label="Surprise shock at round"
          value={shockRound}
          min={-1}
          max={rounds - 1}
          step={1}
          onChange={(v) => setShockRound(Math.round(v))}
          format={(v) => (v < 0 ? 'none' : `round ${Math.round(v)}`)}
          hint="-1 disables the shock. A Shackle-style kaleidic surprise triples the remaining gap at this round."
        />
      </ControlGrid>
      <ChartFrame
        label={`Price gap over ${rounds} rounds, starting at $${gap0.toFixed(1)}, alertness ${(alertness * 100).toFixed(0)}%. Final gap: $${finalGap.toFixed(2)}.`}
        height={() => 260}
      >
        {(w, h) => {
          const m = { l: 44, r: 16, t: 16, b: 30 }
          const x = linear(0, rounds, m.l, w - m.r)
          const maxY = Math.max(gap0 * 1.05, 1)
          const y = linear(0, maxY, h - m.b, m.t)
          const pts = path.map((p, i) => `${x(i)},${y(p.gapAfter)}`).join(' ')
          return (
            <>
              {niceTicks(0, maxY, 4).map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                  <text x={m.l - 8} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    ${t.toFixed(0)}
                  </text>
                </g>
              ))}
              <polyline points={pts} fill="none" className="stroke-accent" strokeWidth={2.5} />
              {shockRound >= 0 ? (
                <line
                  x1={x(shockRound + 1)}
                  x2={x(shockRound + 1)}
                  y1={m.t}
                  y2={h - m.b}
                  className="stroke-ink-muted"
                  strokeDasharray="4 3"
                  strokeWidth={1.5}
                />
              ) : null}
              <text x={m.l} y={h - 6} className={AXIS_LABEL}>
                round
              </text>
            </>
          )
        }}
      </ChartFrame>
      <StatGrid cols={2} className="mt-4">
        <Stat label="Gap remaining after 16 rounds" value={`$${finalGap.toFixed(2)}`} />
        <Stat
          label="Price gap closed (illustrative, not a profit forecast)"
          value={`$${totalCaptured.toFixed(2)}`}
          emphasis
          sub="A real entrepreneur's actual take-home would be lower once costs, competing entrants, risk and execution are subtracted — this model isolates gap-closure speed only."
        />
      </StatGrid>
    </Figure>
  )
}

/* ------------------------------------------- Figure 3: Thornton confidence/velocity simulator */

function ConfidenceSimulator() {
  const [confBefore, setConfBefore] = useState(0.9)
  const [confAfter, setConfAfter] = useState(0.3)
  const [contraction, setContraction] = useState(0.2)
  const baseMoney = 1000
  const realOutput = 500

  const r = useMemo(
    () => panicContractionComparison(baseMoney, realOutput, confBefore, confAfter, contraction),
    [confBefore, confAfter, contraction],
  )

  return (
    <Figure
      idPrefix="ef-confidence"
      number={NUM['confidence-velocity-simulator']}
      kind="Interactive"
      title="Confidence and the money you can't see: a 1793-style panic, modeled"
      evidence={['FORMAL MODEL']}
      note={
        <>
          P = MV/Y, with V a monotone function of confidence (Thornton's own claim: "confidence quickens circulation and
          distrust slows it"). Model: verification/model.py::panic_contraction_comparison.
        </>
      }
    >
      <ControlGrid max={3}>
        <SliderField
          label="Confidence before the panic"
          value={confBefore}
          min={0}
          max={1}
          step={0.01}
          onChange={setConfBefore}
          format={fmtPct}
          inputScale={100}
          unit="%"
        />
        <SliderField
          label="Confidence after the panic"
          value={confAfter}
          min={0}
          max={1}
          step={0.01}
          onChange={setConfAfter}
          format={fmtPct}
          inputScale={100}
          unit="%"
        />
        <SliderField
          label="Money-supply contraction at the same moment"
          value={contraction}
          min={0}
          max={0.6}
          step={0.01}
          onChange={setContraction}
          format={fmtPct}
          inputScale={100}
          unit="%"
          hint="Thornton's warning: contracting notes during a confidence collapse can make the shortfall worse, not better."
        />
      </ControlGrid>
      <StatGrid cols={3} className="mt-4">
        <Stat label="Price level before panic" value={fmt2(r.priceBeforePanic)} />
        <Stat label="If money supply held steady" value={fmt2(r.priceAfterPanicHoldSteady)} />
        <Stat
          label="If money supply contracted too"
          value={fmt2(r.priceAfterPanicAndContraction)}
          emphasis={r.contractionMakesItWorse}
          sub={r.contractionMakesItWorse ? 'Worse than holding steady — Thornton’s exact warning.' : undefined}
        />
      </StatGrid>
    </Figure>
  )
}

/* ----------------------------------------------------------- Figure 4: Ostrom commons game */

function CommonsGame() {
  const [errorRate, setErrorRate] = useState(0.3)
  const [catchRate, setCatchRate] = useState(0.7)
  const r = useMemo(() => commonsEquilibrium(errorRate, catchRate), [errorRate, catchRate])
  const cells: [string, string, number][] = [
    ['Both cooperate', 'R − xk', r.payoffCooperateCooperate],
    ['Defector vs. cooperator', 'T − yk', r.payoffDefectVsCooperator],
    ['Cooperator vs. defector', 'S − xk', r.payoffCooperatorVsDefector],
    ['Both defect', 'P − yk', r.payoffDefectDefect],
  ]
  return (
    <Figure
      idPrefix="ef-commons"
      number={NUM['commons-governance-simulator']}
      kind="Interactive"
      title="Govern the commons: can imperfect policing make things worse than no policing at all?"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Baseline payoffs R=10, T=11, S=−1, P=0, penalty k=2 (Ostrom's own simplest case). Sanctions flip the
          equilibrium to mutual cooperation only once catch-rate − error-rate exceeds (T−R)/k = 0.5. Model:
          verification/model.py::commons_equilibrium.
        </>
      }
    >
      <ControlGrid max={2}>
        <SliderField
          label="Catch rate (y) — chance a true defector is caught"
          value={catchRate}
          min={0}
          max={1}
          step={0.01}
          onChange={setCatchRate}
          format={fmtPct}
          inputScale={100}
          unit="%"
        />
        <SliderField
          label="Error rate (x) — chance a cooperator is mistakenly punished"
          value={errorRate}
          min={0}
          max={1}
          step={0.01}
          onChange={setErrorRate}
          format={fmtPct}
          inputScale={100}
          unit="%"
        />
      </ControlGrid>
      <div className="@container mt-4">
        <div className="grid grid-cols-2 gap-2 @min-[28rem]:grid-cols-4">
          {cells.map(([label, formula, value]) => (
            <div key={label} className="rounded-sm border border-line-strong bg-paper px-3 py-2">
              <p className="text-xs leading-snug text-ink-muted">{label}</p>
              <p className="mt-1 font-mono text-xs text-ink-faint">{formula}</p>
              <p className="mt-1 font-serif text-lg text-ink">{fmt2(value)}</p>
            </div>
          ))}
        </div>
      </div>
      <StatGrid cols={3} className="mt-4">
        <Stat label="Accuracy margin (y − x)" value={fmtPct(r.accuracyMargin, 0)} />
        <Stat label="Threshold needed" value={fmtPct(r.accuracyThresholdNeeded, 0)} />
        <Stat
          label="Equilibrium"
          value={
            r.equilibriumRegime === 'defection_dominant'
              ? 'Mutual defection'
              : r.equilibriumRegime === 'cooperation_dominant'
                ? 'Mutual cooperation'
                : r.equilibriumRegime === 'indifferent'
                  ? 'Indifferent — no unique equilibrium here'
                  : 'Mixed — no pure dominant strategy'
          }
          emphasis={r.equilibriumRegime === 'cooperation_dominant'}
          sub={
            r.equilibriumRegime === 'cooperation_dominant'
              ? 'Sanctions successfully flip the equilibrium.'
              : r.equilibriumRegime === 'indifferent'
                ? 'The margin exactly equals the threshold — a knife-edge case, not a confident prediction either way.'
                : 'Sanctions do not flip it — mutual defection remains the equilibrium.'
          }
        />
      </StatGrid>
    </Figure>
  )
}

/* -------------------------------------------- Figure 5: Pareto/Commons Edgeworth-box explorer */

function EdgeworthBox() {
  const totalX = 10
  const totalY = 20
  const a = 0.7
  const b = 0.3
  const [xA, setXA] = useState(4)

  const curve = useMemo(() => {
    const pts: { x: number; y: number }[] = []
    for (let i = 1; i < 40; i++) {
      const x = (totalX * i) / 40
      pts.push({ x, y: contractCurvePoint(x, totalX, totalY, a, b) })
    }
    return pts
  }, [])
  const yA = contractCurvePoint(xA, totalX, totalY, a, b)
  const mrsA = cobbDouglasMrs(xA, yA, a)
  const mrsB = cobbDouglasMrs(totalX - xA, totalY - yA, b)

  return (
    <Figure
      idPrefix="ef-edgeworth"
      number={NUM['edgeworth-efficiency-distribution-explorer']}
      kind="Interactive"
      title="Efficient for whom? Pareto efficiency is compatible with very different splits"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Cobb-Douglas preferences, person A share a=0.7, person B share b=0.3, total endowment (10, 20). Every point
          on the curve satisfies MRS_A = MRS_B — Pareto's own efficiency criterion — yet each gives A and B wildly
          different amounts. Model: verification/model.py::contract_curve_point.
        </>
      }
    >
      <SliderField
        label="Person A's share of good X (starting point on the curve)"
        value={xA}
        min={0.5}
        max={9.5}
        step={0.1}
        onChange={setXA}
        format={(v) => v.toFixed(1)}
        hint="Dragging this traces a different Pareto-efficient allocation — all equally 'efficient', not equally fair."
      />
      <ChartFrame label={`Edgeworth box: person A has (${xA.toFixed(1)}, ${yA.toFixed(1)}) of (X, Y); the contract curve traces every efficient split.`} height={() => 280}>
        {(w, h) => {
          const m = { l: 40, r: 40, t: 20, b: 30 }
          const x = linear(0, totalX, m.l, w - m.r)
          const y = linear(0, totalY, h - m.b, m.t)
          const curvePts = curve.map((p) => `${x(p.x)},${y(p.y)}`).join(' ')
          return (
            <>
              <rect x={m.l} y={m.t} width={w - m.l - m.r} height={h - m.t - m.b} fill="none" className="stroke-line-strong" />
              <polyline points={curvePts} fill="none" className="stroke-accent" strokeWidth={2} />
              <circle cx={x(xA)} cy={y(yA)} r={6} className="fill-ink" />
              <text x={m.l} y={h - 6} className={AXIS_LABEL}>
                good X (A's share, left to right)
              </text>
            </>
          )
        }}
      </ChartFrame>
      <StatGrid cols={3} className="mt-4">
        <Stat label="Person A gets" value={`${xA.toFixed(1)} X, ${yA.toFixed(1)} Y`} />
        <Stat label="Person B gets" value={`${(totalX - xA).toFixed(1)} X, ${(totalY - yA).toFixed(1)} Y`} />
        <Stat label="MRS_A = MRS_B (efficiency check)" value={`${fmt2(mrsA)} = ${fmt2(mrsB)}`} emphasis />
      </StatGrid>
    </Figure>
  )
}

/* ----------------------------------------------- Figure 6: Ricardo-to-Emmanuel trade simulator */

function TradeSimulator() {
  const [wageA, setWageA] = useState(10)
  const [wageB, setWageB] = useState(10)
  const gains = useMemo(() => ricardoGains(80, 90, 120, 100), [])
  const terms = useMemo(() => unequalExchangeTerms(80, 100, wageA, wageB, 0.2), [wageA, wageB])

  return (
    <Figure
      idPrefix="ef-trade"
      number={NUM['trade-wage-simulator']}
      kind="Interactive"
      title="Who gets the gains from trade? From Ricardo's wine and cloth to Emmanuel's wages"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Ricardo's own numbers (Portugal: 80h wine, 90h cloth; England: 120h wine, 100h cloth) show a real,
          technology-only gain from specialization. Raising one country's wage, holding technology fixed, moves the
          terms of trade against the lower-wage country — Emmanuel's actual mechanism. Model:
          verification/model.py::ricardo_gains, unequal_exchange_terms.
        </>
      }
    >
      <StatGrid cols={3}>
        <Stat label="Total hours before specializing" value={`${gains.totalHoursBeforeSpecialization}h`} />
        <Stat label="Total hours after specializing" value={`${gains.totalHoursAfterSpecialization}h`} />
        <Stat label="Hours saved by trade (technology-only gain)" value={`${gains.hoursSaved}h`} emphasis />
      </StatGrid>
      <ControlGrid max={2} >
        <SliderField
          label="Country A's wage level"
          value={wageA}
          min={2}
          max={30}
          step={0.5}
          onChange={setWageA}
          format={(v) => `$${v.toFixed(1)}`}
          unit="$/hr"
        />
        <SliderField
          label="Country B's wage level"
          value={wageB}
          min={2}
          max={30}
          step={0.5}
          onChange={setWageB}
          format={(v) => `$${v.toFixed(1)}`}
          unit="$/hr"
        />
      </ControlGrid>
      <StatGrid cols={2} className="mt-4">
        <Stat
          label="Market exchange ratio (B's good per unit of A's good)"
          value={fmtRatio(terms.marketExchangeRatioBPerA)}
        />
        <Stat
          label="Wage-driven distortion vs. equal-wage (Ricardo) baseline"
          value={fmtRatio(terms.wageDrivenDistortion)}
          emphasis={Math.abs(terms.wageDrivenDistortion - 1) > 0.01}
          sub={
            Math.abs(terms.wageDrivenDistortion - 1) < 0.01
              ? 'Equal wages: the Ricardo baseline, no distortion.'
              : terms.wageDrivenDistortion > 1
                ? "Country A's higher wage shifts the terms of trade in A's favor."
                : "Country B's higher wage shifts the terms of trade in B's favor."
          }
        />
      </StatGrid>
    </Figure>
  )
}

/* ------------------------------------------------------- Cover illustration */

/**
 * Original cover: three overlapping circles (expectations / institutions / power), the article's
 * own three-layer thesis, rendered as geometry rather than any borrowed book illustration.
 * Theme-aware (tokens only); labels scale with the container.
 */
export function EconomicForcesCover() {
  const [ref, cw] = useContainerWidth(1200)
  const fs = Math.max(16, Math.min(32, (10 * 1200) / Math.max(cw, 1)))
  const W = 1200
  const H = 440
  const r = 150
  const cx = [460, 740, 600]
  const cy = [190, 190, 340]
  const labels = ['Expectations', 'Institutions', 'Power']
  return (
    <figure className="mt-10" ref={ref}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="ef-cover-desc" className="block h-auto w-full rounded-sm border border-line bg-paper">
        <desc id="ef-cover-desc">
          Illustration: three overlapping circles labelled Expectations, Institutions, and Power, representing the
          article's thesis that markets run on three separate mechanisms rather than one invisible hand.
        </desc>
        {cx.map((x, i) => (
          <circle key={i} cx={x} cy={cy[i]} r={r} className="fill-accent-soft stroke-accent" strokeWidth={2} opacity={0.75} />
        ))}
        {labels.map((l, i) => (
          <text
            key={l}
            x={cx[i]}
            y={i === 2 ? cy[i] + r + 36 : cy[i] - r - 14}
            textAnchor="middle"
            className="fill-ink font-mono"
            fontSize={fs}
          >
            {l}
          </text>
        ))}
        <text x={W / 2} y={60} textAnchor="middle" className="fill-ink font-serif" fontSize={fs * 1.3}>
          The Invisible Forces That Run the World
        </text>
      </svg>
      <figcaption className="mt-2 text-sm text-ink-faint">
        Cover: the article's own thesis — not one invisible hand, but three overlapping, nameable mechanisms.
      </figcaption>
    </figure>
  )
}

/* ------------------------------------------------------------- dispatch */

export function EconomicForcesVisual({ id }: { id: string }) {
  switch (id) {
    case 'three-layers-diagram':
      return <ThreeLayersDiagram />
    case 'arbitrage-discovery-game':
      return <ArbitrageGame />
    case 'confidence-velocity-simulator':
      return <ConfidenceSimulator />
    case 'commons-governance-simulator':
      return <CommonsGame />
    case 'edgeworth-efficiency-distribution-explorer':
      return <EdgeworthBox />
    case 'trade-wage-simulator':
      return <TradeSimulator />
    default:
      return null
  }
}
