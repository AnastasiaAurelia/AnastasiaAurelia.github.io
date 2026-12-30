import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { I171Fig, I172Fig } from './ch17-lab'
import { Area, Arr, ChartMarker, Fig, HRule, Key, Lbl, Panel, PanelGrid, Reading, Seg, Trace, VRule, narrow, num, sample, ticks } from './shared'
import { GOLDEN_CASES, SOLOW_BASE, cStarOfS, investment, kPath, kStar, output, required, yGrowth } from './math-ch17'

export function Ch17Visual({ id }: { id: string }) {
  switch (id) {
    case 'f17-1':
      return <F171Fig />
    case 'f17-2':
      return <F172Fig />
    case 'i17-1':
      return <I171Fig />
    case 'f17-3':
      return <F173Fig />
    case 'f17-4':
      return <F174Fig />
    case 'i17-2':
      return <I172Fig />
    default:
      return null
  }
}

const P = SOLOW_BASE

/* ───────────────────────── f17-1: the Solow diagram ───────────────────────── */

function F171Fig() {
  const ks = kStar(P)
  const up = [...sample((k) => investment(P, k), 0, ks, 80), ...sample((k) => required(P, k), ks, 0, 2)]
  const down = [...sample((k) => investment(P, k), ks, 10, 100), ...sample((k) => required(P, k), 10, ks, 2)]
  return (
    <Fig
      id="f17-1"
      number="17.1"
      title="The Solow diagram: investment per worker beats required investment below k* = 4 and falls short above it."
      note="Capital per worker k is on the horizontal axis; the vertical axis measures output, investment and required investment per worker. Where the investment curve lies above the line, k grows; where it lies below, k shrinks; they cross once, at k* = 4."
    >
      <ChartPlot
        x={[0, 10]}
        y={[0, 3.2]}
        xTicks={ticks(0, 10, 2)}
        yTicks={ticks(0, 3, 0.5)}
        xFormat={String}
        yFormat={(v) => num(v, 1)}
        xLabel="capital per worker k"
        yLabel="per worker"
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.7)))}
        label="Solow diagram. Output y = k to the power 0.5 (thin), investment 0.2 k to the power 0.5 (concave) and required investment 0.10 k (straight line) against capital per worker k from 0 to 10. Investment and required investment cross once, at k* = 4 where both equal 0.4; output there is y* = 2. Below k* the investment curve is above the line and k rises; above k* it is below and k falls, as arrows on the horizontal axis show."
      >
        {(c: ChartCtx) => {
          const small = narrow(c, 430)
          return (
            <g>
              <Area pts={up} c={c} series="lib-c2" opacity={0.22} />
              <Area pts={down} c={c} series="lib-c3" opacity={0.18} />
              <Trace pts={sample((k) => output(P, k), 0, 10)} c={c} series="lib-c1" width={1.5} />
              <Trace pts={sample((k) => investment(P, k), 0, 10)} c={c} series="lib-c2" width={2.75} />
              <Trace pts={sample((k) => required(P, k), 0, 10, 2)} c={c} series="lib-c3" width={2.75} />
              <Seg c={c} a={[ks, investment(P, ks)]} b={[ks, 0]} dashed series="lib-c4" width={1.75} />
              <Seg c={c} a={[ks, yStarOf()]} b={[0, yStarOf()]} dotted series="muted" width={1.5} />
              <ChartMarker c={c} at={[ks, investment(P, ks)]} series="lib-c4" size={6} />
              <ChartMarker c={c} at={[ks, yStarOf()]} series="lib-c1" size={4} />
              <Arr c={c} from={[1, 0.06]} to={[2.6, 0.06]} series="muted" width={2} />
              <Arr c={c} from={[9.4, 0.06]} to={[7.6, 0.06]} series="muted" width={2} />
              <Lbl c={c} at={[ks, 0]} dx={6} dy={-12} size={11} series="lib-c4" bold>
                k* = 4
              </Lbl>
              <Lbl c={c} at={[0, yStarOf()]} dx={5} dy={-6} size={11} bold>
                y* = 2
              </Lbl>
              <Lbl c={c} at={[10, output(P, 10)]} dx={-6} dy={15} anchor="end" size={11} series="lib-c1" bold>
                {small ? 'y' : 'output y'}
              </Lbl>
              <Lbl c={c} at={[10, required(P, 10)]} dx={-6} dy={-8} anchor="end" size={11} series="lib-c3" bold>
                {small ? '(δ+g)k' : 'required (δ + g) k'}
              </Lbl>
              <Lbl c={c} at={[10, investment(P, 10)]} dx={-6} dy={16} anchor="end" size={11} series="lib-c2" bold>
                {small ? 's y' : 'investment s y'}
              </Lbl>
              {(small ? ['k rises'] : ['investment > required:', 'k rises']).map((t, k, a) => (
                <Lbl key={`u${k}`} c={c} at={[0.9, 0.62]} dy={13 * (k - (a.length - 1))} size={11} series="lib-c2" bold>
                  {t}
                </Lbl>
              ))}
              {(small ? ['k falls'] : ['investment < required:', 'k falls']).map((t, k, a) => (
                <Lbl key={`d${k}`} c={c} at={[6.6, 0.3]} dy={13 * (k - (a.length - 1))} size={11} series="lib-c3" bold>
                  {t}
                </Lbl>
              ))}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'output y' },
          { series: 'lib-c2', text: 'investment s y (shaded light where it exceeds required)' },
          { series: 'lib-c3', text: 'required (δ + g) k (shaded light where it exceeds investment)' },
          { series: 'lib-c4', text: 'steady state k* = 4' },
        ]}
      />
      <Reading items={['Check values: at k = 1 investment 0.20 and required 0.10 (gap 0.10); at k = 9 investment 0.60 and required 0.90 (gap −0.30). Arrows on the axis point right for k < 4 and left for k > 4.']} />
    </Fig>
  )
}
const yStarOf = (): number => output(P, kStar(P))

/* ───────────────────────── f17-2: convergence ───────────────────────── */

function F172Fig() {
  const ks = kStar(P)
  const pts = (k0: number, T: number): [number, number][] => kPath(P, k0, T).map((k, t) => [t, k])
  const growth = (k0: number, T: number): [number, number][] => kPath(P, k0, T).map((k, t) => [t, 100 * yGrowth(P, k)])
  const P1 = growth(1, 10)
  const R1 = growth(2, 10)
  return (
    <Fig
      id="f17-2"
      number="17.2"
      title="From any starting point, capital per worker approaches 4 without crossing it, and growth slows as the gap closes."
      note="Left: capital per worker over time from a start below and a start above the steady state k* = 4. Right: growth of output per worker for two countries with identical parameters; the poorer one grows faster, and both growth rates fall towards zero."
    >
      <PanelGrid cols={2}>
        <Panel title="Capital per worker k(t)">
          <ChartPlot
            x={[0, 50]}
            y={[0, 10]}
            xTicks={(w) => (w < 380 ? [0, 10, 20, 30, 40, 50] : ticks(0, 50, 10))}
            yTicks={ticks(0, 10, 2)}
            xFormat={String}
            xLabel="period t"
            yLabel="capital per worker k"
            height={(w) => Math.round(Math.min(360, Math.max(280, w * 0.8)))}
            label={`Capital per worker over 50 periods. From k0 = 1 it rises through 1.098, 1.484 (t = 5), 1.932 (t = 10), 2.929 (t = 25) to 3.677 (t = 50). From k0 = 9 it falls through 8.706, 7.707, 6.774, 5.210 to 4.327. Both approach the dashed line k* = 4 without crossing it.`}
          >
            {(c: ChartCtx) => {
              const a = pts(1, 50)
              const b = pts(9, 50)
              return (
                <g>
                  <HRule c={c} y={ks} series="lib-c4" width={1.75} />
                  <Trace pts={a} c={c} series="lib-c1" width={2.5} />
                  <Trace pts={b} c={c} series="lib-c2" width={2.5} />
                  {a.map(([t, v]) => (
                    <ChartMarker key={`a${t}`} c={c} at={[t, v]} series="lib-c1" size={1.8} />
                  ))}
                  {b.map(([t, v]) => (
                    <ChartMarker key={`b${t}`} c={c} at={[t, v]} series="lib-c2" size={1.8} />
                  ))}
                  <Lbl c={c} at={[0, 1]} dx={6} dy={-8} size={11} series="lib-c1" bold>
                    1
                  </Lbl>
                  <Lbl c={c} at={[0, 9]} dx={6} dy={-8} size={11} series="lib-c2" bold>
                    9
                  </Lbl>
                  <Lbl c={c} at={[50, ks]} dx={-4} dy={-7} anchor="end" size={11} series="lib-c4" bold>
                    k* = 4
                  </Lbl>
                </g>
              )
            }}
          </ChartPlot>
          <Key
            items={[
              { series: 'lib-c1', text: 'start k0 = 1' },
              { series: 'lib-c2', text: 'start k0 = 9' },
              { series: 'lib-c4', text: 'k* = 4 (dashed)' },
            ]}
          />
        </Panel>
        <Panel title="Growth of output per worker">
          <ChartPlot
            x={[0, 10]}
            y={[0, 5]}
            xTicks={ticks(0, 10, 2)}
            yTicks={ticks(0, 5, 1)}
            xFormat={String}
            yFormat={(v) => `${v}%`}
            xLabel="period t"
            yLabel="growth of y per worker"
            height={(w) => Math.round(Math.min(360, Math.max(280, w * 0.8)))}
            label={`Growth rate of output per worker y(t+1)/y(t) − 1 for two countries with the same parameters. Poorer country P, starting from k0 = 1, grows ${num(P1[0][1], 2)} percent at t = 0 and slows to ${num(P1[9][1], 2)} percent at t = 9. Richer country R, starting from k0 = 2, grows ${num(R1[0][1], 2)} percent at t = 0 and slows further. P grows faster than R in every period.`}
          >
            {(c: ChartCtx) => (
              <g>
                <Trace pts={P1} c={c} series="lib-c1" width={2.5} />
                <Trace pts={R1} c={c} series="lib-c2" width={2.5} />
                {P1.map(([t, v]) => (
                  <ChartMarker key={`p${t}`} c={c} at={[t, v]} series="lib-c1" size={2.6} />
                ))}
                {R1.map(([t, v]) => (
                  <ChartMarker key={`r${t}`} c={c} at={[t, v]} series="lib-c2" size={2.6} />
                ))}
                <Lbl c={c} at={[0, P1[0][1]]} dx={7} dy={-6} size={11} series="lib-c1" bold>
                  {num(P1[0][1], 2)}%
                </Lbl>
                <Lbl c={c} at={[0, R1[0][1]]} dx={7} dy={-8} size={11} series="lib-c2" bold>
                  {num(R1[0][1], 2)}%
                </Lbl>
              </g>
            )}
          </ChartPlot>
          <Key
            items={[
              { series: 'lib-c1', text: 'poorer country P (k0 = 1)' },
              { series: 'lib-c2', text: 'richer country R (k0 = 2)' },
            ]}
          />
        </Panel>
      </PanelGrid>
      <Reading items={['Both panels come from k(t+1) = [0.2 √k + 0.92 k]/1.02; growth of y is (k(t+1)/k(t))^0.5 − 1. Markers sit at integer t.']} />
    </Fig>
  )
}

/* ───────────────────────── f17-3: higher population growth ───────────────────────── */

function F173Fig() {
  const Q = { ...P, g: 0.04 }
  const k1 = kStar(P)
  const k2 = kStar(Q)
  const c = kPath(Q, 4, 40).map((k, t) => [t, 0.8 * Math.sqrt(k)] as [number, number])
  const cEnd = 4 / 3
  return (
    <Fig
      id="f17-3"
      number="17.4"
      title="A higher population growth rate steepens the required-investment line, lowers the steady state, and pulls consumption per worker down gradually."
      note="Left: the dashed steeper line is required investment after population growth rises from 2% to 4%; capital per worker settles at 2.78 instead of 4. Right: consumption per worker falls from 1.60 towards 1.33, losing less each period."
    >
      <PanelGrid cols={2}>
        <Panel title="Solow diagram">
          <ChartPlot
            x={[0, 8]}
            y={[0, 1.6]}
            xTicks={ticks(0, 8, 2)}
            yTicks={ticks(0, 1.5, 0.5)}
            xFormat={String}
            yFormat={(v) => num(v, 1)}
            xLabel="capital per worker k"
            yLabel="per worker"
            height={(w) => Math.round(Math.min(380, Math.max(300, w * 0.85)))}
            label="Investment 0.2 k to the power 0.5 against two required-investment lines: 0.10 k for population growth g = 2 percent (solid) and 0.12 k for g = 4 percent (dashed, steeper). The steady state moves from k* = 4 (investment 0.40) to k* = 2.78 (investment 0.333); an arrow along the axis points from 4 towards 2.78."
          >
            {(ctx: ChartCtx) => {
              const small = narrow(ctx, 430)
              return (
                <g>
                  <Trace pts={sample((k) => investment(P, k), 0, 8)} c={ctx} series="lib-c2" width={2.75} />
                  <Trace pts={sample((k) => required(P, k), 0, 8, 2)} c={ctx} series="lib-c3" width={2.5} />
                  <Trace pts={sample((k) => required(Q, k), 0, 8, 2)} c={ctx} series="lib-c3" width={2.5} dashed />
                  <Seg c={ctx} a={[k1, investment(P, k1)]} b={[k1, 0]} dashed series="lib-c4" width={1.5} />
                  <Seg c={ctx} a={[k2, investment(Q, k2)]} b={[k2, 0]} dashed series="lib-c4" width={1.5} />
                  <ChartMarker c={ctx} at={[k1, investment(P, k1)]} series="lib-c4" size={5.5} />
                  <ChartMarker c={ctx} at={[k2, investment(Q, k2)]} series="lib-c4" size={5.5} />
                  <Arr c={ctx} from={[3.9, 0.07]} to={[2.9, 0.07]} series="muted" width={2} />
                  <Lbl c={ctx} at={[k1, 0]} dx={5} dy={-22} size={11} series="lib-c4" bold>
                    4
                  </Lbl>
                  <Lbl c={ctx} at={[k2, 0]} dx={-5} dy={-22} anchor="end" size={11} series="lib-c4" bold>
                    2.78
                  </Lbl>
                  <Lbl c={ctx} at={[8, required(P, 8)]} dx={-4} dy={16} anchor="end" size={11} series="lib-c3" bold>
                    g = 2%
                  </Lbl>
                  <Lbl c={ctx} at={[8, required(Q, 8)]} dx={-4} dy={-7} anchor="end" size={11} series="lib-c3" bold>
                    g = 4%
                  </Lbl>
                  <Lbl c={ctx} at={[8, investment(P, 8)]} dx={-4} dy={-8} anchor="end" size={11} series="lib-c2" bold>
                    {small ? 's y' : 'investment'}
                  </Lbl>
                </g>
              )
            }}
          </ChartPlot>
          <Key
            items={[
              { series: 'lib-c2', text: 'investment 0.2 √k' },
              { series: 'lib-c3', text: 'required: 0.10 k (g = 2%, solid), 0.12 k (g = 4%, dashed)' },
              { series: 'lib-c4', text: 'steady states k* = 4 and 2.78' },
            ]}
          />
        </Panel>
        <Panel title="Consumption per worker c(t)">
          <ChartPlot
            x={[0, 40]}
            y={[1.2, 1.7]}
            xTicks={(w) => (w < 380 ? [0, 10, 20, 30, 40] : ticks(0, 40, 5))}
            yTicks={ticks(1.2, 1.7, 0.1)}
            xFormat={String}
            yFormat={(v) => num(v, 1)}
            xLabel="period t"
            yLabel="consumption per worker"
            height={(w) => Math.round(Math.min(380, Math.max(300, w * 0.85)))}
            label={`Consumption per worker after population growth rises to 4 percent at t = 0 with k(0) = 4: c(0) = 1.600, c(1) = ${num(c[1][1], 3)}, c(2) = ${num(c[2][1], 3)}, c(3) = ${num(c[3][1], 3)}, falling towards the dashed line at 4/3 = 1.333. The old steady-state level 1.6 is a thin dotted line. There is no jump at t = 0.`}
          >
            {(ctx: ChartCtx) => (
              <g>
                <HRule c={ctx} y={1.6} series="muted" dashed={false} dotted width={1.5} />
                <HRule c={ctx} y={cEnd} series="lib-c4" width={1.75} />
                <Trace pts={c} c={ctx} series="lib-c1" width={2.75} />
                <ChartMarker c={ctx} at={[0, c[0][1]]} series="lib-c1" size={5} />
                <Lbl c={ctx} at={[40, 1.6]} dx={-4} dy={-7} anchor="end" size={11} series="muted" bold>
                  old level 1.600
                </Lbl>
                <Lbl c={ctx} at={[40, cEnd]} dx={-4} dy={-7} anchor="end" size={11} series="lib-c4" bold>
                  4/3 = 1.333
                </Lbl>
                <Lbl c={ctx} at={[0, c[0][1]]} dx={9} dy={26} size={11} bold>
                  no jump at t = 0:
                </Lbl>
                <Lbl c={ctx} at={[0, c[0][1]]} dx={9} dy={39} size={11} bold>
                  k is a stock
                </Lbl>
              </g>
            )}
          </ChartPlot>
          <Key
            items={[
              { series: 'lib-c1', text: 'c(t) = 0.8 √k(t)' },
              { series: 'lib-c4', text: 'new steady state 4/3 (dashed)' },
            ]}
          />
        </Panel>
      </PanelGrid>
      <Reading items={['The path uses k(t+1) = [0.2 √k + 0.92 k]/1.04 from k(0) = 4. Consumption: 1.600, 1.585, 1.570, 1.556, … → 1.333.']} />
    </Fig>
  )
}

/* ───────────────────────── f17-4: the golden rule ───────────────────────── */

const GOLD_COLOURS = ['lib-c1', 'lib-c2', 'lib-c3'] as const

function F174Fig() {
  const curves = GOLDEN_CASES.map((g) => {
    const max = cStarOfS(g.alpha, g.dg, 0, g.alpha)
    const pts = sample((s) => cStarOfS(g.alpha, g.dg, 0, s) / max, 0, 1, 200)
    return { ...g, max, pts }
  })
  return (
    <Fig
      id="f17-4"
      number="17.5"
      title="Steady-state consumption per worker peaks when the saving rate equals alpha."
      note="Each curve is steady-state consumption per worker as a function of the saving rate, scaled by its own maximum. The peak is at s equal to the capital exponent α."
    >
      <ChartPlot
        x={[0, 1]}
        y={[0, 1.3]}
        xTicks={ticks(0, 1, 0.25)}
        yTicks={ticks(0, 1, 0.25)}
        xFormat={(v) => num(v, 2)}
        yFormat={(v) => num(v, 2)}
        xLabel="saving rate s"
        yLabel="c*(s) / its maximum"
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.7)))}
        label={`Steady-state consumption per worker divided by its own maximum, against the saving rate s from 0 to 1, for α = 1/3 (maximum ${num(curves[0].max, 3)} at s = 1/3), α = 1/2 (maximum ${num(curves[1].max, 1)} at s = 0.5) and α = 2/3 (maximum ${num(curves[2].max, 2)} at s = 2/3). Each curve is zero at s = 0 and s = 1 and peaks at s = α, marked by a dot and a dashed vertical line. The region s greater than 1/2 is shaded grey on the α = 1/2 curve: saving more than the golden rule.`}
      >
        {(c: ChartCtx) => {
          const small = narrow(c, 430)
          const mid = curves[1]
          return (
            <g>
              <Area pts={[[0.5, 0], [0.5, 1.3], [1, 1.3], [1, 0]]} c={c} series="muted" opacity={0.12} />
              {curves.map((g, i) => (
                <g key={g.label}>
                  <VRule c={c} x={g.alpha} y0={0} y1={1} series={GOLD_COLOURS[i]} width={1.25} />
                  <Trace pts={g.pts} c={c} series={GOLD_COLOURS[i]} width={2.5} />
                </g>
              ))}
              {curves.map((g) => (
                <ChartMarker key={g.label} c={c} at={[g.alpha, 1]} series="lib-c4" size={5} title={`${g.label}: peak at s = ${num(g.alpha, 2)}`} />
              ))}
              <Lbl c={c} at={[0.5, 1.3]} dx={6} dy={14} size={11} bold>
                {small ? 'saving more:' : 'saving more than the golden rule:'}
              </Lbl>
              <Lbl c={c} at={[0.5, 1.3]} dx={6} dy={27} size={11} bold>
                {small ? 'c falls' : 'consumption falls with s'}
              </Lbl>
              <Lbl c={c} at={[mid.alpha, 0]} dx={5} dy={-6} size={11} bold>
                s = α
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={curves.map((g, i) => ({
          series: GOLD_COLOURS[i],
          text: `${g.label}, δ + g = ${num(g.dg, 2)}: maximum ${num(g.max, g.alpha < 0.4 ? 3 : g.alpha < 0.6 ? 1 : 2)} at s = ${num(g.alpha, 2)}`,
        }))}
      />
      <Reading
        items={[
          'Dots (accent) mark each peak; the dashed vertical lines sit at s = α, i.e. 1/3, 1/2 and 2/3. The grey region is s > 1/2, drawn for the α = 1/2 curve only.',
          `For α = 1/2: c* = ${num(cStarOfS(0.5, 0.08, 0.02, 0.2), 1)} at s = 0.2 and at s = 0.8, ${num(cStarOfS(0.5, 0.08, 0.02, 0.5), 1)} at s = 0.5.`,
        ]}
      />
    </Fig>
  )
}
