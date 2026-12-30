import { ChartPlot, HaloText, type ChartCtx } from '@/components/library/prob-kit'
import { I151Fig, I152Fig } from './ch15-lab'
import { Arr, ChartMarker, ClipBox, Fig, Key, Lbl, Ln, Reading, Seg, Trace, VRule, narrow, pnum as num, psnum as snum, ticks, wrapWords } from './shared'
import { CB_BASE, GUIDANCE, QE, bankRatios, bestResponse, isoLoss, phillips, staircase, taTotals, yieldCurve, type TAccount } from './math-ch15'

export function Ch15Visual({ id }: { id: string }) {
  switch (id) {
    case 'f15-1':
      return <F151Fig />
    case 'f15-2':
      return <F152Fig />
    case 'i15-1':
      return <I151Fig />
    case 'i15-2':
      return <I152Fig />
    case 'f15-3':
      return <F153Fig />
    case 'f15-4':
      return <F154Fig />
    default:
      return null
  }
}

/* ───────────────────────── f15-1 ───────────────────────── */

function F151Fig() {
  const p = CB_BASE
  return (
    <Fig
      id="f15-1"
      number="15.1"
      title="Iso-loss ellipses and Phillips lines: discretion is a tangency, commitment cuts through an ellipse, and the equilibrium sits on a higher Phillips line."
      note="Output is on the horizontal axis and inflation on the vertical axis; each ellipse joins points with equal loss around the central bank's bliss point (106, 0). With zero expected inflation the best point is the tangency D; rational expectations move the Phillips line up until the tangency lies on the vertical line y = y_n, at RE."
    >
      <ChartPlot
        x={[94, 114]}
        y={[-2, 6]}
        xTicks={(w) => (w < 380 ? [94, 100, 106, 112] : ticks(94, 114, 2))}
        yTicks={ticks(-2, 6, 2)}
        xFormat={String}
        yFormat={(v) => String(v).replace('-', '−')}
        xLabel="output y"
        yLabel="inflation π (percent)"
        height={(w) => Math.round(Math.min(460, Math.max(320, w * 0.8)))}
        label="Iso-loss ellipses around the bliss point (106, 0) for L = 12, 18 and 27, the Phillips line for expected inflation 0 (π = y − 100) and for expected inflation 3 (π = y − 97), and the vertical line y = 100. C = (100, 0) commitment on the L = 18 ellipse; D = (102, 2) discretion, where the π^e = 0 line touches the L = 12 ellipse; RE = (100, 3), where the π^e = 3 line touches the L = 27 ellipse."
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          return (
            <g>
              <VRule c={c} x={100} series="muted" width={1.5} />
              <ClipBox c={c}>
                {[12, 18, 27].map((L) => (
                  <Trace key={L} pts={isoLoss(p, L)} c={c} series="lib-c4" width={1.5} />
                ))}
              </ClipBox>
              <Ln c={c} f={(y) => phillips(p, 0, y)} x0={94} x1={114} series="lib-c1" width={2.5} />
              <Ln c={c} f={(y) => phillips(p, 3, y)} x0={94} x1={114} series="lib-c2" width={2.5} />
              {[12, 18, 27].map((L) => (
                <Lbl key={L} c={c} at={[106, Math.sqrt(L)]} dx={0} dy={-6} anchor="middle" size={11} series="lib-c4" bold>
                  {wide ? `L = ${L}` : String(L)}
                </Lbl>
              ))}
              <Lbl c={c} at={[105.7, 5.8]} dx={0} dy={0} anchor="end" size={11} series="lib-c1" bold>
                {wide ? 'π^e = 0' : '0'}
              </Lbl>
              <Lbl c={c} at={[95.2, -1.4]} dx={0} dy={0} size={11} series="lib-c2" bold>
                {wide ? 'π^e = 3' : '3'}
              </Lbl>
              <Lbl c={c} at={[100, 5.8]} dx={5} dy={0} size={11} bold>
                {wide ? 'vertical: π = π^e' : 'π = π^e'}
              </Lbl>
              <ChartMarker c={c} at={[106, 0]} series="lib-ink" shape="cross" size={5} />
              <ChartMarker c={c} at={[100, 0]} series="lib-c3" size={5.5} />
              <ChartMarker c={c} at={[102, 2]} series="lib-c1" size={5.5} />
              <ChartMarker c={c} at={[100, 3]} series="lib-c2" size={5.5} />
              <Lbl c={c} at={[106, 0]} dx={0} dy={-10} anchor="middle" size={11} bold>
                B
              </Lbl>
              <Lbl c={c} at={[100, 0]} dx={-8} dy={16} anchor="end" size={11} series="lib-c3" bold>
                C
              </Lbl>
              <Lbl c={c} at={[102, 2]} dx={9} dy={16} size={11} series="lib-c1" bold>
                D
              </Lbl>
              <Lbl c={c} at={[100, 3]} dx={-9} dy={-8} anchor="end" size={11} series="lib-c2" bold>
                RE
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c4', text: 'Iso-loss ellipses L = 12, 18, 27 (thin)' },
          { series: 'lib-c1', text: 'Phillips curve, π^e = 0' },
          { series: 'lib-c2', text: 'Phillips curve, π^e = 3' },
          { series: 'lib-c3', text: 'C: commitment (L = 18)' },
          { series: 'lib-c1', text: 'D: discretion (L = 12)' },
          { series: 'lib-c2', text: 'RE: equilibrium (L = 27)' },
        ]}
      />
      <Reading items={['B (cross) is the bliss point (k y_n, π*) = (106, 0). The dashed vertical line y = 100 marks outcomes with π = π^e (the vertical Phillips curve). Tangency at D: both slopes equal 1; at RE: the ellipse slope −(y − 106)/(2π) = 6/6 = 1.']} />
    </Fig>
  )
}

/* ───────────────────────── f15-2 ───────────────────────── */

function F152Fig() {
  const p = CB_BASE
  const st = staircase(p, 0, 3)
  const steps: [[number, number], [number, number]][] = [
    [[0, 0], [0, st[1]]],
    [[0, st[1]], [st[1], st[1]]],
    [[st[1], st[1]], [st[1], st[2]]],
    [[st[1], st[2]], [st[2], st[2]]],
    [[st[2], st[2]], [st[2], st[3]]],
    [[st[2], st[3]], [st[3], st[3]]],
  ]
  return (
    <Fig
      id="f15-2"
      number="15.2"
      title="The reaction function crosses the 45-degree line once: that crossing is the rational expectations equilibrium, and a staircase of forecasts converges to it."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="The horizontal axis is what the private sector expects, the vertical axis what the central bank then chooses. Only where the two agree, at 3 percent, are expectations confirmed; each step of the staircase is one round of forecasts based on the previous round's response."
    >
      <ChartPlot
        x={[0, 6]}
        y={[0, 6]}
        xTicks={ticks(0, 6, 1)}
        yTicks={ticks(0, 6, 1)}
        xLabel="expected inflation π^e (percent)"
        yLabel="chosen inflation π (percent)"
        height={(w) => Math.round(Math.min(460, Math.max(300, w * 0.85)))}
        label="Reaction function π^D = (π^e + 6)/3 from (0, 2) to (6, 4) with slope 1/3, the 45-degree line π = π^e, and their crossing at the rational expectations equilibrium (3, 3). A staircase of forecasts from π^e = 0 lands at 2, 2.667, 2.889 and 2.963, converging to 3."
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          const names = [st[1], st[2], st[3]]
          return (
            <g>
              <Ln c={c} f={(x) => x} x0={0} x1={6} series="lib-c4" dashed width={1.75} />
              <Ln c={c} f={(x) => bestResponse(p, x)} x0={0} x1={6} series="lib-c1" width={2.75} />
              {steps.map(([a, b], k) => (
                <Arr key={k} c={c} from={a} to={b} series="lib-c3" width={1.5} />
              ))}
              <ChartMarker c={c} at={[3, 3]} series="lib-c2" size={6} />
              <Lbl c={c} at={[3, 3]} dx={10} dy={18} size={11} series="lib-c2" bold>
                RE: (3, 3)
              </Lbl>
              {names.map((v, k) => (
                <Lbl key={k} c={c} at={[v, v]} dx={5} dy={15 + 13 * k} size={11} series="lib-c3" bold>
                  {num(v, 3).replace(/\.?0+$/, '')}
                </Lbl>
              ))}
              {(wide ? ['best response π^D(π^e),', 'slope 1/3'] : ['π^D(π^e)']).map((t, k) => (
                <Lbl key={k} c={c} at={[5.9, 3]} dx={0} dy={13 * k + 2} anchor="end" size={11} series="lib-c1" bold>
                  {t}
                </Lbl>
              ))}
              <Lbl c={c} at={[4.8, 4.8]} dx={-8} dy={4} anchor="end" size={11} series="lib-c4" bold>
                {wide ? 'π = π^e' : '45°'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Best response π^D(π^e) = (π^e + 6)/3' },
          { series: 'lib-c4', text: 'π = π^e (dashed)' },
          { series: 'lib-c3', text: 'Staircase from π^e = 0: 2, 2.667, 2.889, 2.963 …' },
          { series: 'lib-c2', text: 'RE: the fixed point' },
        ]}
      />
      <Reading items={['Each round closes the gap to 3 by the factor b²/(a + b²) = 1/3: the gaps are 3, 1, 0.333, 0.111, 0.037. The staircase (learning) is a synthesis beyond the course.']} />
    </Fig>
  )
}

/* ───────────────────────── f15-3 ───────────────────────── */

type Row = { name: string; value: number; tag?: 'bank-out' | 'cb-in' | 'new'; note?: string }

function TBox({ title, t, rows }: { title: string; t: TAccount; rows: { assets: Row[]; liabilities: Row[] } }) {
  const tot = taTotals(t)
  const cell = (r: Row) => {
    const style = r.tag === 'bank-out' || (r.tag === 'cb-in') ? { borderLeft: '4px solid var(--lib-c1)' } : r.tag === 'new' ? { borderLeft: '4px solid var(--lib-c2)' } : { borderLeft: '4px solid transparent' }
    const hot = r.tag !== undefined
    return (
      <li key={r.name} className={`flex items-baseline justify-between gap-2 py-0.5 pl-2 ${hot ? 'font-semibold text-ink' : 'text-ink-muted'}`} style={style}>
        <span className="min-w-0 [overflow-wrap:anywhere]">
          {r.name}
          {r.note ? <span className="block text-xs font-normal text-ink-muted">{r.note}</span> : null}
        </span>
        <span className="shrink-0 tabular-nums">{r.value}</span>
      </li>
    )
  }
  return (
    <div className="min-w-0 rounded-sm border border-line-strong p-3">
      <p className="label-mono mb-2 text-ink-muted">{title}</p>
      <div className="grid grid-cols-2 gap-3 text-sm leading-snug">
        <div className="min-w-0 border-r border-line pr-2">
          <p className="mb-1 font-semibold text-ink">Assets</p>
          <ul>{rows.assets.map(cell)}</ul>
          <p className="mt-1 flex justify-between border-t border-line pt-1 font-bold text-ink">
            <span>Total</span>
            <span className="tabular-nums">{tot.assets}</span>
          </p>
        </div>
        <div className="min-w-0">
          <p className="mb-1 font-semibold text-ink">Liabilities</p>
          <ul>{rows.liabilities.map(cell)}</ul>
          <p className="mt-1 flex justify-between border-t border-line pt-1 font-bold text-ink">
            <span>Total</span>
            <span className="tabular-nums">{tot.liabilities}</span>
          </p>
        </div>
      </div>
    </div>
  )
}

function F153Fig() {
  const rb = bankRatios(QE.bankBefore)
  const ra = bankRatios(QE.bankAfter)
  const rows = (t: TAccount, tags: Record<string, Row['tag']>, notes: Record<string, string> = {}) => ({
    assets: t.assets.filter(([, v]) => v > 0).map(([name, value]) => ({ name, value, tag: tags[`A:${name}`], note: notes[`A:${name}`] })),
    liabilities: t.liabilities.map(([name, value]) => ({ name, value, tag: tags[`L:${name}`], note: notes[`L:${name}`] })),
  })
  return (
    <Fig
      id="f15-3"
      number="15.5"
      title="Quantitative easing in T-accounts: the central bank swaps new reserves for the commercial bank's mortgage-backed securities."
      evidence="SYNTHESIS"
      note="Each box is a balance sheet with assets on the left and liabilities on the right. The central bank pays for the securities by crediting reserves; the commercial bank's equity is unchanged but now backs a safer portfolio."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-4 @min-[36rem]:grid-cols-2">
          <TBox title="Before · central bank" t={QE.centralBefore} rows={rows(QE.centralBefore, {})} />
          <div className="min-w-0 space-y-2">
            <TBox title="Before · commercial bank" t={QE.bankBefore} rows={rows(QE.bankBefore, { 'A:Mortgage-backed securities': 'bank-out' }, { 'A:Mortgage-backed securities': '→ sold to the central bank' })} />
            <p className="text-sm leading-snug text-ink-muted">
              Equity / assets {num(rb.equityToAssets, 0)}% · equity / risky assets {num(rb.equityToRisky, 1)}%
            </p>
          </div>
          <TBox title="After · central bank" t={QE.centralAfter} rows={rows(QE.centralAfter, { 'A:Mortgage-backed securities': 'cb-in', 'L:Reserves': 'new' }, { 'A:Mortgage-backed securities': '← bought from the bank', 'L:Reserves': '+60 newly created' })} />
          <div className="min-w-0 space-y-2">
            <TBox title="After · commercial bank" t={QE.bankAfter} rows={rows(QE.bankAfter, { 'A:Reserves': 'new' }, { 'A:Reserves': '+60 received in payment' })} />
            <p className="text-sm leading-snug text-ink-muted">
              Equity / assets {num(ra.equityToAssets, 0)}% · equity / risky assets {num(ra.equityToRisky, 1)}%
            </p>
          </div>
        </div>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: '60 of mortgage-backed securities: from the commercial bank (before) to the central bank (after)' },
          { series: 'lib-c2', text: '60 of new reserves: created by the central bank and credited to the commercial bank' },
        ]}
      />
      <Reading items={['Grey rows are unchanged. The central bank’s balance sheet grows from 170 to 230 and the monetary base with it; the commercial bank stays at 200 with equity 20, so equity over assets stays at 10% while equity over risky assets rises from 11.1% to 16.7%.']} />
    </Fig>
  )
}

/* ───────────────────────── f15-4 ───────────────────────── */

function F154Fig() {
  const before = yieldCurve(GUIDANCE.before)
  const after = yieldCurve(GUIDANCE.after)
  const pts = (ys: number[]) => ys.map((y, i) => [i + 1, y] as [number, number])
  return (
    <Fig
      id="f15-4"
      number="15.6"
      title="Forward guidance lowers medium-term yields today without changing the current short rate."
      evidence="SYNTHESIS"
      note="Each point is the yield on a bond of the given maturity, computed as the average of expected one-year rates with no term premium. The announcement changes only expected future rates, yet it lowers the two- and three-year yields on the day it is made."
    >
      <ChartPlot
        x={[0.5, 3.5]}
        y={[0, 1.25]}
        xTicks={[1, 2, 3]}
        yTicks={[0, 0.25, 0.5, 0.75, 1, 1.25]}
        xFormat={(v) => `${v} yr`}
        yFormat={(v) => num(v, 2)}
        xLabel="maturity"
        yLabel="yield (percent)"
        height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.7)))}
        label={`Yield curves by maturity. Before the announcement (expected one-year rates 0.25, 1.0, 2.0): ${before.map((v) => num(v, 4)).join(', ')} at one, two and three years. After (path 0.25, 0.25, 2.0): ${after.map((v) => num(v, 4)).join(', ')}. Changes: 0, −0.375 and −0.25 percentage points.`}
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          const note = wrapWords('unchanged: policy rate still 0.25', Math.max(10, Math.floor((c.sx(1.8) - c.box.l) / 6.2)))
          return (
            <g>
              <Trace pts={pts(before)} c={c} series="lib-c1" width={2.5} />
              <Trace pts={pts(after)} c={c} series="lib-c2" width={2.5} />
              {pts(before).map(([x, y]) => (
                <ChartMarker key={`b${x}`} c={c} at={[x, y]} series="lib-c1" size={5} />
              ))}
              {pts(after).map(([x, y]) => (
                <ChartMarker key={`a${x}`} c={c} at={[x, y]} series="lib-c2" shape="diamond" size={4.5} />
              ))}
              {[2, 3].map((m) => (
                <g key={m}>
                  <Arr c={c} from={[m, before[m - 1] - 0.02]} to={[m, after[m - 1] + 0.02]} series="lib-ink" width={2} />
                  <Lbl c={c} at={[m, (before[m - 1] + after[m - 1]) / 2]} dx={m === 2 ? 9 : -9} dy={4} anchor={m === 2 ? 'start' : 'end'} size={11} bold>
                    {snum(after[m - 1] - before[m - 1], 3).replace(/0+$/, '')}
                  </Lbl>
                </g>
              ))}
              <Lbl c={c} at={[3, before[2]]} dx={-10} dy={-10} anchor="end" size={11} series="lib-c1" bold>
                {wide ? 'before announcement' : 'before'}
              </Lbl>
              <Lbl c={c} at={[2, after[1]]} dx={-8} dy={20} anchor="end" size={11} series="lib-c2" bold>
                {wide ? 'after announcement' : 'after'}
              </Lbl>
              {note.map((ln, k) => (
                <HaloText key={k} x={c.sx(0.55)} y={c.sy(0.95) + 13 * k} size={11} series="lib-c3">
                  {ln}
                </HaloText>
              ))}
              <Seg c={c} a={[1, 0.3]} b={[0.75, 0.8]} dotted series="lib-c3" width={1.25} />
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Before announcement: expected one-year rates 0.25, 1.0, 2.0' },
          { series: 'lib-c2', text: 'After announcement: expected path 0.25, 0.25, 2.0 (diamonds)' },
        ]}
      />
      <Reading items={[`Yields before: ${before.map((v) => num(v, 4)).join(', ')} (1, 2, 3 years). After: ${after.map((v) => num(v, 4)).join(', ')}. Changes: 0, −0.375, −0.25 percentage points. The arrows at maturities 2 and 3 show the fall; the one-year yield stays at 0.25.`]} />
    </Fig>
  )
}
