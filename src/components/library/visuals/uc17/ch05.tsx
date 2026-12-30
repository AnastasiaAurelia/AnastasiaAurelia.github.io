import { useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { Area, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Panel, PanelGrid, Reading, Seg, Trace, VRule, narrow, thin, ticks } from './shared'
import { StackedPlot, Link } from './stack'
import { fixed } from './math-ch02'
import { F51, F53, F54, F55, I51_DEFAULT, I52_DEFAULT, cdCurve, choose, cost, demandCurve, gAlong, indifferencePieces, slideBudget, type Choice, type PrefParams, type PrefType } from './math-ch05'
import { sampleFn, type Pt } from './math-ch04'

const tall = (w: number) => Math.round(Math.min(420, Math.max(270, w * 0.62)))
const half = (w: number) => Math.round(Math.min(320, Math.max(230, w * 0.75)))
const small = (w: number) => Math.round(Math.min(300, Math.max(220, w * 0.85)))
const ax14x8 = { x: [0, 14] as [number, number], y: [0, 8] as [number, number], xTicks: (w: number) => thin(ticks(0, 14, 2), w, 300), yTicks: ticks(0, 8, 2) }
const hyper = (k: number): Pt[] => sampleFn((x) => k / x, 0.5, 14, 160)

/** Star marker (the optimum of i5-1): five-pointed, filled. */
function Star({ c, at, series = 'lib-c3', r = 9 }: { c: ChartCtx; at: Pt; series?: 'lib-c3' | 'lib-c2'; r?: number }) {
  const cx = c.sx(at[0])
  const cy = c.sy(at[1])
  const pts = Array.from({ length: 10 }, (_, i) => {
    const rad = i % 2 === 0 ? r : r * 0.42
    const ang = -Math.PI / 2 + (i * Math.PI) / 5
    return `${(cx + rad * Math.cos(ang)).toFixed(2)},${(cy + rad * Math.sin(ang)).toFixed(2)}`
  }).join(' ')
  return <polygon points={pts} style={{ fill: seriesColour(series), stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
}

/* ───────────────────────── f5-1 ───────────────────────── */

function F51Fig() {
  return (
    <Fig
      id="f5-1"
      number="5.1"
      title="The student's budget set with $96, $8 movies and $16 pizzas."
      note="The shaded triangle is every bundle the student can afford; its edge is the budget line. The intercepts are income divided by each price, and the line falls half a pizza for every extra movie because a movie costs half as much as a pizza."
    >
      <ChartPlot
        {...ax14x8}
        xLabel="Movies per month x"
        yLabel="Pizzas per month y"
        height={tall}
        label="Budget line 8x + 16y = 96 from 6 pizzas on the vertical axis to 12 movies on the horizontal axis, slope minus one half. The triangle under it with corners (0, 0), (12, 0) and (0, 6) is the budget set. A slope triangle from (4, 4) to (6, 4) to (6, 3) shows run 2 and rise minus 1. The bundle (8, 4) lies outside the set: it costs 128 dollars and is unaffordable."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 430)
          return (
            <g>
              <Area pts={[[0, 0], [12, 0], [0, 6]]} c={c} series="lib-c1" opacity={0.2} />
              <Trace pts={[[0, 6], [12, 0]]} c={c} series="lib-c1" width={2.75} />
              <Seg c={c} a={[4, 4]} b={[6, 4]} series="lib-c4" width={2} />
              <Seg c={c} a={[6, 4]} b={[6, 3]} series="lib-c4" width={2} />
              <Lbl c={c} at={[5, 4]} dy={-7} anchor="middle" series="lib-c4" bold size={11}>
                run 2
              </Lbl>
              <Lbl c={c} at={[6, 3.5]} dx={7} dy={4} series="lib-c4" bold size={11}>
                rise −1
              </Lbl>
              <ChartMarker c={c} at={[8, 4]} shape="ring" series="lib-c3" size={5} />
              <Lbl c={c} at={[8, 4]} dx={9} dy={-9} bold size={11}>
                {short ? '(8, 4): $128' : '(8, 4): costs $128, unaffordable'}
              </Lbl>
              <Lbl c={c} at={[12, 0]} dy={-9} anchor="middle" bold size={11}>
                {short ? '12' : 'I/pₓ = 12'}
              </Lbl>
              <Lbl c={c} at={[0, 6]} dx={9} dy={-6} bold size={11}>
                {short ? '6' : 'I/p_y = 6'}
              </Lbl>
              <Lbl c={c} at={[1.2, 1.3]} series="lib-c1" bold size={11}>
                {short ? 'budget set' : 'budget set (opportunity set)'}
              </Lbl>
              <Lbl c={c} at={[7, 3.5]} dx={-6} dy={16} anchor="end" series="lib-c1" bold size={11}>
                {short ? 'slope −1/2' : '8x + 16y = 96, slope −1/2'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Budget line 8x + 16y = 96 and the budget set (shaded)' },
          { series: 'lib-c4', text: 'Slope triangle: run 2, rise −1' },
          { series: 'lib-c3', text: 'Hollow dot: the unaffordable bundle (8, 4)' },
        ]}
      />
      <Reading items={[`Intercepts: I/p_x = 96/8 = 12 movies and I/p_y = 96/16 = 6 pizzas. The bundle (8, 4) costs 8·8 + 16·4 = ${cost(F51.px, F51.py, F51.outside)} dollars, above the 96 available.`]} />
    </Fig>
  )
}

/* ───────────────────────── f5-2 ───────────────────────── */

function F52Panel({ kind }: { kind: 'price' | 'income' }) {
  const p = kind === 'price'
  return (
    <ChartPlot
      {...ax14x8}
      xLabel="Movies x"
      yLabel="Pizzas y"
      height={half}
      label={
        p
          ? 'Left panel: the original budget line 8x + 16y = 96 (intercepts 12 and 6, slope minus one half, dashed) and the new line 8x + 24y = 96 (intercepts 12 and 4, slope minus one third). The line pivots about the movie intercept (12, 0); the triangle between the lines is the set of lost bundles.'
          : 'Right panel: the original budget line 8x + 16y = 96 (intercepts 12 and 6, dashed) and the new line 8x + 16y = 80 (intercepts 10 and 5), parallel with slope minus one half. The strip between the lines is the set of lost bundles.'
      }
    >
      {(c: ChartCtx) => (
        <g>
          <Area pts={p ? [[0, 4], [0, 6], [12, 0]] : [[0, 5], [0, 6], [12, 0], [10, 0]]} c={c} series="lib-c4" opacity={0.15} />
          <Trace pts={[[0, 6], [12, 0]]} c={c} series="lib-c4" width={2.25} dashed />
          <Trace pts={p ? [[0, 4], [12, 0]] : [[0, 5], [10, 0]]} c={c} series="lib-c1" width={2.75} />
          {p ? <ChartMarker c={c} at={[12, 0]} shape="ring" series="lib-ink" size={5} /> : null}
          <Lbl c={c} at={[0, 6]} dx={9} dy={-6} bold size={11}>
            6
          </Lbl>
          <Lbl c={c} at={[0, p ? 4 : 5]} dx={9} dy={p ? 14 : 16} bold size={11}>
            {p ? '4' : '5'}
          </Lbl>
          <Lbl c={c} at={[12, 0]} dx={p ? 0 : 6} dy={-10} anchor={p ? 'middle' : 'start'} bold size={11}>
            12
          </Lbl>
          {!p ? (
            <Lbl c={c} at={[10, 0]} dx={-6} dy={-10} anchor="end" bold size={11}>
              10
            </Lbl>
          ) : null}
          {p ? (
            <g>
              <Lbl c={c} at={[3, 4.5]} dx={8} dy={-8} series="lib-c4" bold size={11}>
                −1/2
              </Lbl>
              <Lbl c={c} at={[7, 1.67]} dx={4} dy={-9} series="lib-c1" bold size={11}>
                −1/3
              </Lbl>
              <Lbl c={c} at={[2.5, 3.5]} anchor="middle" dy={30} size={11}>
                lost
              </Lbl>
            </g>
          ) : (
            <g>
              <Lbl c={c} at={[7, 1.67]} dx={4} dy={-10} series="lib-c4" bold size={11}>
                −1/2
              </Lbl>
              <Lbl c={c} at={[3, 3.4]} dx={-4} dy={22} anchor="middle" size={11}>
                lost
              </Lbl>
            </g>
          )}
        </g>
      )}
    </ChartPlot>
  )
}

function F52Fig() {
  return (
    <Fig
      id="f5-2"
      number="5.2"
      title="A price rise rotates the budget line; an income fall shifts it in parallel."
      note="On the left the line pivots about the movie intercept, because only the pizza price changed; on the right it moves inward without changing slope, because prices are unchanged. Either way the opportunity set shrinks, so no consumer can be better off."
    >
      <PanelGrid>
        <Panel title="Pizza price $16 → $24 (or 50% pizza tax)" footer="New line 8x + 24y = 96: intercepts 12 and 4, slope −1/3.">
          <F52Panel kind="price" />
        </Panel>
        <Panel title="Income $96 → $80" footer="New line 8x + 16y = 80: intercepts 10 and 5, slope −1/2.">
          <F52Panel kind="income" />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c4', text: 'Original line 8x + 16y = 96 (dashed); shaded: bundles lost' },
          { series: 'lib-c1', text: 'New budget line' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f5-3 ───────────────────────── */

function F53Fig() {
  const B = F53.bundles
  return (
    <Fig
      id="f5-3"
      number="5.3"
      title="The best affordable bundle is where an indifference curve just touches the budget line."
      note="The budget line cuts the curve through A and B, so better affordable bundles exist between them. The curve through D only touches the line: it is the highest curve the student can reach. C and E also have the slope −1/2, but C leaves money unspent and E is unaffordable."
    >
      <ChartPlot
        {...ax14x8}
        xLabel="Movies x"
        yLabel="Pizzas y"
        height={(w) => Math.round(Math.min(440, Math.max(280, w * 0.7)))}
        label="Budget line 8x + 16y = 96 and three indifference curves of u = sqrt(xy): xy = 10 through A = (2, 5) and B = (10, 1), which the line cuts; xy = 18 through D = (6, 3), tangent to the line; and xy = 32 through E = (8, 4), which is unaffordable. C = (4.5, 2.2) lies inside the budget set and wastes money. A dashed ray y = x/2 marks where the slope of the indifference curve is minus one half."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 430)
          return (
            <g>
              <ClipBox c={c}>
                <Trace pts={[[0, 0], [14, 7]]} c={c} series="lib-c4" width={1.5} dashed />
                {F53.levels.map((k) => (
                  <Trace key={k} pts={hyper(k)} c={c} series="lib-c2" width={2.25} />
                ))}
                <Trace pts={[[0, 6], [12, 0]]} c={c} series="lib-c1" width={2.75} />
              </ClipBox>
              {F53.levels.map((k) => (
                <Lbl key={k} c={c} at={[14, k / 14]} dy={-8} anchor="end" series="lib-c2" bold size={11}>
                  {short ? `√${k}` : `u = √${k}`}
                </Lbl>
              ))}
              <Lbl c={c} at={[12.6, 6.3]} dy={-8} anchor="end" series="lib-c4" bold size={11}>
                {short ? '|MRS| = 1/2' : '|MRS| = 1/2 on this ray'}
              </Lbl>
              {(['A', 'B', 'C', 'D', 'E'] as const).map((n) => (
                <g key={n}>
                  <ChartMarker c={c} at={B[n]} shape={n === 'E' ? 'ring' : 'circle'} series={n === 'D' ? 'lib-c3' : 'lib-ink'} size={n === 'D' ? 6.5 : 4.5} />
                  <Lbl c={c} at={B[n]} dx={n === 'D' ? 10 : 8} dy={n === 'C' ? 16 : n === 'B' ? -9 : -9} bold size={11}>
                    {n}
                  </Lbl>
                </g>
              ))}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Budget line 8x + 16y = 96' },
          { series: 'lib-c2', text: 'Indifference curves xy = 10, 18, 32' },
          { series: 'lib-c3', text: 'D = (6, 3): the optimum' },
          { series: 'lib-c4', text: 'Dashed ray y = x/2' },
        ]}
      />
      <Reading items={['A = (2, 5) and B = (10, 1) lie on xy = 10; C = (4.5, 2.2) is inside the budget set; D = (6, 3) lies on xy = 18; E = (8, 4) (hollow) lies on xy = 32 and costs 128.']} />
    </Fig>
  )
}

/* ───────────────────────── i5-1 ───────────────────────── */

function I51Fig() {
  const [s, setS] = useState<{ px: number; py: number; I: number; a: number; x: number }>({ ...I51_DEFAULT })
  const [note, setNote] = useState(false)
  const r = slideBudget(s.px, s.py, s.I, s.a, s.x)
  const set = (patch: Partial<typeof s>) => {
    const next = { ...s, ...patch }
    const xMax = next.I / next.px
    if (patch.x === undefined && next.x > xMax + 1e-9) {
      next.x = xMax
      setNote(true)
    } else if (patch.x !== undefined) setNote(false)
    setS(next)
  }
  const reset = () => {
    setS({ ...I51_DEFAULT })
    setNote(false)
  }
  const xTop = (1.1 * s.I) / s.px
  const yTop = (1.1 * s.I) / s.py
  const gMax = Math.max(r.uStar, 1e-6)
  const xEnd = r.xMax
  const curveAt = (u0: number): Pt[] => (u0 > 0 ? sampleFn((t) => cdCurve(u0, s.a, t), Math.max(xTop * 0.004, 1e-4), xTop, 200) : [])
  const direction = r.direction === 'more' ? 'buy more movies' : r.direction === 'fewer' ? 'buy fewer movies' : 'optimal: MRS = price ratio'
  const mrsText = r.R === null ? '|MRS|: unbounded (no movies yet) — buy more movies' : r.y <= 1e-9 ? '|MRS| = 0 — buy fewer movies' : `|MRS| = ${fixed(r.R, 3)}`
  return (
    <Fig
      id="i5-1"
      number="5.4"
      kind="Interactive"
      title="Slide along the budget line and watch willingness to pay meet the price ratio."
      note="The upper panel shows the budget line and the indifference curve through the bundle you chose; the lower panel shows utility along the budget line. Utility peaks exactly where the willingness to pay for a movie equals its price in pizzas. Prices, income and tastes stay fixed while you slide."
    >
      <ControlGrid>
        <StrictSliderField name="Movie price" label="Movie price p_x ($)" value={s.px} min={1} max={30} step={1} unit="$" onChange={(v) => set({ px: v })} format={(v) => String(v)} />
        <StrictSliderField name="Pizza price" label="Pizza price p_y ($)" value={s.py} min={1} max={30} step={1} unit="$" onChange={(v) => set({ py: v })} format={(v) => String(v)} />
        <StrictSliderField name="Income" label="Income I ($)" value={s.I} min={10} max={200} step={1} unit="$" onChange={(v) => set({ I: v })} format={(v) => String(v)} />
        <StrictSliderField name="Taste parameter a" label="Taste parameter a" value={s.a} min={0.05} max={0.95} step={0.05} onChange={(v) => set({ a: v })} format={(v) => v.toFixed(2)} />
        <StrictSliderField name="Movies x" label="Current movies x" value={Math.min(r.x, r.xMax)} min={0} max={r.xMax} step={0.1} onChange={(v) => set({ x: v })} format={(v) => v.toFixed(1)} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <ResetButton onClick={reset} />
        {note ? (
          <p role="status" className="text-sm text-ink-muted">
            bundle moved onto the new budget line
          </p>
        ) : null}
      </div>
      <div className="mt-5">
        <ChartPlot
          x={[0, xTop]}
          y={[0, yTop]}
          xTicks={(w) => thin(niceTicks(0, xTop, 6), w, 340)}
          yTicks={niceTicks(0, yTop, 5)}
          xLabel="Movies x"
          yLabel="Pizzas y"
          height={tall}
          label={`Bundle plane: budget line from ${fixed(s.I / s.py, 2)} pizzas to ${fixed(r.xMax, 2)} movies, the indifference curve through the current bundle (${fixed(r.x, 2)}, ${fixed(r.y, 2)}) and the optimal curve through the optimum (${fixed(r.xStar, 2)}, ${fixed(r.yStar, 2)}). The willingness to pay is ${r.R === null ? 'unbounded' : fixed(r.R, 3)} against a price ratio of ${fixed(r.ratio, 3)}: ${direction}.`}
        >
          {(c: ChartCtx) => (
            <g>
              <ClipBox c={c}>
                <Trace pts={curveAt(r.uStar)} c={c} series="lib-c2" width={2.5} />
                {r.u > 0 ? <Trace pts={curveAt(r.u)} c={c} series="lib-c2" width={2} dashed /> : null}
              </ClipBox>
              <Trace pts={[[0, s.I / s.py], [r.xMax, 0]]} c={c} series="lib-c1" width={2.75} />
              <Star c={c} at={[r.xStar, r.yStar]} />
              <Lbl c={c} at={[r.xStar, r.yStar]} dx={11} dy={-10} bold size={11}>
                optimum
              </Lbl>
              <ChartMarker c={c} at={[r.x, r.y]} series="lib-c3" size={6} />
              <Lbl c={c} at={[r.x, r.y]} dx={-9} dy={-10} anchor="end" bold size={11}>
                you
              </Lbl>
            </g>
          )}
        </ChartPlot>
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[0, xEnd]}
          y={[0, gMax * 1.15]}
          xTicks={(w) => thin(niceTicks(0, xEnd, 6), w, 340)}
          yTicks={niceTicks(0, gMax * 1.15, 4)}
          xLabel="Movies x along the budget line"
          yLabel="Utility g(x)"
          height={half}
          label={`Utility along the budget line, g(x) = u(x, y(x)). It rises to a maximum of ${fixed(r.uStar, 3)} at x = ${fixed(r.xStar, 2)} and falls after that. The current bundle has x = ${fixed(r.x, 2)} and utility ${fixed(r.u, 3)}.`}
        >
          {(c: ChartCtx) => (
            <g>
              <Trace pts={sampleFn((t) => gAlong(s.px, s.py, s.I, s.a, t), 0, xEnd, 200)} c={c} series="lib-c1" width={2.75} />
              <VRule c={c} x={r.xStar} y0={0} y1={r.uStar} series="muted" dashed />
              <VRule c={c} x={r.x} y0={0} y1={r.u} series="lib-c3" dashed />
              <ChartMarker c={c} at={[r.xStar, r.uStar]} shape="diamond" series="lib-ink" size={4.5} />
              <ChartMarker c={c} at={[r.x, r.u]} series="lib-c3" size={5.5} />
              <Lbl c={c} at={[r.xStar, r.uStar]} dx={10} dy={-8} bold size={11}>
                x* = {fixed(r.xStar, 2)}
              </Lbl>
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Budget line; utility along it g(x)' },
          { series: 'lib-c2', text: 'Indifference curve through the optimum (solid) and through your bundle (dashed)' },
          { series: 'lib-c3', text: 'Your bundle (dot) and the optimum (star)' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Bundle (x, y)" value={`(${fixed(r.x, 2)}, ${fixed(r.y, 2)})`} />
        <Stat label="Willingness to pay |MRS|" value={r.R === null ? 'unbounded' : fixed(r.R, 3)} emphasis />
        <Stat label="Price ratio p_x/p_y" value={fixed(r.ratio, 3)} />
        <Stat label="Utility u" value={fixed(r.u, 3)} />
        <Stat label="Optimum (x*, y*)" value={`(${fixed(r.xStar, 3)}, ${fixed(r.yStar, 3)})`} />
        <Stat label="Optimal utility u*" value={fixed(r.uStar, 3)} />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink">
        <p>{mrsText}</p>
        <p className="font-medium">{direction}</p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f5-4 ───────────────────────── */

function F54Fig() {
  const shades = [0.45, 0.7, 1]
  return (
    <Fig
      id="f5-4"
      number="5.5"
      title="Each point of the demand curve for movies is a tangency."
      note="Upper panel: as the movie price rises from $8 to $16 the budget line pivots about the pizza intercept and the tangency moves left along y = 3. Lower panel: each optimal number of movies plotted against its price traces the demand curve x = 48/p_x. Income, the pizza price and preferences stay fixed."
    >
      <StackedPlot
        x={[0, 14]}
        xTicks={(w) => thin(ticks(0, 14, 2), w, 300)}
        xLabel="Movies x"
        panels={[
          { y: [0, 8], yTicks: ticks(0, 8, 2), yLabel: 'Pizzas y' },
          { y: [0, 20], yTicks: ticks(0, 20, 5), yLabel: 'Price p_x ($)' },
        ]}
        heights={(w) => [Math.round(Math.min(260, Math.max(190, w * 0.42))), Math.round(Math.min(230, Math.max(170, w * 0.36)))]}
        label="Two aligned panels. Upper: budget lines for movie prices 8, 12 and 16 dollars with income 96 and pizza price 16, all with pizza intercept 6 and movie intercepts 12, 8 and 6. Tangent indifference curves xy = 18, 12 and 9 touch them at (6, 3), (4, 3) and (3, 3) along the dashed line y = 3. Lower: the demand curve p = 48/x with points (6, 8), (4, 12) and (3, 16), joined by dotted guides to the tangencies above."
      >
        {([top, bot]) => {
          const short = narrow(top, 430)
          return (
            <g>
              <ClipBox c={top}>
                <HRule c={top} y={3} series="muted" width={1.25} />
                {F54.prices.map((p) => (
                  <Trace key={p} pts={hyperK(F54.level(p))} c={top} series="lib-c2" width={2} />
                ))}
                {F54.prices.map((p, i) => (
                  <Trace key={p} pts={[[0, 6], [96 / p, 0]]} c={top} series="lib-c1" width={2.5} opacity={shades[i]} />
                ))}
              </ClipBox>
              {F54.prices.map((p) => {
                const [x] = F54.optimum(p)
                return (
                  <g key={p}>
                    <Link a={[x, 3]} ca={top} b={[x, p]} cb={bot} series="lib-c4" dashed={false} dotted width={1.75} />
                    <ChartMarker c={top} at={[x, 3]} series="lib-c3" size={4.5} />
                    <Lbl c={top} at={[96 / p, 0]} dy={-9} anchor="middle" series="lib-c1" bold size={11}>
                      {short ? `$${p}` : `p_x = $${p}`}
                    </Lbl>
                    <Lbl c={top} at={[x, 3]} dx={7} dy={-9} bold size={11}>
                      {`(${x}, 3)`}
                    </Lbl>
                  </g>
                )
              })}
              <ClipBox c={bot}>
                <Trace pts={sampleFn((x) => 48 / x, 2.4, 14, 120)} c={bot} series="lib-c1" width={2.75} />
              </ClipBox>
              {F54.prices.map((p) => (
                <g key={p}>
                  <ChartMarker c={bot} at={[48 / p, p]} series="lib-c3" size={4.5} />
                  <Lbl c={bot} at={[48 / p, p]} dx={8} dy={-8} bold size={11}>
                    {short ? `${48 / p}, $${p}` : `(${48 / p}, $${p})`}
                  </Lbl>
                </g>
              ))}
            </g>
          )
        }}
      </StackedPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Budget lines for p_x = 8, 12, 16 (darker = higher price); demand curve' },
          { series: 'lib-c2', text: 'Tangent indifference curves xy = 18, 12, 9' },
          { series: 'lib-c3', text: 'Optima and the matching demand points' },
        ]}
      />
    </Fig>
  )
}

const hyperK = (k: number): Pt[] => sampleFn((x) => k / x, 0.5, 14, 140)

/* ───────────────────────── f5-5 ───────────────────────── */

function F55Cell({ kind }: { kind: 'subs' | 'comp' | 'ql' }) {
  if (kind === 'subs') {
    return (
      <ChartPlot {...ax14x8} xTicks={(w) => thin(ticks(0, 14, 2), w, 300)} xLabel="x" yLabel="y" height={small} label="Perfect substitutes u = x + 3y with budget line 8x + 16y = 96. The indifference lines x + 3y = 12, 18 and 24 are flatter than the budget line. The optimum is the corner (0, 6) on the line x + 3y = 18: only pizza is bought.">
        {(c: ChartCtx) => (
          <g>
            <ClipBox c={c}>
              {F55.subs.levels.map((k) => (
                <Trace key={k} pts={[[0, k / 3], [k, 0]]} c={c} series="lib-c2" width={2.25} />
              ))}
              <Trace pts={[[0, 6], [12, 0]]} c={c} series="lib-c1" width={2.75} />
            </ClipBox>
            <ChartMarker c={c} at={F55.subs.opt} series="lib-c3" size={5.5} />
            <Lbl c={c} at={F55.subs.opt} dx={10} dy={-8} bold size={11}>
              (0, 6)
            </Lbl>
          </g>
        )}
      </ChartPlot>
    )
  }
  if (kind === 'comp') {
    return (
      <ChartPlot x={[0, 16]} y={[0, 75]} xTicks={(w) => thin(ticks(0, 16, 4), w, 300)} yTicks={ticks(0, 75, 25)} xLabel="x" yLabel="y" height={small} label="Perfect complements u = min(x, y/2) with budget line 0.5x + 0.1y = 7, intercepts 14 and 70. L-shaped indifference curves have corners (7, 14), (10, 20) and (13, 26) on the dashed ray y = 2x. The optimum is the corner (10, 20) of the middle L, where the budget line passes through the kink.">
        {(c: ChartCtx) => (
          <g>
            <ClipBox c={c}>
              <Trace pts={[[0, 0], [16, 32]]} c={c} series="lib-c4" width={1.5} dashed />
              {F55.comp.corners.map(([cx, cy]) => (
                <Trace key={cx} pts={[[cx, 75], [cx, cy], [16, cy]]} c={c} series="lib-c2" width={2.25} />
              ))}
              <Trace pts={[[0, 70], [14, 0]]} c={c} series="lib-c1" width={2.75} />
            </ClipBox>
            <ChartMarker c={c} at={F55.comp.opt} series="lib-c3" size={5.5} />
            <Lbl c={c} at={F55.comp.opt} dx={10} dy={-9} bold size={11}>
              (10, 20)
            </Lbl>
          </g>
        )}
      </ChartPlot>
    )
  }
  return (
    <ChartPlot x={[0, 1.6]} y={[-0.3, 0.6]} xTicks={(w) => thin(ticks(0, 1.6, 0.4), w, 300)} yTicks={[-0.3, 0, 0.3, 0.6]} xLabel="x" yLabel="y" height={small} label="Quasi-linear u = sqrt(x) + y with p_x = 0.5, p_y = 1 and income 0.3: budget line 0.5x + y = 0.3 with intercepts 0.6 and 0.3. The region y below 0 is shaded grey as not allowed. The indifference curve through the corner (0.6, 0) is y = sqrt(0.6) − sqrt(x). The tangency candidate (1, −0.2) lies below the horizontal axis and is marked hollow; the optimum is the corner (0.6, 0).">
      {(c: ChartCtx) => (
        <g>
          <Area pts={[[0, -0.3], [1.6, -0.3], [1.6, 0], [0, 0]]} c={c} series="muted" opacity={0.2} />
          <HRule c={c} y={0} series="muted" dashed={false} width={1.25} />
          <ClipBox c={c}>
            <Trace pts={sampleFn((x) => F55.ql.level - Math.sqrt(x), 0, 1.6, 120)} c={c} series="lib-c2" width={2.25} />
            <Trace pts={[[0.6, 0], [1.2, -0.3]]} c={c} series="lib-c4" width={1.75} dashed />
            <Trace pts={[[0, 0.3], [0.6, 0]]} c={c} series="lib-c1" width={2.75} />
          </ClipBox>
          <Lbl c={c} at={[0.05, -0.15]} dx={4} size={11} bold>
            not allowed
          </Lbl>
          <ChartMarker c={c} at={F55.ql.candidate} shape="ring" series="lib-c3" size={5} />
          <Lbl c={c} at={F55.ql.candidate} dx={-8} dy={-9} anchor="end" bold size={11}>
            tangency, y &lt; 0
          </Lbl>
          <ChartMarker c={c} at={F55.ql.opt} series="lib-c3" size={5.5} />
          <Lbl c={c} at={F55.ql.opt} dx={8} dy={-9} bold size={11}>
            (0.6, 0)
          </Lbl>
        </g>
      )}
    </ChartPlot>
  )
}

function F55Fig() {
  return (
    <Fig
      id="f5-5"
      number="5.6"
      title="Three ways the optimum can fail to be an interior tangency."
      note="In (a) the indifference lines are flatter than the budget line, so the consumer buys only pizza. In (b) the optimum is at the corner of an L, where no slope exists. In (c) the point of tangency lies below the horizontal axis, so the best allowed bundle is the corner with no y."
    >
      <PanelGrid cols={3}>
        <Panel title="(a) perfect substitutes: corner" footer="u = x + 3y; budget 8x + 16y = 96">
          <F55Cell kind="subs" />
        </Panel>
        <Panel title="(b) perfect complements: kink" footer="u = min(x, y/2); budget 0.5x + 0.1y = 7">
          <F55Cell kind="comp" />
        </Panel>
        <Panel title="(c) quasi-linear, low income: corner" footer="u = √x + y; p_x = 0.5, p_y = 1, income 0.3">
          <F55Cell kind="ql" />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Budget line' },
          { series: 'lib-c2', text: 'Indifference curves' },
          { series: 'lib-c3', text: 'Optimum (filled); hollow: tangency candidate outside the allowed region' },
          { series: 'lib-c4', text: 'Ray y = 2x in (b); extension of the budget line below the axis in (c), dashed' },
        ]}
      />
      <Reading items={['(a) levels x + 3y = 12, 18, 24; optimum (0, 6). (b) corners (7, 14), (10, 20), (13, 26) on the ray y = 2x; optimum (10, 20). (c) corner (0.6, 0); the tangency candidate (1, −0.2) has y < 0, so it is not allowed.']} />
    </Fig>
  )
}

/* ───────────────────────── i5-2 ───────────────────────── */

const TYPE_LABEL: Record<PrefType, string> = { cd: 'Cobb–Douglas', comp: 'Perfect complements', subs: 'Perfect substitutes', ql: 'Quasi-linear' }

function I52Fig() {
  const [type, setType] = useState<PrefType>(I52_DEFAULT.type)
  const [px, setPx] = useState<number>(I52_DEFAULT.px)
  const [py, setPy] = useState<number>(I52_DEFAULT.py)
  const [I, setI] = useState<number>(I52_DEFAULT.I)
  const [p, setP] = useState<PrefParams>({ ...I52_DEFAULT.params })
  const reset = () => {
    setType(I52_DEFAULT.type)
    setPx(I52_DEFAULT.px)
    setPy(I52_DEFAULT.py)
    setI(I52_DEFAULT.I)
    setP({ ...I52_DEFAULT.params })
  }
  const upd = (patch: Partial<PrefParams>) => setP((q) => ({ ...q, ...patch }))
  const ch: Choice = choose(type, p, px, py, I)
  const xTop = (1.1 * I) / px
  const yTop = (1.1 * I) / py
  const dem = demandCurve(type, p, py, I)
  const qMax = Math.max(1, ...dem.pieces.flat().map((pt) => pt[0]), ch.x ?? 0) * 1.1
  const pieces = indifferencePieces(type, p, ch, xTop, yTop)
  const tie = ch.status === 'tie'
  const spend = ch.x === null ? null : px * ch.x
  const statusText = tie ? 'tie: every bundle on the budget line is optimal' : ch.status
  return (
    <Fig
      id="i5-2"
      number="5.7"
      kind="Interactive"
      title="Choose a type of preferences and watch the optimal bundle and the demand curve for movies."
      note="The upper panel shows the budget line and the best bundle for the chosen preferences; the lower panel shows how many movies the consumer buys at every movie price, with the pizza price and income held fixed. Compare how the shape of the demand curve changes with the type of preferences."
      evidence={['FORMAL MODEL']}
    >
      <div className="flex flex-col gap-2">
        <span className="label-mono text-ink-muted">Preference type</span>
        <Toggle label="Preference type" value={type} onChange={(v) => setType(v as PrefType)} options={(Object.keys(TYPE_LABEL) as PrefType[]).map((k) => ({ value: k, label: TYPE_LABEL[k] }))} />
      </div>
      <div className="mt-5">
        <ControlGrid>
          {type === 'cd' ? <StrictSliderField name="Taste parameter a" label="Taste parameter a" value={p.a} min={0.05} max={0.95} step={0.05} onChange={(v) => upd({ a: v })} format={(v) => v.toFixed(2)} /> : null}
          {type === 'subs' ? (
            <>
              <StrictSliderField name="Alpha" label="Weight on movies α" value={p.subsAlpha} min={0.5} max={5} step={0.5} onChange={(v) => upd({ subsAlpha: v })} format={(v) => v.toFixed(1)} />
              <StrictSliderField name="Beta" label="Weight on pizzas β" value={p.subsBeta} min={0.5} max={5} step={0.5} onChange={(v) => upd({ subsBeta: v })} format={(v) => v.toFixed(1)} />
            </>
          ) : null}
          {type === 'comp' ? (
            <>
              <StrictSliderField name="Alpha" label="Movies per bundle α" value={p.compAlpha} min={0.5} max={5} step={0.5} onChange={(v) => upd({ compAlpha: v })} format={(v) => v.toFixed(1)} />
              <StrictSliderField name="Beta" label="Pizzas per bundle β" value={p.compBeta} min={0.5} max={5} step={0.5} onChange={(v) => upd({ compBeta: v })} format={(v) => v.toFixed(1)} />
            </>
          ) : null}
          {type === 'ql' ? <StrictSliderField name="Weight c" label="Weight on movies c" value={p.c} min={1} max={40} step={1} onChange={(v) => upd({ c: v })} format={(v) => String(v)} /> : null}
          <StrictSliderField name="Movie price" label="Movie price p_x ($)" value={px} min={1} max={30} step={0.5} unit="$" onChange={setPx} format={(v) => v.toFixed(1)} />
          <StrictSliderField name="Pizza price" label="Pizza price p_y ($)" value={py} min={1} max={30} step={0.5} unit="$" onChange={setPy} format={(v) => v.toFixed(1)} />
          <StrictSliderField name="Income" label="Income I ($)" value={I} min={10} max={200} step={1} unit="$" onChange={setI} format={(v) => String(v)} />
        </ControlGrid>
      </div>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <ChartPlot
          x={[0, xTop]}
          y={[0, yTop]}
          xTicks={(w) => thin(niceTicks(0, xTop, 6), w, 340)}
          yTicks={niceTicks(0, yTop, 5)}
          xLabel="Movies x"
          yLabel="Pizzas y"
          height={tall}
          label={`${TYPE_LABEL[type]} preferences: budget line from ${fixed(I / py, 2)} pizzas to ${fixed(I / px, 2)} movies. ${tie ? 'Every bundle on the budget line is optimal.' : `The optimum is (${fixed(ch.x ?? 0, 2)}, ${fixed(ch.y ?? 0, 2)}), a ${ch.status} solution.`}`}
        >
          {(c: ChartCtx) => (
            <g>
              <ClipBox c={c}>
                {pieces.map((pts, i) => (
                  <Trace key={i} pts={pts} c={c} series="lib-c2" width={2.5} />
                ))}
              </ClipBox>
              <Trace pts={[[0, I / py], [I / px, 0]]} c={c} series={tie ? 'lib-c3' : 'lib-c1'} width={tie ? 5 : 2.75} />
              {!tie && ch.x !== null && ch.y !== null ? (
                <g>
                  <ChartMarker c={c} at={[ch.x, ch.y]} series="lib-c3" size={6} />
                  <Lbl c={c} at={[ch.x, ch.y]} dx={ch.x > xTop * 0.7 ? -10 : 10} dy={-10} anchor={ch.x > xTop * 0.7 ? 'end' : 'start'} bold size={11}>
                    optimum
                  </Lbl>
                </g>
              ) : (
                <Lbl c={c} at={[I / (2 * px), I / (2 * py)]} dx={10} dy={-10} bold size={11}>
                  every point optimal
                </Lbl>
              )}
            </g>
          )}
        </ChartPlot>
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[1, 30]}
          y={[0, qMax]}
          xTicks={(w) => thin([1, 5, 10, 15, 20, 25, 30], w, 340)}
          yTicks={niceTicks(0, qMax, 4)}
          xLabel="Movie price p_x ($)"
          yLabel="Movies demanded x"
          height={half}
          label={`Demand for movies as a function of the movie price from 1 to 30 dollars for ${TYPE_LABEL[type]} preferences, with pizza price ${fixed(py, 1)} and income ${fixed(I, 0)} fixed.${dem.jump ? ` Demand jumps from ${fixed(dem.jump.from, 2)} to 0 at a price of ${fixed(dem.jump.price, 2)}.` : ''} The current price ${fixed(px, 1)} is marked.`}
        >
          {(c: ChartCtx) => (
            <g>
              <ClipBox c={c}>
                {dem.pieces.map((pts, i) => (
                  <Trace key={i} pts={pts.map(([q, pr]) => [pr, q] as Pt)} c={c} series="lib-c1" width={2.75} />
                ))}
                {dem.jump ? <Seg c={c} a={[dem.jump.price, dem.jump.from]} b={[dem.jump.price, 0]} series="lib-c1" width={1.75} dashed /> : null}
              </ClipBox>
              {ch.x !== null ? (
                <g>
                  <VRule c={c} x={px} y0={0} y1={ch.x} series="lib-c3" dashed />
                  <ChartMarker c={c} at={[px, ch.x]} series="lib-c3" size={5.5} />
                </g>
              ) : (
                <VRule c={c} x={px} series="lib-c3" dashed />
              )}
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Budget line; demand curve for movies' },
          { series: 'lib-c2', text: 'Indifference curve through the optimum' },
          { series: 'lib-c3', text: 'Optimum and the current price' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Optimal bundle (x*, y*)" value={ch.x === null || ch.y === null ? 'no single optimum' : `(${fixed(ch.x, 2)}, ${fixed(ch.y, 2)})`} emphasis />
        <Stat label="Status" value={statusText} />
        <Stat label="Spending on movies p_x·x*" value={spend === null ? '—' : fixed(spend, 2)} />
        {type === 'subs' && ch.bangs ? <Stat label="Bang for the buck α/p_x" value={fixed(ch.bangs[0], 4)} /> : null}
        {type === 'subs' && ch.bangs ? <Stat label="Bang for the buck β/p_y" value={fixed(ch.bangs[1], 4)} /> : null}
        {type === 'ql' && ch.threshold !== undefined ? <Stat label="Threshold income p_x·x₀" value={fixed(ch.threshold, 2)} sub={`x₀ = ${fixed(ch.x0 ?? 0, 2)}`} /> : null}
      </StatGrid>
      <p aria-live="polite" className="mt-3 text-sm text-ink-muted">
        {tie ? 'tie: every bundle on the budget line is optimal; no single optimum is drawn.' : `The status is ${ch.status}.`}
        {type === 'ql' && ch.status === 'corner' ? ' Income is below the threshold, so the consumer spends everything on movies.' : ''}
      </p>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch05Visual({ id }: { id: string }) {
  switch (id) {
    case 'f5-1':
      return <F51Fig />
    case 'f5-2':
      return <F52Fig />
    case 'f5-3':
      return <F53Fig />
    case 'i5-1':
      return <I51Fig />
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
