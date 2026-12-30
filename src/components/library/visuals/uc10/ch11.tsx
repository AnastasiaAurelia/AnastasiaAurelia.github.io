import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { ButtonRow } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { LogSliderField } from '../uc03/shared'
import { BandRect, CheckField, ClipG, Curve, Fig, HaloText, Hint, Panel, PanelGrid, Pt, STROKE, Seg, Status, VLine, boxSw, f, sample, tidy, type ChartCtx } from './shared'
import { DBox, DText, LoopMark } from './diagram'
import { CldDiagram, SymbolKey } from './cld'
import { LEARNING_LOOP, LEARNING_LOOP_NARROW } from './cld-data-b'
import { padRange } from './math-ch07'
import {
  BENCH_DEFAULT,
  BENCH_DT,
  I111_DEFAULT,
  benchAt,
  doublingCost,
  experienceEffect,
  f114Runs,
  gamma,
  i111,
  powerCost,
  runBench,
  type BenchRun,
  type BenchState,
  type I111State,
} from './math-ch11'
import { fwa, fwaLinear } from './math-ch10'

const hh = (w: number) => Math.round(Math.min(280, Math.max(200, w * 0.45)))

/** Compact number for axes: 1,500 → "1.5k", 2,000,000 → "2M". */
function compact(v: number): string {
  const a = Math.abs(v)
  const t = (x: number) => String(Math.round(x * 100) / 100)
  if (a >= 1e6) return `${t(v / 1e6)}M`
  if (a >= 1e3) return `${t(v / 1e3)}k`
  return t(v)
}
const dollars = (v: number) => `$${Math.round(v).toLocaleString('en-US')}`

/* ───────────────────────── f11-1 ───────────────────────── */

const FS = [0.1, 0.2, 0.3] as const
const FSER = ['lib-c1', 'lib-c2', 'lib-c3'] as const
const DOUBLINGS = [0, 1, 2, 3, 4, 5, 6]

function F111Fig() {
  const lin = useMemo(() => FS.map((fr) => sample((x) => 1000 * Math.pow(x, gamma(fr)), 1, 64, 200)), [])
  const log = useMemo(() => FS.map((fr) => sample((n) => 1000 * Math.pow(2, n * gamma(fr)), 0, 6, 60).map(([n, c]) => [n, Math.log10(c)] as [number, number])), [])
  const xT = (w: number) => (w < 300 ? [0, 16, 32, 48, 64] : [0, 8, 16, 24, 32, 40, 48, 56, 64])
  const slopes = FS.map((fr) => `γ = ${f(gamma(fr), 3)}`)
  return (
    <Fig id="f11-1" number="11.1" title="Three learning curves on ordinary axes and on logarithmic axes." note="Each curve cuts cost by a fixed fraction f every time experience doubles. On log-log axes the same curves are straight lines of slope γ = log2(1 − f), and the doubling dots are evenly spaced.">
      <PanelGrid>
        <Panel title="Linear axes">
          <ChartPlot x={[0, 64]} y={[0, 1050]} xTicks={xT} yTicks={[0, 200, 400, 600, 800, 1000]} xLabel="Cumulative experience E/E0" yLabel="Unit cost C ($/unit)" padRight={46} height={(w) => hh(w) + 40} label="Unit cost against cumulative experience on linear axes for cost reductions per doubling of 0.1, 0.2 and 0.3. Each curve starts at 1000 dollars at experience 1 and falls steeply, then flattens. At experience 64 the costs are 531.44, 262.14 and 117.65 dollars.">
            {(c) => (
              <g>
                {FS.map((fr, i) => (
                  <Curve key={fr} c={c} pts={lin[i]} series={FSER[i]} width={2.4} />
                ))}
                {FS.map((fr, i) =>
                  DOUBLINGS.map((j) => <Pt key={`${fr}-${j}`} c={c} x={2 ** j} y={doublingCost(fr, j)} series={FSER[i]} r={3.5} />),
                )}
                {FS.map((fr, i) => (
                  <HaloText key={`e${fr}`} x={c.box.r + 5} y={c.sy(doublingCost(fr, 6)) + 4} series={FSER[i]}>
                    {f(doublingCost(fr, 6), 0)}
                  </HaloText>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Log-log axes">
          <ChartPlot x={[0, 6]} y={[2, 3]} xTicks={[0, 1, 2, 3, 4, 5, 6]} xFormat={(v) => String(2 ** v)} yTicks={[2, Math.log10(200), Math.log10(500), 3]} yFormat={(v) => f(10 ** v, 0)} xLabel="Cumulative experience E/E0 (log scale)" yLabel="Unit cost C ($/unit, log scale)" padRight={46} height={(w) => hh(w) + 40} label="Unit cost against cumulative experience on log-log axes. The same three curves are straight lines with slopes −0.152, −0.322 and −0.515, and the dots at each doubling of experience are evenly spaced.">
            {(c) => (
              <g>
                {FS.map((fr, i) => (
                  <Curve key={fr} c={c} pts={log[i]} series={FSER[i]} width={2.4} />
                ))}
                {FS.map((fr, i) =>
                  DOUBLINGS.map((j) => <Pt key={`${fr}-${j}`} c={c} x={j} y={Math.log10(doublingCost(fr, j))} series={FSER[i]} r={3.5} />),
                )}
                {FS.map((fr, i) => (
                  <HaloText key={`s${fr}`} x={c.box.r + 5} y={c.sy(Math.log10(doublingCost(fr, 6))) + 4} series={FSER[i]}>
                    {slopes[i]}
                  </HaloText>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Legend
        items={FS.map((fr, i) => ({ swatch: lineSwatch(STROKE[i]), label: `f = ${fr} (slope = γ = ${f(gamma(fr), 4)})` }))}
      />
      <div className="mt-3 overflow-x-auto" tabIndex={0} role="group" aria-label="Unit cost at each doubling (scrolls sideways on narrow screens)">
        <table className="border-collapse text-sm text-ink">
          <caption className="label-mono pb-1 text-left text-ink-muted">Unit cost at the doubling dots ($ per unit)</caption>
          <thead>
            <tr className="border-b border-line-strong">
              <th className="px-3 py-1 text-left font-normal text-ink-muted">E/E0</th>
              {FS.map((fr) => (
                <th key={fr} className="px-3 py-1 text-right font-normal text-ink-muted">
                  f = {fr}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DOUBLINGS.map((j) => (
              <tr key={j}>
                <th className="px-3 py-1 text-left font-normal text-ink-muted">{2 ** j}</th>
                {FS.map((fr) => (
                  <td key={fr} className="px-3 py-1 text-right font-mono">
                    {f(doublingCost(fr, j), 2)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i11-1 ───────────────────────── */

function I111Fig() {
  const [s, setS] = useState<I111State>(I111_DEFAULT)
  const [resetNote, setResetNote] = useState(false)
  const set = <K extends keyof I111State>(k: K) => (v: I111State[K]) => setS((cur) => ({ ...cur, [k]: v }))
  const r = useMemo(() => i111(s), [s])
  const setE0 = (v: number) => {
    setResetNote(s.E < v)
    setS({ ...s, E0: v, E: Math.min(1000 * v, Math.max(v, s.E)) })
  }
  const setE = (v: number) => {
    setResetNote(false)
    set('E')(v)
  }
  const edge = Math.max(64 * s.E0, 2 * r.E)
  const nEdge = Math.log2(edge / s.E0)
  const priceFn = (e: number) => (1 + s.m) * r.costFn(e)
  const power = (e: number) => powerCost(s.C0, s.E0, s.f, e)
  const { lin, lg } = useMemo(() => {
    const price = (e: number) => (1 + s.m) * r.costFn(e)
    const pow = (e: number) => powerCost(s.C0, s.E0, s.f, e)
    const lin1 = (g: (e: number) => number) => sample((e) => g(e), s.E0, edge, 240)
    const log1 = (g: (e: number) => number) => sample((n) => Math.log10(g(s.E0 * 2 ** n)), 0, nEdge, 160)
    return {
      lin: { cost: lin1(r.costFn), price: lin1(price), power: lin1(pow) },
      lg: { cost: log1(r.costFn), price: log1(price), power: log1(pow) },
    }
  }, [s, r, edge, nEdge])
  const yTop = 1.05 * (s.showPrice ? Math.max(s.C0, (1 + s.m) * s.C0) : s.C0)
  // log axis: from 0.01 C0, extended downward so that the curve is never clipped
  const lowest = Math.min(r.costFn(edge), s.floor ? power(edge) : Infinity, s.showPrice ? priceFn(edge) : Infinity)
  const logLo = Math.min(Math.log10(0.01 * s.C0), Math.log10(lowest * 0.9))
  const logHi = Math.log10(yTop)
  const logTicks = [0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2].map((k) => s.C0 * k).filter((v) => Math.log10(v) >= logLo - 1e-9 && Math.log10(v) <= logHi + 1e-9).map((v) => Math.log10(v))
  const nMax = Math.floor(nEdge + 1e-9)
  const per = Math.max(1, Math.ceil((nMax + 1) / 8))
  const nTicks = Array.from({ length: nMax + 1 }, (_, i) => i).filter((i) => i % per === 0)
  const dots = Array.from({ length: r.doublingsToEdge + 1 }, (_, j) => j)
  const targetN = r.n
  const Hdr = (c: ChartCtx, x: number, y: number, log: boolean) => (
    <g>
      <Seg c={c} a={[x, log ? logLo : 0]} b={[x, y]} series="lib-c4" dash="5 4" width={1.75} />
      <Seg c={c} a={[log ? 0 : s.E0, y]} b={[x, y]} series="lib-c4" dash="2 3" width={1.5} />
      <Pt c={c} x={x} y={y} series="lib-c4" r={5.5} />
    </g>
  )
  return (
    <Fig id="i11-1" number="11.2" kind="Interactive" title="Learning curve explorer: from the cost reduction per doubling to the strength and the cost at any experience." note="Set the cost reduction per doubling and watch the strength γ, always negative for f > 0. Changing E0 with E fixed changes the number of doublings and hence the cost, though the law is unchanged.">
      <ControlGrid>
        <SliderField label="Cost reduction per doubling f" value={s.f} min={0} max={0.6} step={0.01} onChange={set('f')} format={(v) => f(v, 2)} hint="f must be below 1 (at f = 1 the logarithm of 0 does not exist)" />
        <SliderField label="Initial unit cost C0" value={s.C0} min={100} max={5000} step={50} unit="$/unit" onChange={set('C0')} format={(v) => f(v, 0)} />
        <LogSliderField label="Initial experience E0 (units)" value={s.E0} min={1000} max={1000000} onChange={setE0} />
        <LogSliderField key={s.E0} label="Target experience E (units)" value={r.E} min={s.E0} max={1000 * s.E0} onChange={setE} />
        <SliderField label="Markup m" value={s.m} min={0} max={1} step={0.05} onChange={set('m')} format={(v) => f(v, 2)} />
        {s.floor ? <SliderField label="Cost floor Cmin" value={r.Cmin} min={0} max={0.9 * s.C0} step={10} unit="$/unit" onChange={set('Cmin')} format={(v) => f(v, 0)} /> : null}
      </ControlGrid>
      <ButtonRow>
        <CheckField label="show price" checked={s.showPrice} onChange={set('showPrice')} />
        <CheckField label="cost floor (beyond the course)" checked={s.floor} onChange={set('floor')} />
        <ResetButton
          onClick={() => {
            setS(I111_DEFAULT)
            setResetNote(false)
          }}
        />
      </ButtonRow>
      {resetNote ? <Status>Target reset to E0.</Status> : null}
      {r.noLearning ? <Status>No learning: cost constant.</Status> : null}
      <div className="mt-4">
        <PanelGrid>
          <Panel title="Linear axes">
            <ChartPlot x={[s.E0, edge]} y={[0, yTop]} xTicks={(w) => tidy(s.E0, edge, w < 360 ? 3 : 5)} xFormat={compact} yTicks={tidy(0, yTop, 5)} yFormat={(v) => f(v, 0)} xLabel="Cumulative experience E (units)" yLabel="$ per unit" height={(w) => hh(w) + 40} label={`Unit cost against cumulative experience on linear axes for f = ${f(s.f, 2)}. At the target experience ${compact(r.E)} the cost is ${dollars(r.cost)}${s.showPrice ? ` and the price is ${dollars(r.price)}` : ''}.`}>
              {(c) => (
                <ClipG c={c}>
                  {s.floor ? <Seg c={c} a={[s.E0, r.Cmin]} b={[edge, r.Cmin]} series="muted" dash="6 4" /> : null}
                  {s.floor ? <Curve c={c} pts={lin.power} series="lib-c3" opacity={0.5} width={1.75} /> : null}
                  {s.showPrice ? <Curve c={c} pts={lin.price} series="lib-c2" dash="7 5" width={2.2} /> : null}
                  <Curve c={c} pts={lin.cost} series="lib-c1" width={2.5} />
                  {dots.map((j) => (
                    <Pt key={j} c={c} x={s.E0 * 2 ** j} y={r.costFn(s.E0 * 2 ** j)} series="lib-c1" r={4} open />
                  ))}
                  {Hdr(c, r.E, r.cost, false)}
                </ClipG>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Log-log axes">
            <ChartPlot x={[0, nEdge]} y={[logLo, logHi]} xTicks={nTicks} xFormat={(v) => compact(2 ** v)} yTicks={logTicks} yFormat={(v) => f(10 ** v, 0)} xLabel="E / E0 (log scale, one tick per doubling)" yLabel="$ per unit (log)" height={(w) => hh(w) + 40} label={`Unit cost against E/E0 on log-log axes for f = ${f(s.f, 2)}; the pure power law is a straight line of slope ${f(r.gamma, 4)}. The target experience is ${f(r.n, 2)} doublings above E0.`}>
              {(c) => (
                <ClipG c={c}>
                  {s.floor ? <Seg c={c} a={[0, Math.log10(Math.max(r.Cmin, 1e-9))]} b={[nEdge, Math.log10(Math.max(r.Cmin, 1e-9))]} series="muted" dash="6 4" /> : null}
                  {s.floor ? <Curve c={c} pts={lg.power} series="lib-c3" opacity={0.5} width={1.75} /> : null}
                  {s.showPrice ? <Curve c={c} pts={lg.price} series="lib-c2" dash="7 5" width={2.2} /> : null}
                  <Curve c={c} pts={lg.cost} series="lib-c1" width={2.5} />
                  {dots.map((j) => (
                    <Pt key={j} c={c} x={j} y={Math.log10(r.costFn(s.E0 * 2 ** j))} series="lib-c1" r={4} open />
                  ))}
                  {Hdr(c, targetN, Math.log10(r.cost), true)}
                </ClipG>
              )}
            </ChartPlot>
          </Panel>
        </PanelGrid>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Unit cost C(E)' },
          ...(s.showPrice ? [{ swatch: lineSwatch(STROKE[1], '7 5'), label: 'Price (1 + m) C' }] : []),
          { swatch: lineSwatch(STROKE[3], '5 4'), label: 'Target experience E' },
          { swatch: <span className="block h-2.5 w-2.5 rounded-full border-2" style={{ borderColor: 'var(--lib-c1)' }} />, label: 'Each doubling of experience' },
          ...(s.floor ? [{ swatch: lineSwatch(STROKE[2]), label: 'Pure power law (for comparison)' }, { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'Floor Cmin' }] : []),
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Strength γ = log2(1 − f)" value={f(r.gamma, 4)} emphasis />
        <Stat label="Doublings n = log2(E/E0)" value={f(r.n, 4)} />
        <Stat label="Cost at E" value={`$${f(r.cost, 2)}`} emphasis />
        <Stat label="Price at E" value={`$${f(r.price, 2)}`} />
        <Stat label="Cost multiplier per doubling 1 − f" value={f(r.perDoubling, 2)} />
        <Stat label="Cost multiplier per tenfold 10^γ" value={r.perTenfold === null ? 'not constant with floor' : f(r.perTenfold, 4)} />
        <Stat label="Fraction of initial cost remaining" value={`${f(r.remaining, 1)} %`} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f11-2 ───────────────────────── */

const LEARNING_KEY = [
  { sym: 'PR', text: 'Purchase Rate' },
  { sym: 'CE', text: 'Cumulative Experience' },
  { sym: 'UC', text: 'Unit Cost' },
  { sym: 'Price', text: 'Price' },
  { sym: 'FWA', text: 'Fraction Willing to Adopt' },
  { sym: 'M', text: 'Population Willing M' },
  { sym: 'P', text: 'Potential Adopters P' },
  { sym: 'AR', text: 'Adoption Rate' },
  { sym: 'A', text: 'Adopters A (stock, boxed)' },
  { sym: 'DB', text: 'Desired Installed Base' },
  { sym: 'B', text: 'Installed Base B (stock, boxed)' },
  { sym: 'Ret', text: 'Retirements (the delay mark is the useful life)' },
  { sym: 'R2', text: 'Learning curve: the thick outer loop; its two negative links make it reinforcing' },
  { sym: 'R1', text: 'Word of mouth' },
  { sym: 'B1', text: 'Market saturation' },
  { sym: 'B2', text: 'Installed base adjustment' },
]

function F112Fig() {
  return (
    <Fig id="f11-2" number="11.3" title="The learning curve loop and the loops it interacts with in the VCR model." evidence={['SYNTHESIS']} note="Follow R2 around the outside: more purchases build experience, lower cost and price, enlarge the willing population and bring more adoption and purchases. Two negative links make it reinforcing; B1 and the saturation of FWA eventually limit it.">
      <CldDiagram
        layout={LEARNING_LOOP}
        minWidth={770}
        maxWidth={800}
        narrow={{
          layout: LEARNING_LOOP_NARROW,
          maxWidth: 420,
          over: (
            <g>
              <LoopMark cx={172} cy={146} r={22} clockwise code="R2" role="c1" width={3} />
              <DText x={172} y={204} lines={['two negative', 'links:', 'reinforcing']} role="c1" size={12} bold />
              <LoopMark cx={192} cy={322} r={15} clockwise={false} code="B2" role="c4" />
              <LoopMark cx={80} cy={434} r={15} clockwise code="R1" role="c2" />
              <LoopMark cx={146} cy={346} r={15} clockwise={false} code="B1" role="c3" />
            </g>
          ),
          after: <SymbolKey title="Key to the symbols of the learning-curve diagram" items={LEARNING_KEY} />,
        }}
        label="Causal loop diagram of the VCR model. Outer reinforcing loop R2, Learning curve: Purchase Rate (+) Cumulative Experience, (−) Unit Cost, (+) Price, (−) Fraction Willing to Adopt, (+) Population Willing M, (+) Potential Adopters P, (+) Adoption Rate, (+) Adopters A, (+) Desired Installed Base, (+) Purchase Rate; two negative links make it reinforcing. R1 Word of mouth: Adopters (+) Adoption Rate (+) Adopters. B1 Market saturation: Adopters (−) Potential Adopters (+) Adoption Rate (+) Adopters. B2 Installed base adjustment: Purchase Rate (+) Installed Base (−) Purchase Rate. Installed Base (+) Retirements, with a delay mark for the useful life, and Retirements (+) Purchase Rate."
        over={
          <g>
            <LoopMark cx={520} cy={335} r={22} clockwise code="R2" caption="R2 Learning curve" role="c1" width={3} />
            <DBox x={430} y={380} w={180} h={42} lines={['two negative links:', 'reinforcing']} role="c1" size={12.5} />
            <LoopMark cx={285} cy={650} r={17} clockwise code="R1" role="c2" />
            <LoopMark cx={400} cy={540} r={17} clockwise={false} code="B1" role="c3" />
            <LoopMark cx={185} cy={338} r={17} clockwise={false} code="B2" role="c4" />
          </g>
        }
      />
      <Legend
        items={[
          { swatch: boxSw(0), label: 'R2 learning curve (thick, outer loop)' },
          { swatch: boxSw(1), label: 'R1 word of mouth' },
          { swatch: boxSw(2), label: 'B1 market saturation' },
          { swatch: boxSw(3), label: 'B2 installed base adjustment' },
          { swatch: <span className="font-mono text-xs text-ink">||</span>, label: 'delay mark (useful life)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f11-3 ───────────────────────── */

function F113Fig() {
  const effect = useMemo(() => sample((n) => experienceEffect(0.3, 2 ** n), -2, 4, 200), [])
  const effPts: [number, number][] = [[0.25, 2.0408], [0.5, 1.4286], [1, 1], [2, 0.7], [4, 0.49], [16, 0.2401]]
  const circle = (c: ChartCtx, x: number, y: number) => <circle cx={c.sx(x)} cy={c.sy(y)} r={8} fill="none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2} />
  return (
    <Fig id="f11-3" number="11.4" title="Three nonlinear building blocks: a floor, a bounded demand curve and a normalised power-law effect." note="Left: a floor at zero. Middle: the fraction willing to adopt, linear between price 0 and the reference price 2500 dollars and clipped outside. Right: the learning curve's effect multiplier, equal to 1 at the initial experience.">
      <PanelGrid cols={3}>
        <Panel title="(a) y = max(0, x)">
          <ChartPlot x={[-2, 2]} y={[-2, 2]} xTicks={[-2, -1, 0, 1, 2]} yTicks={[-2, -1, 0, 1, 2]} xLabel="x" yLabel="y" height={(w) => hh(w) + 30} label="The floor function y = max(0, x) for x from −2 to 2: zero for negative x, equal to x for positive x, with a kink at the origin where the slope changes from 0 to 1. The unbounded line y = x is dashed.">
            {(c) => (
              <g>
                <Curve c={c} pts={[[-2, -2], [2, 2]]} series="muted" dash="6 4" width={1.75} />
                <Curve c={c} pts={[[-2, 0], [0, 0], [2, 2]]} series="lib-c1" width={2.6} />
                {circle(c, 0, 0)}
                <HaloText x={c.sx(0) - 12} y={c.sy(0) - 16} anchor="end">
                  slope 0 | slope 1
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="(b) FWA(p), Pref = 2500">
          <ChartPlot x={[-500, 3500]} y={[-0.5, 1.3]} xTicks={(w) => (w < 300 ? [0, 1000, 2500] : [-500, 0, 500, 1000, 1500, 2000, 2500, 3000, 3500])} yTicks={[-0.5, 0, 0.5, 1]} yFormat={(v) => f(v, 1)} xLabel="Price p ($ per unit)" yLabel="FWA" height={(w) => hh(w) + 30} label="The fraction willing to adopt against price from −500 to 3500 dollars per unit. The bounded function is 1 up to price 0, falls linearly to 0 at 2500 and stays 0. The unbounded line (2500 − p)/2500 is dashed, with 1.2 at −500 and −0.4 at 3500. Marked points (0, 1), (1000, 0.6), (2500, 0); the linear range lies between price 0 and 2500.">
            {(c) => (
              <g>
                <BandRect c={c} x={[0, 2500]} series="lib-c2" opacity={0.08} />
                <Curve c={c} pts={[[-500, fwaLinear(-500, 2500)], [3500, fwaLinear(3500, 2500)]]} series="muted" dash="6 4" width={1.75} />
                <Curve c={c} pts={[[-500, 1], [0, 1], [2500, 0], [3500, 0]]} series="lib-c1" width={2.6} />
                {[[0, 1], [1000, 0.6], [2500, 0]].map(([x, y]) => (
                  <Pt key={x} c={c} x={x} y={y} series="lib-c1" r={4.5} />
                ))}
                {circle(c, 0, 1)}
                {circle(c, 2500, 0)}
                <HaloText x={c.sx(1000) + 8} y={c.sy(0.6) - 8}>
                  (1000, {f(fwa(1000, 2500), 1)})
                </HaloText>
                <HaloText x={c.sx(0) + 12} y={c.sy(1) + 16}>
                  (0, 1)
                </HaloText>
                <HaloText x={c.sx(2500) - 10} y={c.sy(0) + 18} anchor="end">
                  (2500, 0)
                </HaloText>
                <HaloText x={c.sx(1250)} y={c.sy(-0.32)} anchor="middle" series="lib-c2">
                  linear range
                </HaloText>
                <HaloText x={c.sx(-480)} y={c.sy(1) - 28} anchor="start">
                  ceiling: FWA = 1
                </HaloText>
                <HaloText x={c.box.r - 4} y={c.sy(0) - 10} anchor="end">
                  floor: FWA = 0
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="(c) (E/E0)^γ, f = 0.3">
          <ChartPlot x={[-2, 4]} y={[0, 2.2]} xTicks={[-2, -1, 0, 1, 2, 3, 4]} xFormat={(v) => String(2 ** v)} yTicks={[0, 0.5, 1, 1.5, 2]} yFormat={(v) => f(v, 1)} xLabel="E/E0 (log2 scale)" yLabel="effect on cost" height={(w) => hh(w) + 30} label="Effect of experience on cost, (E/E0)^γ with f = 0.3 and γ = −0.5146, for E/E0 from 0.25 to 16 on a base-2 log axis. Marked points: (0.25, 2.0408), (0.5, 1.4286), (1, 1), (2, 0.7), (4, 0.49), (16, 0.2401). A dotted crosshair marks the reference: the effect equals 1 at E = E0.">
            {(c) => (
              <g>
                <Seg c={c} a={[0, 0]} b={[0, 2.2]} series="muted" dash="2 3" />
                <Seg c={c} a={[-2, 1]} b={[4, 1]} series="muted" dash="2 3" />
                <Curve c={c} pts={effect} series="lib-c1" width={2.6} />
                {effPts.map(([x, y]) => (
                  <g key={x}>
                    <Pt c={c} x={Math.log2(x)} y={y} series="lib-c1" r={4.5} />
                    {x !== 1 ? (
                      <HaloText x={c.sx(Math.log2(x)) + 8} y={c.sy(y) - 8}>
                        {f(y, 2)}
                      </HaloText>
                    ) : null}
                  </g>
                ))}
                <HaloText x={c.sx(0.2)} y={c.sy(1.75)}>
                  reference:
                </HaloText>
                <HaloText x={c.sx(0.2)} y={c.sy(1.75) + 14}>
                  effect = 1 at E = E0
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Bounded / normalised function' },
          { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'Unbounded comparison line' },
          { swatch: <span className="block h-2.5 w-2.5 rounded-full border-2" style={{ borderColor: 'var(--lib-c4)' }} />, label: 'Kink' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i11-2 / f11-4 ───────────────────────── */

const LOGMIN = 10
const LOGMAX = 3000
const lg = (v: number) => Math.log10(Math.min(LOGMAX, Math.max(LOGMIN, v)))

const pts = (t: number[], y: number[], upTo = t.length - 1, every = 8): [number, number][] => {
  const out: [number, number][] = []
  for (let i = 0; i <= upTo; i += every) out.push([t[i], y[i]])
  if (upTo % every !== 0) out.push([t[upTo], y[upTo]])
  return out
}

function NegBadge({ negative }: { negative: boolean }) {
  return (
    <p role="status" aria-live="polite" className={`mt-1 inline-block rounded-sm border px-2 py-0.5 text-xs ${negative ? 'border-accent font-semibold text-accent' : 'border-line text-ink-muted'}`}>
      {negative ? 'negative stock/flow' : 'all stocks and flows ≥ 0'}
    </p>
  )
}

function I112Fig() {
  const [s, setS] = useState<BenchState>(BENCH_DEFAULT)
  const set = <K extends keyof BenchState>(k: K) => (v: BenchState[K]) => setS((cur) => ({ ...cur, [k]: v }))
  const r = useMemo(() => runBench(s), [s])
  const last = r.collapsedAt ?? r.t.length - 1
  const collapsed = r.collapsedAt !== null
  const negative = r.minP < -1e-9 || r.minPR < -1e-9 || Math.min(...r.A) < -1e-9 || Math.min(...r.B) < -1e-9 || Math.min(...r.dE) < -1e-9
  const tEnd = r.t[last]
  const tScale = Math.max(tEnd, 1)
  const xT = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
  const hasShockLine = s.shock && s.tShock <= tScale
  const shockIdx = Math.round(s.tShock / BENCH_DT)
  const priceUpTo = s.shock ? Math.min(last, shockIdx - 1) : last
  const priceShown = useMemo(() => pts(r.t, r.price, Math.max(0, priceUpTo), 4).map(([t, p]) => [t, lg(p)] as [number, number]), [r, priceUpTo])
  const aLine = useMemo(() => pts(r.t, r.A, last), [r, last])
  const mLine = useMemo(() => pts(r.t, r.M, last), [r, last])
  const prLine = useMemo(() => pts(r.t, r.PR, last), [r, last])
  const retLine = useMemo(() => pts(r.t, r.R, last), [r, last])
  const eLine = useMemo(() => pts(r.t, r.E, last), [r, last])
  const [aLo, aHi] = padRange([0, 110, ...r.A.slice(0, last + 1)], { pad: 0.04 })
  const [pLo, pHi] = padRange([0, ...r.PR.slice(0, last + 1), ...r.R.slice(0, last + 1)], { pad: 0.1 })
  const [eLo, eHi] = padRange([0, ...r.E.slice(0, last + 1)], { pad: 0.08 })
  const readT = s.shock ? s.tShock : 12
  const dash = '—'
  const at = (series: number[], y: number) => (collapsed ? dash : f(benchAt(series, y), 2))
  const priceEnd = s.shock ? '1e9 (shock)' : at(r.price, 20)
  return (
    <Fig id="i11-2" number="11.5" kind="Interactive" title="Sector test bench: switches, floors and a price shock in a small VCR model." evidence={['FORMAL MODEL']} note="Start with everything connected, then flip switches to test each sector against a predictable input. Turn on the billion-dollar price shock and remove the floors one at a time to see adopters un-adopt, purchases turn negative and experience fall.">
      <div className="space-y-3">
        <ButtonRow label="Switches (1 = prescribed test input replaces the model variable)">
          <CheckField label="Switch for Exogenous Price (1 = on)" checked={s.swPrice} onChange={set('swPrice')} />
          <CheckField label="Switch for Exogenous Purchase Rate (1 = on)" checked={s.swPR} onChange={set('swPR')} />
          <CheckField label="Switch for Exogenous Purchases (experience) (1 = on)" checked={s.swExp} onChange={set('swExp')} />
        </ButtonRow>
        <ButtonRow label="Guards and shock">
          <CheckField label="floor on potential adopters" checked={s.floorP} onChange={set('floorP')} />
          <CheckField label="floor on purchase rate" checked={s.floorPR} onChange={set('floorPR')} />
          <CheckField label="price shock (price = 1e9 from the shock time)" checked={s.shock} onChange={set('shock')} />
        </ButtonRow>
      </div>
      <ControlGrid>
        {s.swPrice ? <SliderField label="Exogenous price" value={s.pExo} min={0} max={3000} step={50} unit="$/unit" onChange={set('pExo')} format={(v) => f(v, 0)} /> : null}
        {s.shock ? <SliderField label="Shock time" value={s.tShock} min={2} max={18} step={1} unit="years" onChange={set('tShock')} format={(v) => f(v, 0)} /> : null}
        <SliderField label="Cost reduction per doubling f" value={s.f} min={0} max={0.6} step={0.01} onChange={set('f')} format={(v) => f(v, 2)} hint="f must be below 1" />
        <SliderField label="Word-of-mouth strength q" value={s.q} min={0.2} max={2} step={0.1} unit="1/year" onChange={set('q')} format={(v) => f(v, 1)} />
      </ControlGrid>
      <ButtonRow>
        <ResetButton onClick={() => setS(BENCH_DEFAULT)} />
      </ButtonRow>
      {collapsed ? <Status>Experience fell to zero: cost undefined (this is the absurd result the floor prevents). The run is frozen at year {f(tEnd, 2)}.</Status> : null}
      {s.f === 0 && !s.swPrice ? <Status>f = 0: no learning, gamma = 0 and the price stays at 1800 $/unit in the connected model.</Status> : null}
      <div className="mt-4 space-y-4">
        <Panel title="(1) Adopters A (solid) and willing population M (dashed), million households">
          <ChartPlot x={[0, 20]} y={[aLo, aHi]} xTicks={xT} yTicks={tidy(aLo, aHi, 5)} yLabel="million households" height={(w) => hh(w)} label={`Adopters and willing population over 20 years. Adopters at year 20: ${at(r.A, 20)} million households.`}>
            {(c) => (
              <g>
                {hasShockLine ? <VLine c={c} x={s.tShock} series="muted" dash="2 3" /> : null}
                {aLo < 0 ? <Seg c={c} a={[0, 0]} b={[20, 0]} series="muted" width={2} /> : null}
                <Curve c={c} pts={mLine} series="lib-c1" dash="7 5" width={2} />
                <Curve c={c} pts={aLine} series="lib-c1" width={2.5} />
              </g>
            )}
          </ChartPlot>
          <NegBadge negative={negative} />
        </Panel>
        <Panel title="(2) Price ($ per unit, log axis)">
          <ChartPlot x={[0, 20]} y={[Math.log10(LOGMIN), Math.log10(LOGMAX)]} xTicks={xT} yTicks={[10, 30, 100, 300, 1000, 3000].map(Math.log10)} yFormat={(v) => f(10 ** v, 0)} yLabel="$ per unit" height={(w) => hh(w)} label={`Price over 20 years on a logarithmic axis. ${s.shock ? `At year ${s.tShock} the price jumps to 1e9 dollars per unit, drawn as an arrow off the top.` : ''}`}>
            {(c) => (
              <g>
                {hasShockLine ? <VLine c={c} x={s.tShock} series="muted" dash="2 3" /> : null}
                <Curve c={c} pts={priceShown} series="lib-c2" width={2.5} />
                {hasShockLine ? (
                  <g>
                    <Seg c={c} a={[s.tShock, priceShown.length ? priceShown[priceShown.length - 1][1] : Math.log10(LOGMIN)]} b={[s.tShock, Math.log10(LOGMAX)]} series="lib-c2" width={2.5} />
                    <polygon points={`${c.sx(s.tShock)},${c.box.t} ${c.sx(s.tShock) - 5},${c.box.t + 10} ${c.sx(s.tShock) + 5},${c.box.t + 10}`} style={{ fill: 'var(--lib-c2)' }} />
                    <HaloText x={c.sx(s.tShock) + 8} y={c.box.t + 16} series="lib-c2">
                      1e9
                    </HaloText>
                  </g>
                ) : null}
              </g>
            )}
          </ChartPlot>
          <NegBadge negative={negative} />
        </Panel>
        <Panel title="(3) Purchase rate PR (solid) and retirements R (dashed), million units per year">
          <ChartPlot x={[0, 20]} y={[pLo, pHi]} xTicks={xT} yTicks={tidy(pLo, pHi, 5)} yLabel="million units / year" height={(w) => hh(w)} label={`Purchase rate and retirements over 20 years. Peak purchase rate ${f(r.peakPR.v, 2)} at year ${f(r.peakPR.t, 2)}; minimum ${f(r.minPR, 2)}.`}>
            {(c) => (
              <g>
                {hasShockLine ? <VLine c={c} x={s.tShock} series="muted" dash="2 3" /> : null}
                <Seg c={c} a={[0, 0]} b={[20, 0]} series="muted" width={2} />
                <Curve c={c} pts={retLine} series="lib-c3" dash="7 5" width={2} />
                <Curve c={c} pts={prLine} series="lib-c3" width={2.5} />
              </g>
            )}
          </ChartPlot>
          <NegBadge negative={negative} />
        </Panel>
        <Panel title="(4) Cumulative experience E (million units)">
          <ChartPlot x={[0, 20]} y={[eLo, eHi]} xTicks={xT} yTicks={tidy(eLo, eHi, 5)} xLabel="Years" yLabel="million units" height={(w) => hh(w) + 22} label={`Cumulative experience over 20 years. At year 20: ${at(r.E, 20)} million units.`}>
            {(c) => (
              <g>
                {hasShockLine ? <VLine c={c} x={s.tShock} series="muted" dash="2 3" /> : null}
                {eLo < 0 ? <Seg c={c} a={[0, 0]} b={[20, 0]} series="muted" width={2} /> : null}
                <Curve c={c} pts={eLine} series="lib-c4" width={2.5} />
              </g>
            )}
          </ChartPlot>
          <NegBadge negative={negative} />
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'Adopters A' },
          { swatch: lineSwatch(STROKE[0], '7 5'), label: 'Willing population M' },
          { swatch: lineSwatch(STROKE[1]), label: 'Price' },
          { swatch: lineSwatch(STROKE[2]), label: 'Purchase rate PR' },
          { swatch: lineSwatch(STROKE[2], '7 5'), label: 'Retirements R' },
          { swatch: lineSwatch(STROKE[3]), label: 'Cumulative experience E' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Adopters A at year 20" value={at(r.A, 20)} emphasis />
        <Stat label="Installed base B at year 20" value={at(r.B, 20)} />
        <Stat label="Experience E at year 20" value={at(r.E, 20)} />
        <Stat label="Price at year 20 ($)" value={priceEnd} />
        <Stat label="Purchase rate PR at year 20" value={at(r.PR, 20)} />
        <Stat label="Peak PR and its year" value={collapsed ? dash : `${f(r.peakPR.v, 2)} at ${f(r.peakPR.t, 2)}`} />
        <Stat label="Minimum of P" value={f(r.minP, 2)} />
        <Stat label="Minimum of PR" value={f(r.minPR, 2)} />
        <Stat label={`A at year ${readT}`} value={at(r.A, readT)} />
        <Stat label={`AR at year ${readT}`} value={at(r.AR, readT)} />
      </StatGrid>
      <Hint>Price shown on a log axis between 10 and 3000 $ per unit; a price outside that range is drawn at the edge and labelled, never rescaled.</Hint>
    </Fig>
  )
}

function F114Fig() {
  const runs = useMemo(() => f114Runs(), [])
  const [c1, c2, c3] = runs
  const SER = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const xT = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
  const line = (r: BenchRun, k: 'A' | 'PR' | 'E') => pts(r.t, r[k], r.t.length - 1, 8)
  const minIdx = c3.PR.indexOf(Math.min(...c3.PR))
  const minT = c3.t[minIdx]
  const minV = c3.PR[minIdx]
  const shockLine = (c: ChartCtx, label?: boolean) => (
    <g>
      <VLine c={c} x={12} series="muted" dash="2 3" />
      {label ? (
        <HaloText x={c.sx(12) + 5} y={c.box.t + 13}>
          price → 1e9
        </HaloText>
      ) : null}
    </g>
  )
  return (
    <Fig id="f11-4" number="11.6" title="The billion-dollar price shock in the connected model, with and without the floors." note="Same model, same shock, three sets of guards. With both floors (c1) adopters and experience stay meaningful; removing them lets adoption, purchases and experience run backwards, which no real market can do.">
      <div className="space-y-4">
        <Panel title="Adopters A (million households)">
          <ChartPlot x={[0, 20]} y={[0, 100]} xTicks={xT} yTicks={[0, 20, 40, 60, 80, 100]} yLabel="million households" height={(w) => hh(w)} label="Adopters over 20 years in three runs after a price shock at year 12. All runs have 89.28 million adopters at year 12. At year 20, with both floors 89.28; without the floor on potential adopters 10.46; without either floor 10.46.">
            {(c) => (
              <g>
                {shockLine(c, true)}
                <Curve c={c} pts={line(c1, 'A')} series={SER[0]} width={2.6} />
                <Curve c={c} pts={line(c2, 'A')} series={SER[1]} width={2.4} />
                <Curve c={c} pts={line(c3, 'A')} series={SER[2]} width={2} dash="7 5" />
                <Pt c={c} x={12} y={89.28} series="lib-c1" r={4.5} />
                <HaloText x={c.sx(12) - 8} y={c.sy(89.28) - 8} anchor="end">
                  89.28
                </HaloText>
                <Pt c={c} x={20} y={89.28} series="lib-c1" r={4.5} />
                <HaloText x={c.sx(20) - 8} y={c.sy(89.28) - 10} anchor="end" series="lib-c1">
                  89.28
                </HaloText>
                <Pt c={c} x={20} y={10.46} series="lib-c2" r={4.5} />
                <HaloText x={c.sx(20) - 8} y={c.sy(10.46) - 10} anchor="end" series="lib-c2">
                  10.46
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Purchase rate PR (million units per year)">
          <ChartPlot x={[0, 20]} y={[-55, 30]} xTicks={xT} yTicks={[-50, -40, -30, -20, -10, 0, 10, 20, 30]} yLabel="million units / year" height={(w) => hh(w) + 20} label="Purchase rate over 20 years in three runs. With both floors it ends at 11.16 million units per year. Without the floor on potential adopters it is 0.00 from year 15 to 20. Without either floor it reaches a minimum of −49.00.">
            {(c) => (
              <g>
                {shockLine(c)}
                <Seg c={c} a={[0, 0]} b={[20, 0]} series="muted" width={2} />
                <Curve c={c} pts={line(c1, 'PR')} series={SER[0]} width={2.6} />
                <Curve c={c} pts={line(c2, 'PR')} series={SER[1]} width={2.4} />
                <Curve c={c} pts={line(c3, 'PR')} series={SER[2]} width={2} dash="7 5" />
                <Pt c={c} x={20} y={11.16} series="lib-c1" r={4.5} />
                <HaloText x={c.sx(20) - 8} y={c.sy(11.16) - 10} anchor="end" series="lib-c1">
                  11.16
                </HaloText>
                <Pt c={c} x={17.5} y={0} series="lib-c2" r={4.5} open />
                <HaloText x={c.sx(17.5)} y={c.sy(0) + 18} anchor="middle" series="lib-c2">
                  0.00 (years 15 to 20)
                </HaloText>
                <Pt c={c} x={minT} y={minV} series="lib-c3" r={4.5} />
                <HaloText x={c.sx(minT) + 9} y={c.sy(minV) + 4} series="lib-c3">
                  {f(minV, 2)} at t = {f(minT, 2)}
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Cumulative experience E (million units)">
          <ChartPlot x={[0, 20]} y={[0, 250]} xTicks={xT} yTicks={[0, 50, 100, 150, 200, 250]} xLabel="Years" yLabel="million units" height={(w) => hh(w) + 22} label="Cumulative experience over 20 years in three runs. All runs have 138.42 million units at year 12. At year 20: both floors 227.91; no floor on potential adopters 138.57, flat; no floors 86.49.">
            {(c) => (
              <g>
                {shockLine(c)}
                <Curve c={c} pts={line(c1, 'E')} series={SER[0]} width={2.6} />
                <Curve c={c} pts={line(c2, 'E')} series={SER[1]} width={2.4} />
                <Curve c={c} pts={line(c3, 'E')} series={SER[2]} width={2} dash="7 5" />
                <Pt c={c} x={12} y={138.42} series="lib-c1" r={4.5} />
                <HaloText x={c.sx(12) - 8} y={c.sy(138.42) - 10} anchor="end">
                  138.42
                </HaloText>
                <Pt c={c} x={20} y={227.91} series="lib-c1" r={4.5} />
                <HaloText x={c.sx(20) - 8} y={c.sy(227.91) - 10} anchor="end" series="lib-c1">
                  227.91
                </HaloText>
                <Pt c={c} x={20} y={138.57} series="lib-c2" r={4.5} />
                <HaloText x={c.sx(20) - 8} y={c.sy(138.57) - 10} anchor="end" series="lib-c2">
                  138.57
                </HaloText>
                <Pt c={c} x={20} y={86.49} series="lib-c3" r={4.5} />
                <HaloText x={c.sx(20) - 8} y={c.sy(86.49) + 18} anchor="end" series="lib-c3">
                  86.49
                </HaloText>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </div>
      <Legend
        items={[
          { swatch: lineSwatch(STROKE[0]), label: 'both floors' },
          { swatch: lineSwatch(STROKE[1]), label: 'no floor on P' },
          { swatch: lineSwatch(STROKE[2], '7 5'), label: 'no floors' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch11Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f11-1':
      return <F111Fig />
    case 'i11-1':
      return <I111Fig />
    case 'f11-2':
      return <F112Fig />
    case 'f11-3':
      return <F113Fig />
    case 'i11-2':
      return <I112Fig />
    case 'f11-4':
      return <F114Fig />
    default:
      return null
  }
}
