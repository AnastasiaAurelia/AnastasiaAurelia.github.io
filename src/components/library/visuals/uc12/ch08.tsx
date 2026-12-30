import { useId, useMemo, useState, type ReactNode } from 'react'
import { ChartFrame, ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { Arr, ChartMarker, ClipBox, Fig, HRule, HatchDef, Lbl, Lines, SBar, Seg, Trace, VRule } from './shared'
import { LineKey } from '../uc11/labels'
import { HBracket } from '../uc11/draw'
import { RateTreeChart, type RateDot } from './rate-tree'
import {
  BURNOUT_PATH,
  CONVEXITY_RATES,
  DECK,
  TREE_DEFAULTS,
  best,
  burnout,
  callBoundary,
  convexityValue,
  marriage,
  rbDecision,
  redBlack,
  second,
  singleDraw,
  stopCount,
  treeValue,
  type ConvexityCurve,
  type Mode,
  type TreeParams,
} from './math-ch08'

type Pt = [number, number]
const lg = (v: number): number => Math.log10(v)
const f4 = (v: number | null): string => (v === null ? '—' : fmt(v, 4))

/* ───────────────────────── i8-1 ───────────────────────── */

const rampPct = (v: number): number => Math.round(100 * Math.sqrt(Math.max(0, v) / DECK))
const rampColour = (v: number): string => `color-mix(in srgb, var(--lib-c1) ${rampPct(v)}%, var(--color-paper))`
const RB_TICKS = [0, 1, 2, 5, 10, 15, 20, 26]

function HeatMap({ b, r, path, onPick }: { b: number; r: number; path: { b: number; r: number }[]; onPick: (b: number, r: number) => void }) {
  const hid = `uc12-rb-${useId().replace(/:/g, '')}`
  const { v, stop } = redBlack()
  return (
    <ChartFrame
      label={`Heat map of the value V(B, R) of the red and black card game for B and R from 0 to 26. Darker is worth more. Hatched cells are decks where you should stop. Current deck: ${b} black and ${r} red, value ${fmt(v[b][r], 4)}.`}
      height={(w) => 27 * Math.min(20, Math.max(4, Math.floor((w - 56) / 27))) + 52}
    >
      {(w) => {
        // Cell size follows the container (down to 4 px) so the map never outgrows it and gets scaled down.
        const s = Math.min(20, Math.max(4, Math.floor((w - 56) / 27)))
        const l = 44
        const t = 6
        const cx = (rr: number) => l + rr * s + s / 2
        const cy = (bb: number) => t + (DECK - bb) * s + s / 2
        // Smallest label step whose neighbours are >= 26 px apart; the last tick (26) is dropped when it would touch the previous one.
        const tickEvery = [2, 5, 10].find((e) => e * s >= 26) ?? 13
        const ticks = Array.from({ length: DECK + 1 }, (_, k) => k).filter((k) => k % tickEvery === 0 || (k === DECK && (DECK % tickEvery) * s >= 26))
        return (
          <g>
            <HatchDef id={hid} series="lib-c3" />
            {Array.from({ length: DECK + 1 }, (_, bb) =>
              Array.from({ length: DECK + 1 }, (_, rr) => (
                <g key={`${bb}-${rr}`}>
                  <rect
                    x={l + rr * s}
                    y={t + (DECK - bb) * s}
                    width={s}
                    height={s}
                    style={{ fill: stop[bb][rr] ? `url(#${hid})` : rampColour(v[bb][rr]), stroke: 'var(--color-paper)', cursor: 'pointer' }}
                    strokeWidth={0.75}
                    onClick={() => onPick(bb, rr)}
                  >
                    <title>{`B ${bb}, R ${rr}: V = ${fmt(v[bb][rr], 4)}${stop[bb][rr] ? ' (stop)' : ''}`}</title>
                  </rect>
                </g>
              )),
            )}
            {path.length > 1 ? <polyline points={path.map((p) => `${cx(p.r)},${cy(p.b)}`).join(' ')} className="fill-none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2.5} strokeLinejoin="round" /> : null}
            <rect x={l + r * s} y={t + (DECK - b) * s} width={s} height={s} className="fill-none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={3} pointerEvents="none" />
            <g className="fill-ink-muted" fontSize={11}>
              {ticks.map((k) => (
                  <g key={k}>
                    <text x={cx(k)} y={t + 27 * s + 14} textAnchor="middle">{k}</text>
                    <text x={l - 5} y={cy(k) + 4} textAnchor="end">{k}</text>
                  </g>
                ))}
              <text x={l + (27 * s) / 2} y={t + 27 * s + 30} textAnchor="middle" fontSize={12}>red cards left R</text>
              <text transform={`translate(11 ${t + (27 * s) / 2}) rotate(-90)`} textAnchor="middle" fontSize={12}>black cards left B</text>
            </g>
          </g>
        )
      }}
    </ChartFrame>
  )
}

function ColourBar() {
  return (
    <div className="mt-3 max-w-md">
      <p className="mb-1 text-sm text-ink-muted">value V(B, R), dollars</p>
      <div
        className="h-3 w-full rounded-[2px] border border-line"
        style={{ background: `linear-gradient(to right, ${Array.from({ length: 14 }, (_, i) => `${rampColour(((i / 13) ** 2) * DECK)} ${Math.round((i / 13) * 100)}%`).join(', ')})` }}
        role="img"
        aria-label="Colour scale from white for a value of 0 dollars to dark for 26 dollars, on a square-root ramp"
      />
      <div className="relative mt-0.5 h-5 text-[11px] text-ink-muted" aria-hidden="true">
        {RB_TICKS.map((tk) => (
          <span key={tk} className="absolute -translate-x-1/2" style={{ left: `${Math.sqrt(tk / DECK) * 100}%` }}>{tk}</span>
        ))}
      </div>
    </div>
  )
}

function I81Fig() {
  const [b, setB] = useState(DECK)
  const [r, setR] = useState(DECK)
  const [won, setWon] = useState(0)
  const [path, setPath] = useState([{ b: DECK, r: DECK }])
  const { v, c } = redBlack()
  const jump = (nb: number, nr: number) => {
    setB(nb)
    setR(nr)
    setWon(0)
    setPath([{ b: nb, r: nr }])
  }
  const draw = (black: boolean) => {
    const nb = black ? b - 1 : b
    const nr = black ? r : r - 1
    setB(nb)
    setR(nr)
    setWon((x) => x + (black ? 1 : -1))
    setPath((p) => [...p, { b: nb, r: nr }])
  }
  const dec = rbDecision(b, r)
  const decisionText = {
    draw: 'draw',
    stop: 'stop',
    indifferent: 'indifferent: stopping and drawing are worth the same',
    empty: 'deck empty: value 0',
    'only-red': 'stop: only red cards left',
    'only-black': 'draw: only black cards left',
  }[dec]
  const cont = c[b][r]
  const contText = b === 0 && r === 0 ? '—' : b === 0 ? 'not needed (V = 0)' : r === 0 ? 'not needed (V = B)' : f4(cont)
  const sd = singleDraw(b, r)
  return (
    <Fig
      id="i8-1"
      number="8.1"
      kind="Interactive"
      title="The red and the black: the value of every deck, and where to stop."
      note="Each cell is a deck with B black and R red cards left; its colour is the expected winnings from playing optimally from there, and hatched cells are decks where you should quit. Drawing black moves one row down, drawing red one column left. The single-draw value turns negative after the first black card, but V stays positive for five more blacks."
    >
      <HeatMap b={b} r={r} path={path} onPick={jump} />
      <ColourBar />
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <li className="flex items-baseline gap-2">
          <svg width="20" height="12" aria-hidden="true"><rect x="1" y="1" width="18" height="10" className="fill-none" style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.5} /></svg>
          <span>current deck</span>
        </li>
        <LegendItem series="lib-c3">hatched: stop ({stopCount()} of 676 decks with B, R ≥ 1)</LegendItem>
        <LegendItem series="lib-c4">path of draws so far</LegendItem>
      </ul>
      <div className="mt-4">
        <ControlGrid max={2}>
          <StrictSliderField name="B" label="Black cards left B" value={b} min={0} max={DECK} step={1} unit="cards" onChange={(x) => jump(x, r)} format={(x) => fmt(x, 0)} />
          <StrictSliderField name="R" label="Red cards left R" value={r} min={0} max={DECK} step={1} unit="cards" onChange={(x) => jump(b, x)} format={(x) => fmt(x, 0)} />
        </ControlGrid>
        <ButtonRow label="Draw cards">
          <ActionButton onClick={() => draw(true)} disabled={b === 0}>draw black</ActionButton>
          <ActionButton onClick={() => draw(false)} disabled={r === 0}>draw red</ActionButton>
          <ActionButton onClick={() => jump(DECK, DECK)}>full deck</ActionButton>
          <ResetButton onClick={() => jump(DECK, DECK)} />
        </ButtonRow>
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="Value V(B, R)" value={f4(v[b][r])} />
          <Stat label="Value of drawing now, Cont(B, R)" value={contText} />
          <Stat label="Single draw (B − R)/(B + R)" value={f4(sd)} />
          <Stat label="Decision" value={decisionText} emphasis />
          <Stat label="Running winnings so far" value={`${won < 0 ? '−' : ''}$${Math.abs(won)}`} />
        </StatGrid>
        {b + r === 0 ? <Lines><p>deck empty: value 0</p></Lines> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f8-1 ───────────────────────── */

const V1000 = marriage(1000)
const T50 = Array.from({ length: 50 }, (_, i) => i + 1)

function F81Fig() {
  const vPts = T50.map((t) => [t, V1000[t]] as Pt)
  const bPts = T50.map((t) => [t, best(t)] as Pt)
  const sPts = T50.map((t) => [t, second(t)] as Pt)
  const big = Array.from({ length: 901 }, (_, i) => 100 + i)
  return (
    <Fig
      id="f8-1"
      number="8.2"
      title="In the marriage problem, waiting optimally gets you nearly the best candidate chosen with hindsight."
      note="Suitabilities are independent and uniform on [0, 1]. The solid curve is what you expect by accepting a candidate exactly when she beats the value of continuing; the dashed curves are what you would get if you could see everyone first and take the best or the second best."
    >
      <ChartPlot
        x={[0, 51]}
        y={[0, 1]}
        xTicks={(w) => (w < 440 ? [0, 10, 20, 30, 40, 50] : [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50])}
        yTicks={[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1]}
        xFormat={(v) => String(v)}
        yFormat={(v) => fmt(v, 1)}
        xLabel="candidates left t"
        yLabel="expected suitability"
        label="Expected suitability of the optimal marriage strategy V(t) for 1 to 50 candidates left, with the hindsight benchmarks best of t, t over t plus 1, and second best of t, t minus 1 over t plus 1. V(1) 0.5, V(2) 0.625, V(3) 0.6953, V(4) 0.7417, V(10) 0.8611, V(20) 0.9199, V(50) 0.9641. V stays above the second-best benchmark and never exceeds the best."
        height={(w) => Math.min(420, Math.max(290, w * 0.65))}
      >
        {(c) => (
          <g>
            <Trace pts={bPts} c={c} series="lib-c2" width={2} dashed />
            <Trace pts={sPts} c={c} series="lib-c3" width={2} dashed />
            <Trace pts={vPts} c={c} series="lib-c1" width={2.5} />
            {vPts.map((p) => (
              <ChartMarker key={p[0]} c={c} at={p} series="lib-c1" size={2.6} title={`V(${p[0]}) = ${fmt(p[1], 4)}`} />
            ))}
            <ChartMarker c={c} at={[1, 0]} series="lib-c3" size={3.5} title="second best of 1 = 0" />
            <ChartMarker c={c} at={[1, 0.5]} series="lib-c2" size={3.5} title="best of 1 = 0.5" />
            <Arr c={c} from={[8.5, 0.5]} to={[3.15, 0.685]} series="muted" />
            <Lbl c={c} at={[8.5, 0.5]} dx={4} dy={4} size={11}>threshold with 4 left</Lbl>
            <Lbl c={c} at={[8.5, 0.5]} dx={4} dy={18} size={11}>= V(3) = 0.695</Lbl>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">optimal value V(t)</LegendItem>
        <LineKey series="lib-c2" style="dashed">best of t (hindsight), t/(t + 1)</LineKey>
        <LineKey series="lib-c3" style="dashed">second best of t (hindsight), (t − 1)/(t + 1)</LineKey>
      </ul>
      <p className="label-mono mb-1 mt-5 text-ink-muted">Inset: many candidates, t = 100 to 1000 (log axis)</p>
      <ChartPlot
        x={[2, 3]}
        y={[0.975, 1]}
        xTicks={[100, 200, 500, 1000].map(lg)}
        yTicks={[0.975, 0.98, 0.985, 0.99, 0.995, 1]}
        xFormat={(v) => String(Math.round(Math.pow(10, v)))}
        yFormat={(v) => fmt(v, 3)}
        xLabel="candidates left t (log scale)"
        label="Inset for 100 to 1000 candidates on a log axis: V(100) 0.98121 against second best 99 over 101, 0.98020; V(1000) 0.998017 against 999 over 1001, 0.998002. The optimal value stays just above the second-best benchmark."
        height={(w) => Math.min(300, Math.max(220, w * 0.42))}
        padRight={30}
      >
        {(c) => (
          <g>
            <Trace pts={big.map((t) => [lg(t), best(t)] as Pt)} c={c} series="lib-c2" width={2} dashed />
            <Trace pts={big.map((t) => [lg(t), second(t)] as Pt)} c={c} series="lib-c3" width={2} dashed />
            <Trace pts={big.map((t) => [lg(t), V1000[t]] as Pt)} c={c} series="lib-c1" width={2.5} />
            {[100, 1000].map((t) => (
              <g key={t}>
                <ChartMarker c={c} at={[lg(t), V1000[t]]} series="lib-c1" size={4} />
                <ChartMarker c={c} at={[lg(t), second(t)]} series="lib-c3" size={3.5} />
              </g>
            ))}
            <Lbl c={c} at={[2, V1000[100]]} dx={8} dy={-8} series="lib-c1" size={11}>V(100) = 0.98121</Lbl>
            <Lbl c={c} at={[2, second(100)]} dx={8} dy={20} series="lib-c3" size={11}>99/101 = 0.98020</Lbl>
            <Lbl c={c} at={[3, V1000[1000]]} dx={-8} dy={20} anchor="end" series="lib-c1" size={11}>V(1000) = 0.998017</Lbl>
            <Lbl c={c} at={[3, second(1000)]} dx={-8} dy={34} anchor="end" series="lib-c3" size={11}>999/1001 = 0.998002</Lbl>
          </g>
        )}
      </ChartPlot>
    </Fig>
  )
}

/* ───────────────────────── f8-2 ───────────────────────── */

const BOND_TREE = treeValue(TREE_DEFAULTS.bond)

function dotsOf(res: ReturnType<typeof treeValue>): RateDot[] {
  return res.nodes.flatMap((row) => row.map((n) => ({ t: n.t, rate: n.r * 100, exercise: n.exercise })))
}

function F82Fig() {
  const dots = useMemo(() => dotsOf(BOND_TREE), [])
  const bd = useMemo(() => callBoundary(BOND_TREE), [])
  const step = useMemo(() => {
    const pts: Pt[] = []
    bd.forEach((n, t) => {
      if (n) pts.push([t - 0.45, lg(n.r * 100)], [t + 0.45, lg(n.r * 100)])
    })
    return pts
  }, [bd])
  return (
    <Fig
      id="f8-2"
      number="8.3"
      title="Where the issuer of the 9 percent callable bond calls: the call region widens toward maturity."
      note="Each dot is a possible interest rate at a date in the lecture's tree (8 percent start, volatility 16 percent, no drift). Filled dots are where optimal backward induction says the issuer should pay 100 and retire the bond; the region creeps upward toward the coupon as the time left for rates to rise runs out."
    >
      <RateTreeChart
        dots={dots}
        dateMax={30}
        label={`Binomial interest-rate tree for dates 0 to 29, rates on a log axis in percent. ${BOND_TREE.exerciseCount} nodes are call nodes (filled). There is no call at dates 0 and 1; the highest call rate is 5.809 percent at date 2, 6.817 percent at odd dates from 5 to 25, 8 percent at date 26 and 6.817 percent at date 29. Reference lines at the 9 percent coupon and the 8 percent starting rate.`}
        height={(w) => Math.min(520, Math.max(340, w * 0.85))}
      >
        {(c) => (
          <g>
            <HRule c={c} y={lg(9)} series="lib-c2" />
            <HRule c={c} y={lg(8)} series="muted" dotted />
            <Trace pts={step} c={c} series="lib-c3" width={2.5} />
            <Lbl c={c} at={[30.5, lg(9)]} anchor="end" dy={-5} series="lib-c2" size={11}>coupon 9%</Lbl>
            <Lbl c={c} at={[30.5, lg(8)]} anchor="end" dy={14} size={11}>start 8%</Lbl>
            <Seg c={c} a={[1, lg(6.817)]} b={[1, lg(0.42)]} series="muted" width={1} />
            <Lbl c={c} at={[0.3, lg(0.42)]} dy={14} size={11}>(1, 0) 6.817%: continue, worth 99.97</Lbl>
            <Seg c={c} a={[5, lg(6.817)]} b={[5, lg(0.2)]} series="muted" width={1} />
            <Lbl c={c} at={[0.3, lg(0.2)]} dy={14} size={11}>(5, 2) 6.817%: call (continuation 100.03)</Lbl>
            <Lbl c={c} at={[26, lg(8)]} anchor="end" dx={-9} dy={-9} series="lib-c3" size={11}>(26, 13) 8%: call</Lbl>
          </g>
        )}
      </RateTreeChart>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <li className="flex items-center gap-2">
          <svg width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="4" style={{ fill: 'var(--lib-c3)', stroke: 'var(--lib-c3)' }} /></svg>
          call
        </li>
        <li className="flex items-center gap-2">
          <svg width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="4" style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c1)' }} strokeWidth={1.5} /></svg>
          continue
        </li>
        <LineKey series="lib-c2" style="dashed">coupon 9%</LineKey>
        <LineKey style="dotted">starting rate 8%</LineKey>
        <LineKey series="lib-c3">highest call rate at each date</LineKey>
      </ul>
      <p className="mt-2 text-sm text-ink-muted">{BOND_TREE.exerciseCount} call nodes in all. Nodes with very high rates are drawn too; none of them is a call node.</p>
    </Fig>
  )
}

/* ───────────────────────── i8-2 ───────────────────────── */

function I82Fig() {
  const [mode, setMode] = useState<Mode>('bond')
  const [p, setP] = useState<TreeParams>(TREE_DEFAULTS.bond)
  const set = (k: 'rate' | 'r0' | 'sigma' | 'drift' | 'N') => (v: number) => setP((q) => ({ ...q, [k]: v }))
  const res = useMemo(() => treeValue(p), [p])
  const dots = useMemo(() => dotsOf(res), [res])
  const ok = Number.isFinite(res.vnc) && Number.isFinite(res.vc)
  const word = p.mode === 'bond' ? 'call' : 'prepay'
  const yMaxBar = niceTicks(0, Math.max(100, res.vnc) * 1.1, 5)
  return (
    <Fig
      id="i8-2"
      number="8.4"
      kind="Interactive"
      title="Value a callable bond or a mortgage on the interest-rate tree."
      note="Each node is a possible one-year interest rate. The issuer or homeowner compares paying the balance now with the expected discounted cost of continuing, and backward induction from maturity finds the cheaper choice everywhere; filled nodes are where stopping is optimal."
    >
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-sm text-ink">Mode</span>
        <Toggle
          label="Mode"
          value={mode}
          onChange={(m) => {
            setMode(m as Mode)
            setP(TREE_DEFAULTS[m as Mode])
          }}
          options={[
            { value: 'bond', label: 'callable bond' },
            { value: 'mortgage', label: 'mortgage' },
          ]}
        />
      </div>
      <p className="mb-3 text-sm text-ink-muted" role="status">
        {p.mode === 'bond' ? `Callable bond: pays a coupon of ${fmt(p.rate, 2)} each year plus 100 at date ${p.N}; the issuer may call at 100.` : `Mortgage: level payment ${res.X === null ? '—' : fmt(res.X, 4)} per 100 borrowed; the homeowner may prepay the remaining balance.`}
        {p.sigma === 0 ? ' No uncertainty: exercise only if continuing costs more than the balance.' : ''}
      </p>
      {!ok ? (
        <p className="mb-3 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">rate out of range</p>
      ) : (
        <>
          <RateTreeChart
            dots={dots}
            dateMax={p.N}
            label={`Interest-rate tree for the ${p.mode === 'bond' ? 'callable bond' : 'mortgage'} over ${p.N} dates: ${res.exerciseCount} ${word} nodes (filled), the first at date ${res.firstExercise ?? 'none'}. Value without the option ${fmt(res.vnc, 3)}, with the option ${fmt(res.vc, 3)}.`}
          />
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
            <li className="flex items-center gap-2">
              <svg width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="4" style={{ fill: 'var(--lib-c3)', stroke: 'var(--lib-c3)' }} /></svg>
              {word} (stopping is optimal)
            </li>
            <li className="flex items-center gap-2">
              <svg width="14" height="14" aria-hidden="true"><circle cx="7" cy="7" r="4" style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c1)' }} strokeWidth={1.5} /></svg>
              continue
            </li>
          </ul>
          <p className="label-mono mb-1 mt-4 text-ink-muted">Value at the root against the balance of 100</p>
          <ChartPlot
            x={[0, 3]}
            y={[0, yMaxBar[yMaxBar.length - 1]]}
            xTicks={[1, 2]}
            yTicks={yMaxBar}
            xFormat={(v) => (v === 1 ? 'without option' : 'with option')}
            yFormat={(v) => fmt(v, 0)}
            label={`Bars: value without the option ${fmt(res.vnc, 3)} and with optimal exercise ${fmt(res.vc, 3)}, against a reference line at 100.`}
            height={(w) => Math.min(260, Math.max(190, w * 0.4))}
          >
            {(c) => (
              <g>
                <SBar c={c} x={1} w={0.8} to={res.vnc} series="lib-c1" title={`without option: ${fmt(res.vnc, 3)}`} />
                <SBar c={c} x={2} w={0.8} to={res.vc} series="lib-c3" title={`with option: ${fmt(res.vc, 3)}`} />
                <HRule c={c} y={100} series="lib-c2" />
                <Lbl c={c} at={[1, res.vnc]} anchor="middle" dy={-6} size={11}>{fmt(res.vnc, 3)}</Lbl>
                <Lbl c={c} at={[2, res.vc]} anchor="middle" dy={-6} size={11}>{fmt(res.vc, 3)}</Lbl>
                <Lbl c={c} at={[3, 100]} anchor="end" dx={-4} dy={-5} series="lib-c2" size={11}>balance 100</Lbl>
              </g>
            )}
          </ChartPlot>
        </>
      )}
      <div className="mt-4">
        <ControlGrid max={3}>
          <StrictSliderField name={p.mode === 'bond' ? 'coupon' : 'mortgage rate'} label={p.mode === 'bond' ? 'Coupon c' : 'Mortgage rate M'} value={p.rate} min={1} max={15} step={0.25} unit="percent" onChange={set('rate')} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="r0" label="Starting rate r0" value={p.r0} min={0.5} max={15} step={0.25} unit="percent" onChange={set('r0')} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="σ" label="Volatility σ" value={p.sigma} min={0} max={40} step={1} unit="percent" onChange={set('sigma')} format={(v) => fmt(v, 0)} />
          <StrictSliderField name="d" label="Drift d" value={p.drift} min={-2} max={2} step={0.1} unit="percent per year" onChange={set('drift')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="N" label="Maturity N" value={p.N} min={1} max={40} step={1} unit="years" onChange={set('N')} format={(v) => fmt(v, 0)} />
        </ControlGrid>
        <div className="mt-4">
          <ResetButton onClick={() => setP(TREE_DEFAULTS[mode])} />
        </div>
      </div>
      {ok ? (
        <div className="mt-5">
          <StatGrid cols={3}>
            <Stat label="Value without option V_NC(root)" value={fmt(res.vnc, 3)} />
            <Stat label="Value with optimal exercise V_C(root)" value={fmt(res.vc, 3)} sub={res.immediate ? 'exercised immediately' : undefined} />
            <Stat label="Option value" value={fmt(res.option, 3)} sub={`${fmt(res.option, 3)}% of 100`} />
            <Stat label={`Number of ${word} nodes`} value={String(res.exerciseCount)} />
            <Stat label={`First date with a ${word} node`} value={res.firstExercise === null ? 'none' : String(res.firstExercise)} />
            {res.X !== null ? <Stat label="Level payment X" value={fmt(res.X, 4)} /> : null}
          </StatGrid>
        </div>
      ) : null}
    </Fig>
  )
}

/* ───────────────────────── f8-3 ───────────────────────── */

const BURN = burnout()
const rightY = (rate: number): number => ((rate - 3) / 4) * 80

function F83Fig() {
  const rows = BURN
  return (
    <Fig
      id="f8-3"
      number="8.5"
      title="Burnout: a pool that has been through a refinancing wave prepays more slowly at the same rate."
      evidence="SYNTHESIS"
      note="Bars show what share of the remaining balance the three-type pool prepays along one interest-rate path; the dashed line is the old-fashioned prepayment function, which depends only on the current rate. The types and their parameters are the author's illustration, not the lecture's estimates."
    >
      <ChartPlot
        x={[0.4, 8.6]}
        y={[0, 92]}
        xTicks={[1, 2, 3, 4, 5, 6, 7, 8]}
        yTicks={[0, 10, 20, 30, 40, 50, 60, 70, 80]}
        xFormat={(v) => String(v)}
        yFormat={(v) => `${fmt(v, 0)}%`}
        xLabel="date"
        yLabel="prepayment rate"
        padRight={58}
        label={`Prepayment along the path down, down, up, up, down, down, up, up. Agent-based pool prepayment rate by date 1 to 8: ${rows.map((r) => fmt(r.pool, 2)).join(', ')} percent. Prepayment function: ${rows.map((r) => fmt(r.psi, 2)).join(', ')} percent. Interest rate: ${rows.map((r) => fmt(r.rate, 3)).join(', ')} percent. At date 2 the rate is 4.02 percent and 31.5 percent prepay; at date 6 the same rate gives only 24.8 percent.`}
        height={(w) => Math.min(430, Math.max(310, w * 0.68))}
      >
        {(c) => (
          <g>
            {rows.map((r) => (
              <g key={r.date}>
                <SBar c={c} x={r.date} w={0.6} to={r.pool} series="lib-c1" title={`date ${r.date}: pool ${fmt(r.pool, 2)}%`} />
                <Lbl c={c} at={[r.date, r.pool]} anchor="middle" dy={-6} size={11}>{fmt(r.pool, 1)}</Lbl>
              </g>
            ))}
            <Trace pts={rows.map((r) => [r.date, r.psi] as Pt)} c={c} series="lib-c2" width={2} dashed />
            {rows.map((r) => (
              <ChartMarker key={`p${r.date}`} c={c} at={[r.date, r.psi]} series="lib-c2" size={4} title={`date ${r.date}: function ${fmt(r.psi, 2)}%`} />
            ))}
            <Trace pts={rows.map((r) => [r.date, rightY(r.rate)] as Pt)} c={c} series="lib-c4" width={2} />
            {rows.map((r) => (
              <ChartMarker key={`r${r.date}`} c={c} at={[r.date, rightY(r.rate)]} series="lib-c4" size={3} shape="diamond" title={`date ${r.date}: rate ${fmt(r.rate, 3)}%`} />
            ))}
            {[3, 4, 5, 6, 7].map((rt) => (
              <text key={rt} x={c.box.r + 6} y={c.sy(rightY(rt)) + 4} fontSize={11} style={{ fill: 'var(--lib-c4)' }}>{rt}%</text>
            ))}
            <text transform={`translate(${c.box.r + 46} ${(c.box.t + c.box.b) / 2}) rotate(90)`} textAnchor="middle" fontSize={12} className="fill-ink-muted">interest rate</text>
            {[2, 6].map((d) => (
              <g key={d}>
                <HBracket x1={c.sx(d - 0.38)} x2={c.sx(d + 0.38)} y={c.sy(80)} dir={1} series="lib-ink" />
                <text x={c.sx(d)} y={c.sy(80) - 26} textAnchor="middle" fontSize={11} fontWeight={600} style={{ fill: 'var(--color-ink)' }}>rate {fmt(rows[d - 1].rate, 2)}%:</text>
                <text x={c.sx(d)} y={c.sy(80) - 12} textAnchor="middle" fontSize={11} fontWeight={600} style={{ fill: 'var(--color-ink)' }}>{fmt(rows[d - 1].pool, 1)}% prepay</text>
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">agent-based pool (left axis)</LegendItem>
        <LineKey series="lib-c2" style="dashed">prepayment function of the rate alone (left axis)</LineKey>
        <LineKey series="lib-c4">interest rate (right axis)</LineKey>
      </ul>
      <p className="mt-2 text-sm text-ink-muted">Path of moves: {BURNOUT_PATH.split('').join(', ')} (D down, U up). The rate is 4.02 percent at dates 2 and 6; the pool prepays 31.5 percent the first time and 24.8 percent the second, while the function predicts 67.4 percent both times.</p>
    </Fig>
  )
}

/* ───────────────────────── f8-4 ───────────────────────── */

const CURVES: { key: ConvexityCurve; series: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'; label: string }[] = [
  { key: 'never', series: 'lib-c1', label: 'never prepays' },
  { key: 'optimal', series: 'lib-c2', label: 'optimal prepayer' },
  { key: 'pool', series: 'lib-c3', label: 'three-type pool' },
  { key: 'variant', series: 'lib-c4', label: 'pool with attention rising with the gain' },
]

function F84Fig() {
  const data = useMemo(() => CURVES.map((k) => ({ ...k, pts: CONVEXITY_RATES.map((r) => [r, convexityValue(k.key, r / 100)] as Pt) })), [])
  const exit = data[0].pts.find((p) => p[1] <= 220)
  return (
    <Fig
      id="f8-4"
      number="8.6"
      title="Negative convexity: the mortgage's value stops rising when rates fall."
      evidence="SYNTHESIS"
      note="The horizontal axis is today's one-year rate; each curve is the lender's value of the same mortgage under a different model of borrower behaviour. The pool types and the attention variant are the author's constructions, built to show which assumption produces the hump the lecturer describes."
    >
      <ChartPlot
        x={[1, 14]}
        y={[60, 220]}
        xTicks={(w) => (w < 440 ? [2, 4, 6, 8, 10, 12, 14] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14])}
        yTicks={[60, 80, 100, 120, 140, 160, 180, 200, 220]}
        xFormat={(v) => `${v}%`}
        yFormat={(v) => fmt(v, 0)}
        xLabel="today's one-year rate r"
        yLabel="value per 100 of balance"
        label="Lender's value per 100 of balance of a fresh 30-year 8 percent mortgage against today's one-year rate from 1 to 14 percent, for four models of borrower behaviour. At 2, 4, 6, 8, 10 percent: never prepays 192.69, 149.30, 120.59, 100.29, 85.29; optimal prepayer 100.00, 100.00, 98.84, 89.86, 79.78; three-type pool 108.67, 105.10, 101.02, 90.95, 80.37; pool with attention rising with the gain 100.92, 101.26, 99.77, 90.34, 80.08. The optimal prepayer is capped at the balance of 100."
        height={(w) => Math.min(460, Math.max(310, w * 0.72))}
      >
        {(c) => (
          <g>
            <HRule c={c} y={100} series="muted" dotted />
            <VRule c={c} x={8} series="muted" dotted />
            <ClipBox c={c}>
              {data.map((k) => (
                <Trace key={k.key} pts={k.pts} c={c} series={k.series} width={2.5} />
              ))}
            </ClipBox>
            {exit && exit[0] > 1 ? (
              <g>
                <Arr c={c} from={[exit[0] - 0.05, 205]} to={[exit[0] - 0.4, 219]} series="lib-c1" />
                <Lbl c={c} at={[exit[0], 214]} dx={4} dy={4} series="lib-c1" size={11}>never-prepay curve leaves the chart</Lbl>
              </g>
            ) : null}
            <Lbl c={c} at={[1, 100]} dx={6} dy={16} series="lib-c2" size={11}>cap at the balance</Lbl>
            <Lbl c={c} at={[8, 60]} dx={5} dy={-6} size={11}>mortgage rate 8%</Lbl>
            <Lbl c={c} at={[14, 100]} anchor="end" dx={-4} dy={-5} size={11}>balance 100</Lbl>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        {CURVES.map((k) => (
          <LegendItem key={k.key} series={k.series}>
            {k.label}
          </LegendItem>
        ))}
      </ul>
    </Fig>
  )
}

export function Ch08Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'i8-1':
      return <I81Fig />
    case 'f8-1':
      return <F81Fig />
    case 'f8-2':
      return <F82Fig />
    case 'i8-2':
      return <I82Fig />
    case 'f8-3':
      return <F83Fig />
    case 'f8-4':
      return <F84Fig />
    default:
      return null
  }
}
