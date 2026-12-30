import { ChartPlot, HaloText, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { VBracket } from '../uc11/draw'
import { HGroupedBars } from './hbars'
import { I141Fig, I142Fig } from './ch14-lab'
import { Arr, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Ln, Panel, PanelGrid, Reading, Seg, Trace, VRule, narrow, pnum as num, sample, ticks, wrapWords } from './shared'
import { DENMARK, F144, annuityFactor, debtAt, debtFactor, discount, f142, f145, loss, revenue, steadyState } from './math-ch14'

export function Ch14Visual({ id }: { id: string }) {
  switch (id) {
    case 'f14-1':
      return <F141Fig />
    case 'f14-2':
      return <F142Fig />
    case 'i14-1':
      return <I141Fig />
    case 'f14-3':
      return <F143Fig />
    case 'f14-4':
      return <F144Fig />
    case 'i14-2':
      return <I142Fig />
    case 'f14-5':
      return <F145Fig />
    default:
      return null
  }
}

/* ───────────────────────── f14-1 ───────────────────────── */

function F141Fig() {
  const rates = [0.02, 0.04, 0.08] as const
  const af = annuityFactor(0.04, 30)
  return (
    <Fig
      id="f14-1"
      number="14.1"
      title="The value today of one unit received i years from now falls geometrically with the horizon, and faster at higher interest rates."
      note="Each curve shows how much one unit of goods received i years from now is worth today. The shaded bars add up to the present value of 1 a year for 30 years at 4%, which is 17.29; Worked example 14.1(c) multiplies this by 10."
    >
      <ChartPlot
        x={[0, 50]}
        y={[0, 1]}
        xTicks={(w) => (w < 380 ? [0, 10, 20, 30, 40, 50] : ticks(0, 50, 5))}
        yTicks={ticks(0, 1, 0.2)}
        yFormat={(v) => num(v, 1)}
        xLabel="horizon i (years)"
        yLabel="discount factor 1/(1 + r)^i"
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.7)))}
        label={`Discount factors against the horizon from 0 to 50 years for r = 2%, 4% and 8%. At i = 30 the factors are ${num(discount(0.02, 30), 3)}, ${num(discount(0.04, 30), 3)} and ${num(discount(0.08, 30), 3)}. Thirty unit-width bars under the 4% curve have total area ${num(af, 2)}, the annuity factor for 30 years at 4%.`}
      >
        {(c: ChartCtx) => {
          const chars = Math.max(12, Math.floor((c.sx(26) - c.box.l) / 6.2))
          const lines = wrapWords('sum of bars = 17.29 = annuity factor, 30 years at 4%', chars)
          return (
            <g>
              {Array.from({ length: 30 }, (_, k) => k + 1).map((i) => (
                <rect key={i} x={c.sx(i - 1)} y={c.sy(discount(0.04, i))} width={Math.max(1, c.sx(1) - c.sx(0) - 0.5)} height={c.sy(0) - c.sy(discount(0.04, i))} style={{ fill: seriesColour('lib-c2'), fillOpacity: 0.28, stroke: seriesColour('lib-c2') }} strokeWidth={0.75} />
              ))}
              <VRule c={c} x={30} series="muted" />
              {rates.map((r, k) => (
                <Trace key={r} pts={sample((i) => discount(r, i), 0, 50, 50)} c={c} series={(['lib-c1', 'lib-c2', 'lib-c3'] as const)[k]} width={2.5} />
              ))}
              {rates.map((r, k) => (
                <g key={r}>
                  <ChartMarker c={c} at={[30, discount(r, 30)]} series={(['lib-c1', 'lib-c2', 'lib-c3'] as const)[k]} size={4.5} />
                  <Lbl c={c} at={[30, discount(r, 30)]} dx={8} dy={k === 0 ? -6 : 4} size={11} series={(['lib-c1', 'lib-c2', 'lib-c3'] as const)[k]} bold>
                    {num(discount(r, 30), 3)}
                  </Lbl>
                </g>
              ))}
              {lines.map((ln, k) => (
                <HaloText key={k} x={c.sx(1)} y={c.sy(0.2) + 13 * k - 13 * (lines.length - 1)} size={11}>
                  {ln}
                </HaloText>
              ))}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'r = 2%' },
          { series: 'lib-c2', text: 'r = 4% (bars: the annuity)' },
          { series: 'lib-c3', text: 'r = 8%' },
        ]}
      />
      <Reading items={['Dots at i = 30 mark 0.552, 0.308 and 0.099; the dashed vertical guide is i = 30. The bars have unit width at i = 1, …, 30 and heights 1.04^(−i); every curve starts at 1 when i = 0.']} />
    </Fig>
  )
}

/* ───────────────────────── f14-2 ───────────────────────── */

function F142Fig() {
  const f = f142()
  const { A, B, C } = f.plans
  const line = (x: number) => f.R * (f.H - x)
  const pts = [
    { k: 'A', p: A },
    { k: 'B', p: B },
    { k: 'C', p: C },
  ]
  return (
    <Fig
      id="f14-2"
      number="14.2"
      title="Changing the timing of taxes slides the endowment point along a fixed budget line, so the consumption choice does not move."
      note="The horizontal axis is consumption in period 1, the vertical axis consumption in period 2. Different tax timings move the household's endowment point but not its budget line, whose position is fixed by after-tax human wealth 400 − 110 = 290; the household borrows or saves to reach the same consumption plan."
    >
      <ChartPlot
        x={[0, 320]}
        y={[0, 320]}
        xTicks={(w) => (w < 380 ? [0, 100, 200, 300] : ticks(0, 320, 40))}
        yTicks={ticks(0, 320, 80)}
        xLabel="consumption in period 1, C1"
        yLabel="consumption in period 2, C2"
        height={(w) => Math.round(Math.min(480, Math.max(300, w * 0.9)))}
        label={`Budget line C2 = 1.05 (290 − C1) from (0, 304.5) to (290, 0), with the 45-degree line. Three endowment points lie on it: A balanced (150, 147), B tax cut today (170, 126), C surplus today (130, 168). The chosen consumption is C1 = C2 = ${num(f.chosen, 2)}. From B the household saves ${num(f.save, 2)}; from C it borrows ${num(f.borrow, 2)}.`}
      >
        {(c: ChartCtx) => {
          const small = narrow(c, 430)
          const sv = small ? ['save', num(f.save, 2)] : [`save ${num(f.save, 2)}`]
          const bw = small ? ['borrow', num(f.borrow, 2)] : [`borrow ${num(f.borrow, 2)}`]
          const ch = `C1 = C2 = ${num(f.chosen, 2)}`
          return (
            <g>
              <Ln c={c} f={(x) => x} x0={0} x1={320} series="muted" dotted width={1.5} />
              <Ln c={c} f={line} x0={0} x1={f.H} series="lib-c1" width={2.5} />
              <Lbl c={c} at={[0, f.intercept2]} dx={8} dy={-6} size={11} series="lib-c1" bold>
                {num(f.intercept2, 1)}
              </Lbl>
              <Lbl c={c} at={[f.H, 0]} dx={0} dy={-8} anchor="middle" size={11} series="lib-c1" bold>
                290
              </Lbl>
              <Arr c={c} from={[B.x - 2, line(B.x - 2)]} to={[f.chosen + 2, line(f.chosen + 2)]} series="lib-c3" width={1.75} />
              <Arr c={c} from={[C.x + 2, line(C.x + 2)]} to={[f.chosen - 2, line(f.chosen - 2)]} series="lib-c3" width={1.75} />
              {sv.map((t, k) => (
                <Lbl key={k} c={c} at={[150, 112]} dx={0} dy={13 * k} anchor="middle" size={11} series="lib-c3" bold>
                  {t}
                </Lbl>
              ))}
              {bw.map((t, k) => (
                <Lbl key={k} c={c} at={[116, 158]} dx={0} dy={13 * k - 13 * (bw.length - 1)} anchor="end" size={11} series="lib-c3" bold>
                  {t}
                </Lbl>
              ))}
              {pts.map(({ k, p }) => (
                <ChartMarker key={k} c={c} at={[p.x, p.y]} series="lib-c2" size={4.5} />
              ))}
              <ChartMarker c={c} at={[f.chosen, f.chosen]} series="lib-c4" shape="ring" size={8} />
              <Lbl c={c} at={[A.x, A.y]} dx={0} dy={-14} anchor="middle" size={11} series="lib-c2" bold>
                A
              </Lbl>
              <Lbl c={c} at={[B.x, B.y]} dx={11} dy={4} size={11} series="lib-c2" bold>
                B
              </Lbl>
              <Lbl c={c} at={[C.x, C.y]} dx={0} dy={-12} anchor="middle" size={11} series="lib-c2" bold>
                C
              </Lbl>
              <Seg c={c} a={[f.chosen, f.chosen]} b={[60, 300]} dotted series="lib-c4" width={1.25} />
              <Lbl c={c} at={[60, 300]} dx={6} dy={-4} size={11} series="lib-c4" bold>
                {ch}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Budget line C2 = 1.05 (290 − C1)' },
          { series: 'lib-c2', text: 'A: balanced (150, 147) · B: tax cut today (170, 126) · C: surplus today (130, 168)' },
          { series: 'lib-c4', text: 'Chosen point, C1 = C2 = 148.54 (dotted: the 45-degree line C2 = C1)' },
          { series: 'lib-c3', text: 'B saves 21.46; C borrows 18.54' },
        ]}
      />
      <Reading items={['Plan A (balanced budget) has its endowment point almost on top of the chosen point; the ring around it marks the choice.']} />
    </Fig>
  )
}

/* ───────────────────────── f14-3 ───────────────────────── */

function F143Fig() {
  const fmt = (v: number) => (v === 0 ? '0.0' : `${v > 0 ? '+' : '−'}${Math.abs(v).toFixed(Math.abs(v) < 0.1 ? 2 : 1)}`)
  return (
    <Fig
      id="f14-3"
      number="14.4"
      title="Denmark 1983-86: the government stopped increasing spending and raised taxes, yet consumption, investment and GDP grew faster."
      evidence="SYNTHESIS"
      note="Average yearly growth rates (percent) before and during the Danish consolidation, as printed in the course notes. Disposable income fell during 1983-86, but consumption grew by 3.7 percent a year and investment by 12.7 percent; a fiscal contraction coincided with an expansion."
    >
      <HGroupedBars
        groups={DENMARK.map((d) => ({ label: d.label, values: [d.a, d.b] }))}
        series={['lib-c1', 'lib-c2']}
        domain={[-4, 14]}
        xTicks={[-4, 0, 4, 8, 12]}
        xLabel="growth, percent per year"
        format={fmt}
        separatorAfter={3}
        label={`Horizontal grouped bars of average yearly growth in percent, 1979-82 against 1983-86: ${DENMARK.map((d) => `${d.label} ${d.a} and ${d.b}`).join('; ')}.`}
      />
      <Key
        items={[
          { series: 'lib-c1', text: '1979-82' },
          { series: 'lib-c2', text: '1983-86' },
        ]}
      />
      <Reading items={['The dashed rule separates the fiscal block (G, T, G − T, change in debt) from the private block (disposable income, C, I, GDP). Bars equal to zero are drawn as a short tick and labelled 0.0. Source: Giavazzi and Pagano (1990), as printed in the course notes.']} />
    </Fig>
  )
}

/* ───────────────────────── f14-4 ───────────────────────── */

function F144Fig() {
  const cols = [
    { key: 'left', p: F144.left, title: 'r < g: stable (b* = 79.5%)' },
    { key: 'right', p: F144.right, title: 'r > g with surplus: tipping point (b* = 76.5%)' },
  ] as const
  return (
    <Fig
      id="f14-4"
      number="14.5"
      title="When the interest rate is below the growth rate the debt ratio converges; when it is above, the steady state is a tipping point."
      note="Top: next year's debt ratio as a function of this year's, with the 45-degree line; they cross at the steady state. Bottom: the implied paths. With r < g the ratio approaches 79.5 percent from either side; with r > g even a 3 percent primary surplus stabilises debt only at exactly 76.5 percent, and small deviations grow."
    >
      <PanelGrid cols={2}>
        {cols.map(({ key, p, title }) => {
          const a = debtFactor(p.r, p.g, true)
          const bStar = steadyState(a, p.d)!
          const f = (b: number) => a * b + p.d
          const toward = a < 1
          const tick = (b: number, step: number): [[number, number], [number, number]] => [[b, f(b)], [b + step, f(b + step)]]
          const [s1, s2] = toward ? [tick(0.3, 0.2), tick(1.5, -0.2)] : [tick(0.6, -0.1), tick(0.95, 0.12)]
          return (
            <div key={key} className="min-w-0 space-y-6">
              <Panel title={title}>
                <ChartPlot
                  x={[0, 1.6]}
                  y={[0, 1.6]}
                  xTicks={[0, 0.4, 0.8, 1.2, 1.6]}
                  yTicks={[0, 0.4, 0.8, 1.2, 1.6]}
                  xFormat={(v) => num(v, 1)}
                  yFormat={(v) => num(v, 1)}
                  xLabel="b(t−1)"
                  yLabel="b(t)"
                  height={(w) => Math.round(Math.min(340, Math.max(240, w * 0.9)))}
                  label={`Phase line b(t) = ${num(a, 5)} b(t−1) ${p.d < 0 ? '−' : '+'} ${num(Math.abs(p.d), 2)} and the 45-degree line cross at the steady state b* = ${num(bStar, 3)}. Arrows on the phase line point ${toward ? 'towards' : 'away from'} b*.`}
                >
                  {(c: ChartCtx) => (
                    <g>
                      <Ln c={c} f={(b) => b} x0={0} x1={1.6} series="muted" width={1.5} />
                      <Ln c={c} f={f} x0={0} x1={1.6} series="lib-c1" width={2.5} />
                      <Seg c={c} a={[bStar, 0]} b={[bStar, bStar]} dashed series="lib-c4" />
                      <Seg c={c} a={[0, bStar]} b={[bStar, bStar]} dashed series="lib-c4" />
                      <Arr c={c} from={s1[0]} to={s1[1]} series="lib-ink" width={2} />
                      <Arr c={c} from={s2[0]} to={s2[1]} series="lib-ink" width={2} />
                      <ChartMarker c={c} at={[bStar, bStar]} series="lib-c4" size={5.5} />
                      <Lbl c={c} at={[bStar, bStar]} dx={narrow(c, 300) ? -8 : 9} dy={narrow(c, 300) ? 16 : 17} anchor={narrow(c, 300) ? 'end' : 'start'} size={11} series="lib-c4" bold>
                        {`b* = ${num(bStar, 3)}`}
                      </Lbl>
                    </g>
                  )}
                </ChartPlot>
              </Panel>
              <Panel title={`Paths from b0 = ${p.starts[0]} and b0 = ${p.starts[1]}`}>
                <ChartPlot
                  x={[0, 60]}
                  y={[0, 1.6]}
                  xTicks={[0, 20, 40, 60]}
                  yTicks={[0, 0.4, 0.8, 1.2, 1.6]}
                  xFormat={String}
                  yFormat={(v) => num(v, 1)}
                  xLabel="year t"
                  yLabel="debt ratio b(t)"
                  height={(w) => Math.round(Math.min(300, Math.max(220, w * 0.75)))}
                  label={`Debt ratio paths for 60 years from ${p.starts[0]} (reaching ${num(debtAt(p.starts[0], bStar, a, 60), 3)}) and from ${p.starts[1]} (reaching ${num(debtAt(p.starts[1], bStar, a, 60), 3)}), with the steady state ${num(bStar, 3)} dashed.`}
                >
                  {(c: ChartCtx) => (
                    <g>
                      <HRule c={c} y={bStar} series="lib-c4" width={1.5} />
                      <ClipBox c={c}>
                        {p.starts.map((b0, k) => (
                          <Trace key={b0} pts={sample((t) => debtAt(b0, bStar, a, t), 0, 60, 60).filter(([, y]) => y >= 0)} c={c} series={k === 0 ? 'lib-c1' : 'lib-c2'} width={2.5} />
                        ))}
                      </ClipBox>
                      {p.starts.map((b0, k) => {
                        const end = debtAt(b0, bStar, a, 60)
                        return (
                          <Lbl key={b0} c={c} at={[60, end]} dx={-6} dy={end >= bStar ? -8 : 15} anchor="end" size={11} series={k === 0 ? 'lib-c1' : 'lib-c2'} bold>
                            {num(end, 3)}
                          </Lbl>
                        )
                      })}
                    </g>
                  )}
                </ChartPlot>
              </Panel>
            </div>
          )
        })}
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Phase line; path from the first starting ratio (0.30 left, 0.83 right)' },
          { series: 'lib-c2', text: 'Path from the second starting ratio (1.50 left, 0.70 right)' },
          { series: 'lib-c4', text: 'Steady state b* (dashed guides)' },
        ]}
      />
      <Reading items={['Left: r = 2%, g = 6%, primary deficit 3%, a = 0.96226; paths reach 0.746 and 0.865 at t = 60. Right: r = 6%, g = 2%, primary surplus 3%, a = 1.03922; paths from 0.83 and 0.70 reach 1.418 and 0.112 at t = 60 (the lower path keeps falling and is cut at zero; the axis stops at t = 60).']} />
    </Fig>
  )
}

/* ───────────────────────── f14-5 ───────────────────────── */

function F145Fig() {
  const f = f145()
  const curve = sample((t) => t, 0, 2 / 3, 160).map(([t]) => [revenue(t), loss(t)] as [number, number])
  return (
    <Fig
      id="f14-5"
      number="14.7"
      title="Output lost to taxation rises faster than revenue, so two moderate taxes cost less than one large one."
      note="Horizontal axis: revenue raised in one period; vertical axis: output lost that period, both per 100 units of untaxed labour. Paying for a war of 30 at once loses 21.35; raising 15 in each of two periods loses 2 × 8.57 = 17.14, because the curve lies below its chord."
    >
      <ChartPlot
        x={[0, 40]}
        y={[0, 45]}
        xTicks={ticks(0, 40, 10)}
        yTicks={ticks(0, 45, 15)}
        xLabel="revenue R raised in one period"
        yLabel="output lost"
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.75)))}
        label={`Convex curve of output lost against revenue, from (0, 0) to (${num(f.maxR, 2)}, ${num(f.maxLoss, 2)}) at tax rate 2/3. Paying 30 at once (point P1, tau = ${num(f.t1 * 100, 1)}%) loses ${num(f.L1, 2)}. Raising 15 in each of two periods (point P2, tau = ${num(f.t2 * 100, 1)}%) loses ${num(f.L2, 2)} each. The chord from the origin to P1 has midpoint M at height ${num(f.chordMid, 2)}, which is ${num(f.gap, 2)} above P2, half of the total saving ${num(f.saving, 2)}.`}
      >
        {(c: ChartCtx) => (
          <g>
            <VRule c={c} x={f.maxR} dotted series="muted" width={1.5} />
            <Lbl c={c} at={[f.maxR, 4]} dx={-5} dy={0} anchor="end" size={11} bold>
              {narrow(c, 380) ? 'max R' : 'max revenue 38.49'}
            </Lbl>
            <Seg c={c} a={[0, 0]} b={[30, f.L1]} dashed series="lib-c2" width={2} />
            <Trace pts={curve} c={c} series="lib-c1" width={2.75} />
            <VBracket x={c.sx(15) + 8} y1={c.sy(f.L2)} y2={c.sy(f.chordMid)} dir={1} series="lib-c4" width={2} />
            <Lbl c={c} at={[15, (f.L2 + f.chordMid) / 2 + 5]} dx={-4} dy={-12} anchor="end" size={11} series="lib-c4" bold>
              {narrow(c, 380) ? 'gap 2.11' : 'half the saving: 2.11'}
            </Lbl>
            <ChartMarker c={c} at={[30, f.L1]} series="lib-c1" size={5.5} />
            <ChartMarker c={c} at={[15, f.L2]} series="lib-c1" size={5.5} />
            <ChartMarker c={c} at={[15, f.chordMid]} series="lib-c2" shape="ring" size={5.5} />
            <Lbl c={c} at={[30, f.L1]} dx={9} dy={16} size={11} bold>
              P1
            </Lbl>
            <Lbl c={c} at={[15, f.L2]} dx={10} dy={16} size={11} bold>
              P2
            </Lbl>
            <Lbl c={c} at={[15, f.chordMid]} dx={-9} dy={-8} anchor="end" size={11} series="lib-c2" bold>
              M
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Loss as a function of revenue (τ up to 2/3)' },
          { series: 'lib-c2', text: 'Chord from the origin to P1 (dashed); M, its midpoint (ring)' },
          { series: 'lib-c4', text: 'Bracket: half the saving, 2.11' },
        ]}
      />
      <Reading items={[`P1, pay at once: τ = ${num(f.t1 * 100, 1)}%, loss ${num(f.L1, 2)}. P2, each period when smoothing: τ = ${num(f.t2 * 100, 1)}%, loss ${num(f.L2, 2)}. The dotted vertical line at R = 38.49 is the maximum one-period revenue; the backward-bending part (τ > 2/3) is not drawn.`]} />
    </Fig>
  )
}
