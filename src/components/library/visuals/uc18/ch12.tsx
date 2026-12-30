import { ChartPlot, HaloText, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { Waterfall } from '../uc13/waterfall'
import { StackBars, fmtInt } from './bars'
import { Arr, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Area, Reading, Seg, Trace, VRule, narrow, pnum as num, psnum as snum, sample, ticks, wrapWords } from './shared'
import { I121Fig, I122Fig } from './ch12-lab'
import { CA2009, FLOWS2009, currentAccount, flowDifference, jCurve, realRateSteps, uipRate } from './math-ch12'
import { signedBands } from './math-ch11'

export function Ch12Visual({ id }: { id: string }) {
  switch (id) {
    case 'f12-1':
      return <F121Fig />
    case 'f12-2':
      return <F122Fig />
    case 'f12-3':
      return <F123Fig />
    case 'f12-4':
      return <F124Fig />
    case 'i12-1':
      return <I121Fig />
    case 'f12-5':
      return <F125Fig />
    case 'i12-2':
      return <I122Fig />
    default:
      return null
  }
}

/* ───────────────────────── f12-1 ───────────────────────── */

function F121Fig() {
  const ca = currentAccount()
  return (
    <Fig
      id="f12-1"
      number="12.1"
      title="The US current account in 2009 is built up from four flows."
      note="Each bar starts where the previous one ended. The two income bars are each far larger than their net (+120), which is why the final deficit is close to the trade deficit plus grants."
    >
      <Waterfall
        steps={[
          { label: 'Trade balance', value: CA2009.tradeBalance, series: 'lib-c1' },
          { label: 'Income received on US assets abroad', value: CA2009.incomeReceived, series: 'lib-c2' },
          { label: 'Income paid to foreigners', value: CA2009.incomePaid, series: 'lib-c1' },
          { label: 'Grants and aid', value: CA2009.grants, series: 'lib-c1' },
          { label: 'Current account', value: ca, total: true, series: 'lib-c3' },
        ]}
        y={[-450, 50]}
        yTicks={ticks(-450, 50, 50)}
        yLabel="billions of US dollars"
        format={fmtInt}
        label={`Waterfall of the 2009 US current account in billions of dollars. Trade balance −374, income received on US assets abroad +350 (to −24), income paid to foreigners −230 (to −254), grants and aid −124 (to −378). Total bar: current account ${ca}.`}
      />
      <Key
        items={[
          { series: 'lib-c1', text: 'Negative flows' },
          { series: 'lib-c2', text: 'Positive flow' },
          { series: 'lib-c3', text: 'Current account total' },
        ]}
      />
      <Reading items={['CA = TB + income received − income paid − grants = −374 + 350 − 230 − 124 = −378 (billions of dollars).']} />
    </Fig>
  )
}

/* ───────────────────────── f12-2 ───────────────────────── */

function F122Fig() {
  const { foreignAssetsUS: a, usAssetsForeign: b } = FLOWS2009
  const diff = flowDifference()
  return (
    <Fig
      id="f12-2"
      number="12.2"
      title="A current account deficit is the gap between two much larger asset flows."
      note="Both gross flows are several times the deficit. The bracket is the amount foreigners acquire beyond what US residents acquire abroad."
    >
      <StackBars
        bars={[
          { x: 0, cat: 'Increase in foreign assets owned by US residents', segs: [{ value: a, series: 'lib-c1', text: fmtInt(a) }] },
          { x: 1, cat: 'Increase in US assets owned by foreigners', segs: [{ value: b, series: 'lib-c2', text: fmtInt(b) }] },
        ]}
        domain={[-0.6, 2.1]}
        y={[0, 1800]}
        yTicks={ticks(0, 1800, 200)}
        yLabel="billions of US dollars"
        height={340}
        barW={0.7}
        label={`Two bars in billions of dollars: the increase in foreign assets owned by US residents is ${a}, the increase in US assets owned by foreigners is ${b}. A dashed line at ${a} runs to the second bar and a bracket spans the gap of ${-diff}: CA = ΔA* − ΔA = ${diff}.`}
        overlay={(c: ChartCtx) => (
          <g>
            <Seg c={c} a={[0.35, a]} b={[1.7, a]} dashed series="lib-c3" width={1.75} />
            <Seg c={c} a={[1.4, a]} b={[1.55, a]} series="lib-c3" width={1.75} />
            <Seg c={c} a={[1.4, b]} b={[1.55, b]} series="lib-c3" width={1.75} />
            <Seg c={c} a={[1.475, a]} b={[1.475, b]} series="lib-c3" width={1.75} />
            <Lbl c={c} at={[1.55, (a + b) / 2]} dx={6} dy={4} size={11} series="lib-c3" bold>
              {-diff}
            </Lbl>
            <HaloText x={c.box.l + 8} y={c.box.t + 16} size={11} bold>
              {narrow(c, 380) ? `CA = ${diff.toString().replace('-', '−')}` : `CA = ΔA* − ΔA = ${diff.toString().replace('-', '−')}`}
            </HaloText>
          </g>
        )}
      />
      <Key
        items={[
          { series: 'lib-c1', text: 'Increase in foreign assets owned by US residents (ΔA*)' },
          { series: 'lib-c2', text: 'Increase in US assets owned by foreigners (ΔA)' },
          { series: 'lib-c3', text: 'The gap: 1,600 − 1,222 = 378' },
        ]}
      />
      <Reading items={['CA = ΔA* − ΔA = 1,222 − 1,600 = −378. The difference is drawn as the bracket between the tops of the two bars.']} />
    </Fig>
  )
}

/* ───────────────────────── f12-3 ───────────────────────── */

function F123Fig() {
  const r = realRateSteps()
  const f4 = (v: number) => num(v, 4)
  const rows = [
    { text: 'Start: ε0 = 1.0000', from: 0.95, to: 1, series: 'lib-c1' as const },
    { text: `Nominal appreciation, E from 0.80 to 0.84: × ${f4(r.nominal)} = ${f4(r.levels[1])}`, from: 1, to: r.levels[1], series: 'lib-c2' as const },
    { text: `Home inflation 3%: × ${f4(1.03)} = ${f4(r.levels[2])}`, from: r.levels[1], to: r.levels[2], series: 'lib-c2' as const },
    { text: `Foreign inflation 1%: × 1/1.01 = ${f4(r.foreign)} → ${f4(r.levels[3])}`, from: r.levels[2], to: r.levels[3], series: 'lib-c3' as const },
    { text: `ε1 = ${f4(r.final)} (+${num((r.final - 1) * 100, 2)}%); approximation 5 + 3 − 1 = ${r.approximation}%`, from: 0.95, to: r.final, series: 'lib-c4' as const },
  ]
  const lines = (w: number) => Math.max(...rows.map((x) => wrapWords(x.text, Math.max(14, Math.floor((w - 80) / 6.2))).length))
  return (
    <Fig
      id="f12-3"
      number="12.3"
      title="The real exchange rate moves with the nominal rate and the inflation gap."
      note="ε = EP/P*. Foreign inflation lowers ε because the foreign basket becomes dearer. The ratio of factors, not their sum, gives the exact result."
    >
      <ChartPlot
        x={[0.95, 1.1]}
        y={[0, 5]}
        xTicks={(w) => (w < 430 ? [0.95, 1, 1.05, 1.1] : ticks(0.95, 1.1, 0.01))}
        yTicks={[]}
        xFormat={(v) => num(v, 2)}
        xLabel="real exchange rate ε (axis starts at 0.95)"
        height={(w) => 5 * (36 + 13 * lines(w)) + 70}
        label={`Multiplicative waterfall on the real exchange rate ε = EP/P*. Start 1.0000. Nominal appreciation from 0.80 to 0.84 multiplies by ${f4(r.nominal)} giving 1.0500. Home inflation of 3% multiplies by 1.03 giving ${f4(r.levels[2])}. Foreign inflation of 1% multiplies by ${f4(r.foreign)} giving ${f4(r.levels[3])}. Final ε1 = ${f4(r.final)}, a 7.08% real appreciation; the approximation 5 + 3 − 1 gives 7%.`}
      >
        {(c: ChartCtx) => {
          const chars = Math.max(14, Math.floor((c.box.r - c.box.l) / 6.2))
          const nl = Math.max(...rows.map((x) => wrapWords(x.text, chars).length))
          const rowH = 36 + 13 * nl
          const top = (i: number) => c.box.t + i * rowH + 13 * nl + 6
          return (
            <g>
              {[1, 1.05, 1.0815].map((lvl, i) => (
                <line key={i} x1={c.sx(lvl)} x2={c.sx(lvl)} y1={top(i) + 18} y2={top(i + 1)} className="stroke-ink-muted" strokeWidth={1} strokeDasharray="3 3" />
              ))}
              <line x1={c.sx(r.levels[3])} x2={c.sx(r.levels[3])} y1={top(3) + 18} y2={top(4)} className="stroke-ink-muted" strokeWidth={1} strokeDasharray="3 3" />
              <line x1={c.sx(1)} x2={c.sx(1)} y1={c.box.t} y2={c.box.b} className="stroke-ink-muted" strokeWidth={1} strokeDasharray="2 4" />
              {rows.map((row, i) => {
                const l = c.sx(Math.min(row.from, row.to))
                const w = Math.abs(c.sx(row.to) - c.sx(row.from))
                const ls = wrapWords(row.text, chars)
                return (
                  <g key={i}>
                    {ls.map((ln, k) => (
                      <HaloText key={k} x={c.box.l + 2} y={top(i) - 6 - 13 * (ls.length - 1 - k)} size={11} bold={i === 4}>
                        {ln}
                      </HaloText>
                    ))}
                    <rect x={l} y={top(i)} width={Math.max(2, w)} height={18} style={{ fill: seriesColour(row.series), fillOpacity: 0.85, stroke: seriesColour(row.series) }} strokeWidth={1} />
                  </g>
                )
              })}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Start ε0 = 1' },
          { series: 'lib-c2', text: 'Factors above 1 (nominal appreciation, home inflation)' },
          { series: 'lib-c3', text: 'Factor below 1 (foreign inflation)' },
          { series: 'lib-c4', text: 'Result ε1' },
        ]}
      />
      <Reading items={['The bars of the start and the result begin at the axis value 0.95 (the axis does not start at zero). ε1 = 1.05 × 1.03 / 1.01 = 1.0708.']} />
    </Fig>
  )
}

/* ───────────────────────── f12-4 ───────────────────────── */

function F124Fig() {
  const pts = Array.from({ length: 9 }, (_, t) => [t, jCurve(t).nx] as [number, number])
  const bands = signedBands(pts, 0)
  return (
    <Fig
      id="f12-4"
      number="12.4"
      title="After a real depreciation, net exports first fall and then rise: the J-curve."
      evidence="SYNTHESIS"
      note="Before the depreciation trade is balanced (NX = 0). Elasticity sum ξX + m rises from 0.5 to 1.4 as volumes adjust; the sign of the effect flips when the sum passes 1 (between t = 3 and t = 4 here)."
    >
      <ChartPlot
        x={[-0.3, 8.3]}
        y={[-8, 6]}
        xTicks={ticks(0, 8, 1)}
        yTicks={ticks(-8, 6, 2)}
        xFormat={String}
        yFormat={(v) => String(v).replace('-', '−')}
        xLabel="quarter t after the depreciation"
        yLabel="net exports NX"
        height={(w) => Math.round(Math.min(400, Math.max(290, w * 0.65)))}
        label={`J-curve: net exports NX for quarters 0 to 8 after a real depreciation to ε = 0.9: ${pts.map(([, y]) => num(y, 2)).join(', ')}. The line starts at −5.52, crosses zero between quarters 3 and 4 and levels off at +4.49 from quarter 6. The region below zero is shaded.`}
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          return (
            <g>
              {bands.below.map((poly, n) => (
                <Area key={n} pts={poly} c={c} series="lib-c3" opacity={0.25} />
              ))}
              <HRule c={c} y={0} series="lib-c4" dashed={false} width={1.75} />
              <Trace pts={pts} c={c} series="lib-c1" width={2.5} />
              {pts.map(([t, y]) => (
                <ChartMarker key={t} c={c} at={[t, y]} series="lib-c1" size={4} />
              ))}
              <ChartMarker c={c} at={pts[0]} series="lib-c3" shape="diamond" size={7} />
              <ChartMarker c={c} at={pts[4]} series="lib-c2" shape="ring" size={8} />
              <Lbl c={c} at={pts[0]} dx={9} dy={-8} size={11} bold>
                {wide ? 'minimum −5.52' : '−5.52'}
              </Lbl>
              <Lbl c={c} at={pts[4]} dx={-9} dy={-10} anchor="end" size={11} series="lib-c2" bold>
                {wide ? 't = 4: first positive, +1.12' : '+1.12'}
              </Lbl>
              <Lbl c={c} at={pts[8]} dx={0} dy={-9} anchor="end" size={11} bold>
                +4.49
              </Lbl>
              <Lbl c={c} at={[8.3, 0]} dx={-4} dy={15} anchor="end" size={11} series="lib-c4" bold>
                NX = 0
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'NX(t) = 100·0.9^(−ξX) − 100·0.9^(m−1)' },
          { series: 'lib-c4', text: 'Level before the depreciation (NX = 0)' },
          { series: 'lib-c3', text: 'Shaded: NX below zero; diamond: minimum at t = 0' },
          { series: 'lib-c2', text: 'Ring: first positive quarter, t = 4' },
        ]}
      />
      <Reading items={['NX by quarter t = 0 to 8: −5.52, −3.88, −2.22, −0.56, +1.12, +2.80, +4.49, +4.49, +4.49. The elasticity sum rises from 0.50 to 1.40 over six quarters and passes 1 between t = 3 (0.95) and t = 4 (1.10).']} />
    </Fig>
  )
}

/* ───────────────────────── f12-5 ───────────────────────── */

function F125Fig() {
  const line = (Ee: number) => (iPct: number) => uipRate(Ee, iPct / 100, 0.02)
  return (
    <Fig
      id="f12-5"
      number="12.6"
      title="Uncovered interest parity: a higher home interest rate goes with a stronger home currency today."
      note="Each point is an exchange rate that equalises expected returns on home and foreign bonds. A rise in the expected exchange rate shifts the curve up in proportion."
    >
      <ChartPlot
        x={[0, 10]}
        y={[0.76, 0.88]}
        xTicks={(w) => (w < 380 ? [0, 2, 4, 6, 8, 10] : ticks(0, 10, 1))}
        yTicks={ticks(0.76, 0.88, 0.02)}
        xFormat={(v) => `${v}%`}
        yFormat={(v) => num(v, 2)}
        xLabel="home interest rate i"
        yLabel="exchange rate E"
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.7)))}
        label="Uncovered interest parity E = Ee (1 + i)/(1 + i*) with i* = 2%. With Ee = 0.80 the line passes (0%, 0.7843), (2%, 0.8000), (5%, 0.8235) and (10%, 0.8627). With Ee = 0.84 (dashed) it passes (5%, 0.8647). A dotted vertical line at i = i* marks the point (2%, 0.80) where E = Ee. An arrow at i = 5% shows the upward shift when Ee rises."
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 470)
          return (
            <g>
              <VRule c={c} x={2} series="lib-c4" dashed={false} dotted width={1.75} />
              <ClipBox c={c}>
                <Trace pts={sample(line(0.8), 0, 10, 2)} c={c} series="lib-c1" width={2.75} />
                <Trace pts={sample(line(0.84), 0, 10, 2)} c={c} series="lib-c2" width={2.75} dashed />
              </ClipBox>
              <Arr c={c} from={[5, 0.8235 + 0.002]} to={[5, 0.8647 - 0.002]} series="lib-ink" width={2} />
              <ChartMarker c={c} at={[2, 0.8]} series="lib-ink" size={6} />
              <ChartMarker c={c} at={[5, 0.8235]} series="lib-c1" size={4.5} />
              <ChartMarker c={c} at={[5, 0.8647]} series="lib-c2" size={4.5} />
              <Lbl c={c} at={[2, 0.8]} dx={9} dy={17} size={11} bold>
                {wide ? 'i = i*, E = Ee' : 'E = Ee'}
              </Lbl>
              <Lbl c={c} at={[5, 0.8235]} dx={9} dy={14} size={11} series="lib-c1" bold>
                0.8235
              </Lbl>
              <Lbl c={c} at={[5, 0.8647]} dx={-9} dy={-8} anchor="end" size={11} series="lib-c2" bold>
                0.8647
              </Lbl>
              <Lbl c={c} at={[9.9, line(0.8)(9.9)]} dx={0} dy={17} anchor="end" size={11} series="lib-c1" bold>
                {wide ? 'Ee = 0.80' : '0.80'}
              </Lbl>
              <Lbl c={c} at={[7.2, line(0.84)(7.2)]} dx={-4} dy={-10} anchor="end" size={11} series="lib-c2" bold>
                {wide ? 'Ee = 0.84' : '0.84'}
              </Lbl>
              <Lbl c={c} at={[2, 0.88]} dx={4} dy={14} size={11} series="lib-c4" bold>
                i*
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Ee = 0.80: E = 0.80 (1 + i)/1.02' },
          { series: 'lib-c2', text: 'Ee = 0.84 (dashed)' },
          { series: 'lib-c4', text: 'i = i* = 2% (dotted)' },
        ]}
      />
      <Reading items={[`With Ee = 0.80: E = ${num(line(0.8)(0), 4)} at i = 0%, ${num(line(0.8)(2), 4)} at 2%, ${num(line(0.8)(5), 4)} at 5% and ${num(line(0.8)(10), 4)} at 10%. With Ee = 0.84, E is ${num(line(0.84)(5), 4)} at 5% (the line leaves the frame above 6.9%). The arrow is the upward shift ${snum(line(0.84)(5) - line(0.8)(5), 4)}.`]} />
    </Fig>
  )
}
