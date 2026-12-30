import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, seriesColour } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { VBracket } from '../uc11/draw'
import { Arr, ChartMarker, ClipBox, Fig, GroupedBars, HRule, KeyList, Lines, RectArea, Trace, VRule, num, snum } from './shared'
import { CatLabels, DoubleArrow, MarkList, Segment, isWide, useHatch } from './draw'
import { F53_FACES, F54_START, I51_DEFAULT, I52_DEFAULT, XYZ, cutoff, debtCost, debtRaised, debtRatio, equityCost, f51, fcf, gainBad, gainGood, pecking, peckingYear, type FcfInput, type PeckingInput } from './math-ch05'

type Pt = [number, number]
const sample = (f: (x: number) => number, a: number, b: number, n = 120): Pt[] => Array.from({ length: n + 1 }, (_, i) => [a + ((b - a) * i) / n, f(a + ((b - a) * i) / n)] as Pt)
const halo = { paintOrder: 'stroke', stroke: 'var(--color-paper)' } as const

/* ───────────────────────── f5-1 ───────────────────────── */

function F51Fig() {
  const o = f51()
  const { id, defs } = useHatch('lib-c4')
  const labels = ['Internal funds', 'Safe debt (repay 13.2)', 'Equity at market price']
  const w = 0.56
  return (
    <Fig
      id="f5-1"
      number="5.1"
      title="The same project is worth 158 to the good firm financed internally or with safe debt, but only 153 financed with equity: 5 goes to the new shareholders."
      note="Bars show what existing shareholders hold at the end, in $ millions, when the managers know the firm is worth 150 but the market thinks 100. Financing is the only thing that changes between bars."
      evidence="FORMAL MODEL"
    >
      <ChartPlot
        x={[-0.5, 2.5]}
        y={[140, 160]}
        xTicks={[]}
        yTicks={[140, 142, 144, 146, 148, 150, 152, 154, 156, 158, 160]}
        yLabel="Held by existing shareholders ($ millions)"
        padBottom={42}
        label="Value held by existing shareholders in the good state, in dollars millions, axis from 140 to 160. Internal funds: 150 plus the NPV 8 equals 158. Safe debt, repaying 13.2: also 158. Equity at the market price: 153, made of 150 plus the 3 of NPV they keep; a hatched segment from 153 to 158 shows 5 transferred to new shareholders. A dashed line marks 150, the value with no project."
        height={() => 360}
      >
        {(c) => (
          <g>
            {defs}
            {[0, 1, 2].map((i) => {
              const top = i < 2 ? o.internal : o.equity
              return (
                <g key={i}>
                  <Segment c={c} x={i} w={w} from={140} to={150} series="lib-c1" label="150" />
                  <Segment c={c} x={i} w={w} from={150} to={top} series="lib-c2" label={i < 2 ? `+${num(o.internal - 150, 0)}` : `+${num(o.keptNpv, 0)}`} />
                  {i === 2 ? <Segment c={c} x={i} w={w} from={o.equity} to={o.internal} series="lib-c4" hatchId={id} label={num(o.transferred, 0)} /> : null}
                  <text x={c.sx(i)} y={c.sy(i < 2 ? o.internal : o.internal) - 6} textAnchor="middle" fontSize={11} fontWeight={700} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                    {num(top, 0)}
                  </text>
                </g>
              )
            })}
            <HRule c={c} y={150} series="lib-ink" dashed width={1.5} />
            <CatLabels c={c} labels={labels} />
          </g>
        )}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', opacity: 0.85, text: 'No-project value, 150' },
          { series: 'lib-c2', opacity: 0.85, text: 'NPV kept by existing shareholders' },
          { series: 'lib-c4', hatch: true, text: '5 transferred to new shareholders' },
          { series: 'lib-ink', text: 'Dashed line: no project, 150' },
        ]}
      />
      <p className="mt-2 text-sm text-ink">New investors pay 12 for shares truly worth 0.1 × 170 = {num(o.trueShareValue, 0)}. The vertical axis starts at 140. Bar labels above the bars are the totals: 158, 158, 153.</p>
    </Fig>
  )
}

/* ───────────────────────── f5-2 ───────────────────────── */

function F52Fig() {
  const star = cutoff(XYZ.ag, 100, XYZ.pv)
  const e = (i: number) => gainGood(i, XYZ.ag, 100, XYZ.pv)
  const n = (i: number) => XYZ.pv - i
  return (
    <Fig
      id="f5-2"
      number="5.2"
      title="The good firm's gain from equity-financed investment turns negative at an outlay of 14.12, long before the project's NPV does at 20."
      note="Both lines use XYZ's numbers (PV 20, market value 120 after the issue, good-state value 170). The vertical gap at any outlay is the fraction sold times 50, the amount by which the market undervalues the good firm."
      evidence="FORMAL MODEL"
    >
      <ChartPlot
        x={[0, 24]}
        y={[-10, 20]}
        xTicks={(w) => (w < 400 ? [0, 4, 8, 12, 16, 20, 24] : [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24])}
        yTicks={[-10, -5, 0, 5, 10, 15, 20]}
        xLabel="Outlay I ($ millions)"
        yLabel="Gain to existing shareholders ($ millions)"
        label="Gain to existing shareholders against outlay I from 0 to 24. The NPV line 20 minus I falls from 20 to 0 at I = 20. The equity gain line for the good firm, 20 minus 1.4167 I, falls from 20 and crosses zero at I* = 14.12. At I = 12 the values are 8 and 3; at I = 18 they are 2 and minus 5.5, a gap of 7.5 labelled underpricing. The band from 14.12 to 20 is shaded: positive NPV, abandoned if equity-financed."
        height={(w) => Math.min(420, Math.max(320, w * 0.7))}
      >
        {(c) => {
          const wide = isWide(c)
          return (
            <g>
              <RectArea c={c} x0={star} x1={20} y0={-10} y1={20} series="lib-c4" opacity={0.14} />
              <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
              <ClipBox c={c}>
                <Trace pts={[[0, 20], [24, -4]]} c={c} series="lib-c1" width={2.5} dashed />
                <Trace pts={[[0, 20], [24, e(24)]]} c={c} series="lib-c3" width={3} />
              </ClipBox>
              <VRule c={c} x={star} y0={-10} y1={0} series="muted" dotted />
              <DoubleArrow c={c} x={18} y0={n(18)} y1={e(18)} series="lib-c4" />
              {[12, 18].map((i) => (
                <g key={i}>
                  <ChartMarker c={c} at={[i, n(i)]} series="lib-c1" size={5} />
                  <ChartMarker c={c} at={[i, e(i)]} series="lib-c3" size={5} />
                </g>
              ))}
              <ChartMarker c={c} at={[star, 0]} series="lib-c4" shape="diamond" size={4.5} />
              <text x={c.sx(18) + 8} y={c.sy((n(18) + e(18)) / 2) + 4} fontSize={11} fontWeight={600} {...halo} strokeWidth={4} style={{ fill: seriesColour('lib-c4') }}>
                {wide ? 'underpricing 7.5' : '7.5'}
              </text>
              <text x={c.sx(star) - 6} y={c.sy(0) + 16} textAnchor="end" fontSize={11} fontWeight={600} {...halo} strokeWidth={4} style={{ fill: 'var(--color-ink)' }}>
                {wide ? 'I* = 14.12' : '14.12'}
              </text>
            </g>
          )
        }}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'NPV = 20 − I (dashed)' },
          { series: 'lib-c3', text: 'Gain if financed by equity (good firm) = 20 − (170/120) I' },
          { series: 'lib-c4', opacity: 0.3, text: 'Positive NPV, abandoned if equity-financed (I* to 20)' },
        ]}
      />
      <MarkList
        items={[
          `I* = 2,400 / 170 = ${num(star, 2)} (diamond): the equity gain is zero here.`,
          'Markers at I = 12: NPV 8, equity gain 3. At I = 18: NPV 2, equity gain −5.5; underpricing = 2 − (−5.5) = 7.5.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i5-1 ───────────────────────── */

function I51Fig() {
  const [p, setP] = useState<PeckingInput>(I51_DEFAULT)
  const set = (k: keyof PeckingInput) => (x: number) => setP((s) => ({ ...s, [k]: x }))
  const o = useMemo(() => pecking(p), [p])
  const invalid = o.status.kind === 'invalid'
  const xMax = Math.max(30, 1.3 * p.pv)
  const lines = useMemo(() => {
    if (invalid) return null
    const xs = [0, xMax]
    const all = xs.flatMap((i) => [p.pv - i, gainGood(i, p.ag, o.abar, p.pv), gainBad(i, p.ab, o.abar, p.pv)])
    const lo = Math.min(...all, 0)
    const hi = Math.max(...all, 0)
    const pad = Math.max((hi - lo) * 0.06, 1)
    return { lo: lo - pad, hi: hi + pad }
  }, [invalid, xMax, p, o.abar])
  const sep = o.status.kind === 'separating' ? o.status : null
  const dash = '—'
  const tone = o.status.kind === 'pooling' ? 'lib-c3' : o.status.kind === 'separating' ? 'lib-c1' : null
  const star = o.star
  return (
    <Fig
      id="i5-1"
      number="5.3"
      kind="Interactive"
      title="Who issues equity, what does the market infer, and which projects die?"
      note="Lines show the gain to existing shareholders from issuing equity at the market's pooled price, for the good and the bad type. When the good type's line is below zero while NPV is positive, the project is abandoned by the good firm."
      evidence="FORMAL MODEL"
    >
      <div
        role="status"
        aria-live="polite"
        className="rounded-sm border-2 px-4 py-3 text-sm font-semibold text-ink"
        style={{ borderColor: tone ? `var(--${tone})` : 'var(--color-line-strong)', background: tone ? `color-mix(in oklab, var(--${tone}) 12%, transparent)` : undefined }}
      >
        {o.status.text}
        {o.status.kind === 'separating' && o.status.badCannot ? <span className="mt-1 block">Even the bad type cannot raise this much by equity.</span> : null}
      </div>
      <div className="mt-5 space-y-4">
        <ControlGrid max={2}>
          <StrictSliderField name="Good-state value" label="Good-state value Ag" value={p.ag} min={100} max={300} step={1} unit="$ M" format={(x) => num(x, 0)} onChange={set('ag')} />
          <StrictSliderField name="Bad-state value" label="Bad-state value Ab" value={p.ab} min={0} max={150} step={1} unit="$ M" format={(x) => num(x, 0)} onChange={set('ab')} />
          <StrictSliderField name="Probability of the good state" label="Probability of the good state p" value={p.p} min={0.05} max={0.95} step={0.05} format={(x) => num(x, 2)} onChange={set('p')} />
          <StrictSliderField name="Project present value" label="Project present value PV" value={p.pv} min={1} max={60} step={1} unit="$ M" format={(x) => num(x, 0)} onChange={set('pv')} />
          <StrictSliderField name="Outlay" label="Outlay I" value={p.i} min={1} max={80} step={0.5} unit="$ M" format={(x) => num(x, 1)} onChange={set('i')} />
        </ControlGrid>
        <ResetButton onClick={() => setP(I51_DEFAULT)} />
      </div>
      {invalid ? null : (
        <>
          <div className="mt-5">
            <StatGrid cols={3}>
              <Stat label="Pooled value Abar" value={num(o.abar, 1)} />
              <Stat label="Market post-issue value Abar + PV" value={num(o.vm, 1)} />
              <Stat label="Fraction sold s = I / (Abar + PV)" value={o.vm > 0 ? `${num(o.s * 100, 2)}%` : dash} />
              <Stat label="NPV" value={num(o.npv, 2)} />
              <Stat label="Good-type gain from equity" value={snum(o.gg, 2)} emphasis />
              <Stat label="Bad-type gain at pooled price" value={snum(o.gb, 2)} />
              <Stat label="Cutoff I*" value={num(o.star, 2)} sub="good type issues only below this" />
              {sep ? <Stat label="Announcement value Ab + PV" value={num(sep.announce, 1)} /> : null}
              {sep ? <Stat label="Change versus Abar" value={`${snum(sep.change * 100, 1)}%`} /> : null}
              {sep ? <Stat label="Bad-type gain at its own price" value={snum(sep.badGain, 2)} /> : null}
            </StatGrid>
          </div>
          {lines ? (
            <>
              <ChartPlot
                x={[0, xMax]}
                y={[lines.lo, lines.hi]}
                xTicks={niceTicks(0, xMax, 6)}
                yTicks={niceTicks(lines.lo, lines.hi, 6)}
                xLabel="Outlay I ($ M)"
                yLabel="Gain to existing shareholders ($ M)"
                label={`Gain to existing shareholders against outlay I from 0 to ${num(xMax, 0)}. NPV line, good-type gain and bad-type gain. The good type's gain is zero at the cutoff I* = ${num(star, 2)}; the current outlay is ${num(p.i, 1)}. The region between the cutoff and PV = ${num(p.pv, 0)} is shaded as projects abandoned by the good type.`}
                height={(w) => Math.min(400, Math.max(300, w * 0.62))}
              >
                {(c) => (
                  <g>
                    {star < p.pv ? <RectArea c={c} x0={star} x1={Math.min(p.pv, xMax)} y0={lines.lo} y1={lines.hi} series="lib-c4" opacity={0.14} /> : null}
                    <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
                    <ClipBox c={c}>
                      <Trace pts={[[0, p.pv], [xMax, p.pv - xMax]]} c={c} series="lib-c1" width={2.5} dashed />
                      <Trace pts={sample((i) => gainBad(i, p.ab, o.abar, p.pv), 0, xMax, 2)} c={c} series="lib-c2" width={2.5} />
                      <Trace pts={sample((i) => gainGood(i, p.ag, o.abar, p.pv), 0, xMax, 2)} c={c} series="lib-c3" width={3} />
                    </ClipBox>
                    <VRule c={c} x={Math.min(p.i, xMax)} series="muted" dashed={false} width={1.5} />
                    {star <= xMax ? <VRule c={c} x={star} series="lib-c4" dashed /> : null}
                    <ChartMarker c={c} at={[Math.min(p.i, xMax), gainGood(Math.min(p.i, xMax), p.ag, o.abar, p.pv)]} series="lib-c3" size={5} />
                    <ChartMarker c={c} at={[Math.min(p.i, xMax), gainBad(Math.min(p.i, xMax), p.ab, o.abar, p.pv)]} series="lib-c2" size={5} />
                  </g>
                )}
              </ChartPlot>
              <KeyList
                items={[
                  { series: 'lib-c1', text: 'NPV = PV − I (dashed)' },
                  { series: 'lib-c3', text: 'Good-type gain' },
                  { series: 'lib-c2', text: 'Bad-type gain at the pooled price' },
                  { series: 'lib-c4', opacity: 0.3, text: `Abandonment region, ${num(star, 2)} to ${num(p.pv, 0)}; dashed vertical line at I* ${num(star, 2)}` },
                  { series: 'muted', text: `Solid vertical line: current outlay ${num(p.i, 1)}` },
                ]}
              />
              {p.i > xMax ? <p className="mt-1 text-sm text-ink-muted">The current outlay {num(p.i, 1)} is beyond the right edge of the plot ({num(xMax, 0)}).</p> : null}
            </>
          ) : null}
        </>
      )}
    </Fig>
  )
}

/* ───────────────────────── f5-3 ───────────────────────── */

function F53Fig() {
  const raised = F53_FACES.map(debtRaised)
  const groups = raised.map((r, i) => ({ label: num(r, 2), values: [debtCost(F53_FACES[i]), equityCost(r)] }))
  return (
    <Fig
      id="f5-3"
      number="5.4"
      title="For the same money raised, the good firm loses nothing with safe debt, 10 with risky debt and 34 with equity."
      note="Each group compares raising the same amount by debt with face value F or by equity. The cost is what existing shareholders of the good firm lose because the market prices the claim at the pooled value."
      evidence="SYNTHESIS"
    >
      <GroupedBars
        groups={groups}
        series={['lib-c1', 'lib-c3']}
        yDomain={[0, 45]}
        yTicks={[0, 5, 10, 15, 20, 25, 30, 35, 40, 45]}
        yLabel="Underpricing cost to the good firm ($ millions)"
        xLabel="Amount raised ($ millions)"
        format={(v) => num(v, 2)}
        label={`Grouped bars of the underpricing cost to the good firm. Raising ${groups.map((g) => g.label).join(', ')}: debt costs ${groups.map((g) => num(g.values[0], 2)).join(', ')}; equity costs ${groups.map((g) => num(g.values[1], 2)).join(', ')}.`}
      />
      <KeyList
        items={[
          { series: 'lib-c1', opacity: 0.85, text: 'Debt of face value F' },
          { series: 'lib-c3', opacity: 0.85, text: 'Equity raising the same amount' },
        ]}
      />
      <MarkList
        items={[
          'Group 1: F = 77 (safe), raises 70.00. Debt 0.00, equity 29.17.',
          'Group 2: F = 100 (risky), raises 80.45. Debt 10.45, equity 33.52.',
          'Group 3: F = 140 (risky), raises 98.64. Debt 28.64, equity 41.10.',
        ]}
      />
      <p className="mt-2 text-sm text-ink-muted">Equity cost = 50 × (amount raised / 120).</p>
    </Fig>
  )
}

/* ───────────────────────── f5-4 ───────────────────────── */

function F54Fig() {
  const y1 = peckingYear(F54_START, 15, 10)
  const y2 = peckingYear(y1, 5, 30)
  const path = [F54_START, y1, y2]
  const ratios = path.map(debtRatio)
  const labels = ['Start', 'End of year 1', 'End of year 2']
  return (
    <Fig
      id="f5-4"
      number="5.5"
      title="A pecking-order firm's debt ratio wanders with cash flow: 40%, 31.8%, 42.9%."
      note="Bars show debt divided by total assets at each date for a firm that never issues equity and pays no dividends. The dashed line is the ratio a target-ratio firm would aim for."
      evidence="SYNTHESIS"
    >
      <ChartPlot
        x={[-0.5, 2.5]}
        y={[0, 60]}
        xTicks={[]}
        yTicks={[0, 10, 20, 30, 40, 50, 60]}
        yFormat={(v) => `${v}%`}
        yLabel="Debt to assets (%)"
        padBottom={28}
        label={`Debt to assets in percent: start ${num(ratios[0], 2)}, end of year 1 ${num(ratios[1], 2)}, end of year 2 ${num(ratios[2], 2)}. A dashed line marks the 40 percent target.`}
        height={() => 320}
      >
        {(c) => (
          <g>
            {ratios.map((r, i) => (
              <Segment key={i} c={c} x={i} w={0.5} from={0} to={r} series="lib-c1" label={`${num(r, 2)}%`} />
            ))}
            <HRule c={c} y={40} series="lib-c4" dashed width={2} />
            <CatLabels c={c} labels={labels} />
          </g>
        )}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', opacity: 0.85, text: 'Debt / assets' },
          { series: 'lib-c4', text: 'Target 40% (dashed)' },
        ]}
      />
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[17rem] border-collapse text-sm tabular-nums" aria-label="Debt, equity and assets at each date">
          <thead>
            <tr className="border-b border-line-strong text-left">
              <th className="py-1 pr-3 font-medium">$ millions</th>
              {labels.map((l) => (
                <th key={l} className="py-1 pr-3 text-right font-medium">
                  {l}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(['d', 'e', 'a'] as const).map((k) => (
              <tr key={k} className="border-b border-line">
                <th scope="row" className="py-1 pr-3 text-left font-medium">
                  {k.toUpperCase()}
                </th>
                {path.map((b, i) => (
                  <td key={i} className="py-1 pr-3 text-right">
                    {b[k]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <MarkList items={['Year 1: profit 15, investment 10: repay 5.', 'Year 2: profit 5, investment 30: borrow 25.']} />
    </Fig>
  )
}

/* ───────────────────────── f5-5 ───────────────────────── */

function F55Fig() {
  const none = fcf({ ...I52_DEFAULT, d: 0 })
  const debt = fcf(I52_DEFAULT)
  const { id, defs } = useHatch('lib-c4')
  const w = 0.44
  const labels = ['Ideal (full payout)', 'No debt', 'Debt 100 plus equity 60']
  return (
    <Fig
      id="f5-5"
      number="5.6"
      title="Debt of 100 recovers 40 of the 80 that a wasteful manager destroys in a cash cow."
      note="The hatched part is value lost to waste. Borrowing 100 and paying it out leaves the manager 10 of cash instead of 20 to waste, so half of the waste disappears."
      evidence="SYNTHESIS"
    >
      <ChartPlot
        x={[-0.5, 2.9]}
        y={[0, 220]}
        xTicks={[]}
        yTicks={[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200, 220]}
        yLabel="Value ($ millions)"
        padBottom={42}
        label="Value in dollars millions. Ideal with full payout: 200. No debt: shareholders 120 and 80 wasted, an agency cost of 80. Debt of 100 plus equity of 60: special payout 100, equity 60 and 40 wasted, an agency cost of 40. An arrow from the no-debt bar to the debt bar shows a gain of 40, equal to the waste share times the debt."
        height={() => 400}
      >
        {(c) => {
          const bracket = (x: number, hi: number, lo: number, text: string) => (
            <g>
              <VBracket x={c.sx(x + w / 2) + 4} y1={c.sy(hi)} y2={c.sy(lo)} series="lib-c4" width={1.75} />
              <text transform={`translate(${c.sx(x + w / 2) + 22} ${(c.sy(hi) + c.sy(lo)) / 2}) rotate(-90)`} textAnchor="middle" fontSize={11} fontWeight={600} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                {text}
              </text>
            </g>
          )
          return (
            <g>
              {defs}
              <Segment c={c} x={0} w={w} from={0} to={none.v0} series="lib-c1" outlineOnly />
              <text x={c.sx(0)} y={c.sy(100) + 4} textAnchor="middle" fontSize={11} fontWeight={700} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                200
              </text>
              <Segment c={c} x={1} w={w} from={0} to={none.total} series="lib-c2" label="120" />
              <Segment c={c} x={1} w={w} from={none.total} to={none.v0} series="lib-c4" hatchId={id} label="80" />
              <Segment c={c} x={2} w={w} from={0} to={100} series="lib-c1" label="100" />
              <Segment c={c} x={2} w={w} from={100} to={debt.total} series="lib-c2" label="60" />
              <Segment c={c} x={2} w={w} from={debt.total} to={debt.v0} series="lib-c4" hatchId={id} label="40" />
              {bracket(1, none.v0, none.total, 'cost 80')}
              {bracket(2, debt.v0, debt.total, 'cost 40')}
              <Arr c={c} from={[1, 209]} to={[2, 209]} series="lib-ink" width={1.75} />
              <text x={c.sx(1.5)} y={c.sy(209) - 5} textAnchor="middle" fontSize={11} fontWeight={700} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                +40
              </text>
              <CatLabels c={c} labels={labels} />
            </g>
          )
        }}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', opacity: 0.85, text: 'Special payout (borrowed 100, paid out)' },
          { series: 'lib-c2', opacity: 0.85, text: 'Value to shareholders (equity)' },
          { series: 'lib-c4', hatch: true, text: 'Wasted by the manager' },
        ]}
      />
      <MarkList items={['Ideal bar (outline only): free cash flow 20 / rate 10% = 200.', 'Brackets: agency cost 80 with no debt, 40 with debt of 100.', 'Arrow: +40 = w × D = 0.4 × 100, the gain from 120 to 160.']} />
    </Fig>
  )
}

/* ───────────────────────── i5-2 ───────────────────────── */

function I52Fig() {
  const [p, setP] = useState<FcfInput>(I52_DEFAULT)
  const [clamped, setClamped] = useState(false)
  const v0 = p.c / p.r
  const d = Math.min(p.d, v0)
  const o = useMemo(() => fcf({ ...p, d }), [p, d])
  const full = d >= v0 - 1e-9
  const setD = (x: number) => {
    setClamped(false)
    setP((s) => ({ ...s, d: x }))
  }
  const setCR = (k: 'c' | 'r') => (x: number) => {
    setP((s) => {
      const next = { ...s, [k]: x }
      const cap = next.c / next.r
      if (next.d > cap) {
        setClamped(true)
        return { ...next, d: cap }
      }
      return next
    })
  }
  const setW = (x: number) => setP((s) => ({ ...s, w: x }))
  const reset = () => {
    setClamped(false)
    setP(I52_DEFAULT)
  }
  return (
    <Fig
      id="i5-2"
      number="5.7"
      kind="Interactive"
      title="How much does debt discipline a wasteful manager, and where does the model stop working?"
      note="The manager wastes a share w of the cash he controls. Debt forces interest to be paid first, so less cash is left to waste. The model ignores taxes and distress costs."
      evidence="SYNTHESIS"
    >
      <div className="space-y-4">
        <ControlGrid max={2}>
          <StrictSliderField name="Free cash flow" label="Free cash flow C" value={p.c} min={5} max={60} step={1} unit="$ M per year" format={(x) => num(x, 0)} onChange={setCR('c')} />
          <StrictSliderField name="Discount rate" label="Discount rate r" value={p.r} min={0.04} max={0.2} step={0.01} format={(x) => num(x, 2)} onChange={setCR('r')} />
          <StrictSliderField name="Waste share" label="Waste share w" value={p.w} min={0} max={0.8} step={0.05} format={(x) => num(x, 2)} onChange={setW} />
          <StrictSliderField name="Debt" label="Debt D" value={d} min={0} max={v0} step={5} unit="$ M" format={(x) => num(x, 1)} onChange={setD} />
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      <Lines>
        {clamped ? <p className="font-semibold">Debt reduced to the largest safe level.</p> : null}
        {full ? <p className="font-semibold">Interest uses all free cash flow: no cushion; real firms would face distress costs, which this model ignores.</p> : null}
        {p.w === 0 ? <p className="font-semibold">Loyal manager: debt adds no value here.</p> : null}
      </Lines>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="Ideal value C / r" value={num(o.v0, 1)} />
          <Stat label="Interest r D" value={num(o.interest, 1)} />
          <Stat label="Cash controlled by manager C − r D" value={num(o.controlled, 1)} />
          <Stat label="Waste per year" value={num(o.wasted, 1)} />
          <Stat label="Equity value E" value={num(o.equity, 1)} />
          <Stat label="Total to shareholders T" value={num(o.total, 1)} emphasis />
          <Stat label="Gain over no debt (w D)" value={num(o.gain, 1)} />
          <Stat label="Remaining agency cost V0 − T" value={num(o.agency, 1)} />
          <Stat label="Interest coverage C / (r D)" value={o.coverage === null ? 'no debt' : `${num(o.coverage, 2)}x`} />
        </StatGrid>
      </div>
      <ChartPlot
        x={[0, o.v0]}
        y={[0, o.v0 * 1.08]}
        xTicks={niceTicks(0, o.v0, 5)}
        yTicks={niceTicks(0, o.v0 * 1.08, 6)}
        xLabel="Debt D ($ M)"
        yLabel="Value ($ M)"
        label={`Value against debt D from 0 to ${num(o.v0, 1)}. Total to shareholders T rises as a straight line from ${num((1 - p.w) * o.v0, 1)} to the ideal value ${num(o.v0, 1)}; equity value E falls to zero at D = ${num(o.v0, 1)}. The current debt ${num(d, 1)} gives T = ${num(o.total, 1)} and E = ${num(o.equity, 1)}. The last tenth of the range is shaded as no cushion.`}
        height={(w) => Math.min(380, Math.max(300, w * 0.62))}
      >
        {(c) => (
          <g>
            <RectArea c={c} x0={0.9 * o.v0} x1={o.v0} y0={0} y1={o.v0 * 1.08} series="lib-c4" opacity={0.14} />
            <HRule c={c} y={o.v0} series="lib-c4" dashed width={1.75} />
            <Trace pts={[[0, (1 - p.w) * o.v0], [o.v0, o.v0]]} c={c} series="lib-c1" width={3} />
            <Trace pts={[[0, (1 - p.w) * o.v0], [o.v0, 0]]} c={c} series="lib-c2" width={3} />
            <VRule c={c} x={d} series="muted" />
            <ChartMarker c={c} at={[d, o.total]} series="lib-c1" size={5.5} />
            <ChartMarker c={c} at={[d, o.equity]} series="lib-c2" size={5.5} />
            {isWide(c) ? (
              <text x={c.sx(0.95 * o.v0)} y={c.box.t + 16} textAnchor="middle" fontSize={11} fontWeight={600} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                no cushion
              </text>
            ) : null}
          </g>
        )}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'Total to shareholders T(D) = D + E' },
          { series: 'lib-c2', text: 'Equity value E(D)' },
          { series: 'lib-c4', text: 'Dashed: ideal value C / r' },
          { series: 'lib-c4', opacity: 0.3, text: 'No cushion: D above 90% of C / r' },
        ]}
      />
    </Fig>
  )
}

export function Ch05Visual({ id }: { id: string }) {
  switch (id) {
    case 'f5-1':
      return <F51Fig />
    case 'f5-2':
      return <F52Fig />
    case 'i5-1':
      return <I51Fig />
    case 'f5-3':
      return <F53Fig />
    case 'f5-4':
      return <F54Fig />
    case 'f5-5':
      return <F55Fig />
    case 'i5-2':
      return <I52Fig />
    default:
      return null
  }
}
