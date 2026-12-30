import { ChartPlot, HaloText, type ChartCtx } from '@/components/library/prob-kit'
import { HBracket } from '../uc11/draw'
import { StackBars } from './bars'
import { I161Fig, I162Fig } from './ch16-lab'
import { Arr, BalanceColumns, ChartMarker, Fig, HRule, Key, Lbl, RectArea, Reading, Seg, Trace, VRule, narrow, num, pnum, snum, ticks, wrapWords, type BCol } from './shared'
import { YBracket } from '../uc17/shared'
import { DEBT_PATH_A, DEBT_PATH_B, DEBT_PATH_C, LOAN_SIGMA, MEZZ_TRANCHES, POLICY, POOL_RHOS, POOL_SIZE, householdPanels, mortgageAAALoss, poolCurve, poolFloor, poolSD, trancheKinks, trancheLoss } from './math-ch16'

export function Ch16Visual({ id }: { id: string }) {
  switch (id) {
    case 'f16-1':
      return <F161Fig />
    case 'f16-2':
      return <F162Fig />
    case 'f16-3':
      return <F163Fig />
    case 'i16-1':
      return <I161Fig />
    case 'f16-4':
      return <F164Fig />
    case 'i16-2':
      return <I162Fig />
    case 'f16-5':
      return <F165Fig />
    case 'f16-6':
      return <F166Fig />
    default:
      return null
  }
}

/* ───────────────────────── f16-1: the chain of promises ───────────────────────── */

const CHAIN: { text: string; chapter: string; role: 'lib-c1' | 'lib-c2' }[] = [
  { text: 'Households borrow against houses', chapter: 'Ch. 1, 5: leverage, collateral', role: 'lib-c1' },
  { text: 'Loans pooled and tranched into CDOs', chapter: 'Ch. 4: diversification', role: 'lib-c1' },
  { text: 'Bank sells the loan: stake = 0', chapter: 'Ch. 2: monitoring, I_B = 0', role: 'lib-c1' },
  { text: 'Factories fund 30-year assets with 3-month paper', chapter: 'Ch. 3: maturity transformation, runs', role: 'lib-c1' },
  { text: 'Banks must shrink: lending falls', chapter: 'Ch. 1, 5: leverage, fire sales', role: 'lib-c1' },
  { text: 'Output, public debt, policy', chapter: 'Ch. 7 to 15', role: 'lib-c2' },
]

function ChainBox({ n, item }: { n: number; item: (typeof CHAIN)[number] }) {
  return (
    <li className="min-w-0 rounded-md px-3 py-2 text-sm leading-snug" style={{ border: `2px solid var(--${item.role})`, background: `color-mix(in oklab, var(--${item.role}) 14%, transparent)` }}>
      <p className="font-semibold text-ink [overflow-wrap:anywhere]">
        <span className="mr-1.5 tabular-nums">{n}.</span>
        {item.text}
      </p>
      <p className="mt-1 text-ink-muted [overflow-wrap:anywhere]">{item.chapter}</p>
    </li>
  )
}

/**
 * A chain of six boxes in HTML (so the text is real-size at any width): one column below ~34rem of container, two rows of
 * three above it. Arrows are glyphs between the boxes; the dashed grey feedback arrow is the note under the chain.
 */
function F161Fig() {
  const arrow = (key: string, wide: string, wrap = false) => (
    <li key={key} aria-hidden="true" className={`flex items-center justify-center text-lg text-ink-muted ${wrap ? '@min-[34rem]:col-span-5' : ''}`}>
      <span className="@min-[34rem]:hidden">↓</span>
      <span className="hidden @min-[34rem]:inline">{wide}</span>
    </li>
  )
  const cells = CHAIN.flatMap((item, i) => {
    const box = <ChainBox key={`b${i}`} n={i + 1} item={item} />
    if (i === CHAIN.length - 1) return [box]
    return [box, arrow(`a${i}`, i === 2 ? '⤵ continues below' : '→', i === 2)]
  })
  return (
    <Fig
      id="f16-1"
      number="16.1"
      evidence="SYNTHESIS"
      title="The crisis as a chain of promises, each link a model from an earlier chapter, with deleveraging feeding back to house prices."
      note="Each box is a link in the chain of promises described in the lecture; the label under it names the chapter whose model explains it. The dashed arrow is the feedback loop of the leverage cycle."
    >
      <div className="@container">
        <ol aria-label="Six links of the crisis chain, in order, with a feedback from link 5 to link 1" className="grid grid-cols-1 gap-2 @min-[34rem]:grid-cols-[1fr_auto_1fr_auto_1fr]">
          {cells}
        </ol>
        <p className="mt-3 rounded-md px-3 py-2 text-sm leading-snug text-ink-muted" style={{ border: '2px dashed var(--color-ink-muted)' }}>
          <span aria-hidden="true">⟲ </span>
          Dashed arrow from box 5 back to box 1: <span className="font-semibold text-ink">lower asset prices, less collateral</span>.
        </p>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Financial-model links (boxes 1 to 5)' },
          { series: 'lib-c2', text: 'Macro link (box 6)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f16-2: the correlation floor ───────────────────────── */

const RHO_COLOUR: Record<number, 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4'> = { 0: 'lib-c1', 0.05: 'lib-c2', 0.2: 'lib-c3', 0.5: 'lib-c4' }

function F162Fig() {
  const top = Math.log10(POOL_SIZE)
  return (
    <Fig
      id="f16-2"
      number="16.2"
      title="Pooling removes the risk specific to each loan, but leaves a floor set by the correlation."
      note="Each loan defaults with probability 0.05 and loses everything; ρ is the correlation between any two loans. All curves start at the risk of a single loan; only the independent case (ρ = 0) goes to zero."
    >
      <ChartPlot
        x={[0, top]}
        y={[0, 25]}
        xTicks={(w) => (w < 380 ? [0, 1, 2, 3] : [0, 1, 2, 3, top])}
        yTicks={ticks(0, 25, 5)}
        xFormat={(v) => String(Math.round(10 ** v))}
        xLabel="number of loans N (log scale)"
        yLabel="SD of average loss (points)"
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.7)))}
        label={`Standard deviation of a pool's average loss against the number of loans N on a log scale from 1 to 4000, for ρ = 0, 0.05, 0.2 and 0.5. All curves start at ${num(poolSD(1, 0), 2)} for one loan. With ρ = 0 the SD falls to 6.89 at N = 10, 2.18 at 100 and 0.34 at 4000; with ρ = 0.2 it falls to 11.53, 9.94 and 9.75. The floors are 4.87, 9.75 and 15.41 for ρ = 0.05, 0.2 and 0.5. A dashed vertical line marks the lecture's pool of 4000 mortgages.`}
      >
        {(c: ChartCtx) => {
          const small = narrow(c, 430)
          return (
            <g>
              <VRule c={c} x={top} series="muted" width={1.25} />
              {POOL_RHOS.filter((r) => r > 0).map((r) => (
                <g key={`f${r}`}>
                  <HRule c={c} y={poolFloor(r)} series={RHO_COLOUR[r]} dashed={false} dotted width={1.75} />
                  <Lbl c={c} at={[top, poolFloor(r)]} dx={-6} dy={14} anchor="end" size={11} series={RHO_COLOUR[r]} bold>
                    {num(poolFloor(r), 2)}
                  </Lbl>
                </g>
              ))}
              {POOL_RHOS.map((r) => (
                <Trace key={r} pts={poolCurve(r)} c={c} series={RHO_COLOUR[r]} width={r === 0.2 ? 3 : 2.25} />
              ))}
              {(
                [
                  [0, 10, -6, 16, 'end'],
                  [0, 100, -6, 16, 'end'],
                  [0, POOL_SIZE, -6, -8, 'end'],
                  [0.2, 10, 6, -9, 'start'],
                  [0.2, 100, 0, -10, 'middle'],
                ] as const
              ).map(([r, n, dx, dy, anchor]) => (
                <g key={`${r}-${n}`}>
                  <ChartMarker c={c} at={[Math.log10(n), poolSD(n, r)]} series={RHO_COLOUR[r]} size={4.5} />
                  <Lbl c={c} at={[Math.log10(n), poolSD(n, r)]} dx={dx} dy={dy} anchor={anchor} size={11} series={RHO_COLOUR[r]} bold>
                    {num(poolSD(n, r), 2)}
                  </Lbl>
                </g>
              ))}
              <ChartMarker c={c} at={[top, poolSD(POOL_SIZE, 0.2)]} series={RHO_COLOUR[0.2]} size={4.5} />
              <ChartMarker c={c} at={[0, poolSD(1, 0)]} series="lib-ink" size={4.5} />
              <Lbl c={c} at={[0, poolSD(1, 0)]} dx={7} dy={-8} size={11} bold>
                {num(poolSD(1, 0), 2)}
              </Lbl>
              {(small ? ["lecture's pool:", '4000 mortgages'] : ["the lecture's pool:", '4000 mortgages']).map((t, k) => (
                <Lbl key={k} c={c} at={[top, 23.2]} dx={-6} dy={13 * k} anchor="end" size={11} bold>
                  {t}
                </Lbl>
              ))}
            </g>
          )
        }}
      </ChartPlot>
      <Key items={POOL_RHOS.map((r) => ({ series: RHO_COLOUR[r], text: `ρ = ${r}${r > 0 ? ` (floor ${num(poolFloor(r), 2)})` : ''}` }))} />
      <Reading items={[`Single-loan SD σ = √(0.05 × 0.95) = ${num(LOAN_SIGMA, 4)}, i.e. 21.79 points. Dotted lines are the floors 100 σ √ρ; the dashed vertical line is N = 4000. Dots mark the values quoted in the text.`]} />
    </Fig>
  )
}

/* ───────────────────────── f16-3: tranching a thin layer ───────────────────────── */

function F163Fig() {
  const [senior, junior, aa] = MEZZ_TRANCHES
  const line = (t: (typeof MEZZ_TRANCHES)[number]): [number, number][] => {
    const [a, b] = trancheKinks(t)
    return [
      [0, 0],
      [a, 0],
      [b, 100],
      [25, 100],
    ]
  }
  const [sa, sb] = trancheKinks(senior)
  const [ja, jb] = trancheKinks(junior)
  const [aa0, aa1] = trancheKinks(aa)
  const f2 = (v: number) => num(v, 2)
  return (
    <Fig
      id="f16-3"
      number="16.3"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title={'A "AAA" claim on a thin layer fails at a pool loss of 3 percent; a mortgage-bond AAA survives until 20 percent.'}
      note="Pool loss is on the horizontal axis; each line is the loss suffered by a security as the pool loses more. The mezzanine tranches are built on a 3-point layer of the pool (pool losses 2 to 5 percent, the author's assumption), so they go from untouched to wiped out within a few points of pool loss."
    >
      <ChartPlot
        x={[0, 25]}
        y={[0, 115]}
        xTicks={ticks(0, 25, 5)}
        yTicks={ticks(0, 100, 20)}
        xFormat={(v) => `${v}`}
        xLabel="loss on the pool (percent)"
        yLabel="loss on the security (%)"
        height={(w) => Math.round(Math.min(420, Math.max(320, w * 0.75)))}
        label={`Loss on a security against the loss on the pool. Mezzanine senior AAA is untouched until a pool loss of ${f2(sa)} percent and wiped out at ${f2(sb)}; junior AAA starts at ${f2(ja)} and is wiped out at ${f2(jb)}; AA starts at ${f2(aa0)} and is wiped out at ${f2(aa1)}. The mortgage-bond AAA loses nothing until a pool loss of 20 percent and only 6.25 percent of its value at a pool loss of 25 percent. The senior AAA goes from nothing to everything over 1.86 points of pool loss.`}
      >
        {(c: ChartCtx) => {
          const small = narrow(c, 430)
          return (
            <g>
              <VRule c={c} x={20} series="muted" width={1.5} />
              <Trace pts={[[0, 0], [20, 0], [25, mortgageAAALoss(25)]]} c={c} series="lib-c4" width={2.75} />
              <Trace pts={line(aa)} c={c} series="lib-c3" width={2.25} />
              <Trace pts={line(junior)} c={c} series="lib-c2" width={2.25} />
              <Trace pts={line(senior)} c={c} series="lib-c1" width={4} />
              {[aa0, aa1, ja, jb, sa, sb].map((x, k) => (
                <ChartMarker key={k} c={c} at={[x, k % 2 === 0 ? 0 : 100]} series="lib-ink" size={3} />
              ))}
              <ChartMarker c={c} at={[sa, 0]} series="lib-c1" size={4.5} />
              <ChartMarker c={c} at={[sb, 100]} series="lib-c1" size={4.5} />
              <Lbl c={c} at={[sa, 0]} dx={6} dy={-7} size={11} series="lib-c1" bold>
                {f2(sa)}
              </Lbl>
              <Lbl c={c} at={[sb, 100]} dx={4} dy={17} size={11} series="lib-c1" bold>
                {f2(sb)}
              </Lbl>
              <HBracket x1={c.sx(sa)} x2={c.sx(sb)} y={c.sy(107)} dir={1} series="lib-c1" />
              <Lbl c={c} at={[sb, 107]} dx={8} dy={4} size={11} series="lib-c1" bold>
                1.86 points
              </Lbl>
              {(small ? ['attachment of', 'mortgage-bond', 'AAA'] : ['attachment of', 'mortgage-bond AAA']).map((t, k) => (
                <Lbl key={k} c={c} at={[20, 55]} dx={-6} dy={13 * k} anchor="end" size={11} bold>
                  {t}
                </Lbl>
              ))}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: `Mezzanine senior AAA (thick): starts losing at pool loss ${f2(sa)}, wiped out at ${f2(sb)}` },
          { series: 'lib-c2', text: `Mezzanine junior AAA: ${f2(ja)} to ${f2(jb)}` },
          { series: 'lib-c3', text: `Mezzanine AA: ${f2(aa0)} to ${f2(aa1)}` },
          { series: 'lib-c4', text: 'Mortgage-bond AAA: nothing until 20, then 6.25 at 25' },
        ]}
      />
      <Reading
        items={[
          'Kinks (small dots on the axis and on the 100 line) are the pool losses at which each tranche starts to lose and is wiped out. The dashed vertical line is the attachment point of the mortgage-bond AAA.',
          `Check: senior AAA at a pool loss of 4 is ${num(trancheLoss(4, senior), 1)} percent lost.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f16-4: leverage restored after a price rise ───────────────────────── */

function F164Fig() {
  const [a, b, d] = householdPanels()
  const f = (v: number) => pnum(v, v % 1 === 0 ? 0 : 2)
  const cols: BCol[] = [
    {
      title: 'before',
      left: [{ value: a.house, series: 'lib-c1', text: `house ${f(a.house)}` }],
      right: [
        { value: a.debt, series: 'lib-c3', text: `debt ${f(a.debt)}` },
        { value: a.equity, series: 'lib-c4', text: f(a.equity), thin: 'right' },
      ],
    },
    {
      title: 'after the price rise',
      left: [{ value: b.house, series: 'lib-c1', text: `house ${f(b.house)}` }],
      right: [
        { value: b.debt, series: 'lib-c3', text: `debt ${f(b.debt)}` },
        { value: b.equity, series: 'lib-c4', text: f(b.equity) },
      ],
    },
    {
      title: 'after borrowing',
      notes: ['9 borrowed and spent'],
      left: [
        { value: d.house, series: 'lib-c1', text: `house ${f(d.house)}` },
        { value: d.cash, series: 'lib-c2', text: `cash ${f(d.cash)}` },
      ],
      right: [
        { value: d.debt, series: 'lib-c3', text: `debt ${f(d.debt)}` },
        { value: d.equity, series: 'lib-c4', text: f(d.equity) },
      ],
    },
  ]
  const levs = [a, b, d].map((p) => `leverage = ${f(Number(p.leverage.toFixed(2)))}`)
  return (
    <Fig
      id="f16-4"
      number="16.5"
      title="A one-unit rise in the house price becomes a nine-unit rise in spending when the household restores leverage 10."
      note="Each panel shows the household's assets on the left and its debt and equity on the right. Equity rises by only 1, but restoring leverage 10 requires 9 more of debt and assets."
    >
      <BalanceColumns
        cols={cols}
        y={[0, 132]}
        yTicks={ticks(0, 120, 20)}
        yLabel="value (same units)"
        leftTag="A"
        rightTag="L+E"
        rowHeight={340}
        maxPerRow={3}
        label="Three pairs of stacked bars. Before: house 100 against debt 90 and equity 10, leverage 10. After the price rise: house 101 against debt 90 and equity 11, leverage 9.18. After borrowing 9 and holding it as cash: house 101 plus cash 9 against debt 99 and equity 11, leverage 10. A grey arrow leads from the cash block to the label spending plus 9."
        overlay={(c, at) => (
          <g>
            {[0, 1, 2].map((g) => {
              const i = at(g)
              if (i === null) return null
              return (
                <HaloText key={g} x={c.sx(i)} y={c.sy(129)} anchor="middle" size={11} bold>
                  {levs[g]}
                </HaloText>
              )
            })}
            {at(2) !== null ? (
              <g>
                <Arr c={c} from={[(at(2) as number) - 0.21, 110.5]} to={[(at(2) as number) - 0.21, 116]} series="muted" width={2} />
                <HaloText x={c.sx((at(2) as number) - 0.21)} y={c.sy(120.5)} anchor="middle" size={11} bold>
                  spending +9
                </HaloText>
              </g>
            ) : null}
          </g>
        )}
      />
      <Key
        items={[
          { series: 'lib-c1', text: 'House' },
          { series: 'lib-c2', text: 'Cash (the 9 borrowed)' },
          { series: 'lib-c3', text: 'Debt' },
          { series: 'lib-c4', text: 'Equity' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f16-5: three instruments ───────────────────────── */

function F165Fig() {
  const gain = POLICY.afterRateCut - POLICY.crisis.output
  const need = -POLICY.afterRateCut
  return (
    <Fig
      id="f16-5"
      number="16.7"
      evidence="SYNTHESIS"
      title="Three instruments against one shock: the output gap opened by the crisis, and the two ways of closing what the zero lower bound leaves."
      note="Output is measured relative to its level before the crisis, in the units of the worked example. The three instruments act through different channels (the spread, the rate, government spending) and are substitutes only in this arithmetic."
    >
      <StackBars
        bars={[
          { x: 0, cat: 'crisis', segs: [{ value: POLICY.crisis.output, series: 'lib-c3', text: snum(POLICY.crisis.output, 0) }] },
          { x: 1, cat: 'rate cut to 0', segs: [{ value: POLICY.afterRateCut, series: 'lib-c3', text: snum(POLICY.afterRateCut, 0) }] },
          { x: 2, cat: 'QE', segs: [{ value: -need, series: 'lib-c1', text: `+${need}` }] },
          { x: 3, cat: 'spending', segs: [{ value: -need, series: 'lib-c2', text: `+${need}` }] },
          {
            x: 4,
            cat: 'mix',
            segs: [
              { value: -need / 2, series: 'lib-c1', text: `+${need / 2}` },
              { value: -need / 2, series: 'lib-c2', text: `+${need / 2}` },
            ],
          },
        ]}
        domain={[-0.6, 4.6]}
        y={[-300, 50]}
        yTicks={ticks(-300, 50, 50)}
        yLabel="output vs pre-crisis"
        label="Output relative to its pre-crisis level of zero. Crisis, with policy rate 3 and spread 6: minus 250. After the policy rate is cut to 0: minus 100, because the rate cannot go below 0 and would need to be minus 2. Quantitative easing lowering the spread by 2 closes the gap with a rise of 100; government spending of 50 with multiplier 2 closes it with a rise of 100; a mix of the spread lowered by 1 and spending of 25 closes it with two pieces of 50. Arrows show the 150 gained from the rate cut and the 100 still needed."
        height={340}
        overlay={(c) => {
          const chars = (x: number) => Math.max(10, Math.floor((c.box.r - c.sx(x) - 4) / 6.2))
          const lines = (t: string, x: number) => wrapWords(t, chars(x))
          return (
            <g>
              <Arr c={c} from={[0.5, POLICY.crisis.output]} to={[0.5, POLICY.afterRateCut]} series="muted" width={2} />
              <Arr c={c} from={[1.5, POLICY.afterRateCut]} to={[1.5, 0]} series="muted" width={2} />
              <HaloText x={c.box.r - 4} y={c.sy(0) - 5} anchor="end" size={11} bold>
                pre-crisis output
              </HaloText>
              <HaloText x={c.sx(1.5)} y={c.sy(34)} anchor="middle" size={11} bold>
                +{need} needed
              </HaloText>
              {lines('rate cannot go below 0: needs i = −2', 0.6).map((t, k) => (
                <HaloText key={`r${k}`} x={c.sx(0.6)} y={c.sy(-125) + 13 * k} size={11} bold>
                  {t}
                </HaloText>
              ))}
              {lines(`+${gain} from rate cut`, 0.6).map((t, k) => (
                <HaloText key={`g${k}`} x={c.sx(0.6)} y={c.sy(-205) + 13 * k} size={11} series="lib-c3">
                  {t}
                </HaloText>
              ))}
            </g>
          )
        }}
      />
      <Key
        items={[
          { series: 'lib-c3', text: 'Crisis: policy rate 3, spread 6 (−250); after the rate is cut to 0 (−100)' },
          { series: 'lib-c1', text: 'QE: spread lowered by 2 (+100); in the mix, spread lowered by 1 (+50)' },
          { series: 'lib-c2', text: 'Government spending +50 with multiplier 2 (+100); in the mix, spending +25 (+50)' },
        ]}
      />
      <Reading items={['Model: output change = −50 × (change in ρ), ρ = i + x. The three bars on the right are alternative ways to get from −100 back to 0.']} />
    </Fig>
  )
}

/* ───────────────────────── f16-6: debt ratio paths ───────────────────────── */

function F166Fig() {
  const years = Array.from({ length: 13 }, (_, i) => i)
  const path = (p: number[]): [number, number][] => years.map((t) => [t, p[t]])
  const rise = DEBT_PATH_A[2] - DEBT_PATH_A[0]
  return (
    <Fig
      id="f16-6"
      number="16.8"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="A crisis adds 21 points to the debt ratio in two years, and the later path depends on the gap between r and g."
      note="The paths follow the law of motion of the debt ratio derived in Chapter 14 with the numbers of the worked example. They differ only in the real interest rate after the crisis and in whether the crisis happened."
    >
      <ChartPlot
        x={[0, 12]}
        y={[50, 105]}
        xTicks={(w) => (w < 380 ? [0, 2, 4, 6, 8, 10, 12] : ticks(0, 12, 1))}
        yTicks={ticks(50, 100, 10)}
        xFormat={String}
        xLabel="years"
        yLabel="debt-to-GDP ratio (%)"
        padRight={50}
        height={(w) => Math.round(Math.min(420, Math.max(320, w * 0.75)))}
        label={`Debt-to-GDP ratio over 12 years. Path A, the worked example, rises from 60 to 71.06 and 81.19 in the two crisis years and ends at ${num(DEBT_PATH_A[12], 2)}. Path B, with r = g after the crisis, rises by exactly one point a year from 81.19 to ${num(DEBT_PATH_B[12], 2)}. Path C, no crisis, ends at ${num(DEBT_PATH_C[12], 2)}. The two crisis years are shaded; a bracket marks the rise of ${num(rise, 1)} points in two years.`}
      >
        {(c: ChartCtx) => {
          const small = narrow(c, 430)
          return (
            <g>
              <RectArea c={c} x0={0} y0={50} x1={2} y1={105} series="muted" opacity={0.14} />
              <Lbl c={c} at={[0, 52.2]} dx={4} dy={0} size={11} series="muted" bold>
                crisis years
              </Lbl>
              <Trace pts={path(DEBT_PATH_C)} c={c} series="lib-c4" width={2.25} />
              <Trace pts={path(DEBT_PATH_B)} c={c} series="lib-c2" width={2.25} />
              <Trace pts={path(DEBT_PATH_A)} c={c} series="lib-c1" width={3.5} />
              {(
                [
                  [DEBT_PATH_A[12], 'lib-c1'],
                  [DEBT_PATH_B[12], 'lib-c2'],
                  [DEBT_PATH_C[12], 'lib-c4'],
                ] as const
              ).map(([v, s]) => (
                <g key={s}>
                  <ChartMarker c={c} at={[12, v]} series={s} size={4} />
                  <Lbl c={c} at={[12, v]} dx={7} dy={4} size={11} series={s} bold>
                    {num(v, 2)}
                  </Lbl>
                </g>
              ))}
              <YBracket c={c} at={2} dx={7} y1={DEBT_PATH_A[0]} y2={DEBT_PATH_A[2]} series="lib-ink" />
              <Seg c={c} a={[2.15, DEBT_PATH_A[2] + 0.4]} b={[2.15, 93]} dotted series="muted" />
              {(small ? [`+${num(rise, 1)} points`, 'in two years'] : [`+${num(rise, 1)} points in two years`]).map((t, k) => (
                <Lbl key={k} c={c} at={[2.15, 96]} dx={4} dy={13 * k} size={11} bold>
                  {t}
                </Lbl>
              ))}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'A, worked example: r = 3 %, g = 2 %, deficit 1 % after the crisis' },
          { series: 'lib-c2', text: 'B: r = g = 2 % after the crisis' },
          { series: 'lib-c4', text: 'C: no crisis' },
        ]}
      />
      <Reading items={['Crisis years: (r, g, d) = (3 %, −2 %, 8 %) then (3 %, 0 %, 8 %). Path B rises by exactly the primary deficit, 1 point a year.']} />
    </Fig>
  )
}
