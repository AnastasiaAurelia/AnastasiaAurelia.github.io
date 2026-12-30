import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { VBracket } from '../uc11/draw'
import { Arr, Area, ChartMarker, ClipBox, Fig, HRule, KeyList, Lines, Panel, PanelGrid, RectArea, Seg, Trace, VRule, num } from './shared'
import { MarkList, isWide } from './draw'
import { BRIGHT, BRIGHTWATER, EX66, IRON, IRONVALE, REGIME_TEXT, finalDebt, hillV, hillW, lossOf, policy, type PolicyInput } from './math-ch06'

type Pt = [number, number]
const sample = (f: (x: number) => number, a: number, b: number, n = 200): Pt[] => Array.from({ length: n + 1 }, (_, i) => [a + ((b - a) * i) / n, f(a + ((b - a) * i) / n)] as Pt)
const halo = { paintOrder: 'stroke', stroke: 'var(--color-paper)' } as const
const thousands = (v: number): string => v.toLocaleString('en-US')

/* ───────────────────────── f6-1 ───────────────────────── */

interface Stage {
  tag: string
  name: string
  passes: ReactNode
  uses?: string
  model?: boolean
}

const STAGES: Stage[] = [
  { tag: 'Ch 1', name: 'Forecast', passes: 'funding need F: 142.5 (Ironvale), −30 (Brightwater)' },
  { tag: 'Ch 2', name: 'MM filter', passes: 'which friction does the argument use? taxes, distress, information or agency' },
  { tag: 'Ch 3, 4, 5', name: 'Trade-off + agency', passes: 'target D* = m/(2θ) = 300 (Ironvale)', uses: 'uses t, a, θ', model: true },
  { tag: 'Ch 5', name: 'Pecking order', passes: 'band δ = c/(2θ) = 50 (Ironvale)', uses: 'uses c and θ', model: true },
  { tag: '', name: 'Business check', passes: 'does the plan support strategy?' },
]

function F61Fig() {
  return (
    <Fig
      id="f6-1"
      number="6.1"
      title="The financing decision is a pipeline: forecast the need, filter arguments through MM, set a target, set a tolerance around it, then check the business."
      note="Each box answers one question and passes one number or one tag on. Boxes 3 and 4 are combined in Section 6.6 into a single policy. The dashed arrow shows that the business, not the financing, comes first."
      evidence="SYNTHESIS"
    >
      <div className="@container">
        <ol className="flex list-none flex-col items-stretch gap-0 p-0 @min-[48rem]:flex-row" aria-label="Five stages of the financing decision, left to right">
          {STAGES.map((s, i) => (
            <li key={s.name} className="flex min-w-0 flex-1 flex-col items-stretch @min-[48rem]:flex-row">
              <div
                className="min-w-0 flex-1 rounded-sm border-2 px-3 py-3 text-ink"
                style={{ borderColor: 'var(--lib-c1)', background: s.model ? 'color-mix(in oklab, var(--lib-c2) 16%, transparent)' : undefined }}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="label-mono text-ink-muted">{i + 1}</span>
                  {s.tag ? <span className="text-xs text-ink-muted">{s.tag}</span> : null}
                </div>
                <p className="mt-1 text-sm font-semibold leading-snug">{s.name}</p>
                <p className="mt-2 text-sm font-bold leading-snug">{s.passes}</p>
                {s.uses ? <p className="mt-2 text-xs leading-snug text-ink-muted">{s.uses}</p> : null}
              </div>
              {i < STAGES.length - 1 ? (
                <span aria-hidden="true" className="flex items-center justify-center py-1 font-serif text-2xl text-ink-muted @min-[48rem]:px-1 @min-[48rem]:py-0">
                  <span className="@min-[48rem]:hidden">↓</span>
                  <span className="hidden @min-[48rem]:inline">→</span>
                </span>
              ) : null}
            </li>
          ))}
        </ol>
        <p className="mt-3 rounded-sm border-2 border-dashed px-3 py-2 text-sm text-ink" style={{ borderColor: 'var(--lib-c4)' }}>
          ↩ Feedback from 5 (Business check) to 1 (Forecast): operations change F and θ.
        </p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f6-2 ───────────────────────── */

function F62Fig() {
  const m = IRON.t + IRON.a
  const th = IRON.theta
  const x = IRON.x
  const H = (d: number) => hillV(d, m, th)
  const W = (d: number) => hillW(d, m, th, IRON.c, x)
  const hCurve = useMemo(() => sample(H, 0, 600, 240), []) // eslint-disable-line react-hooks/exhaustive-deps
  const wCurve = useMemo(() => sample(W, 0, 600, 240), []) // eslint-disable-line react-hooks/exhaustive-deps
  const rows: [string, number][] = [
    ['All debt (D1 = 392.5)', W(x)],
    ['Equity to target (D1 = 300)', W(300)],
    ['Best mix (D1 = 350)', W(350)],
    ['All equity (D1 = 250)', W(250)],
  ]
  return (
    <Fig
      id="f6-2"
      number="6.2"
      title="Ironvale's hill peaks at debt 300, but once the price of new equity is counted the best final debt for a need of X = 392.5 is 350."
      note="The solid curve is value if equity were free. The dashed curve subtracts 5 cents per dollar of equity that must be issued to end at that debt level, given that the firm needs 392.5 of debt-equivalent funding. The firm should stop borrowing where the dashed curve peaks."
      evidence="FORMAL MODEL"
    >
      <ChartPlot
        x={[0, 600]}
        y={[-25, 50]}
        xTicks={(w) => (w < 400 ? [0, 200, 400, 600] : w < 520 ? [0, 100, 200, 300, 400, 500, 600] : [0, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600])}
        yTicks={[-25, -20, -15, -10, -5, 0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50]}
        xLabel="Final debt D1 ($ millions)"
        yLabel="Value above V_U ($ millions)"
        label="Value above the unlevered value against final debt D1 from 0 to 600. The solid curve H = 0.30 D − 0.0005 D squared peaks at 45 at D = 300. The dashed curve W subtracts 0.05 per dollar of equity needed to end at that debt for a need X of 392.5: it peaks at 41.625 at D = 350, is 40.375 at 300, 40.72 at 392.5 and 36.625 at 250. Vertical dotted lines mark the target 300, the best final debt 350 and the all-debt level 392.5; the band from 300 to 350 is 50."
        height={(w) => Math.min(460, Math.max(380, w * 0.85))}
      >
        {(c: ChartCtx) => {
          const wide = isWide(c)
          const lbl = (xv: number, y: number, text: string, anchor: 'start' | 'end', col: string) => (
            <text x={c.sx(xv) + (anchor === 'start' ? 5 : -5)} y={c.sy(y)} textAnchor={anchor} fontSize={11} fontWeight={600} {...halo} strokeWidth={4} style={{ fill: col }}>
              {text}
            </text>
          )
          return (
            <g>
              <HRule c={c} y={0} series="muted" dashed={false} width={1} />
              <ClipBox c={c}>
                <Trace pts={hCurve} c={c} series="lib-c1" width={3} />
                <Trace pts={wCurve} c={c} series="lib-c3" width={3} dashed />
              </ClipBox>
              {[300, 350, x].map((d) => (
                <VRule key={d} c={c} x={d} y0={-25} y1={50} series="muted" dotted width={1.25} />
              ))}
              <Arr c={c} from={[325, -6]} to={[300, -6]} series="lib-c4" width={2} />
              <Arr c={c} from={[325, -6]} to={[350, -6]} series="lib-c4" width={2} />
              <VBracket x={c.sx(350) - 7} y1={c.sy(W(350))} y2={c.sy(H(350))} dir={-1} series="lib-ink" width={1.5} />
              <ChartMarker c={c} at={[300, H(300)]} series="lib-c1" size={5.5} />
              <ChartMarker c={c} at={[350, W(350)]} series="lib-c3" size={5.5} />
              <ChartMarker c={c} at={[300, W(300)]} series="lib-c3" size={4.5} />
              <ChartMarker c={c} at={[x, W(x)]} series="lib-c3" size={4.5} />
              <ChartMarker c={c} at={[250, W(250)]} series="lib-c3" size={4.5} />
              {wide ? (
                <g>
                  {lbl(300, -20, 'D* = 300', 'end', 'var(--color-ink)')}
                  {lbl(350, -20, 'best D1 = 350', 'start', 'var(--color-ink)')}
                  {lbl(x, -13, 'X = 392.5', 'start', 'var(--color-ink)')}
                  <text x={c.sx(350) + 5} y={c.sy(-6) + 4} fontSize={11} fontWeight={600} {...halo} strokeWidth={4} style={{ fill: seriesColour('lib-c4') }}>
                    δ = 50
                  </text>
                </g>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'H(D) = 0.30 D − 0.0005 D² (equity free)' },
          { series: 'lib-c3', text: 'W(D) = H(D) − 0.05 max(0, 392.5 − D) (dashed)' },
          { series: 'lib-c4', text: 'Double arrow: band δ = 50, from 300 to 350' },
          { series: 'muted', text: 'Dotted verticals: 300, 350, 392.5' },
        ]}
      />
      <MarkList
        items={[
          'Vertical lines: target D* = 300; best D1 = 350; all-debt level X = 392.5.',
          'Filled markers: H at (300, 45); W at (350, 41.625), (300, 40.375), (392.5, 40.72) and (250, 36.625).',
          'Bracket at 350, from the W marker up to H (43.75): equity cost 2.125.',
        ]}
      />
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[17rem] border-collapse text-sm tabular-nums" aria-label="Value above V_U for four routes">
          <thead>
            <tr className="border-b border-line-strong text-left">
              <th className="py-1 pr-3 font-medium">Route</th>
              <th className="py-1 text-right font-medium">Value above V_U</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, v]) => (
              <tr key={name} className="border-b border-line">
                <th scope="row" className="py-1 pr-3 text-left font-medium">
                  {name}
                </th>
                <td className="py-1 text-right">{num(v, 3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f6-3 ───────────────────────── */

function PolicyPanel({
  dStar,
  delta,
  max,
  step,
  marks,
  label,
}: {
  dStar: number
  delta: number
  max: number
  step: number
  marks: { x: number; text: string }[]
  label: string
}) {
  const top = dStar + delta
  const ticks = Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step)
  return (
    <ChartPlot
      x={[0, max]}
      y={[0, max]}
      xTicks={(w) => (w < 360 ? ticks.filter((_, i) => i % 2 === 0) : ticks)}
      yTicks={ticks.filter((_, i) => i % 2 === 0 || max <= 600)}
      xLabel="All-debt level X ($ millions)"
      yLabel="Final debt D1* ($ millions)"
      label={label}
      height={(w) => Math.min(380, Math.max(260, w))}
    >
      {(c) => (
        <g>
          <RectArea c={c} x0={dStar} x1={top} y0={0} y1={max} series="lib-c2" opacity={0.2} />
          <Area pts={[[0, 0], [0, dStar], [dStar, dStar]]} c={c} series="lib-c3" opacity={0.28} />
          <Area pts={[[top, top], [max, max], [max, top]]} c={c} series="lib-c4" opacity={0.28} />
          <Seg c={c} a={[0, 0]} b={[max, max]} series="muted" width={1.5} dashed />
          <Trace pts={[[0, dStar], [dStar, dStar], [top, top], [max, top]]} c={c} series="lib-c1" width={3.5} />
          {marks.map((mk) => (
            <ChartMarker key={mk.x} c={c} at={[mk.x, finalDebt(mk.x, dStar, delta)]} series="lib-ink" size={5} />
          ))}
        </g>
      )}
    </ChartPlot>
  )
}

function F63Fig() {
  return (
    <Fig
      id="f6-3"
      number="6.3"
      title="Final debt as a function of the all-debt level X: follow the target, then borrow everything inside the band, then stop and issue equity."
      note="X is the debt the firm would reach if it covered its whole funding need by borrowing. The line shows the debt the firm should actually end with. Where the line lies below the dashed 45-degree line, the difference is raised as new equity; where it lies above, the difference is paid out to shareholders."
      evidence="FORMAL MODEL"
    >
      <PanelGrid>
        <Panel title="Ironvale (cyclical)">
          <PolicyPanel
            dStar={IRON.dStar}
            delta={IRON.delta}
            max={600}
            step={100}
            marks={[{ x: 392.5, text: '' }]}
            label="Ironvale: final debt against the all-debt level X, both from 0 to 600. The policy line is 300 for X up to 300, equals X from 300 to 350, and is 350 beyond. A dashed 45-degree line is the reference. The band 300 to 350 is shaded; equity is issued above 350 and surplus is paid out below 300. Worked example 6.4 is marked at (392.5, 350)."
          />
        </Panel>
        <Panel title="Brightwater (cash cow)">
          <PolicyPanel
            dStar={BRIGHT.dStar}
            delta={BRIGHT.delta}
            max={1800}
            step={200}
            marks={[{ x: 1600, text: '' }, { x: 870, text: '' }]}
            label="Brightwater: final debt against the all-debt level X, both from 0 to 1,800. The policy line is 1,200 for X up to 1,200, equals X from 1,200 to 1,400, and is 1,400 beyond. The band 1,200 to 1,400 is shaded. Markers at (1,600, 1,400), where equity of 200 is issued, and at (870, 1,200), where 330 is paid out."
          />
        </Panel>
      </PanelGrid>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'Policy line D1*(X)' },
          { series: 'muted', text: 'Dashed: 45-degree line D1 = X' },
          { series: 'lib-c2', opacity: 0.3, text: 'Band: borrow everything' },
          { series: 'lib-c4', opacity: 0.4, text: 'Equity issued E = X − (D* + δ)' },
          { series: 'lib-c3', opacity: 0.4, text: 'Surplus paid out' },
        ]}
      />
      <MarkList
        items={[
          'Ironvale: D* = 300, δ = 50. Key points (0, 300), (300, 300), (350, 350), (600, 350). Marker at (392.5, 350): Worked example 6.4, E = 42.5.',
          'Brightwater: D* = 1,200, δ = 200 (four times as wide). Key points (0, 1,200), (1,200, 1,200), (1,400, 1,400), (1,800, 1,400).',
          'Brightwater markers: (1,600, 1,400), F = 700: E = 200; (870, 1,200), F = −30: payout 330.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f6-4 ───────────────────────── */

function F64Fig() {
  const L = (x: number) => lossOf(x, IRON.theta, IRON.c, IRON.dStar)
  const curve = useMemo(() => sample(L, 0, 600, 240), []) // eslint-disable-line react-hooks/exhaustive-deps
  const tints = ['lib-c2', 'lib-c3', 'lib-c4'] as const
  const levels = [14.4, 13.4, 12.4]
  return (
    <Fig
      id="f6-4"
      number="6.5"
      title="The financing loss is zero up to the target, then rises as a parabola through the band and as a straight line of slope c beyond it."
      note="L(X) is the value the frictions cost the firm when its all-debt level is X. A project adds its outlay to X, and its financing cost is the vertical rise over the brace. A project with NPV below that rise should be rejected even though its NPV is positive."
      evidence="FORMAL MODEL"
    >
      <ChartPlot
        x={[0, 600]}
        y={[0, 15]}
        xTicks={(w) => (w < 400 ? [0, 200, 400, 600] : w < 520 ? [0, 100, 200, 300, 400, 500, 600] : [0, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600])}
        yTicks={[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]}
        xLabel="All-debt level X ($ millions)"
        yLabel="Financing loss L(X) ($ millions)"
        label="Financing loss L against the all-debt level X from 0 to 600. L is zero up to 300, rises as 0.0005 (X − 300) squared to 1.25 at 350, then linearly with slope 0.05 to 3.375 at 392.5, 5 at 425, 8.375 at 492.5 and 13.75 at 600. A dashed line marks the project NPV of 5 and a dotted vertical line at X = 425 marks where L reaches 5. Three braces show Worked example 6.6: from 100 to 242.5 the loss stays 0; from 250 to 392.5 it rises 3.375; from 350 to 492.5 it rises 7.125."
        height={(w) => Math.min(460, Math.max(380, w * 0.85))}
      >
        {(c: ChartCtx) => {
          const wide = isWide(c)
          return (
            <g>
              <ClipBox c={c}>
                <HRule c={c} y={5} series="lib-c4" dashed width={1.75} />
                <Trace pts={curve} c={c} series="lib-c1" width={3.5} />
              </ClipBox>
              <VRule c={c} x={425} y0={0} y1={5} series="muted" dotted />
              {EX66.map((e, i) => (
                <g key={e.d0}>
                  <Seg c={c} a={[e.x0, levels[i]]} b={[e.x1, levels[i]]} series={tints[i]} width={7} />
                  <Seg c={c} a={[e.x0, levels[i] - 0.45]} b={[e.x0, levels[i] + 0.45]} series={tints[i]} width={2.5} />
                  <Seg c={c} a={[e.x1, levels[i] - 0.45]} b={[e.x1, levels[i] + 0.45]} series={tints[i]} width={2.5} />
                  <ChartMarker c={c} at={[e.x0, L(e.x0)]} series={tints[i]} size={4.5} />
                  <ChartMarker c={c} at={[e.x1, L(e.x1)]} series={tints[i]} size={4.5} />
                  {wide ? (
                    <text x={c.sx(e.x1) + 8} y={c.sy(levels[i]) + 4} fontSize={11} fontWeight={600} {...halo} strokeWidth={4} style={{ fill: 'var(--color-ink)' }}>
                      {['D0 = 100: loss 0', 'D0 = 250: 3.375', 'D0 = 350: 7.125'][i]}
                    </text>
                  ) : null}
                </g>
              ))}
              <ChartMarker c={c} at={[350, 1.25]} series="lib-ink" size={4} />
              {wide ? (
                <text x={c.sx(350) + 8} y={c.sy(1.25) + 18} fontSize={11} fontWeight={600} {...halo} strokeWidth={4} style={{ fill: 'var(--color-ink)' }}>
                  slope matches: 2θδ = c
                </text>
              ) : null}
              {wide ? (
                <text x={c.sx(425) + 5} y={c.sy(2.2)} fontSize={11} fontWeight={600} {...halo} strokeWidth={4} style={{ fill: 'var(--color-ink)' }}>
                  L = 5
                </text>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'L(X): 0, then 0.0005 (X − 300)², then 1.25 + 0.05 (X − 350)' },
          { series: 'lib-c4', text: 'Dashed: project NPV = 5' },
          { series: 'lib-c2', text: 'Brace D0 = 100: X from 100 to 242.5' },
          { series: 'lib-c3', text: 'Brace D0 = 250: X from 250 to 392.5' },
          { series: 'lib-c4', text: 'Brace D0 = 350: X from 350 to 492.5' },
        ]}
      />
      <MarkList
        items={[
          'Braces: D0 = 100, loss 0; D0 = 250, loss rises 0 to 3.375; D0 = 350, loss rises 1.25 to 8.375, a rise of 7.125.',
          'Join at (350, 1.25), small dot: slope matches, 2θδ = 0.05 = c. Dotted vertical at X = 425: L = 5, equal to the project NPV.',
          'Curve points: (300, 0), (350, 1.25), (392.5, 3.375), (425, 5), (492.5, 8.375), (600, 13.75).',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i6-1 ───────────────────────── */

const roundUp50 = (v: number): number => Math.ceil(v / 50) * 50
const same = (a: PolicyInput, b: PolicyInput): boolean => (Object.keys(a) as (keyof PolicyInput)[]).every((k) => Math.abs(a[k] - b[k]) < 1e-12)

function I61Fig() {
  const [p, setP] = useState<PolicyInput>(IRONVALE)
  const set = (k: keyof PolicyInput) => (x: number) => setP((s) => ({ ...s, [k]: x }))
  const o = useMemo(() => policy(p), [p])
  const preset = same(p, IRONVALE) ? 'ironvale' : same(p, BRIGHTWATER) ? 'brightwater' : ''
  const natural = roundUp50(Math.max(2 * o.dStar + 2 * o.delta, 1.3 * o.x, 100))
  const capped = natural > 6000
  const axis = Math.min(6000, natural)
  const model = useMemo(() => {
    const vs = sample(o.v, 0, axis, 240)
    const ws = sample(o.w, 0, axis, 240)
    const hi = Math.max(1.1 * Math.max(...vs.map((q) => q[1])), 1)
    const lo = Math.min(0, ...ws.map((q) => q[1]), ...vs.map((q) => q[1]))
    const pad = (hi - lo) * 0.04
    return { vs, ws, lo: lo - pad, hi }
  }, [o, axis])
  const dash = '—'
  const f1 = (v: number) => num(v, 1)
  const routes: [string, number][] = [
    ['All debt (D1 = X)', o.routes.allDebt],
    ['Equity to target (D1 = D*)', o.routes.equityToTarget],
    ['Best mix (D1*)', o.routes.bestMix],
    ['All equity (D1 = D0)', o.routes.allEquity],
  ]
  const tone = o.regime === 'band' ? 'lib-c2' : 'lib-c1'
  const noBenefit = o.m <= 0
  return (
    <Fig
      id="i6-1"
      number="6.4"
      kind="Interactive"
      title="Move the five frictions and see which theory takes charge of the financing decision."
      note="Solid line: value of each final debt level if equity were free. Dashed line: value after paying the price of the new equity needed to end at that debt level. The best final debt is the peak of the dashed line. Try c = 0 (pure trade-off) and a very large c (pure pecking order)."
      evidence="FORMAL MODEL"
    >
      <div
        role="status"
        aria-live="polite"
        className="rounded-sm border-2 px-4 py-3 text-sm font-semibold text-ink"
        style={{ borderColor: `var(--${tone})`, background: `color-mix(in oklab, var(--${tone}) 12%, transparent)` }}
      >
        {REGIME_TEXT[o.regime]}
      </div>
      <div className="mt-4 min-w-0">
        <ChartPlot
          x={[0, axis]}
          y={[model.lo, model.hi]}
          xTicks={(w) => niceTicks(0, axis, w < 400 ? 4 : 8)}
          yTicks={niceTicks(model.lo, model.hi, 7)}
          xLabel="Final debt D1 ($ millions)"
          yLabel="Value above V_U ($ millions)"
          label={`Value above V_U against final debt D1 from 0 to ${thousands(axis)}. Solid curve H, dashed curve W. Target D* = ${num(o.dStar, 1)}, band top ${num(o.top, 1)}, all-debt level X = ${num(o.x, 1)}. The optimum D1* = ${num(o.d1, 1)} is marked, with loss ${num(o.loss, 3)}.`}
          height={(w) => Math.min(440, Math.max(330, w * 0.75))}
        >
          {(c: ChartCtx) => (
            <g>
              {o.delta > 0 ? <RectArea c={c} x0={Math.min(o.dStar, axis)} x1={Math.min(o.top, axis)} y0={model.lo} y1={model.hi} series="lib-c2" opacity={0.2} /> : null}
              <HRule c={c} y={0} series="muted" dashed={false} width={1} />
              <ClipBox c={c}>
                <Trace pts={model.vs} c={c} series="lib-c1" width={3} />
                <Trace pts={model.ws} c={c} series="lib-c3" width={3} dashed />
              </ClipBox>
              {o.dStar > 0 && o.dStar <= axis ? <VRule c={c} x={o.dStar} series="muted" dotted /> : null}
              {o.top > o.dStar && o.top <= axis ? <VRule c={c} x={o.top} series="muted" dotted /> : null}
              {o.x > 0 && o.x <= axis ? <VRule c={c} x={o.x} series="lib-ink" dashed width={1} /> : null}
              {o.d1 <= axis ? <VRule c={c} x={o.d1} series="lib-c4" dashed={false} width={1.75} /> : null}
              {o.d1 <= axis ? <ChartMarker c={c} at={[o.d1, o.w(o.d1)]} series="lib-c4" size={6} /> : null}
            </g>
          )}
        </ChartPlot>
        <KeyList
          items={[
            { series: 'lib-c1', text: 'H(D) = m D − θ D² (equity free)' },
            { series: 'lib-c3', text: 'W(D) = H(D) − c max(0, X − D) (dashed)' },
            { series: 'lib-c4', text: `Optimum D1* = ${f1(o.d1)} (marker and solid vertical)` },
            { series: 'lib-c2', opacity: 0.3, text: `Band, ${f1(o.dStar)} to ${f1(o.top)}` },
            { series: 'muted', text: `Dotted verticals: D* and D* + δ; thin dashed vertical: X = ${f1(o.x)}` },
          ]}
        />
        {capped ? <p className="mt-1 text-sm text-ink-muted">Plot axis capped at 6,000: target beyond plot range. The numbers below are still exact.</p> : null}
      </div>
      <div className="mt-5 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <Toggle
            label="Preset"
            value={preset}
            options={[
              { value: 'ironvale', label: 'Ironvale' },
              { value: 'brightwater', label: 'Brightwater' },
            ]}
            onChange={(v) => setP(v === 'ironvale' ? IRONVALE : BRIGHTWATER)}
          />
          <ResetButton onClick={() => setP(IRONVALE)} />
        </div>
        <ControlGrid max={2}>
          <StrictSliderField name="Tax rate t" label="Tax rate t" value={p.t} min={0} max={0.5} step={0.01} unit="tax rate" format={(x) => num(x, 2)} onChange={set('t')} />
          <StrictSliderField name="Discipline benefit a" label="Discipline benefit per dollar of debt a" value={p.a} min={0} max={0.1} step={0.005} format={(x) => num(x, 3)} onChange={set('a')} />
          <StrictSliderField name="Distress curvature theta" label="Distress curvature θ" value={p.theta} min={0.0001} max={0.002} step={0.00005} unit="per $ million" format={(x) => num(x, 5)} onChange={set('theta')} />
          <StrictSliderField name="Extra cost of new equity c" label="Extra cost per dollar of new equity c" value={p.c} min={0} max={0.2} step={0.005} format={(x) => num(x, 3)} onChange={set('c')} />
          <StrictSliderField name="Opening debt D0" label="Opening debt D0" value={p.d0} min={0} max={1500} step={5} unit="$ millions" format={(x) => num(x, 0)} onChange={set('d0')} />
          <StrictSliderField name="Funding need F" label="Funding need F (negative for a surplus)" value={p.f} min={-300} max={1500} step={2.5} unit="$ millions" format={(x) => num(x, 1)} onChange={set('f')} />
        </ControlGrid>
      </div>
      <Lines>
        {noBenefit ? <p>No benefit from debt: target is zero.</p> : null}
        {p.c === 0 ? <p>Pure trade-off: equity is free.</p> : null}
        {o.x < 0 ? <p>Surplus exceeds opening debt: payout includes new borrowing.</p> : null}
        {capped ? <p>Target beyond plot range (axis capped at 6,000).</p> : null}
      </Lines>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="m = t + a" value={num(o.m, 2)} />
          <Stat label="Target D* = m / (2θ)" value={f1(o.dStar)} emphasis />
          <Stat label="Band δ = c / (2θ)" value={f1(o.delta)} />
          <Stat label="Band top D* + δ" value={f1(o.top)} />
          <Stat label="All-debt level X = D0 + F" value={f1(o.x)} />
          <Stat label="Regime" value={<span className="text-lg">{REGIME_TEXT[o.regime]}</span>} />
          <Stat label="Final debt D1*" value={f1(o.d1)} emphasis />
          <Stat label="Equity issued E*" value={f1(o.equity)} />
          <Stat label="Payout" value={f1(o.payout)} />
          <Stat label="Loss L = V(D*) − W(D1*)" value={Number.isFinite(o.loss) ? num(o.loss, 3) : dash} />
        </StatGrid>
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[17rem] border-collapse text-sm tabular-nums" aria-label="Value above V_U for four routes">
          <caption className="label-mono pb-2 text-left text-ink-muted">Value above V_U ($ millions)</caption>
          <tbody>
            {routes.map(([name, v]) => (
              <tr key={name} className="border-b border-line">
                <th scope="row" className="py-1 pr-3 text-left font-medium">
                  {name}
                </th>
                <td className="py-1 text-right">{Number.isFinite(v) ? num(v, 2) : dash}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

export function Ch06Visual({ id }: { id: string }) {
  switch (id) {
    case 'f6-1':
      return <F61Fig />
    case 'f6-2':
      return <F62Fig />
    case 'f6-3':
      return <F63Fig />
    case 'i6-1':
      return <I61Fig />
    case 'f6-4':
      return <F64Fig />
    default:
      return null
  }
}
