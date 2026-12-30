import { useMemo, useState } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { Area, ClipG, Curve, Fig, HaloText, Hint, Panel, Pt, STROKE, Seg, Status, VLine, boxSw, f, useSvgId } from './shared'
import { DText, roleColour } from './diagram'
import { CldDiagram, SymbolKey } from './cld'
import { LoopMark } from './diagram'
import { LOOP_LABELS, PEOPLE_EXPRESS, PEOPLE_EXPRESS_NARROW, STOCK_NODES, labelText } from './cld-data-c'
import {
  ADEQUATE,
  DATES,
  DOMINANCE,
  EMPLOYEES,
  F133_GROWTHS,
  F133_TAU,
  FARE_COMP,
  FARE_PE,
  FLEET,
  I131_DEFAULT,
  I131_T_MAX,
  LOAD,
  NEG_LINKS,
  PHASES,
  PROFIT,
  Q_ACTUAL,
  Q_PERCEIVED,
  RATIO,
  T_END,
  T_START,
  TURN_T,
  WEEK,
  X_RANGE,
  dominanceAt,
  growthRate,
  hiddenGap,
  i131,
  i131Curves,
  keyPts,
  lambdaOf,
  optimalAhead,
  ratioAt,
  rStar,
  ribbonTimes,
  type StaffParams,
} from './math-ch13'

const YEAR_TICKS = [1981, 1982, 1983, 1984, 1985, 1986, 1987]
const yr = (v: number) => String(v)
const DATE_KEY = DATES.map((d) => `${d.short}: ${d.text}`).join('; ')

/* ───────────────────────── f13-1 ───────────────────────── */

interface Sketch {
  title: string
  y: [number, number]
  ticks: number[]
  fmt?: (v: number) => string
  body: (c: Parameters<Parameters<typeof ChartPlot>[0]['children']>[0]) => React.ReactNode
  summary: string
  footer?: string
}

const curve = (v: readonly number[]) => keyPts(v)

const SKETCHES: Sketch[] = [
  {
    title: 'Aircraft in the fleet (index, 100 = peak)',
    y: [0, 110],
    ticks: [0, 50, 100],
    summary: 'rises steeply to a peak in 1985, then falls',
    body: (c) => <Curve c={c} pts={curve(FLEET)} series="lib-c1" />,
  },
  {
    title: 'Employees (index, 100 = peak)',
    y: [0, 110],
    ticks: [0, 50, 100],
    summary: 'rises to a peak in 1985, then falls',
    body: (c) => <Curve c={c} pts={curve(EMPLOYEES)} series="lib-c2" />,
  },
  {
    title: 'Employees per aircraft (people per aircraft)',
    y: [30, 60],
    ticks: [30, 40, 50, 60],
    summary: 'starts falling from 55 before the fleet peaks, reaches 38 in 1985.8, then recovers to 45',
    body: (c) => (
      <g>
        <Seg c={c} a={[T_START, 55]} b={[T_END, 55]} dash="6 4" />
        <HaloText x={c.sx(1984.15)} y={c.sy(55) - 6} size={11}>
          target at takeover
        </HaloText>
        <Curve c={c} pts={curve(RATIO)} series="lib-c2" />
      </g>
    ),
  },
  {
    title: 'Workweek (hours per week per employee)',
    y: [35, 65],
    ticks: [40, 50, 60],
    summary: 'rises from 40 to 57.9 hours in 1985.8, then eases to 48.9',
    body: (c) => <Curve c={c} pts={curve(WEEK)} series="lib-c3" />,
  },
  {
    title: 'Service quality perceived by customers (index, target 1.0)',
    y: [0.4, 1.1],
    ticks: [0.4, 0.6, 0.8, 1.0],
    fmt: (v) => v.toFixed(1),
    summary: 'perceived quality falls later than actual quality, which turns down first',
    body: (c) => (
      <g>
        <Curve c={c} pts={curve(Q_ACTUAL)} series="muted" width={1.5} />
        <Curve c={c} pts={curve(Q_PERCEIVED)} series="lib-c3" />
      </g>
    ),
    footer: 'Thick curve: perceived quality. Thin grey curve: actual quality, q = ratio / 55, which turns down earlier.',
  },
  {
    title: 'Fares (dollars per seat-mile)',
    y: [0, 0.2],
    ticks: [0, 0.05, 0.1, 0.15, 0.2],
    fmt: (v) => v.toFixed(2),
    summary: 'People Express at 0.09, competitors at 0.16 (initial positioning)',
    body: (c) => (
      <g>
        <Seg c={c} a={[T_START, FARE_COMP]} b={[T_END, FARE_COMP]} series="muted" width={2.25} />
        <Seg c={c} a={[T_START, FARE_PE]} b={[T_END, FARE_PE]} series="lib-c1" width={2.25} />
        <HaloText x={c.sx(1982.3)} y={c.sy(FARE_COMP) - 6} size={11}>
          competitors 0.16
        </HaloText>
        <HaloText x={c.sx(1982.3)} y={c.sy(FARE_PE) - 6} size={11} series="lib-c1">
          People Express 0.09
        </HaloText>
      </g>
    ),
    footer: 'Later paths: draw your own from the simulator.',
  },
  {
    title: 'Load factor (fraction of seats filled)',
    y: [0.4, 0.9],
    ticks: [0.4, 0.5, 0.6, 0.7, 0.8, 0.9],
    fmt: (v) => v.toFixed(1),
    summary: 'rises to 0.75 in 1984, then falls to 0.58',
    body: (c) => <Curve c={c} pts={curve(LOAD)} series="lib-c1" />,
  },
  {
    title: 'Profit (index, 0 = break-even)',
    y: [-120, 80],
    ticks: [-100, -50, 0, 50],
    summary: 'rises to 60 in 1985.8, then collapses to −100',
    body: (c) => (
      <g>
        <Seg c={c} a={[X_RANGE[0], 0]} b={[X_RANGE[1], 0]} dash="2 3" />
        <Curve c={c} pts={curve(PROFIT)} series="lib-c4" />
      </g>
    ),
  },
]

function F131Fig() {
  return (
    <Fig id="f13-1" number="13.1" title="Hypothesised reference modes for People Express, 1981 to 1987: eight panels on one time axis." evidence={['SYNTHESIS']} note="Each panel has its own units; only the time axis is shared. Curves are the author's qualitative hypotheses; only the three dates are from the course. Notice that employees per aircraft turns down before the fleet peaks, and perceived quality turns down after actual quality.">
      <div className="@container">
        <div className="grid gap-x-4 gap-y-5 @xl:grid-cols-2">
          {SKETCHES.map((p) => (
            <Panel key={p.title} title={p.title} footer={p.footer}>
              <ChartPlot x={X_RANGE} y={p.y} xTicks={YEAR_TICKS} xFormat={yr} yTicks={p.ticks} yFormat={p.fmt} height={() => 170} label={`${p.title}, 1981 to 1987, sketch, not data: ${p.summary}. Vertical dotted lines mark ${DATE_KEY}.`}>
                {(c) => (
                  <g>
                    {DATES.map((d) => (
                      <g key={d.short}>
                        <VLine c={c} x={d.t} dash="2 3" />
                        <HaloText x={c.sx(d.t) + 3} y={c.box.t + 12} size={11}>
                          {d.short}
                        </HaloText>
                      </g>
                    ))}
                    {p.body(c)}
                    <HaloText x={c.box.r - 4} y={c.box.b - 6} anchor="end" size={11}>
                      sketch, not data
                    </HaloText>
                  </g>
                )}
              </ChartPlot>
            </Panel>
          ))}
        </div>
      </div>
      <p className="mt-3 text-sm leading-snug text-ink-muted">Dotted lines in every panel: {DATE_KEY}.</p>
    </Fig>
  )
}

/* ───────────────────────── f13-2 ───────────────────────── */

const NEG_ROWS = Object.entries(NEG_LINKS)

const PE_KEY = [
  { sym: 'MK', text: 'Marketing spending' },
  { sym: 'REV', text: 'Revenue' },
  { sym: 'PRO', text: 'Profit' },
  { sym: 'PAS', text: 'Passengers carried' },
  { sym: 'APU', text: 'Aircraft purchases' },
  { sym: 'LF', text: 'Load factor' },
  { sym: 'PEF', text: 'PE fare (input, dashed)' },
  { sym: 'CF', text: 'Competitor fare (input, dashed)' },
  { sym: 'AC', text: 'Aircraft (stock)' },
  { sym: 'SQ', text: 'Service quality perceived by customers' },
  { sym: 'EPA', text: 'Employees per aircraft' },
  { sym: 'WW', text: 'Workweek' },
  { sym: 'EMP', text: 'Employees (stock)' },
  { sym: 'TO', text: 'Turnover' },
  { sym: 'HI', text: 'Hiring' },
  { sym: 'R1', text: 'Growth financed by profit' },
  { sym: 'R2', text: 'Marketing' },
  { sym: 'R3', text: 'Burnout spiral' },
  { sym: 'B1', text: 'Empty seats' },
  { sym: 'B2', text: 'Quality erosion' },
  { sym: 'B3', text: 'Hiring catches up' },
]

/** Loop symbols for the narrow drawing: code, centre and direction of travel. */
const NARROW_MARKS = [
  { code: 'R1', x: 178, y: 122, cw: true },
  { code: 'R2', x: 116, y: 108, cw: false },
  { code: 'B1', x: 268, y: 250, cw: true },
  { code: 'B2', x: 120, y: 300, cw: true },
  { code: 'B3', x: 190, y: 600, cw: false },
  { code: 'R3', x: 128, y: 497, cw: false },
]

function F132Fig() {
  const nodes = Object.fromEntries(PEOPLE_EXPRESS.nodes.map((n) => [n.id, n]))
  return (
    <Fig id="f13-2" number="13.2" title="The one-page causal loop diagram of People Express: three growth loops, three limits." evidence={['SYNTHESIS']} note="Plus sign: both variables move the same way; minus sign: they move oppositely. A loop with an even number of minus links is reinforcing (R), with an odd number balancing (B). Double bars mark delays. This is a hypothesis about structure, not an official solution.">
      <CldDiagram
        layout={PEOPLE_EXPRESS}
        minWidth={780}
        maxWidth={850}
        narrow={{
          layout: PEOPLE_EXPRESS_NARROW,
          maxWidth: 420,
          over: (
            <g>
              {NARROW_MARKS.map((m) => (
                <LoopMark key={m.code} cx={m.x} cy={m.y} r={15} clockwise={m.cw} code={m.code} role={m.code[0] === 'R' ? 'c1' : 'c2'} />
              ))}
            </g>
          ),
          after: (
            <>
              <SymbolKey title="Key to the symbols of the People Express diagram" items={PE_KEY} />
              <p className="mt-2 text-sm italic text-ink-muted">Dynamic hypothesis built by the author; polarity of every link given in the text.</p>
            </>
          ),
        }}
        label="Causal loop diagram of People Express with 15 variables and 21 links. Reinforcing loops: R1 growth financed by profit (Profit, Aircraft purchases, Aircraft, Passengers carried, Revenue), R2 marketing (Revenue, Marketing spending, Passengers carried) and R3 burnout spiral (Employees, Employees per aircraft, Workweek, Turnover). Balancing loops: B1 empty seats (Aircraft, Load factor, Profit, Aircraft purchases), B2 quality erosion (Aircraft, Employees per aircraft, Workweek, Service quality perceived by customers, Passengers carried, Revenue, Profit, Aircraft purchases) and B3 hiring catches up (Employees per aircraft, Hiring, Employees). Delays on Hiring to Employees, Service quality to Passengers carried, and Aircraft purchases to Aircraft. PE fare and Competitor fare are inputs to Passengers carried outside every loop."
        over={
          <g>
            {STOCK_NODES.map((id) => (
              <DText key={id} x={nodes[id].x} y={nodes[id].y + 20} lines={['stock']} size={12} italic role="muted" />
            ))}
            {LOOP_LABELS.map((l) => {
              const role = l.kind === 'R' ? 'c1' : 'c2'
              const t = labelText(l)
              return (
                <g key={l.code}>
                  <LoopMark cx={l.x} cy={l.y} clockwise={l.clockwise} code={l.code} role={role} />
                  <DText x={t.x} y={t.y} lines={l.lines} anchor={t.anchor} size={13} lh={16} role={role} bold />
                </g>
              )
            })}
            <DText x={20} y={1070} lines={['Dynamic hypothesis built by the author;', 'polarity of every link given in the text']} anchor="start" size={12} lh={15} italic role="muted" />
          </g>
        }
      />
      <div className="mt-4 overflow-x-auto" tabIndex={0} role="group" aria-label="Negative links per loop (scrolls sideways on narrow screens)">
        <table className="min-w-[28rem] border-collapse text-sm text-ink [overflow-wrap:normal] [word-break:normal]">
          <caption className="label-mono pb-1 text-left text-ink-muted">Negative links per loop</caption>
          <thead>
            <tr className="border-b border-line-strong text-left text-ink-muted">
              <th className="px-3 py-1 font-normal">Loop</th>
              <th className="px-3 py-1 text-right font-normal">Negative links</th>
              <th className="px-3 py-1 font-normal">Type</th>
            </tr>
          </thead>
          <tbody>
            {NEG_ROWS.map(([code, n]) => (
              <tr key={code} className="border-b border-line">
                <td className="px-3 py-1 font-mono font-semibold" style={{ color: roleColour(code[0] === 'R' ? 'c1' : 'c2') }}>
                  {code}
                </td>
                <td className="px-3 py-1 text-right font-mono">{n}</td>
                <td className="px-3 py-1">{n % 2 === 0 ? 'even: reinforcing' : 'odd: balancing'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f13-3 ───────────────────────── */

const F133_COLOURS = ['lib-c1', 'lib-c2', 'lib-c3'] as const
const F133_NAMES = ['25', '50', '100']

function F133Fig() {
  const rows = useMemo(
    () =>
      F133_GROWTHS.map((G) => {
        const g = growthRate(G)
        const rs = rStar(g, F133_TAU)
        const lam = lambdaOf(g, F133_TAU)
        const pts = Array.from({ length: 121 }, (_, i) => [(3 * i) / 120, ratioAt(rs, lam, (3 * i) / 120)] as [number, number])
        return { G, rs, lam, pts, r1: ratioAt(rs, lam, 1) }
      }),
    [],
  )
  const yTicks = Array.from({ length: 10 }, (_, i) => Math.round((0.6 + i * 0.05) * 100) / 100)
  return (
    <Fig id="f13-3" number="13.3" title="Staffing ratio under steady fleet growth: it falls fast, then settles below one." note="Hiring delay 0.5 year (assumed). The ratio is employees divided by the target of 55 per aircraft times the fleet. The faster the fleet grows, the deeper the plateau; a hiring delay never lets the ratio return to one.">
      <ChartPlot x={[0, 3]} y={[0.6, 1.05]} xTicks={[0, 0.5, 1, 1.5, 2, 2.5, 3]} xFormat={(v) => String(v)} yTicks={yTicks} yFormat={(v) => v.toFixed(2)} xLabel="Time (years)" yLabel="staffing ratio r" height={(w) => Math.round(Math.min(380, Math.max(270, w * 0.62)))} label={`Staffing ratio r(t) for fleet growth of 25, 50 and 100 percent a year with a hiring delay of 0.5 year. All start at 1.00 and fall to plateaus of ${rows.map((r) => r.rs.toFixed(2)).join(', ')}; at one year the values are ${rows.map((r) => r.r1.toFixed(4)).join(', ')}. A dotted line marks adequate staffing at 0.95.`}>
        {(c) => (
          <g>
            <Seg c={c} a={[0, ADEQUATE]} b={[3, ADEQUATE]} dash="2 3" width={1.5} />
            <HaloText x={c.sx(1.2)} y={c.sy(ADEQUATE) - 6} size={12}>
              adequate staffing (95 percent)
            </HaloText>
            {rows.map((r, i) => (
              <g key={r.G}>
                <Seg c={c} a={[0, r.rs]} b={[3, r.rs]} series={F133_COLOURS[i]} dash="6 4" width={1.25} opacity={0.8} />
                <HaloText x={c.box.r - 4} y={c.sy(r.rs) + 14} anchor="end" size={12} series={F133_COLOURS[i]}>
                  {r.rs.toFixed(2)}
                </HaloText>
                <Curve c={c} pts={r.pts} series={F133_COLOURS[i]} />
                <Pt c={c} x={1} y={r.r1} series={F133_COLOURS[i]} open r={5} />
                <HaloText x={c.sx(1) + 9} y={c.sy(r.r1) - 8} size={12} series={F133_COLOURS[i]}>
                  {r.r1.toFixed(4)}
                </HaloText>
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <Legend items={rows.map((r, i) => ({ swatch: lineSwatch(STROKE[i]), label: `fleet growth ${F133_NAMES[i]} percent a year (plateau ${r.rs.toFixed(4)}, rate ${r.lam.toFixed(3)} per year)` }))} />
    </Fig>
  )
}

/* ───────────────────────── i13-1 ───────────────────────── */

const percentOf = (G: number) => Math.round(G * 100)
const LOG_TICKS = [1, 2, 5, 10, 20, 50]
const LOG_MAX = Math.log10(50)

function I131Fig() {
  const [Gp, setGp] = useState(percentOf(I131_DEFAULT.G))
  const [tauH, setTauH] = useState(I131_DEFAULT.tauH)
  const [tauP, setTauP] = useState(I131_DEFAULT.tauP)
  const [T, setT] = useState(I131_DEFAULT.T)
  const [note, setNote] = useState<string | null>(null)
  const p: StaffParams = { G: Gp / 100, tauH, tauP, T }
  const r = useMemo(() => i131(p), [Gp, tauH, tauP, T]) // eslint-disable-line react-hooks/exhaustive-deps
  const cv = useMemo(() => i131Curves(p), [Gp, tauH, tauP, T]) // eslint-disable-line react-hooks/exhaustive-deps
  const gaps = useMemo(() => hiddenGap(cv.r, cv.Q), [cv])
  const gapMid = useMemo(() => {
    let best: { t: number; y: number; h: number } | null = null
    for (let i = 0; i < cv.r.length; i++) {
      const h = cv.Q[i][1] - cv.r[i][1]
      if (h > 0.02 && (!best || h > best.h)) best = { t: cv.r[i][0], y: (cv.Q[i][1] + cv.r[i][1]) / 2, h }
    }
    return best
  }, [cv])
  const reset = () => {
    setGp(percentOf(I131_DEFAULT.G))
    setTauH(I131_DEFAULT.tauH)
    setTauP(I131_DEFAULT.tauP)
    setT(I131_DEFAULT.T)
    setNote(null)
  }
  const setOptimum = () => {
    const opt = optimalAhead(growthRate(Gp / 100), tauH)
    if (opt > 1.5) {
      setT(1.5)
      setNote(`The optimum hire-ahead time (${f(opt, 4)} years) is longer than the 1.5 years the slider allows; T was set to 1.5.`)
    } else {
      setT(opt)
      setNote(null)
    }
  }
  const yTop = 1.2
  const yBot = 0.5
  const outTop = Math.max(...cv.r.map((q) => q[1])) > yTop
  const outBot = Math.min(...cv.r.map((q) => q[1])) < yBot
  const fleetOut = cv.A[cv.A.length - 1][1] > 50
  const logA = useMemo(() => cv.A.map(([t, a]) => [t, Math.log10(a)] as [number, number]), [cv])
  const hh = (w: number) => Math.round(Math.min(300, Math.max(210, w * 0.45)))
  const xTicks = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4]
  return (
    <Fig id="i13-1" number="13.4" kind="Interactive" title="Growth against the hiring lag: how fast can the fleet grow before quality suffers?" note="Fixed: target 55 employees per aircraft and a 40 hour baseline week. Varied: growth, delays, hire-ahead. All delay values are assumptions, not course data; the figure shows how a hiring lag turns growth into understaffing and how perception lag hides it.">
      <ControlGrid>
        <SliderField label="Fleet growth G" value={Gp} min={0} max={200} step={5} unit="percent per year" onChange={setGp} format={(v) => f(v, 0)} />
        <SliderField label="Hiring delay τh" value={tauH} min={0.1} max={2} step={0.05} unit="years" onChange={setTauH} format={(v) => f(v, 2)} />
        <SliderField label="Perception time τP" value={tauP} min={0.1} max={3} step={0.1} unit="years" onChange={setTauP} format={(v) => f(v, 1)} />
        <SliderField label="Hire-ahead time T" value={T} min={0} max={1.5} step={0.01} unit="years" onChange={(v) => { setT(v); setNote(null) }} format={(v) => f(v, 2)} />
      </ControlGrid>
      <ButtonRow>
        <ActionButton onClick={setOptimum}>Set T to optimum</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      {r.noGrowth ? <Status>No growth: no shortfall. Staffing stays at 1.0000 and there is nothing to hide.</Status> : null}
      {r.rs > 1 + 1e-9 ? <Status>Overstaffed by {f(r.overstaffedPct, 1)} percent: hiring ahead for longer than the optimum. Quality is capped at 1 and the workweek stays at 40.0 hours.</Status> : null}
      {note ? <Status>{note}</Status> : null}
      <div className="mt-4 space-y-4">
        <Panel title="Staffing ratio r(t) and perceived quality Q(t)">
          <ChartPlot x={[0, I131_T_MAX]} y={[yBot, yTop]} xTicks={xTicks} xFormat={(v) => String(v)} yTicks={[0.5, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2]} yFormat={(v) => v.toFixed(1)} yLabel="ratio / quality" height={(w) => hh(w) + 10} label={`Staffing ratio and perceived quality over 4 years. The long-run staffing ratio is ${f(r.rs, 4)}; at one year the ratio is ${f(r.r1, 4)} and perceived quality ${f(r.Q1, 4)}. A dotted line marks 0.95 and a vertical marker one year.`}>
            {(c) => (
              <g>
                <Seg c={c} a={[0, ADEQUATE]} b={[I131_T_MAX, ADEQUATE]} dash="2 3" />
                <VLine c={c} x={1} dash="6 4" />
                <HaloText x={c.sx(1) + 4} y={c.box.t + 12} size={11}>
                  1 year
                </HaloText>
                <ClipG c={c}>
                  {gaps.map((g, i) => (
                    <Area key={i} c={c} pts={g} series="lib-c2" opacity={0.18} />
                  ))}
                  <Curve c={c} pts={cv.r} series="lib-c1" width={2.4} />
                  <Curve c={c} pts={cv.Q} series="lib-c2" width={2.4} />
                </ClipG>
                {gapMid ? (
                  <HaloText x={c.sx(gapMid.t)} y={c.sy(gapMid.y) + 4} anchor="middle" size={12} bold>
                    hidden gap
                  </HaloText>
                ) : null}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Fleet multiple A(t) / A(0), log scale">
          <ChartPlot x={[0, I131_T_MAX]} y={[0, LOG_MAX]} xTicks={xTicks} xFormat={(v) => String(v)} yTicks={LOG_TICKS.map((v) => Math.log10(v))} yFormat={(v) => String(Math.round(10 ** v))} xLabel="Time (years)" yLabel="fleet multiple" height={(w) => hh(w) + 30} label={`Fleet multiple on a log scale from 1 to 50 over 4 years: ${f(r.fleet1, 2)} at one year and ${f(r.fleet2, 2)} at two years.`}>
            {(c) => (
              <g>
                <VLine c={c} x={1} dash="6 4" />
                <ClipG c={c}>
                  <Curve c={c} pts={logA} series="lib-c3" width={2.4} />
                </ClipG>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'staffing ratio r(t)' },
          { swatch: lineSwatch(STROKE[1]), label: 'perceived quality Q(t)' },
          { swatch: boxSw(1, true), label: 'hidden gap (Q above r)' },
          { swatch: lineSwatch(STROKE[2]), label: 'fleet multiple' },
        ]}
      />
      {outTop || outBot ? <Hint>The staffing ratio leaves the 0.5 to 1.2 axis range for part of the four years; the curve is cut at the frame and the readouts below are exact.</Hint> : null}
      {fleetOut ? <Hint>The fleet multiple passes 50 before year 4; the curve is cut at the frame.</Hint> : null}
      <StatGrid cols={3}>
        <Stat label="Long-run staffing ratio r*" value={f(r.rs, 4)} emphasis />
        <Stat label="Long-run employees per aircraft" value={f(r.empPerAircraft, 1)} />
        <Stat label="Long-run workweek" value={`${f(r.workweek, 1)} hours`} />
        <Stat label="Time constant 1 / λ" value={`${f(r.tauConst, 3)} years`} />
        <Stat label="Staffing ratio r(1)" value={f(r.r1, 4)} />
        <Stat label="Perceived quality Q(1)" value={f(r.Q1, 4)} />
        <Stat label="Perceived quality Q(2)" value={f(r.Q2, 4)} />
        <Stat label="Fleet multiple at 1 year" value={f(r.fleet1, 2)} />
        <Stat label="Fleet multiple at 2 years" value={f(r.fleet2, 2)} />
        <Stat label="Optimal hire-ahead T*" value={`${f(r.Tstar, 4)} years = ${f(r.TstarQuarters, 2)} quarters`} />
        <Stat label="Growth cap for r* ≥ 0.95 (T = 0)" value={`${f(r.Gcap, 1)} percent`} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f13-4 ───────────────────────── */

const GAP_TOP = 0.7

function RibbonPlot() {
  const id = useSvgId()
  const times = useMemo(() => ribbonTimes(0.1), [])
  const poly = (s: readonly number[], k: number, t0: number, t1: number): [number, number][] => {
    const ts = times.filter((t) => t > t0 + 1e-9 && t < t1 - 1e-9)
    const all = [t0, ...ts, t1]
    const mid = 6 - k - 0.5
    const top = all.map((t) => [t, mid + dominanceAt(s, t) / 2] as [number, number])
    const bot = all.map((t) => [t, mid - dominanceAt(s, t) / 2] as [number, number]).reverse()
    return [...top, ...bot]
  }
  const hatch = `${id}-hatch`
  const hatch2 = `${id}-hatch2`
  return (
    <ChartPlot x={[T_START, 1986.7]} y={[0, 6 + GAP_TOP]} xTicks={[1982, 1983, 1984, 1985, 1986]} xFormat={yr} yTicks={[0, 1, 2, 3, 4, 5, 6]} yFormat={() => ''} padBottom={30} height={(w) => Math.round(Math.min(420, Math.max(340, w * 0.62)))} label={`Loop dominance map, 1981.25 to 1986.7: six bands for R1, R2, R3, B1, B2 and B3, each a ribbon whose thickness shows how strongly the loop shapes behaviour. R1 and R2 are strong early and run forward as growth loops, then run backward as vicious cycles after perceived quality turns down in 1985.5; R3, B1 and B2 grow towards the end; B3 fades. Phases: rise to 1984.5, turn to 1985.5, collapse to 1986.7.`}>
      {(c) => (
        <g>
          <defs>
            <pattern id={hatch} width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1={0} y1={0} x2={0} y2={7} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2} />
            </pattern>
            <pattern id={hatch2} width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1={0} y1={0} x2={0} y2={7} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2} />
            </pattern>
          </defs>
          {DOMINANCE.map((b, k) => {
            const colour = b.kind === 'R' ? 'var(--lib-c1)' : 'var(--lib-c2)'
            const reversing = k < 2
            const toPath = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${c.sx(x).toFixed(2)},${c.sy(y).toFixed(2)}`).join('') + 'Z'
            return (
              <g key={b.code}>
                {k > 0 ? <Seg c={c} a={[T_START, 6 - k]} b={[1986.7, 6 - k]} opacity={0.3} width={1} /> : null}
                {reversing ? (
                  <g>
                    <path d={toPath(poly(b.s, k, T_START, TURN_T))} style={{ fill: colour, fillOpacity: 0.55, stroke: colour }} strokeWidth={1.5} />
                    <path d={toPath(poly(b.s, k, TURN_T, 1986.7))} style={{ fill: `url(#${k === 0 ? hatch : hatch2})`, stroke: colour }} strokeWidth={1.5} />
                  </g>
                ) : (
                  <path d={toPath(poly(b.s, k, T_START, 1986.7))} style={{ fill: colour, fillOpacity: 0.55, stroke: colour }} strokeWidth={1.5} />
                )}
                <HaloText x={c.box.l - 8} y={c.sy(6 - k - 0.5) + 4} anchor="end" size={13} bold series={b.kind === 'R' ? 'lib-c1' : 'lib-c2'}>
                  {b.code}
                </HaloText>
              </g>
            )
          })}
          <VLine c={c} x={TURN_T} dash="2 3" width={1.75} muted={false} />
          <HaloText x={c.sx(TURN_T) - 5} y={c.sy(6 + GAP_TOP / 2) + 4} anchor="end" size={12}>
            perceived quality turns down
          </HaloText>
          <HaloText x={c.sx(T_START) + 6} y={c.sy(5.5) - 2} size={11} bold>
            runs forward
          </HaloText>
          <HaloText x={c.box.r - 4} y={c.sy(4.5) - 2} anchor="end" size={11} bold>
            runs backward
          </HaloText>
          {PHASES.map((ph, i) => {
            const x0 = c.sx(ph.from)
            const x1 = c.sx(ph.to)
            return (
              <g key={ph.name}>
                <rect x={x0 + 1} y={c.box.b + 24} width={x1 - x0 - 2} height={22} rx={3} style={{ fill: 'var(--color-ink-muted)', fillOpacity: 0.12 + i * 0.1, stroke: 'var(--color-ink-muted)' }} strokeWidth={1} />
                <text x={(x0 + x1) / 2} y={c.box.b + 39} textAnchor="middle" fontSize={12} fontWeight={600} style={{ fill: 'var(--color-ink)' }}>
                  {ph.name}
                </text>
              </g>
            )
          })}
        </g>
      )}
    </ChartPlot>
  )
}

function F134Fig() {
  return (
    <Fig id="f13-4" number="13.5" title="Loop dominance map: growth loops lead, limiting loops take over, and the growth loops run backwards." evidence={['SYNTHESIS']} note="Ribbon thickness is a qualitative hypothesis of how strongly each loop shapes behaviour at that time (0 = silent, 1 = dominant); no numbers come from the course. Hatching means a reinforcing loop is amplifying decline instead of growth.">
      <RibbonPlot />
      <Legend
        items={[
          { swatch: boxSw(0), label: 'reinforcing loop (R): R1 growth financed by profit, R2 marketing, R3 burnout spiral' },
          { swatch: boxSw(1), label: 'balancing loop (B): B1 empty seats, B2 quality erosion, B3 hiring catches up' },
          { swatch: <span className="block h-3 w-5 rounded-[2px] border border-line-strong" style={{ background: 'repeating-linear-gradient(45deg, var(--lib-c1) 0 2px, transparent 2px 5px)' }} />, label: 'hatched: the reinforcing loop runs backward (decline mode)' },
        ]}
      />
    </Fig>
  )
}

export function Ch13Visual({ id }: { id: string }) {
  switch (id) {
    case 'f13-1':
      return <F131Fig />
    case 'f13-2':
      return <F132Fig />
    case 'f13-3':
      return <F133Fig />
    case 'i13-1':
      return <I131Fig />
    case 'f13-4':
      return <F134Fig />
    default:
      return null
  }
}
