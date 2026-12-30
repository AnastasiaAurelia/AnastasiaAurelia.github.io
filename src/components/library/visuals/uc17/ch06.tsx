import { useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { Area, Arr, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, Panel, PanelGrid, Reading, Seg, Trace, VRule, narrow, thin, ticks } from './shared'
import { StackedPlot, Link } from './stack'
import { fixed } from './math-ch02'
import { sampleFn } from './math-ch04'
import { F61, F62, F63, F65_POINTS, F66_PRICES, I61_DEFAULT, I62_DEFAULT, cdY, engel63, price62, price63, qA, qB, qMarket, quasiCurveO, rice, riceEngel, slutsky, stampChoice, stampLine, type Pt } from './math-ch06'

const sq = (w: number) => Math.round(Math.min(420, Math.max(270, w * 0.8)))
const half = (w: number) => Math.round(Math.min(330, Math.max(240, w * 0.8)))
const sg = (v: number, d: number) => fixed(v, d, true)

/* ───────────────────────── food stamps (f6-1, i6-1) ───────────────────────── */

function StampPlot({ G, M, k, max, step, withPeople }: { G: number; M: number; k: number; max: number; step: number; withPeople?: boolean }) {
  const r = stampChoice(G, M, k)
  const fmin = Math.max(20, max * 0.01)
  const curve = (u: number): Pt[] => sampleFn((f) => quasiCurveO(u, k, f), withPeople ? 150 : fmin, max, 160)
  const tk = (w: number) => thin(ticks(0, max, step), w, withPeople ? 400 : 440)
  return (
    <ChartPlot
      x={[0, max]}
      y={[0, max]}
      xTicks={tk}
      yTicks={ticks(0, max, step)}
      xLabel="Food f ($)"
      yLabel="Other goods o ($)"
      height={sq}
      label={`Budget lines for food and other goods, in dollars. Original line f + o = ${M} (grey). Cash grant line f + o = ${M + G} (dashed). Food-stamp line: o = ${M} up to f = ${G}, then f + o = ${M + G}, with a kink at (${G}, ${M}). The wedge with corners (0, ${M}), (0, ${M + G}) and (${G}, ${M}) is the set of bundles lost with stamps. Cash choice (${fixed(r.cash[0], 2)}, ${fixed(r.cash[1], 2)}); stamp choice (${fixed(r.stamps[0], 2)}, ${fixed(r.stamps[1], 2)}); utilities ${fixed(r.uCash, 2)} and ${fixed(r.uStamps, 2)}.${withPeople ? ' Person y chooses 900 or 1200 dollars of food, above the stamp value, and is unaffected.' : ''}`}
    >
      {(c: ChartCtx) => {
        const short = narrow(c, 440)
        const stampPts = stampLine(G, M, M + G)
        return (
          <g>
            <Area pts={[[0, M], [0, M + G], [G, M]]} c={c} series="lib-c4" opacity={0.25} />
            <ClipBox c={c}>
              <Trace pts={[[0, M], [M, 0]]} c={c} series="muted" width={1.5} />
              <Trace pts={[[0, M + G], [M + G, 0]]} c={c} series="lib-c2" width={2} dashed />
              {G > 0 ? <Trace pts={curve(r.uCash)} c={c} series="lib-c2" width={1.75} /> : null}
              {r.binds ? <Trace pts={curve(r.uStamps)} c={c} series="lib-c1" width={1.75} /> : null}
              <Trace pts={stampPts} c={c} series="lib-c1" width={2.75} />
            </ClipBox>
            {G > 0 ? <VRule c={c} x={G} y0={0} y1={M} series="muted" dotted /> : null}
            {G > 0 ? (
              <Lbl c={c} at={[G, 0]} dx={5} dy={-8} size={11}>
                {short ? 'stamps' : 'stamp value'}
              </Lbl>
            ) : null}
            <ChartMarker c={c} at={r.cash} series="lib-c2" size={5} />
            <Lbl c={c} at={r.cash} dx={-9} dy={-9} anchor="end" bold size={11}>
              {withPeople ? 'x2' : 'cash'}
            </Lbl>
            {r.binds ? (
              <g>
                <ChartMarker c={c} at={r.stamps} series="lib-c1" size={5} />
                <Lbl c={c} at={r.stamps} dx={10} dy={-9} bold size={11}>
                  {withPeople ? 'x3' : 'stamps'}
                </Lbl>
              </g>
            ) : null}
            {withPeople ? (
              <g>
                <ChartMarker c={c} at={F61.x1} series="lib-ink" size={4.5} />
                <Lbl c={c} at={F61.x1} dx={-9} dy={16} anchor="end" bold size={11}>
                  x1
                </Lbl>
                <ChartMarker c={c} at={F61.y1} shape="ring" series="lib-c3" size={4.5} />
                <ChartMarker c={c} at={F61.y2} shape="ring" series="lib-c3" size={4.5} />
                <Lbl c={c} at={F61.y1} dx={9} dy={-9} bold size={11}>
                  {short ? 'y1' : 'y1'}
                </Lbl>
                <Lbl c={c} at={F61.y2} dx={9} dy={-9} bold size={11}>
                  y2
                </Lbl>
                {short ? null : (
                  <Lbl c={c} at={F61.y1} dx={-10} dy={4} anchor="end" series="lib-c3" bold size={11}>
                    y: cash or stamps, same choice
                  </Lbl>
                )}
                <Lbl c={c} at={[1400, quasiCurveO(r.uCash, 400, 1400)]} dy={-9} anchor="end" series="lib-c2" bold size={11}>
                  {short ? '3496.59' : 'u = 3496.59'}
                </Lbl>
                <Lbl c={c} at={[1100, quasiCurveO(r.uStamps, 400, 1100)]} dy={20} anchor="end" series="lib-c1" bold size={11}>
                  {short ? '3485.84' : 'u = 3485.84'}
                </Lbl>
              </g>
            ) : null}
          </g>
        )
      }}
    </ChartPlot>
  )
}

function F61Fig() {
  return (
    <Fig
      id="f6-1"
      number="6.1"
      title="Cash versus food stamps: the stamp budget line is the cash budget line with a corner cut off."
      note="Axes are dollars of food and dollars of all other goods. The dashed line is the budget with a $500 cash grant; the kinked solid line is the budget with $500 of food stamps. Person x wants only $400 of food, so stamps push x from x2 to x3 and onto a lower indifference curve; person y already spends more than $500 on food and loses nothing."
    >
      <StampPlot G={500} M={1000} k={400} max={1600} step={200} withPeople />
      <Key
        items={[
          { series: 'lib-c2', text: 'Cash budget line f + o = 1500 (dashed); x2’s curve, utility 3496.59' },
          { series: 'lib-c1', text: 'Food-stamp budget line (kink at (500, 1000)); x3’s curve, utility 3485.84' },
          { series: 'lib-c4', text: 'Shaded wedge: bundles lost with stamps' },
          { series: 'lib-c3', text: 'Person y (hollow dots): (900, 100) and (1200, 300)' },
        ]}
      />
      <Reading
        items={[
          'Original line f + o = 1000 (grey). Person x: x1 = (400, 600) on the original line; x2 = (400, 1100) with cash; x3 = (500, 1000) with stamps.',
          'The two curves of x are o = 3496.59 − 400 ln f and o = 3485.84 − 400 ln f; they are only about 11 dollars apart in o, so they nearly coincide at this scale.',
          'The dotted vertical guide at f = 500 is the stamp value. Person y chooses y1 or y2 on the part of the line with f ≥ 500, so cash and stamps give the same choice.',
        ]}
      />
    </Fig>
  )
}

function I61Fig() {
  const [s, setS] = useState<{ G: number; M: number; k: number }>({ ...I61_DEFAULT })
  const r = stampChoice(s.G, s.M, s.k)
  const max = 2500
  const noBind = !r.binds
  return (
    <Fig
      id="i6-1"
      number="6.2"
      kind="Interactive"
      title="Change the grant and the household's taste for food, and see when food stamps bind."
      note="Both budget sets have the same total size; stamps add the extra condition that spending on other goods cannot exceed your own money. Slide k below G to see the constraint begin to bind."
    >
      <ControlGrid>
        <StrictSliderField name="Grant G" label="Grant G ($)" value={s.G} min={0} max={1000} step={50} unit="$" onChange={(v) => setS({ ...s, G: v })} format={(v) => String(v)} />
        <StrictSliderField name="Own income M" label="Own income M ($)" value={s.M} min={500} max={2000} step={50} unit="$" onChange={(v) => setS({ ...s, M: v })} format={(v) => String(v)} />
        <StrictSliderField name="Taste parameter k" label="Taste parameter k: desired food ($)" value={s.k} min={50} max={1500} step={50} unit="$" onChange={(v) => setS({ ...s, k: v })} format={(v) => String(v)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={() => setS({ ...I61_DEFAULT })} />
      </div>
      <div className="mt-5">
        <StampPlot G={s.G} M={s.M} k={s.k} max={max} step={500} />
      </div>
      <Key
        items={[
          { series: 'lib-c2', text: 'Cash budget line f + o = M + G (dashed) and the cash choice' },
          { series: 'lib-c1', text: 'Food-stamp budget line and the stamp choice' },
          { series: 'lib-c4', text: 'Shaded wedge: bundles lost with stamps' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Cash bundle (f_c, o_c)" value={`(${fixed(r.cash[0], 2)}, ${fixed(r.cash[1], 2)})`} />
        <Stat label="Stamp bundle (f_s, o_s)" value={`(${fixed(r.stamps[0], 2)}, ${fixed(r.stamps[1], 2)})`} />
        <Stat label="Stamps bind?" value={r.binds ? 'Yes' : 'No'} emphasis />
        <Stat label="Utility with cash u_c" value={fixed(r.uCash, 2)} />
        <Stat label="Utility with stamps u_s" value={fixed(r.uStamps, 2)} />
        <Stat label="Loss u_c − u_s" value={fixed(r.loss, 2)} />
        <Stat label="Equivalent cash grant" value={r.equivalent === null ? 'not defined here' : fixed(r.equivalent, 2)} sub="G minus the loss" />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {noBind ? <p>Stamps do not bind: cash and stamps give the same bundle</p> : null}
        {s.G === 0 ? <p>G = 0: both budget lines coincide and the loss is 0.00</p> : null}
        {r.cornerCash ? <p>household would like more food than it can afford</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f6-2 ───────────────────────── */

function F62Fig() {
  const lines: { p: number; series: 'lib-c3' | 'lib-c4' | 'muted' }[] = [{ p: 6, series: 'lib-c3' }, { p: 8, series: 'lib-c4' }, { p: 12, series: 'muted' }]
  const pts = (['C', 'A', 'B'] as const).map((n) => ({ n, b: F62.bundles[n], p: 48 / F62.bundles[n][0], lvl: F62.levels[n] }))
  return (
    <Fig
      id="f6-2"
      number="6.3"
      title="Maximising utility at three movie prices gives three points on the demand curve."
      note="Top: your best bundle for each price of movies, with income 96 and pizzas at $16. Bottom: the same movie quantities plotted against the price of movies. The line in the top panel stays at 3 pizzas because this utility function spends exactly half of income on pizza."
    >
      <StackedPlot
        x={[0, 16]}
        xTicks={(w) => thin(ticks(0, 16, 2), w, 340)}
        xLabel="Movies x"
        panels={[
          { y: [0, 8], yTicks: ticks(0, 8, 2), yLabel: 'Pizzas y' },
          { y: [0, 14], yTicks: ticks(0, 14, 2), yLabel: 'Price of movies ($)' },
        ]}
        heights={(w) => [Math.round(Math.min(250, Math.max(190, w * 0.4))), Math.round(Math.min(240, Math.max(180, w * 0.38)))]}
        label="Two aligned panels. Top: budget lines p_x x + 16y = 96 for movie prices 6, 8 and 12 dollars, all with pizza intercept 6 and movie intercepts 16, 12 and 8. Optimal bundles: C = (8, 3) at price 6, A = (6, 3) at price 8 and B = (4, 3) at price 12, on indifference curves xy = 24, 18 and 12. The price-consumption curve is the horizontal segment y = 3 from x = 4 to x = 8. Bottom: the demand curve p = 48/x with points (4, 12), (6, 8) and (8, 6), joined by dashed drop lines to the optima above."
      >
        {([top, bot]) => {
          const short = narrow(top, 440)
          return (
            <g>
              <ClipBox c={top}>
                {pts.map((q) => (
                  <Trace key={q.n} pts={sampleFn((x) => q.lvl / x, 1, 16, 120)} c={top} series="muted" width={1.25} />
                ))}
                {lines.map((l) => (
                  <Trace key={l.p} pts={[[0, 6], [96 / l.p, 0]]} c={top} series={l.series} width={2.5} />
                ))}
              </ClipBox>
              <Seg c={top} a={[4, 3]} b={[8, 3]} series="lib-c2" width={3.5} />
              {lines.map((l) => (
                <Lbl key={l.p} c={top} at={[96 / l.p, 0]} dy={-9} anchor="middle" series={l.series} bold size={11}>
                  {short ? `$${l.p}` : `p_x = $${l.p}`}
                </Lbl>
              ))}
              {pts.map((q) => (
                <g key={q.n}>
                  <Link a={q.b} ca={top} b={[q.b[0], q.p]} cb={bot} series="muted" dashed width={1.25} />
                  <ChartMarker c={top} at={q.b} series="lib-c2" size={4.5} />
                  <Lbl c={top} at={q.b} dx={0} dy={-10} anchor="middle" bold size={11}>
                    {q.n}
                  </Lbl>
                </g>
              ))}
              <ClipBox c={bot}>
                <Trace pts={sampleFn(price62, 3.5, 16, 120)} c={bot} series="lib-c1" width={2.75} />
              </ClipBox>
              {pts.map((q) => (
                <g key={q.n}>
                  <ChartMarker c={bot} at={[q.b[0], q.p]} series="lib-c2" size={4.5} />
                  <Lbl c={bot} at={[q.b[0], q.p]} dx={8} dy={-8} bold size={11}>
                    {short ? `$${q.p}, ${q.b[0]}` : `$${q.p}, ${q.b[0]} movies`}
                  </Lbl>
                </g>
              ))}
            </g>
          )
        }}
      </StackedPlot>
      <Key
        items={[
          { series: 'lib-c3', text: 'Budget line, price $6' },
          { series: 'lib-c4', text: 'Budget line, price $8' },
          { series: 'lib-ink', text: 'Budget line, price $12 (grey); thin grey curves: xy = 24, 18, 12' },
          { series: 'lib-c2', text: 'Optimal bundles and the price-consumption curve y = 3' },
          { series: 'lib-c1', text: 'Demand curve p = 48/x' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f6-3 ───────────────────────── */

function F63Fig() {
  const names = ['C', 'A', 'B'] as const
  const B = F63.bundles
  return (
    <Fig
      id="f6-3"
      number="6.4"
      title="Raising income shifts the budget line outward, shifts the demand curve, and traces an Engel curve."
      note="Prices are fixed at $8 per movie and $16 per pizza; only income changes. Each income gives one bundle (top), one demand curve (middle), and one point on the Engel curve (bottom)."
    >
      <StackedPlot
        x={[0, 20]}
        xTicks={(w) => thin(ticks(0, 20, 2), w, 360)}
        xLabel="Movies x"
        panels={[
          { y: [0, 10], yTicks: ticks(0, 10, 2), yLabel: 'Pizzas y' },
          { y: [0, 14], yTicks: ticks(0, 14, 2), yLabel: 'Price ($)' },
          { y: [0, 160], yTicks: ticks(0, 160, 40), yLabel: 'Income ($)' },
        ]}
        heights={(w) => [Math.round(Math.min(200, Math.max(150, w * 0.33))), Math.round(Math.min(190, Math.max(140, w * 0.3))), Math.round(Math.min(190, Math.max(140, w * 0.3)))]}
        label="Three stacked panels with a shared horizontal axis of movies. Top: budget lines for incomes 64, 96 and 128 dollars with prices 8 and 16, optimal bundles C = (4, 2), A = (6, 3) and B = (8, 4) on the income expansion path y = x/2. Middle: demand curves p = I/(2x) for the three incomes, shifting right as income rises, with points (4, 8), (6, 8) and (8, 8) at the price 8. Bottom: the Engel curve I = 16x with points (4, 64), (6, 96) and (8, 128). Dashed guides connect the three panels."
      >
        {([top, mid, bot]) => {
          const short = narrow(top, 440)
          return (
            <g>
              <ClipBox c={top}>
                {F63.incomes.map((I) => (
                  <Trace key={I} pts={[[0, I / 16], [I / 8, 0]]} c={top} series="lib-c1" width={2.25} opacity={0.35 + (I - 64) / 100} />
                ))}
                <Trace pts={[[0, 0], [10, 5]]} c={top} series="lib-c2" width={2} dashed />
              </ClipBox>
              <Lbl c={top} at={[10, 5]} dx={6} dy={4} series="lib-c2" bold size={11}>
                {short ? 'path' : 'income expansion path'}
              </Lbl>
              <ClipBox c={mid}>
                {F63.incomes.map((I, i) => (
                  <Trace key={I} pts={sampleFn((x) => price63(I, x), 3, 20, 120)} c={mid} series="lib-c1" width={2.25} opacity={0.35 + i * 0.3} />
                ))}
                <HRule c={mid} y={8} series="muted" width={1} />
              </ClipBox>
              {F63.incomes.map((I) => (
                <Lbl key={I} c={mid} at={[I / 8, 4]} dx={4} dy={-9} series="lib-c1" bold size={11}>
                  {short ? `${I}` : `I = ${I}`}
                </Lbl>
              ))}
              <Arr c={mid} from={[5.33, 6]} to={[10.67, 6]} series="lib-c2" width={2} />
              <Lbl c={mid} at={[8, 6]} dy={-8} anchor="middle" series="lib-c2" bold size={11}>
                {short ? 'I up' : 'income up'}
              </Lbl>
              <Trace pts={[[0, 0], [10, 160]]} c={bot} series="lib-c1" width={2.75} />
              {names.map((n) => {
                const [x, y] = B[n]
                const I = engel63(x)
                return (
                  <g key={n}>
                    <Link a={[x, y]} ca={top} b={[x, 8]} cb={mid} series="muted" dashed width={1.25} />
                    <Link a={[x, 8]} ca={mid} b={[x, I]} cb={bot} series="muted" dashed width={1.25} />
                    <ChartMarker c={top} at={[x, y]} series="lib-c2" size={4.5} />
                    <ChartMarker c={mid} at={[x, 8]} series="lib-c2" size={4.5} />
                    <ChartMarker c={bot} at={[x, I]} series="lib-c2" size={4.5} />
                    <Lbl c={top} at={[x, y]} dx={-8} dy={-8} anchor="end" bold size={11}>
                      {n}
                    </Lbl>
                    <Lbl c={mid} at={[x, 8]} dx={8} dy={-8} bold size={11}>
                      {n}
                    </Lbl>
                    <Lbl c={bot} at={[x, I]} dx={-8} dy={-8} anchor="end" bold size={11}>
                      {n}
                    </Lbl>
                  </g>
                )
              })}
            </g>
          )
        }}
      </StackedPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Budget lines (top), demand curves (middle) and the Engel curve (bottom) for incomes 64, 96, 128; darker = higher income' },
          { series: 'lib-c2', text: 'Optimal bundles C, A, B, the income expansion path (dashed) and the shift arrow' },
        ]}
      />
      <Reading items={['C = (4, 2) at income 64, A = (6, 3) at income 96, B = (8, 4) at income 128. Demand curves p = 32/x, 48/x and 64/x; at the price 8 they give 4, 6 and 8 movies. Engel curve I = 16x from (0, 0) to (10, 160).']} />
    </Fig>
  )
}

/* ───────────────────────── Slutsky plot (f6-4, i6-2) ───────────────────────── */

function SlutskyPlot({ px0, px1, py, I, s, xMax, yMax, markAxis, label }: { px0: number; px1: number; py: number; I: number; s: number; xMax: number; yMax: number; markAxis?: boolean; label: string }) {
  const r = slutsky(px0, px1, py, I, s)
  const uA = r.uBar
  const uC = Math.pow(r.c[0], s) * Math.pow(r.c[1], 1 - s)
  const curve = (u: number): Pt[] => sampleFn((x) => cdY(u, s, x), Math.max(xMax * 0.01, 0.05), xMax, 200)
  const out = (p: Pt) => p[0] > xMax || p[1] > yMax
  const edge = (p: Pt): Pt => [Math.min(p[0], xMax), Math.min(p[1], yMax)]
  return (
    <ChartPlot
      x={[0, xMax]}
      y={[0, yMax]}
      xTicks={(w) => thin(ticks(0, xMax, xMax > 16 ? 4 : 2), w, 300)}
      yTicks={ticks(0, yMax, yMax > 10 ? 4 : 2)}
      xLabel="Movies x"
      yLabel="Pizzas y"
      height={(w) => Math.round(Math.min(430, Math.max(280, w * 0.85)))}
      label={label}
    >
      {(c: ChartCtx) => {
        const short = narrow(c, 460)
        return (
          <g>
            <ClipBox c={c}>
              <Trace pts={curve(uA)} c={c} series="muted" width={1.25} />
              <Trace pts={curve(uC)} c={c} series="muted" width={1.25} />
              <Trace pts={[[0, I / py], [I / px0, 0]]} c={c} series="lib-c3" width={2.25} />
              <Trace pts={[[0, I / py], [I / px1, 0]]} c={c} series="lib-c1" width={2.75} />
              <Trace pts={[[0, r.e / py], [r.e / px1, 0]]} c={c} series="lib-c4" width={2} dashed />
              {!r.noChange ? <Arr c={c} from={r.a} to={r.b} series="lib-c2" width={2.25} /> : null}
              {!r.noChange ? <Arr c={c} from={r.b} to={r.c} series="lib-c2" width={2.25} /> : null}
            </ClipBox>
            {markAxis ? (
              <g>
                <line x1={c.sx(r.b[0])} x2={c.sx(r.b[0])} y1={c.box.b} y2={c.box.b + 5} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={1.5} />
                <text x={c.sx(r.b[0])} y={c.box.b + 28} textAnchor="middle" fontSize={11} fontWeight={600} style={{ fill: 'var(--lib-c2)' }}>
                  4.89
                </text>
              </g>
            ) : null}
            {([['a', r.a], ['b', r.b], ['c', r.c]] as [string, Pt][]).map(([n, p]) =>
              out(p) ? (
                <g key={n}>
                  <Arr c={c} from={[Math.min(p[0], xMax) - (p[0] > xMax ? xMax * 0.06 : 0), Math.min(p[1], yMax) - (p[1] > yMax ? yMax * 0.06 : 0)]} to={edge(p)} series="lib-c2" width={2.5} />
                  <Lbl c={c} at={edge(p)} dx={-6} dy={14} anchor="end" bold size={11}>
                    {n} off chart
                  </Lbl>
                </g>
              ) : (
                <g key={n}>
                  <ChartMarker c={c} at={p} series={n === 'b' ? 'lib-ink' : 'lib-c2'} size={4.5} />
                  <Lbl c={c} at={p} dx={n === 'c' ? -9 : 9} dy={n === 'b' ? -9 : n === 'c' ? 16 : -9} anchor={n === 'c' ? 'end' : 'start'} bold size={11}>
                    {n}
                  </Lbl>
                </g>
              ),
            )}
            {!r.noChange && !out(r.a) && !out(r.b) ? (
              <Lbl c={c} at={[(r.a[0] + r.b[0]) / 2, (r.a[1] + r.b[1]) / 2]} dx={10} dy={-10} series="lib-c2" bold size={11}>
                {short ? 'sub.' : 'substitution'}
              </Lbl>
            ) : null}
            {!r.noChange && !out(r.b) && !out(r.c) ? (
              <Lbl c={c} at={[(r.b[0] + r.c[0]) / 2, (r.b[1] + r.c[1]) / 2]} dx={-8} dy={-10} anchor="end" series="lib-c2" bold size={11}>
                income
              </Lbl>
            ) : null}
            {!r.noChange && !out(r.a) && !out(r.c) ? (
              <g>
                <Seg c={c} a={[r.c[0], r.c[1] - 0.45 * (yMax / 8)]} b={[r.a[0], r.a[1] - 0.45 * (yMax / 8)]} series="lib-ink" width={1.5} />
                <Seg c={c} a={[r.c[0], r.c[1] - 0.45 * (yMax / 8) + 0.15 * (yMax / 8)]} b={[r.c[0], r.c[1] - 0.45 * (yMax / 8) - 0.15 * (yMax / 8)]} series="lib-ink" width={1.5} />
                <Seg c={c} a={[r.a[0], r.a[1] - 0.45 * (yMax / 8) + 0.15 * (yMax / 8)]} b={[r.a[0], r.a[1] - 0.45 * (yMax / 8) - 0.15 * (yMax / 8)]} series="lib-ink" width={1.5} />
                <Lbl c={c} at={[(r.a[0] + r.c[0]) / 2, r.a[1] - 0.45 * (yMax / 8)]} dy={16} anchor="middle" bold size={11}>
                  total
                </Lbl>
              </g>
            ) : null}
          </g>
        )
      }}
    </ChartPlot>
  )
}

function F64Fig() {
  const r = slutsky(8, 12, 16, 96, 0.5)
  return (
    <Fig
      id="f6-4"
      number="6.5"
      title="A price rise splits into a move along an indifference curve and a move between budget lines."
      note="The price of movies rises from $8 to $12. BC3 never existed: it has the new price ratio but is tangent to the original indifference curve. Movies fall by 1.10 because of substitution and by 0.90 because you are poorer, a total of 2."
    >
      <SlutskyPlot px0={8} px1={12} py={16} I={96} s={0.5} xMax={14} yMax={8} markAxis label="Budget lines BC1 (8x + 16y = 96), BC2 (12x + 16y = 96) and the imaginary dashed BC3 (12x + 16y = 117.58), with indifference curves xy = 18 and xy = 12. The consumer moves from a = (6, 3) to b = (4.899, 3.674) along the original curve (substitution effect: movies −1.10, pizzas +0.67), then from b to c = (4, 3) (income effect: movies −0.90, pizzas −0.67). Total: movies −2, pizzas 0." />
      <Key
        items={[
          { series: 'lib-c3', text: 'BC1: 8x + 16y = 96' },
          { series: 'lib-c1', text: 'BC2: 12x + 16y = 96' },
          { series: 'lib-c4', text: 'BC3 (imaginary, dashed): 12x + 16y = 117.58' },
          { series: 'lib-c2', text: 'Arrows a → b and b → c' },
        ]}
      />
      <Reading
        items={[
          `a = (6, 3) on xy = 18; b = (${fixed(r.b[0], 3)}, ${fixed(r.b[1], 3)}) on xy = 18 and BC3; c = (4, 3) on xy = 12. The tick at 4.899 on the horizontal axis is labelled 4.89 as in the lecture.`,
          `Substitution effect (a to b): movies ${sg(r.subX, 2)}, pizzas ${sg(r.subY, 2)}. Income effect (b to c): movies ${sg(r.incX, 2)}, pizzas ${sg(r.incY, 2)}. Total (a to c): movies ${sg(r.totX, 0)}, pizzas ${fixed(r.totY, 0)}.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i6-2 ───────────────────────── */

const I62_AXES = { xMax: 24, yMax: 12 } as const

function I62Fig() {
  const [s, setS] = useState<{ px0: number; px1: number; py: number; I: number; s: number }>({ ...I62_DEFAULT })
  const r = slutsky(s.px0, s.px1, s.py, s.I, s.s)
  const rise = s.px1 > s.px0
  const out = (p: Pt) => p[0] > I62_AXES.xMax || p[1] > I62_AXES.yMax
  const offNames = ([['a', r.a], ['b', r.b], ['c', r.c]] as [string, Pt][]).filter(([, p]) => out(p)).map(([n]) => n)
  const triple = (p: Pt) => `(${fixed(p[0], 3)}, ${fixed(p[1], 3)})`
  return (
    <Fig
      id="i6-2"
      number="6.6"
      kind="Interactive"
      title="Split a price change into its substitution and income effects."
      note="Movies and pizzas with Cobb–Douglas preferences. The dashed line has the new prices but is just rich enough to keep the original utility. Try a low share s: the income effect shrinks and the substitution effect dominates."
    >
      <ControlGrid>
        <StrictSliderField name="Initial movie price" label="Initial movie price p_x⁰ ($)" value={s.px0} min={2} max={30} step={1} unit="$" onChange={(v) => setS({ ...s, px0: v })} format={(v) => String(v)} />
        <StrictSliderField name="New movie price" label="New movie price p_x¹ ($)" value={s.px1} min={2} max={30} step={1} unit="$" onChange={(v) => setS({ ...s, px1: v })} format={(v) => String(v)} />
        <StrictSliderField name="Pizza price" label="Pizza price p_y ($)" value={s.py} min={4} max={40} step={1} unit="$" onChange={(v) => setS({ ...s, py: v })} format={(v) => String(v)} />
        <StrictSliderField name="Income" label="Income I ($)" value={s.I} min={20} max={300} step={4} unit="$" onChange={(v) => setS({ ...s, I: v })} format={(v) => String(v)} />
        <StrictSliderField name="Budget share of movies" label="Budget share of movies s" value={s.s} min={0.1} max={0.9} step={0.1} onChange={(v) => setS({ ...s, s: v })} format={(v) => v.toFixed(1)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={() => setS({ ...I62_DEFAULT })} />
      </div>
      <div className="mt-5">
        <SlutskyPlot {...s} xMax={I62_AXES.xMax} yMax={I62_AXES.yMax} label={`Budget lines before and after the price change, the compensated dashed line and the two indifference curves, on fixed axes up to ${I62_AXES.xMax} movies and ${I62_AXES.yMax} pizzas. Initial bundle a = ${triple(r.a)}, compensated bundle b = ${triple(r.b)}, final bundle c = ${triple(r.c)}.${offNames.length ? ` Off the chart: ${offNames.join(', ')}.` : ''}`} />
      </div>
      <Key
        items={[
          { series: 'lib-c3', text: 'BC1: original prices' },
          { series: 'lib-c1', text: 'BC2: new price' },
          { series: 'lib-c4', text: 'BC3 (dashed): new prices, original utility' },
          { series: 'lib-c2', text: 'Arrows a → b (substitution) and b → c (income)' },
        ]}
      />
      {offNames.length ? (
        <p role="status" className="mt-3 rounded-sm border border-line-strong px-4 py-3 text-sm text-ink">
          Off the chart: {offNames.join(', ')} lies beyond the fixed axes (0 to {I62_AXES.xMax} movies, 0 to {I62_AXES.yMax} pizzas); the numbers below are exact.
        </p>
      ) : null}
      <StatGrid cols={3}>
        <Stat label="Initial bundle a" value={triple(r.a)} />
        <Stat label="Compensated bundle b" value={triple(r.b)} />
        <Stat label="Final bundle c" value={triple(r.c)} />
        <Stat label="Movies: substitution" value={sg(r.subX, 3)} />
        <Stat label="Movies: income" value={sg(r.incX, 3)} />
        <Stat label="Movies: total" value={sg(r.totX, 3)} emphasis />
        <Stat label="Pizzas: substitution" value={sg(r.subY, 3)} />
        <Stat label="Pizzas: income" value={sg(r.incY, 3)} />
        <Stat label="Pizzas: total" value={sg(r.totY, 3)} emphasis />
        <Stat label="Compensation e − I" value={sg(r.compensation, 2)} sub={r.noChange ? undefined : rise ? 'income needed to keep the old utility' : 'income you could give up'} />
        <Stat label="Check: substitution + income = total" value={`difference ${fixed(Math.max(r.checkX, r.checkY), 3)}`} />
      </StatGrid>
      <div aria-live="polite" className="mt-3 text-sm text-ink-muted">
        {r.noChange ? <p>no price change: all effects are 0.000</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f6-5 ───────────────────────── */

const ricePts = (): Pt[] => sampleFn((p) => p, 0.5, 7 / 3, 80).map(([p]) => [rice(p), p] as Pt)
const riceEngelPts = (): Pt[] => [[riceEngel(3), 3], [riceEngel(18), 18]]

function F65Fig() {
  return (
    <Fig
      id="f6-5"
      number="6.7"
      title="A staple good with a calorie floor: rice is inferior and its demand curve slopes upward."
      note="Left: quantity of rice demanded at income $7 when its price changes. Right: quantity of rice demanded when its price is $1 and income changes. The calorie requirement makes rice cheap insurance, so a poorer household buys more of it."
      evidence="SYNTHESIS"
    >
      <PanelGrid>
        <Panel title="Demand for rice at income $7" footer="x = 11/(6 − p) for p from 0.5 to 7/3; the curve slopes upward.">
          <ChartPlot
            x={[0, 4]}
            y={[0, 3]}
            xTicks={ticks(0, 4, 1)}
            yTicks={ticks(0, 3, 1)}
            xLabel="Quantity of rice"
            yLabel="Price of rice ($)"
            height={half}
            label="Demand curve for rice at income 7: quantity x = 11/(6 − p) for prices from 0.5 to 7/3. It slopes upward through (2.000, 0.50), (2.200, 1.00), (2.292, 1.20), (2.750, 2.00) and (3.000, 2.33): a higher price goes with a higher quantity."
          >
            {(c: ChartCtx) => (
              <g>
                <Trace pts={ricePts()} c={c} series="lib-c1" width={2.75} />
                {F65_POINTS.map(([q, p], i) => (
                  <ChartMarker key={i} c={c} at={[q, p]} series="lib-c2" size={4.5} />
                ))}
                {[0, 1, 3, 4].map((i) => (
                  <Lbl key={i} c={c} at={[F65_POINTS[i][0], F65_POINTS[i][1]]} dx={i === 4 ? -9 : 9} dy={i === 4 ? -8 : 15} anchor={i === 4 ? 'end' : 'start'} bold size={11}>
                    {`$${fixed(F65_POINTS[i][1], 2)}`}
                  </Lbl>
                ))}
                <Arr c={c} from={[1.75, 1.0]} to={[2.2, 2.1]} series="lib-ink" width={2} />
                <Lbl c={c} at={[1.75, 1.0]} dx={-6} dy={4} anchor="end" bold size={11}>
                  price up,
                </Lbl>
                <Lbl c={c} at={[1.75, 1.0]} dx={-6} dy={17} anchor="end" bold size={11}>
                  quantity up
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Engel curve at price $1" footer="x = 3.6 − 0.2 I for income I from 3 to 18; the curve slopes down.">
          <ChartPlot
            x={[0, 4]}
            y={[0, 20]}
            xTicks={ticks(0, 4, 1)}
            yTicks={ticks(0, 20, 5)}
            xLabel="Quantity of rice"
            yLabel="Income ($)"
            height={half}
            label="Engel curve for rice at price 1: quantity x = 3.6 − 0.2 I for incomes from 3 (quantity 3.0) to 18 (quantity 0). It slopes down: a higher income means less rice, so rice is inferior. The point (2.2, 7) is marked."
          >
            {(c: ChartCtx) => (
              <g>
                <Trace pts={riceEngelPts()} c={c} series="lib-c1" width={2.75} />
                {([[3, 3], [2.2, 7], [0, 18]] as Pt[]).map(([q, I], i) => (
                  <ChartMarker key={i} c={c} at={[q, I]} series="lib-c2" size={4.5} />
                ))}
                <Lbl c={c} at={[2.2, 7]} dx={9} dy={-6} bold size={11}>
                  (2.2, $7)
                </Lbl>
                <Lbl c={c} at={[3, 3]} dx={-9} dy={-8} anchor="end" bold size={11}>
                  $3
                </Lbl>
                <Lbl c={c} at={[0, 18]} dx={9} dy={4} bold size={11}>
                  $18
                </Lbl>
                <Arr c={c} from={[3.2, 5]} to={[2.1, 11]} series="lib-ink" width={2} />
                <Lbl c={c} at={[2.1, 11]} dx={8} dy={-2} bold size={11}>
                  income up,
                </Lbl>
                <Lbl c={c} at={[2.1, 11]} dx={8} dy={11} bold size={11}>
                  quantity down
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand curve (left) and Engel curve (right)' },
          { series: 'lib-c2', text: 'Marked points' },
        ]}
      />
      <Reading items={['Left points (quantity, price): (2.000, 0.50), (2.200, 1.00), (2.292, 1.20), (2.750, 2.00), (3.000, 2.33). Right: the curve runs from (3.0, income 3) to (0.0, income 18); the point (2.2, 7) is marked.']} />
    </Fig>
  )
}

/* ───────────────────────── f6-6 ───────────────────────── */

function F66Fig() {
  return (
    <Fig
      id="f6-6"
      number="6.8"
      title="Market demand is the horizontal sum of individual demand curves."
      note="At each price the market quantity is the sum of the individual quantities, found by adding along the horizontal axis. At $12, A buys 4 and B buys 8, so the market buys 12. Above $20, B drops out and only A remains."
    >
      <ChartPlot
        x={[0, 45]}
        y={[2, 26]}
        xTicks={(w) => thin(ticks(0, 45, 5), w, 380)}
        yTicks={ticks(2, 26, 4)}
        xLabel="Quantity"
        yLabel="Price ($)"
        height={(w) => Math.round(Math.min(440, Math.max(300, w * 0.8)))}
        label="Individual demand of A (Q = 48/p), individual demand of B (Q = 20 − p, zero above 20) and market demand Q = 48/p + max(0, 20 − p) on a price axis from 2 to 26. Market quantities at prices 6, 8, 12, 16 and 24 are 22, 18, 12, 7 and 2. The market curve has a kink at price 20, quantity 2.4. A dashed horizontal line at price 12 shows A buying 4 and B buying 8, end to end, giving the market 12."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 440)
          return (
            <g>
              <ClipBox c={c}>
                <Trace pts={sampleFn((p) => p, 2, 26, 120).map(([p]) => [qA(p), p] as Pt)} c={c} series="lib-c1" width={2.5} />
                <Trace pts={[[qB(2), 2], [0, 20]]} c={c} series="lib-c2" width={2.5} />
                <Trace pts={[...sampleFn((p) => p, 2, 20, 90).map(([p]) => [qMarket(p), p] as Pt), ...sampleFn((p) => p, 20, 26, 40).map(([p]) => [qMarket(p), p] as Pt)]} c={c} series="lib-c3" width={4} />
                <HRule c={c} y={12} x0={0} x1={12} series="muted" width={1.25} />
              </ClipBox>
              <Seg c={c} a={[0, 12]} b={[qA(12), 12]} series="lib-c1" width={5} />
              <Seg c={c} a={[qA(12), 12]} b={[qMarket(12), 12]} series="lib-c2" width={5} />
              <Lbl c={c} at={[6, 12]} dy={-10} anchor="middle" bold size={11}>
                4 + 8 = 12
              </Lbl>
              <Lbl c={c} at={[2, 12]} dy={17} anchor="middle" series="lib-c1" bold size={11}>
                A: 4
              </Lbl>
              <Lbl c={c} at={[8, 12]} dy={17} anchor="middle" series="lib-c2" bold size={11}>
                B: 8
              </Lbl>
              {F66_PRICES.map((p) => (
                <g key={p}>
                  <ChartMarker c={c} at={[qMarket(p), p]} series="lib-c3" size={4.5} />
                  <Lbl c={c} at={[qMarket(p), p]} dx={9} dy={-8} bold size={11}>
                    {fixed(qMarket(p), 0)}
                  </Lbl>
                </g>
              ))}
              <ChartMarker c={c} at={[2.4, 20]} shape="diamond" series="lib-ink" size={4} />
              <Lbl c={c} at={[2.4, 20]} dx={10} dy={5} bold size={11}>
                {short ? 'kink' : 'kink: B leaves (p = 20)'}
              </Lbl>
              <Lbl c={c} at={[qA(24), 24]} dx={8} dy={-22} series="lib-c1" bold size={11}>
                A
              </Lbl>
              <Lbl c={c} at={[qB(4), 4]} dx={-8} dy={-8} anchor="end" series="lib-c2" bold size={11}>
                B
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Consumer A: Q = 48/p' },
          { series: 'lib-c2', text: 'Consumer B: Q = 20 − p (zero above $20)' },
          { series: 'lib-c3', text: 'Market: Q = 48/p + max(0, 20 − p) (thick)' },
        ]}
      />
      <Reading items={['Market quantities at prices 6, 8, 12, 16 and 24: 22, 18, 12, 7 and 2. The dashed line at $12 shows the A segment (4) and the B segment (8) end to end, reaching the market curve at 12.']} />
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch06Visual({ id }: { id: string }) {
  switch (id) {
    case 'f6-1':
      return <F61Fig />
    case 'i6-1':
      return <I61Fig />
    case 'f6-2':
      return <F62Fig />
    case 'f6-3':
      return <F63Fig />
    case 'f6-4':
      return <F64Fig />
    case 'i6-2':
      return <I62Fig />
    case 'f6-5':
      return <F65Fig />
    case 'f6-6':
      return <F66Fig />
    default:
      return null
  }
}
