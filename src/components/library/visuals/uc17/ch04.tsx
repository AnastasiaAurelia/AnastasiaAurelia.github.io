import { useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { Arr, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Panel, PanelGrid, Reading, SBar, Seg, SelectField, Trace, narrow, thin, ticks } from './shared'
import { fixed } from './math-ch02'
import { F41, F42, F43_XS, F44, F45_PANELS, I41_DEFAULT, I41_STEP, I41_X_MAX, I42_DEFAULT, TRANSFORMS, chordSlope, curveY, f43Marginal, f43Utility, indifference, mrsCD, ordinal, sampleFn, tangentSegment, type Pt, type TransformKey } from './math-ch04'

const sq = (w: number) => Math.round(Math.min(400, Math.max(260, w * 0.8)))
const small = (w: number) => Math.round(Math.min(300, Math.max(220, w * 0.85)))
const hyper = (k: number, a: number, b: number): Pt[] => sampleFn((x) => k / x, a, b, 120)

/* ───────────────────────── f4-1 ───────────────────────── */

function F41Fig() {
  const [A, B, C] = [F41.A, F41.B, F41.C]
  return (
    <Fig
      id="f4-1"
      number="4.1"
      title="Three bundles and the indifference curves through them."
      note="Movies are on the horizontal axis and pizzas on the vertical axis. The consumer is assumed to be indifferent between A and B, so both lie on one curve, while C has more of both goods and lies on a higher curve. The labels use the utility function sqrt(x*y) as one possible representation."
    >
      <ChartPlot
        x={[0, 5]}
        y={[0, 5]}
        xTicks={ticks(0, 5, 1)}
        yTicks={ticks(0, 5, 1)}
        xLabel="Movies x"
        yLabel="Pizzas y"
        height={sq}
        label="Indifference map. Bundles A (1 movie, 2 pizzas) and B (2 movies, 1 pizza) lie on the lower curve xy = 2, utility 1.414, and are tied. Bundle C (2 movies, 2 pizzas) lies on the higher curve xy = 4, utility 2, because it has more of both goods. An arrow pointing up and to the right marks the direction of preferred bundles."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 430)
          const name = (n: string, p: Pt) => (short ? `${n} (${p[0]}, ${p[1]})` : `${n}: ${p[0]} ${p[0] === 1 ? 'movie' : 'movies'}, ${p[1]} pizzas`)
          return (
            <g>
              <ClipBox c={c}>
                <Trace pts={hyper(2, 0.5, 4)} c={c} series="lib-c1" width={2.75} />
                <Trace pts={hyper(4, 1, 4)} c={c} series="lib-c2" width={2.75} />
              </ClipBox>
              <Seg c={c} a={A} b={B} series="muted" dashed width={1.5} />
              <Lbl c={c} at={[1.5, 1.5]} dx={8} dy={-6} size={11}>
                tied
              </Lbl>
              <ChartMarker c={c} at={A} series="lib-ink" size={4.5} />
              <ChartMarker c={c} at={B} series="lib-ink" size={4.5} />
              <ChartMarker c={c} at={C} series="lib-ink" size={4.5} />
              <Lbl c={c} at={A} dx={-8} dy={-9} bold size={11}>
                {name('A', A)}
              </Lbl>
              <Lbl c={c} at={B} dx={8} dy={20} bold size={11}>
                {name('B', B)}
              </Lbl>
              <Lbl c={c} at={C} dx={8} dy={-9} bold size={11}>
                {name('C', C)}
              </Lbl>
              <Lbl c={c} at={[4, 0.5]} dx={-4} dy={-9} anchor="end" series="lib-c1" bold size={11}>
                u = 1.414
              </Lbl>
              <Lbl c={c} at={[4, 1]} dx={-4} dy={-9} anchor="end" series="lib-c2" bold size={11}>
                u = 2
              </Lbl>
              <Arr c={c} from={[3.6, 3.3]} to={[4.5, 4.2]} series="lib-ink" width={2} />
              <Lbl c={c} at={[3.6, 3.3]} dx={-6} dy={6} anchor="end" size={11} bold>
                preferred
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Curve xy = 2 (u = √2 ≈ 1.414) through A and B' },
          { series: 'lib-c2', text: 'Curve xy = 4 (u = 2) through C' },
        ]}
      />
      <Reading items={['A = (1 movie, 2 pizzas), B = (2 movies, 1 pizza), C = (2 movies, 2 pizzas). The grey dashed segment joins A and B, which the consumer ranks as equal.']} />
    </Fig>
  )
}

/* ───────────────────────── f4-2 ───────────────────────── */

const ax4 = { x: [0, 4] as [number, number], y: [0, 4] as [number, number], xTicks: ticks(0, 4, 1), yTicks: ticks(0, 4, 1) }

function F42Fig() {
  const { X, B, C } = F42
  return (
    <Fig
      id="f4-2"
      number="4.2"
      title="Two pictures that the assumptions forbid."
      note="Left: an upward-sloping curve would make a small bundle as good as a larger one. Right: if two indifference curves crossed at X, transitivity would force B and C to be tied, although C has more pizza and the same number of movies."
    >
      <PanelGrid>
        <Panel title="Upward slope: (1, 1) tied with (2, 2)?" footer="Both points on one curve would make the consumer indifferent between a bundle and a larger one.">
          <ChartPlot {...ax4} xLabel="Movies x" yLabel="Pizzas y" height={sq} label="Left panel: a straight indifference curve y = x through (1, 1) and (2, 2), which would say that the two bundles are tied although (2, 2) has more of both goods. A cross over the panel marks the picture as forbidden.">
            {(c: ChartCtx) => (
              <g>
                <Trace pts={[[0.3, 0.3], [3.7, 3.7]]} c={c} series="lib-c1" width={2.75} />
                <ChartMarker c={c} at={[1, 1]} series="lib-ink" size={4.5} />
                <ChartMarker c={c} at={[2, 2]} series="lib-ink" size={4.5} />
                <Lbl c={c} at={[2, 2]} dx={10} dy={14} size={11} bold>
                  same curve: tied?
                </Lbl>
                <ChartMarker c={c} at={[0.9, 3.1]} shape="cross" series="lib-c4" size={14} />
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Crossing curves" footer={<span className="font-medium text-ink">B ~ X and X ~ C, so B ~ C, but C is better than B</span>}>
          <ChartPlot {...ax4} xLabel="Movies x" yLabel="Pizzas y" height={sq} label="Right panel: two straight indifference curves cross at X = (1.6, 2.4). I1 is y = 4 minus x and contains B = (2.4, 1.6); I2 is y = 3.2 minus 0.5x and contains C = (2.4, 2.0). B and C have the same number of movies but C has more pizza. Transitivity would force B and C to be tied, which contradicts that C is better.">
            {(c: ChartCtx) => {
              const short = narrow(c, 400)
              return (
                <g>
                  <Trace pts={[[0.5, F42.i1(0.5)], [3.5, F42.i1(3.5)]]} c={c} series="lib-c1" width={2.75} />
                  <Trace pts={[[0.5, F42.i2(0.5)], [3.5, F42.i2(3.5)]]} c={c} series="lib-c2" width={2.75} />
                  <Seg c={c} a={B} b={C} series="lib-ink" width={2.25} />
                  <ChartMarker c={c} at={X} series="lib-ink" size={4.5} />
                  <ChartMarker c={c} at={B} series="lib-c1" size={4.5} />
                  <ChartMarker c={c} at={C} series="lib-c2" size={4.5} />
                  <Lbl c={c} at={X} dx={-8} dy={-8} anchor="end" bold size={11}>
                    X
                  </Lbl>
                  <Lbl c={c} at={B} dx={8} dy={18} bold size={11}>
                    B
                  </Lbl>
                  <Lbl c={c} at={C} dx={0} dy={-10} anchor="middle" bold size={11}>
                    C
                  </Lbl>
                  {short ? (
                    <Lbl c={c} at={[2.4, 1.8]} dx={8} dy={4} size={11}>
                      C &gt; B
                    </Lbl>
                  ) : (
                    <g>
                      <Lbl c={c} at={[2.4, 1.8]} dx={8} dy={-2} size={11}>
                        C has more pizza,
                      </Lbl>
                      <Lbl c={c} at={[2.4, 1.8]} dx={8} dy={11} size={11}>
                        same movies
                      </Lbl>
                    </g>
                  )}
                  <Lbl c={c} at={[0.5, 3.5]} dx={8} dy={-8} series="lib-c1" bold size={11}>
                    I1
                  </Lbl>
                  <Lbl c={c} at={[0.5, 2.95]} dx={-2} dy={18} series="lib-c2" bold size={11}>
                    I2
                  </Lbl>
                </g>
              )
            }}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Reading items={['Left: the straight line y = x through (1, 1) and (2, 2) is drawn as an indifference curve; the cross marks it as ruled out by non-satiation.', 'Right: I1 (y = 4 − x) and I2 (y = 3.2 − 0.5x) meet at X = (1.6, 2.4); B = (2.4, 1.6) lies on I1 and C = (2.4, 2.0) on I2; the vertical segment from B to C has the same movies and more pizza at C.']} />
    </Fig>
  )
}

/* ───────────────────────── i4-2 (appears third in the chapter) ───────────────────────── */

function I42Fig() {
  const [coords, setCoords] = useState<number[]>(I42_DEFAULT.bundles.flat())
  const [key, setKey] = useState<TransformKey>(I42_DEFAULT.transform)
  const bundles: Pt[] = [[coords[0], coords[1]], [coords[2], coords[3]], [coords[4], coords[5]]]
  const { rows, ranking, increasing } = ordinal(bundles, key)
  const t = TRANSFORMS.find((x) => x.key === key) ?? TRANSFORMS[0]
  const reset = () => {
    setCoords(I42_DEFAULT.bundles.flat())
    setKey(I42_DEFAULT.transform)
  }
  const setAt = (i: number) => (v: number) => setCoords((cs) => cs.map((c, j) => (j === i ? v : c)))
  const vals = rows.map((r) => r.fu)
  const lo = Math.min(0, ...vals)
  const hi = Math.max(0, ...vals)
  const pad = (hi - lo || 1) * 0.15
  const yLo = lo < 0 ? lo - pad : 0
  const yHi = hi > 0 ? hi + pad : 0 + pad
  const names = ['A', 'B', 'C']
  const series = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const step = (() => {
    const span = yHi - yLo
    const raw = span / 4
    const mag = 10 ** Math.floor(Math.log10(raw))
    return [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => s >= raw) ?? 10 * mag
  })()
  const yTicks: number[] = []
  for (let v = Math.ceil(yLo / step) * step; v <= yHi + 1e-9; v += step) yTicks.push(Number(v.toFixed(6)))
  return (
    <Fig
      id="i4-2"
      number="4.3"
      kind="Interactive"
      title="Same preferences, different numbers."
      note="The numbers in the table change with the transformation but, as long as the transformation is increasing, the order of the bundles does not. Only the order carries meaning."
    >
      <SelectField label="Transformation f(u)" value={key} onChange={(v) => setKey(v as TransformKey)} options={TRANSFORMS.map((x) => ({ value: x.key, label: x.label }))} />
      <div className="mt-5">
        <ControlGrid max={3}>
          {names.map((n, i) => (
            <StrictSliderField key={`x${n}`} name={`Movies in ${n}`} label={`Movies in bundle ${n}`} value={coords[2 * i]} min={0.5} max={6} step={0.5} onChange={setAt(2 * i)} format={(v) => v.toFixed(1)} />
          ))}
          {names.map((n, i) => (
            <StrictSliderField key={`y${n}`} name={`Pizzas in ${n}`} label={`Pizzas in bundle ${n}`} value={coords[2 * i + 1]} min={0.5} max={6} step={0.5} onChange={setAt(2 * i + 1)} format={(v) => v.toFixed(1)} />
          ))}
        </ControlGrid>
      </div>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[19rem] border-collapse text-sm">
          <caption className="sr-only">Bundles, base utility u = √(xy), transformed utility f(u) and rank</caption>
          <thead>
            <tr className="border-b border-line-strong text-left text-ink-muted">
              <th className="py-1.5 pr-3 font-medium">Bundle</th>
              <th className="py-1.5 pr-3 font-medium">(movies, pizzas)</th>
              <th className="py-1.5 pr-3 font-medium">u</th>
              <th className="py-1.5 pr-3 font-medium">f(u) = {t.formula}</th>
              <th className="py-1.5 font-medium">Rank</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-b border-line">
                <td className="py-1.5 pr-3 font-medium text-ink">{r.name}</td>
                <td className="py-1.5 pr-3 text-ink-muted">
                  ({fixed(r.bundle[0], 1)}, {fixed(r.bundle[1], 1)})
                </td>
                <td className="py-1.5 pr-3 text-ink">{fixed(r.u, 3)}</td>
                <td className="py-1.5 pr-3 text-ink">{fixed(r.fu, 3)}</td>
                <td className="py-1.5 text-ink">
                  <span className="rounded-sm border border-line-strong px-2 py-0.5">
                    {r.rank}
                    {r.tied ? ' · tied' : ''}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[0.5, 3.5]}
          y={[yLo, yHi]}
          xTicks={[1, 2, 3]}
          yTicks={yTicks}
          xFormat={(v) => names[v - 1] ?? ''}
          yLabel="f(u)"
          height={(w) => Math.round(Math.min(300, Math.max(220, w * 0.5)))}
          label={`Bar chart of f(u) for the three bundles: A ${fixed(rows[0].fu, 3)}, B ${fixed(rows[1].fu, 3)}, C ${fixed(rows[2].fu, 3)}. ${ranking}.`}
        >
          {(c: ChartCtx) => (
            <g>
              <HRule c={c} y={0} series="muted" dashed={false} width={1} />
              {rows.map((r, i) => (
                <g key={r.name}>
                  <SBar c={c} x={i + 1} w={0.5} to={r.fu} series={series[i]} />
                  <Lbl c={c} at={[i + 1, r.fu]} dy={r.fu >= 0 ? -6 : 15} anchor="middle" bold size={11}>
                    {fixed(r.fu, 3)}
                  </Lbl>
                </g>
              ))}
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Bundle A' },
          { series: 'lib-c2', text: 'Bundle B' },
          { series: 'lib-c3', text: 'Bundle C' },
        ]}
      />
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink">
        <p>Ranking by f(u): {ranking}.</p>
        <p role="status" className="rounded-sm border border-line-strong px-4 py-3">
          {increasing ? 'Same ranking as u' : 'Ranking reversed: this transformation is decreasing, so it represents the opposite preferences'}
        </p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f4-3 ───────────────────────── */

function F43Fig() {
  const steps = [1, 2, 3, 4].map(f43Marginal)
  return (
    <Fig
      id="f4-3"
      number="4.4"
      title="Utility keeps rising with each movie, but each additional movie adds less."
      note="Pizza is fixed at two; the utility function is sqrt(x*y). Every bar is positive (more is better) and each is shorter than the one before (diminishing marginal utility). Utility has no units: only its rankings carry meaning."
    >
      <PanelGrid>
        <Panel title="Utility with two pizzas">
          <ChartPlot
            x={[0, 4.5]}
            y={[0, 3.2]}
            xTicks={ticks(0, 4, 1)}
            yTicks={ticks(0, 3, 1)}
            xLabel="Movies x"
            yLabel="Utility u"
            height={sq}
            label="Utility u = sqrt(2x) with two pizzas, rising and concave. Dots at 0, 1, 2, 3 and 4 movies have utilities 0, 1.414, 2.000, 2.449 and 2.828; the steps between them are 1.414, 0.586, 0.449 and 0.379."
          >
            {(c: ChartCtx) => (
              <g>
                <Trace pts={sampleFn(f43Utility, 0, 4.5, 90)} c={c} series="lib-c1" width={2.75} />
                {F43_XS.map((x) => (
                  <g key={x}>
                    <ChartMarker c={c} at={[x, f43Utility(x)]} series="lib-c2" size={4} />
                    <Lbl c={c} at={[x, f43Utility(x)]} dx={x === 0 ? 8 : -6} dy={x === 0 ? -8 : -9} anchor={x === 0 ? 'start' : 'end'} size={11} bold>
                      {fixed(f43Utility(x), 3)}
                    </Lbl>
                  </g>
                ))}
                {steps.map((s, i) => (
                  <g key={i}>
                    <Seg c={c} a={[i + 1, f43Utility(i)]} b={[i + 1, f43Utility(i + 1)]} series="lib-ink" width={2} />
                    <Lbl c={c} at={[i + 1, (f43Utility(i) + f43Utility(i + 1)) / 2]} dx={6} dy={16} size={11}>
                      {fixed(s, 3)}
                    </Lbl>
                  </g>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Marginal utility of the n-th movie">
          <ChartPlot
            x={[0.5, 4.5]}
            y={[0, 1.6]}
            xTicks={[1, 2, 3, 4]}
            yTicks={ticks(0, 1.6, 0.4)}
            xLabel="Movie number n"
            yLabel="Marginal utility"
            height={sq}
            label="Bar chart of the marginal utility of the first four movies: 1.414, 0.586, 0.449 and 0.379. Each bar is positive and shorter than the one before."
          >
            {(c: ChartCtx) => (
              <g>
                <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                {steps.map((s, i) => (
                  <g key={i}>
                    <SBar c={c} x={i + 1} w={0.55} to={s} series="lib-c1" />
                    <Lbl c={c} at={[i + 1, s]} dy={-6} anchor="middle" size={11} bold>
                      {fixed(s, 3)}
                    </Lbl>
                  </g>
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Reading items={['Left: dots at 0, 1, 2, 3, 4 movies have utility 0, 1.414, 2.000, 2.449, 2.828; the vertical bars between consecutive dots are the steps 1.414, 0.586, 0.449, 0.379.', 'Right: the same four steps as bars; each is positive and each is shorter than the one before.']} />
    </Fig>
  )
}

/* ───────────────────────── f4-4 ───────────────────────── */

function F44Fig() {
  const [P1, P2, P3] = F44.P
  const s12 = fixed(chordSlope(P1, P2), 0)
  const s23 = fixed(chordSlope(P2, P3), 1)
  const tangents = F44.P.map((p) => ({ p, m: mrsCD(p[0], p[1]) }))
  const mText = ['−4', '−1', '−1/4']
  return (
    <Fig
      id="f4-4"
      number="4.5"
      title="The slope of an indifference curve flattens as you move to the right."
      note="The curve joins the bundles that give utility sqrt(x*y) = 2. The chord slopes are averages over a segment; the tangent slopes are the marginal rate of substitution at a point. Both fall in size as you move right."
    >
      <ChartPlot
        x={[0, 5]}
        y={[0, 5]}
        xTicks={ticks(0, 5, 1)}
        yTicks={ticks(0, 5, 1)}
        xLabel="Movies x"
        yLabel="Pizzas y"
        height={(w) => Math.round(Math.min(440, Math.max(280, w * 0.9)))}
        label={`Indifference curve xy = 4 through P1 = (1, 4), P2 = (2, 2) and P3 = (4, 1). The chord from P1 to P2 has slope ${s12} (run 1, rise −2); the chord from P2 to P3 has slope ${s23}, minus one half (run 2, rise −1). Dashed tangent lines at the three points have slopes −4, −1 and −1/4, the marginal rate of substitution.`}
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 430)
          return (
            <g>
              <ClipBox c={c}>
                <Trace pts={hyper(4, 0.8, 5)} c={c} series="lib-c1" width={2.75} />
                {tangents.map(({ p, m }, i) => {
                  const [a, b] = tangentSegment(p[0], p[1], m)
                  return <Trace key={i} pts={[a, b]} c={c} series="lib-c4" width={2} dashed />
                })}
              </ClipBox>
              <Seg c={c} a={P1} b={P2} series="lib-c3" width={2.25} />
              <Seg c={c} a={P2} b={P3} series="lib-c3" width={2.25} />
              <Seg c={c} a={[1, 4]} b={[2, 4]} series="lib-c3" width={1.25} dotted />
              <Seg c={c} a={[2, 4]} b={[2, 2]} series="lib-c3" width={1.25} dotted />
              <Seg c={c} a={[2, 2]} b={[4, 2]} series="lib-c3" width={1.25} dotted />
              <Seg c={c} a={[4, 2]} b={[4, 1]} series="lib-c3" width={1.25} dotted />
              <Lbl c={c} at={[1.5, 4]} dy={-6} anchor="middle" size={11}>
                Δx = 1
              </Lbl>
              <Lbl c={c} at={[2, 3]} dx={6} dy={4} size={11}>
                Δy = −2
              </Lbl>
              <Lbl c={c} at={[3, 2]} dy={-6} anchor="middle" size={11}>
                Δx = 2
              </Lbl>
              <Lbl c={c} at={[4, 1.5]} dx={6} dy={4} size={11}>
                Δy = −1
              </Lbl>
              <Lbl c={c} at={[1.5, 2.5]} dx={-14} anchor="end" series="lib-c3" bold size={11}>
                {short ? '−2' : 'slope = −2'}
              </Lbl>
              <Lbl c={c} at={[3, 0.55]} anchor="middle" series="lib-c3" bold size={11}>
                {short ? '−1/2' : 'slope = −1/2'}
              </Lbl>
              {F44.P.map((p, i) => (
                <ChartMarker key={i} c={c} at={p} series="lib-c2" size={4.5} />
              ))}
              {['P1', 'P2', 'P3'].map((n, i) => (
                <Lbl key={n} c={c} at={F44.P[i]} dx={10} dy={-10} bold size={11}>
                  {n}
                </Lbl>
              ))}
              {tangents.map(({ p, m }, i) => {
                const [, b] = tangentSegment(p[0], p[1], m)
                return (
                  <Lbl key={i} c={c} at={b} dx={4} dy={16} anchor="end" series="lib-c4" bold size={11}>
                    {short ? mText[i] : `MRS = ${mText[i]}`}
                  </Lbl>
                )
              })}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Indifference curve xy = 4' },
          { series: 'lib-c2', text: 'P1 = (1, 4), P2 = (2, 2), P3 = (4, 1)' },
          { series: 'lib-c3', text: 'Chords with right triangles (average slope)' },
          { series: 'lib-c4', text: 'Tangents, dashed (MRS = −y/x)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f4-5 ───────────────────────── */

function F45Cell({ i }: { i: number }) {
  const p = F45_PANELS[i]
  return (
    <ChartPlot
      x={[0, 6]}
      y={[0, 6]}
      xTicks={(w) => thin(ticks(0, 6, 1), w, 280)}
      yTicks={ticks(0, 6, 2)}
      xLabel="x"
      yLabel="y"
      height={small}
      label={`${p.title}, ${p.utility}: three indifference curves with the direction of higher utility marked by an arrow. ${p.mrs}.`}
    >
      {(c: ChartCtx) => (
        <g>
          <ClipBox c={c}>
            {p.ray ? <Trace pts={p.ray} c={c} series="muted" width={1.25} dashed /> : null}
            {p.curves.map((pts, k) => (
              <Trace key={k} pts={pts} c={c} series="lib-c1" width={2.25} />
            ))}
          </ClipBox>
          <Arr c={c} from={p.arrow[0]} to={p.arrow[1]} series="lib-c2" width={2.25} />
        </g>
      )}
    </ChartPlot>
  )
}

function F45Fig() {
  return (
    <Fig
      id="f4-5"
      number="4.6"
      title="Six common shapes of indifference curves."
      note="Each panel shows three indifference curves of one utility function, with the direction of improvement marked. Straight lines mean a constant exchange rate, L-shapes mean the goods are used together, and upward-sloping lines mean one good is a bad."
    >
      <PanelGrid cols={3}>
        {F45_PANELS.map((p, i) => (
          <Panel
            key={p.key}
            title={p.title}
            footer={
              <>
                <span className="block font-medium text-ink">{p.utility}</span>
                <span className="block">{p.mrs}</span>
              </>
            }
          >
            <F45Cell i={i} />
          </Panel>
        ))}
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Indifference curves' },
          { series: 'lib-c2', text: 'Direction of higher utility' },
        ]}
      />
      <Reading items={['Perfect complements: the dashed ray y = x/3 passes through the corners (1.5, 0.5), (3, 1) and (6, 2).', 'Neutral good y: the curves are vertical lines, so only movies matter. A bad y: the curves slope upward because more y must be compensated by more x.']} />
    </Fig>
  )
}

/* ───────────────────────── i4-1 ───────────────────────── */

function I41Fig() {
  const [a, setA] = useState<number>(I41_DEFAULT.a)
  const [U, setU] = useState<number>(I41_DEFAULT.U)
  const [x, setX] = useState<number>(I41_DEFAULT.x)
  const r = indifference(a, U, x)
  const reset = () => {
    setA(I41_DEFAULT.a)
    setU(I41_DEFAULT.U)
    setX(I41_DEFAULT.x)
  }
  const curve = (u: number): Pt[] => sampleFn((t) => curveY(u, a, t), 0.5, I41_X_MAX, 160)
  const tan = (() => {
    const half = 0.75
    return [[x - half, r.y - r.mrs * half], [x + half, r.y + r.mrs * half]] as Pt[]
  })()
  const tradeText = r.trade === null ? 'move left: x is at the edge' : fixed(r.trade, 3)
  const orderText = (v: number) => (Math.abs(v) < 1e6 ? fixed(v, 2) : v.toExponential(2))
  return (
    <Fig
      id="i4-1"
      number="4.7"
      kind="Interactive"
      title="Slide along an indifference curve and watch the MRS."
      note="The curve shows all bundles with the same utility. The tangent's slope is the MRS, the rate at which you would give up pizza for one more movie at that point. A larger a means movies matter more, so you would give up more pizza for them."
    >
      <ControlGrid>
        <StrictSliderField name="Taste parameter a" label="Taste parameter a" value={a} min={0.1} max={0.9} step={0.05} onChange={setA} format={(v) => v.toFixed(2)} />
        <StrictSliderField name="Utility level U" label="Utility level U (utils)" value={U} min={0.5} max={4} step={0.1} onChange={setU} format={(v) => v.toFixed(1)} />
        <StrictSliderField name="Position x" label="Position x (movies)" value={x} min={0.5} max={8} step={0.1} onChange={setX} format={(v) => v.toFixed(1)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <ChartPlot
          x={[0, 8]}
          y={[0, 8]}
          xTicks={ticks(0, 8, 1)}
          yTicks={ticks(0, 8, 1)}
          xLabel="Movies x"
          yLabel="Pizzas y"
          height={(w) => Math.round(Math.min(440, Math.max(280, w * 0.85)))}
          label={`Indifference curve u = ${fixed(U, 1)} for u = x^${fixed(a, 2)} · y^${fixed(1 - a, 2)}, with curves at 0.6 and 1.4 times that level. The chosen point is at ${fixed(x, 1)} movies and ${r.offPlot ? 'a pizza count beyond the plotted range' : `${fixed(r.y, 2)} pizzas`}; the tangent slope is the MRS, ${fixed(r.mrs, 2)}.`}
        >
          {(c: ChartCtx) => (
            <g>
              <ClipBox c={c}>
                <Trace pts={curve(U * 0.6)} c={c} series="muted" width={1.25} opacity={0.7} />
                <Trace pts={curve(U * 1.4)} c={c} series="muted" width={1.25} opacity={0.7} />
                <Trace pts={curve(U)} c={c} series="lib-c1" width={2.75} />
                {!r.offPlot ? <Trace pts={tan} c={c} series="lib-c4" width={2} dashed /> : null}
              </ClipBox>
              {!r.offPlot ? (
                <g>
                  {r.yNew !== null ? (
                    <g>
                      <Seg c={c} a={[x, r.y]} b={[x + I41_STEP, r.y]} series="lib-c3" width={2.5} />
                      <Seg c={c} a={[x + I41_STEP, r.y]} b={[x + I41_STEP, r.yNew]} series="lib-c3" width={2.5} />
                    </g>
                  ) : null}
                  <ChartMarker c={c} at={[x, r.y]} series="lib-c2" size={5.5} />
                  <Lbl c={c} at={[x, r.y]} dx={9} dy={-9} bold size={11}>
                    ({fixed(x, 1)}, {fixed(r.y, 2)})
                  </Lbl>
                </g>
              ) : null}
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Indifference curve u = U' },
          { series: 'lib-c2', text: 'Chosen point' },
          { series: 'lib-c4', text: 'Tangent (slope = MRS), dashed' },
          { series: 'lib-c3', text: 'Small trade: +0.1 movie along the curve' },
        ]}
      />
      {r.offPlot ? (
        <p role="status" className="mt-3 rounded-sm border border-line-strong px-4 py-3 text-sm text-ink">
          point beyond the plotted range; reduce U or increase x
        </p>
      ) : null}
      <StatGrid cols={3}>
        <Stat label="y = (U / x^a)^(1/(1 − a))" value={orderText(r.y)} sub="pizzas" />
        <Stat label="MU_x = a·U/x" value={orderText(r.muX)} />
        <Stat label="MU_y = (1 − a)·U/y" value={orderText(r.muY)} />
        <Stat label="MRS = −MU_x / MU_y" value={orderText(r.mrs)} emphasis />
        <Stat label="If you gain 0.1 movie you give up" value={tradeText} sub="pizzas, exactly along the curve" />
        <Stat label="First-order estimate −MRS × 0.1" value={fixed(r.firstOrder, 3)} />
      </StatGrid>
      <p aria-live="polite" className="mt-3 text-sm text-ink-muted">
        MRS formula check: −(a/(1−a))·(y/x) = {orderText(r.mrsCheck)}
      </p>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'f4-1':
      return <F41Fig />
    case 'f4-2':
      return <F42Fig />
    case 'i4-2':
      return <I42Fig />
    case 'f4-3':
      return <F43Fig />
    case 'f4-4':
      return <F44Fig />
    case 'f4-5':
      return <F45Fig />
    case 'i4-1':
      return <I41Fig />
    default:
      return null
  }
}
