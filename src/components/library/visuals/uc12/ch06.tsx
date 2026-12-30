import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks, useContainerWidth } from '@/components/long-form/chart-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { sample } from '../uc11/chart'
import { Arr, ChartMarker, ClipBox, Fig, HRule, Lbl, Lines, Panel, PanelGrid, SBar, Trace, VRule, signed } from './shared'
import {
  ALT_DEFAULTS,
  ALT_O,
  ALT_Y,
  GA,
  GA_COHORTS,
  OLG_DEFAULTS,
  RHO_FIXED,
  STEADY_LOSS,
  T0,
  T0_ROOTS,
  T1,
  T1_ROOTS,
  accountAt1940,
  alternating,
  altPath,
  cobweb,
  cohortAccount,
  hMap,
  olg,
  olgDemand,
  rateOf,
  steadyTotal1940,
  type AltParams,
  type OlgParams,
} from './math-ch06'

type Pt = [number, number]
const f4 = (v: number | null) => (v === null ? '—' : fmt(v, 4))
const pc1 = (v: number | null) => (v === null ? '—' : `${fmt(v * 100, 1)}%`)
const pc2 = (v: number | null) => (v === null ? '—' : `${fmt(v * 100, 2)}%`)

/* ───────────────────────── f6-1 ───────────────────────── */

function F61Fig() {
  const vals = useMemo(() => GA_COHORTS.map((c) => cohortAccount(c)), [])
  const at40 = useMemo(() => GA_COHORTS.slice(0, 5).map((c) => accountAt1940(c)), [])
  const total = at40.reduce((a, b) => a + b, 0)
  return (
    <Fig
      id="f6-1"
      number="6.1"
      title="Generational accounts in a pay-as-you-go system: the first cohorts win, every later cohort loses the same amount."
      note="Each bar is one birth cohort's lifetime benefits minus taxes, in present value at age 10 at 15 percent per decade, when a pay-as-you-go system starts in 1940. The first cohorts collect without paying; from the 1920 cohort on, every cohort loses 11.95, and at a common date the losses of all later cohorts exactly equal the gains of the first."
    >
      <ChartPlot
        x={[1863, 1967]}
        y={[-15, 25]}
        xTicks={(w) => (w < 440 ? [1870, 1890, 1910, 1930, 1950] : GA_COHORTS)}
        yTicks={[-15, -10, -5, 0, 5, 10, 15, 20, 25]}
        xFormat={(v) => `${v}`}
        xLabel="birth decade"
        yLabel="present value at age 10"
        label={`Present value at age 10 of each birth cohort's benefits minus taxes: ${GA_COHORTS.map((c, i) => `${c}: ${fmt(vals[i], 2)}`).join('; ')}. The 1870 to 1890 cohorts gain, the 1910 cohort loses 1.52 and every cohort from 1920 on loses 11.95.`}
        height={(w) => Math.min(430, Math.max(310, w * 0.72))}
      >
        {(c) => {
          const pitch = c.sx(1880) - c.sx(1870)
          const narrow = pitch < 36
          return (
            <g>
              <HRule c={c} y={0} series="lib-ink" dashed={false} width={1.75} />
              <HRule c={c} y={-STEADY_LOSS} series="lib-c2" />
              {GA_COHORTS.map((co, i) => {
                const v = vals[i]
                return (
                  <g key={co}>
                    <SBar c={c} x={co} w={7} to={v} series={v >= 0 ? 'lib-c1' : 'lib-c2'} title={`${co}: ${fmt(v, 2)}`} />
                    {narrow ? (
                      <text transform={`translate(${c.sx(co) + 4},${v >= 0 ? c.sy(v) - 5 : c.sy(v) + 5}) rotate(-90)`} textAnchor={v >= 0 ? 'start' : 'end'} fontSize={11} style={{ fill: 'var(--color-ink)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
                        {fmt(v, 2)}
                      </text>
                    ) : (
                      <Lbl c={c} at={[co, v]} anchor="middle" dy={v >= 0 ? -6 : 14} size={11}>{fmt(v, 2)}</Lbl>
                    )}
                  </g>
                )
              })}
              <Lbl c={c} at={[1863, -STEADY_LOSS]} dx={4} dy={-6} series="lib-c2" size={11} bold>steady-state loss 11.95</Lbl>
              <Lbl c={c} at={[1863, -STEADY_LOSS]} dx={4} dy={-19} series="lib-c2" size={11} bold>(35% of taxes)</Lbl>
              <Arr c={c} from={[1893, 21]} to={[1884, 22.3]} series="muted" />
              <Lbl c={c} at={[1894, 21]} dx={2} dy={-2} size={11}>never paid, collected</Lbl>
              <Lbl c={c} at={[1894, 21]} dx={2} dy={11} size={11}>for two decades</Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Gain</LegendItem>
        <LegendItem series="lib-c2">Loss</LegendItem>
      </ul>
      <p className="label-mono mb-2 mt-5 text-ink-muted">The same accounts discounted to 1940</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[20rem] border-collapse text-sm tabular-nums">
          <caption className="sr-only">Accounts of the first five cohorts at 1940 and the steady-state total</caption>
          <thead>
            <tr className="border-b border-line-strong text-ink-muted">
              {GA_COHORTS.slice(0, 5).map((co) => (
                <th key={co} scope="col" className="py-1 pr-3 text-right font-normal">{co}</th>
              ))}
              <th scope="col" className="py-1 text-right font-normal">total</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-line">
              {at40.map((v, i) => (
                <td key={i} className="py-1 pr-3 text-right">{fmt(v, 2)}</td>
              ))}
              <td className="py-1 text-right font-semibold">{fmt(total, 2)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-sm text-ink-muted">Steady-state cohorts from 1920 on, total at 1940 = {fmt(STEADY_LOSS, 2)} × 1.15 × 1.15 / 0.15 = {fmt(steadyTotal1940(), 2)}: the later losses repay the early gifts exactly. Taxes {GA.tax} per decade at ages 20–50, benefits {GA.benefit} at ages 60 and 70, system starts in {GA.start}.</p>
    </Fig>
  )
}

/* ───────────────────────── f6-2 ───────────────────────── */

function F62Fig() {
  const [ref, width] = useContainerWidth(560)
  const w = Math.max(240, width)
  const narrow = w < 440
  const labelW = narrow ? 38 : 92
  const colW = (w - labelW - 6) / 5.6
  const rowH = 42
  const boxH = 24
  const top = 26
  const gens = [0, 1, 2, 3, 4, 5]
  const rowY = (g: number) => top + g * rowH
  const landY = rowY(6) + 4
  const totY = landY + boxH + 22
  const H = totY + 26
  const colX = (t: number) => labelW + (t - 1) * colW
  const bw = colW - 5
  const Box = ({ t, y, label, series, dashed }: { t: number; y: number; label: string; series: 'lib-c1' | 'lib-c2' | 'lib-c3'; dashed?: boolean }) => (
    <g opacity={dashed ? 0.45 : 1}>
      <rect x={colX(t) + 2.5} y={y} width={bw} height={boxH} rx={3} style={{ fill: `var(--${series})`, fillOpacity: 0.22, stroke: `var(--${series})` }} strokeWidth={1.5} strokeDasharray={dashed ? '4 3' : undefined} />
      <text x={colX(t) + 2.5 + bw / 2} y={y + boxH / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={600} style={{ fill: 'var(--color-ink)' }}>{label}</text>
    </g>
  )
  return (
    <Fig
      id="f6-2"
      number="6.2"
      title="The overlapping generations economy with land: who is alive when, what they own, and how the land changes hands."
      note="Each row is a generation living two dates; each column is a date. The young (3 apples) buy the land, collect its dividend when old (1 apple) and sell it to the next young; there are 5 apples at every date. On the right, Fisher's reduction: fold all land dividends into generation 0's endowment and forget the land."
    >
      <PanelGrid>
        <Panel title="Generations, dates and land">
          <div ref={ref} className="lib-viz w-full min-w-0">
            <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} role="img" aria-label="Overlapping generations diagram. Columns are dates 1 to 5. Generation 0 is old at date 1 with 1 apple and the land. Generation g is young at date g with 3 apples and old at date g + 1 with 1 apple. At each date the old generation sells the land to the young generation. The land yields 1 apple at every date. Every column totals 5 apples: 1 + 3 + 1." className="block max-w-full select-none">
              {[1, 2, 3, 4, 5].map((t) => (
                <text key={t} x={colX(t) + colW / 2} y={16} textAnchor="middle" fontSize={12} style={{ fill: 'var(--color-ink-muted)' }}>t = {t}</text>
              ))}
              <text x={colX(6) + 2} y={16} fontSize={14} style={{ fill: 'var(--color-ink-muted)' }}>…</text>
              {gens.map((g) => (
                <g key={g}>
                  <text x={4} y={rowY(g) + boxH / 2 + 4} fontSize={12} style={{ fill: 'var(--color-ink)' }}>{narrow ? `g${g}` : `generation ${g}`}</text>
                  {g >= 1 ? <Box t={g} y={rowY(g)} label="3" series="lib-c1" dashed={g === 5} /> : null}
                  {g + 1 <= 5 ? <Box t={g + 1} y={rowY(g)} label={g === 0 ? (narrow ? '1+L' : '1 + land') : '1'} series="lib-c2" /> : null}
                </g>
              ))}
              {[1, 2, 3, 4, 5].map((t) => {
                const x = colX(t) + 2.5 + bw
                const y0 = rowY(t - 1) + boxH
                const y1 = rowY(t)
                return (
                  <g key={`a${t}`}>
                    <path d={`M${x - 8},${y0} Q${x + 7},${(y0 + y1) / 2} ${x - 8},${y1 - 1}`} className="fill-none" style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} />
                    <polygon points={`${x - 8},${y1 + 1} ${x - 13},${y1 - 6} ${x - 3},${y1 - 6}`} style={{ fill: 'var(--color-ink-muted)' }} />
                    <text x={x - 14} y={(y0 + y1) / 2 + 4} textAnchor="end" fontSize={11} style={{ fill: 'var(--color-ink-muted)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>sells land</text>
                  </g>
                )
              })}
              <text x={4} y={landY + boxH / 2 + 4} fontSize={12} style={{ fill: 'var(--color-ink)' }}>land</text>
              {[1, 2, 3, 4, 5].map((t) => (
                <Box key={t} t={t} y={landY} label="1" series="lib-c3" />
              ))}
              <text x={colX(6) + 2} y={landY + boxH / 2 + 4} fontSize={14} style={{ fill: 'var(--color-ink-muted)' }}>…</text>
              <line x1={labelW} x2={colX(6)} y1={landY + boxH + 10} y2={landY + boxH + 10} style={{ stroke: 'var(--color-line-strong)' }} />
              <text x={4} y={totY} fontSize={12} style={{ fill: 'var(--color-ink-muted)' }}>total</text>
              {[1, 2, 3, 4, 5].map((t) => (
                <g key={`t${t}`}>
                  <text x={colX(t) + colW / 2} y={totY} textAnchor="middle" fontSize={13} fontWeight={600} style={{ fill: 'var(--color-ink-muted)' }}>5</text>
                  <text x={colX(t) + colW / 2} y={totY + 14} textAnchor="middle" fontSize={11} style={{ fill: 'var(--color-ink-muted)' }}>1+3+1</text>
                </g>
              ))}
            </svg>
          </div>
          <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
            <LegendItem series="lib-c1">Young: 3 apples</LegendItem>
            <LegendItem series="lib-c2">Old: 1 apple (generation 0: 1 apple and the land; “1+L” and “g0” are the short forms on narrow screens)</LegendItem>
            <LegendItem series="lib-c3">Land: 1 apple of dividend at every date</LegendItem>
            <li>Curved arrow “sells land”: at date t the old generation sells the land to the young. The dividend at t goes to the holder from t − 1 (ex-dividend convention). The faint box is generation 5, young at date 5.</li>
          </ul>
        </Panel>
        <Panel title="Fisher's reduction">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[16rem] border-collapse text-sm tabular-nums">
              <caption className="sr-only">Endowments after folding the land dividends into generation 0</caption>
              <thead>
                <tr className="border-b border-line-strong text-left text-ink-muted">
                  <th scope="col" className="py-1 pr-3 font-normal">who</th>
                  <th scope="col" className="py-1 font-normal">endowment</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-line">
                  <th scope="row" className="py-1 pr-3 text-left font-normal">generation 0</th>
                  <td className="py-1">(2, 1, 1, 1, …)</td>
                </tr>
                <tr className="border-b border-line">
                  <th scope="row" className="py-1 pr-3 text-left font-normal">every other generation</th>
                  <td className="py-1">(3, 1)</td>
                </tr>
                <tr className="border-b border-line">
                  <th scope="row" className="py-1 pr-3 text-left font-normal">land</th>
                  <td className="py-1 line-through decoration-2">1, 1, 1, 1, …</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm leading-snug text-ink-muted">Generation 0&apos;s own apple and the land&apos;s first dividend make 2 at date 1; the later dividends (1 each) join its endowment, and the land row is struck out.</p>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f6-3 ───────────────────────── */

const pLabel = (p: number) => `p = ${fmt(p, 2)}, r = ${fmt(rateOf(p) * 100, 1)}%`

function F63Fig() {
  const c0 = useMemo(() => sample(T0, 0.2, 6, 260), [])
  const c1 = useMemo(() => sample(T1, 0.2, 6, 260), [])
  const [a0, b0] = T0_ROOTS
  const [a1, b1] = T1_ROOTS
  return (
    <Fig
      id="f6-3"
      number="6.3"
      title="One equation for infinitely many markets: total demand for apples at a typical date against the supply of 5, without and with Social Security."
      note="The horizontal axis is the price today of an apple one generation ahead; each curve is old plus young demand at a typical date. Both curves meet supply twice, but only crossings with p < 1 give land a finite value; Social Security shifts the admissible crossing left, raising the interest rate."
    >
      <ChartPlot
        x={[0.2, 6]}
        y={[0, 10]}
        xTicks={(w) => (w < 420 ? [1, 2, 3, 4, 5, 6] : [0.5, 1, 2, 3, 4, 5, 6])}
        yTicks={[0, 2, 4, 6, 8, 10]}
        xFormat={(v) => fmt(v, v % 1 ? 1 : 0)}
        xLabel="p (price of a next-period apple, in current apples)"
        yLabel="apples"
        label={`Total demand for apples against p from 0.2 to 6 and the supply of 5. Without Social Security demand T0(p) = 1.5/p + 2 + 0.5p crosses supply at p = ${fmt(a0, 4)} (admissible) and ${fmt(b0, 4)}; with Social Security T1(p) = 1/p + 2 + p crosses at ${fmt(a1, 4)} (admissible) and ${fmt(b1, 4)}. The region p of at least 1 is shaded: land would be infinitely valuable there.`}
        height={(w) => Math.min(430, Math.max(310, w * 0.72))}
      >
        {(c) => (
          <g>
            <rect x={c.sx(1)} y={c.box.t} width={c.box.r - c.sx(1)} height={c.box.b - c.box.t} style={{ fill: 'var(--color-ink-muted)', fillOpacity: 0.1 }} />
            <ClipBox c={c}>
              <Trace pts={c0} c={c} series="lib-c1" width={2.75} />
              <Trace pts={c1} c={c} series="lib-c2" width={2.75} />
            </ClipBox>
            <HRule c={c} y={5} series="muted" />
            <Lbl c={c} at={[1.05, 5]} dx={2} dy={-6} size={11}>supply = 5</Lbl>
            <VRule c={c} x={a0} y0={3.1} y1={5} series="lib-c1" dashed={false} dotted width={1.5} />
            <VRule c={c} x={a1} y0={1.7} y1={5} series="lib-c2" dashed={false} dotted width={1.5} />
            <ChartMarker c={c} at={[a0, 5]} series="lib-c1" size={5.5} title="admissible crossing without Social Security" />
            <ChartMarker c={c} at={[a1, 5]} series="lib-c2" size={5.5} title="admissible crossing with Social Security" />
            <ChartMarker c={c} at={[b0, 5]} series="lib-c1" shape="ring" size={5.5} title="inadmissible crossing without Social Security" />
            <ChartMarker c={c} at={[b1, 5]} series="lib-c2" shape="ring" size={5.5} title="inadmissible crossing with Social Security" />
            <Lbl c={c} at={[a0, 3.1]} dx={6} dy={4} series="lib-c1" size={11} bold>{pLabel(a0)}</Lbl>
            <Lbl c={c} at={[a1, 1.7]} dx={6} dy={4} series="lib-c2" size={11} bold>{pLabel(a1)}</Lbl>
            <Lbl c={c} at={[1.1, 1]} size={11}>p ≥ 1: land would be</Lbl>
            <Lbl c={c} at={[1.1, 1]} dy={13} size={11}>infinitely valuable</Lbl>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">No Social Security: T₀(p) = 1.5/p + 2 + 0.5p</LegendItem>
        <LegendItem series="lib-c2">With Social Security: T₁(p) = 1/p + 2 + p</LegendItem>
        <li>Filled markers: admissible crossings (p &lt; 1). Hollow markers: inadmissible crossings at p = {fmt(b1, 2)} and p = {fmt(b0, 2)}.</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f6-4 ───────────────────────── */

function steps(path: number[]): [Pt, Pt][] {
  // from (r_k, r_k) on the diagonal up to the curve, then across to the diagonal
  const out: [Pt, Pt][] = []
  for (let k = 0; k < path.length - 1; k++) {
    const r = path[k]
    const n = path[k + 1]
    out.push([[r, r], [r, n]])
    if (n > 0) out.push([[r, n], [n, n]])
  }
  return out
}

function F64Fig() {
  const curve = useMemo(() => sample(hMap, 0.43, 7, 260), [])
  const pathA = useMemo(() => cobweb(0.56, 5), [])
  const pathB = useMemo(() => cobweb(0.54), [])
  const sa = useMemo(() => steps(pathA), [pathA])
  const sb = useMemo(() => steps(pathB), [pathB])
  const [lo, hi] = RHO_FIXED
  const crossAt: Pt = [pathB[pathB.length - 2], pathB[pathB.length - 1]]
  return (
    <Fig
      id="f6-4"
      number="6.4"
      title="Why the symmetric guess is forced: the price-ratio dynamics have only one path consistent with positive prices and a finite land price."
      note="Each step goes up to the curve h and across to the diagonal, turning one price ratio into the next. Starting just above the low fixed point the ratios climb towards 5.45, where the land's value would be infinite; starting just below they turn negative. Only the low fixed point is an equilibrium."
      evidence="FORMAL MODEL"
    >
      <ChartPlot
        x={[0, 7]}
        y={[-1, 7]}
        xTicks={[0, 1, 2, 3, 4, 5, 6, 7]}
        yTicks={[-1, 0, 1, 2, 3, 4, 5, 6, 7]}
        xLabel="ρ_t"
        yLabel="ρ_(t+1)"
        label={`Cobweb diagram of the map ρ_(t+1) = 6 − 3/ρ_t with the 45-degree line. The fixed points are ${fmt(lo, 4)} (the equilibrium) and ${fmt(hi, 4)} (land worth infinity). The path from 0.56 climbs through 0.6429, 1.3333, 3.75 and 5.2 towards 5.4495. The path from 0.54 falls to 0.4444 and then to the negative ratio −0.75, which is impossible.`}
        height={(w) => Math.min(460, Math.max(320, w * 0.8))}
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              <Trace pts={[[0, 0], [7, 7]]} c={c} series="muted" width={1.5} />
              <Trace pts={curve} c={c} series="lib-c1" width={2.75} />
            </ClipBox>
            <VRule c={c} x={1} series="muted" dotted dashed={false} />
            <Lbl c={c} at={[1, 7]} dx={6} dy={14} size={11}>above 1: discounting</Lbl>
            <Lbl c={c} at={[1, 7]} dx={6} dy={27} size={11}>turns into growth</Lbl>
            {sa.map(([a, b], i) => (
              <Arr key={`a${i}`} c={c} from={a} to={b} series="lib-c2" width={1.75} />
            ))}
            {sb.map(([a, b], i) => (
              <Arr key={`b${i}`} c={c} from={a} to={b} series="lib-c3" width={1.75} />
            ))}
            <ChartMarker c={c} at={crossAt} series="lib-c4" shape="cross" size={7} title="negative price: impossible" />
            <Lbl c={c} at={crossAt} dx={11} dy={4} series="lib-c4" size={11} bold>negative price: impossible</Lbl>
            <ChartMarker c={c} at={[lo, lo]} series="lib-ink" size={5} title="low fixed point" />
            <ChartMarker c={c} at={[hi, hi]} series="lib-ink" shape="ring" size={5.5} title="high fixed point" />
            <Lbl c={c} at={[lo, lo]} dx={12} dy={20} bold size={11}>equilibrium 0.5505</Lbl>
            <Lbl c={c} at={[hi, hi]} anchor="end" dx={-4} dy={-24} bold size={11}>5.4495: land</Lbl>
            <Lbl c={c} at={[hi, hi]} anchor="end" dx={-4} dy={-11} bold size={11}>worth infinity</Lbl>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">h(ρ) = 6 − 3/ρ</LegendItem>
        <LegendItem series="lib-c2">Path from ρ₂ = 0.56: 0.6429, 1.3333, 3.75, 5.2, 5.4231 …</LegendItem>
        <LegendItem series="lib-c3">Path from ρ₂ = 0.54: 0.4444, −0.75 (stop)</LegendItem>
        <li>The grey diagonal is ρ_(t+1) = ρ_t; the filled circle is the low fixed point, the hollow circle the high one.</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i6-1 ───────────────────────── */

function I61Fig() {
  const [prm, setPrm] = useState<OlgParams>(OLG_DEFAULTS)
  const [shown, setShown] = useState<OlgParams>(OLG_DEFAULTS)
  const set = (k: keyof OlgParams) => (v: number) => {
    const next = { ...prm, [k]: v }
    setPrm(next)
    if (next.b < next.n * next.y) setShown(next)
  }
  const reset = () => {
    setPrm(OLG_DEFAULTS)
    setShown(OLG_DEFAULTS)
  }
  const invalid = !(prm.b < prm.n * prm.y)
  const r = useMemo(() => olg(shown), [shown])
  const ghost = useMemo(() => olg({ ...shown, b: 0 }), [shown])
  const nn = shown.n
  const pMax = 3 / nn
  const demandPts = useMemo(() => sample((p) => olgDemand(shown, p), 0.05, pMax, 240), [shown, pMax])
  const ghostPts = useMemo(() => sample((p) => olgDemand({ ...shown, b: 0 }, p), 0.05, pMax, 240), [shown, pMax])
  const yMax = 3 * r.S
  const yt = niceTicks(0, yMax, 5)
  const pt = niceTicks(0.05, pMax, 6)
  const ok = r.status === 'ok'
  const uBars: { x: number; v: number; s: 'lib-c1' | 'lib-c2'; t: string }[] = []
  if (ok && ghost.U !== null) uBars.push({ x: 1, v: ghost.U, s: 'lib-c2', t: 'with b = 0' })
  if (ok && r.U !== null) uBars.push({ x: 2, v: r.U, s: 'lib-c1', t: 'with current b' })
  const uMax = Math.max(0.1, ...uBars.map((b) => b.v)) * 1.2
  const ut = niceTicks(0, uMax, 4)
  return (
    <Fig
      id="i6-1"
      number="6.5"
      kind="Interactive"
      title="A stationary overlapping generations economy with land: change patience, endowments, land, growth and Social Security, and watch the interest rate, the land price and welfare."
      note="The curve is the total demand for apples at a typical date (per old person) and the line is the supply; their crossing below 1/n is the stationary equilibrium. Move b to see Social Security raise the interest rate, lower the land price and lower a typical generation's utility, while generation 0 eats more."
    >
      {invalid ? <p className="mb-3 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">the tax b/n exceeds the young&apos;s endowment: choose b &lt; n y (results below stay at the last valid state)</p> : null}
      {r.status === 'no-land' ? (
        <p className="mb-3 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">
          no land: p = 1/n is a root and Theorem 6.4 does not apply (Samuelson&apos;s case). Roots of g: {r.roots ? `${fmt(r.roots[0], 4)} and ${fmt(r.roots[1], 4)}` : '—'}.
        </p>
      ) : null}
      {r.status === 'no-equilibrium' ? <p className="mb-3 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">{r.roots ? 'land price unbounded' : 'no stationary equilibrium'}</p> : null}
      <PanelGrid>
        <Panel title="Demand against supply per old person">
          <ChartPlot
            x={[0.05, pMax]}
            y={[0, yt[yt.length - 1]]}
            xTicks={pt}
            yTicks={yt}
            xFormat={(v) => fmt(v, v % 1 ? 1 : 0)}
            yFormat={(v) => fmt(v, v % 1 ? 1 : 0)}
            xLabel="p (price of a next-period apple)"
            yLabel="apples per old person"
            label={`Total demand per old person against p from 0.05 to ${fmt(pMax, 2)} and the supply ${fmt(r.S, 2)}. ${ok ? `They cross at p = ${fmt(r.p!, 4)}.` : 'There is no admissible crossing.'} The region p of at least 1/n = ${fmt(1 / nn, 3)} is shaded: land price infinite.`}
            height={(w) => Math.min(380, Math.max(270, w * 0.78))}
          >
            {(c) => (
              <g>
                <rect x={c.sx(1 / nn)} y={c.box.t} width={Math.max(0, c.box.r - c.sx(1 / nn))} height={c.box.b - c.box.t} style={{ fill: 'var(--color-ink-muted)', fillOpacity: 0.1 }} />
                <ClipBox c={c}>
                  <Trace pts={ghostPts} c={c} series="lib-c2" width={2} opacity={0.4} />
                  <Trace pts={demandPts} c={c} series="lib-c1" width={2.75} />
                </ClipBox>
                <HRule c={c} y={r.S} series="muted" />
                <Lbl c={c} at={[pMax, r.S]} anchor="end" dx={-4} dy={-6} size={11}>{`supply S = ${fmt(r.S, 2)}`}</Lbl>
                {ok && ghost.p !== null && shown.b > 0 ? <ChartMarker c={c} at={[ghost.p, r.S]} series="lib-c2" shape="ring" size={5} title="equilibrium with b = 0" /> : null}
                {ok ? (
                  <g>
                    <ChartMarker c={c} at={[r.p!, r.S]} series="lib-c3" size={5.5} title="equilibrium" />
                    <Lbl c={c} at={[r.p!, r.S]} dx={9} dy={-10} series="lib-c3" size={11} bold>{`p* = ${fmt(r.p!, 4)}`}</Lbl>
                  </g>
                ) : null}
                <Lbl c={c} at={[1 / nn, 0]} dx={4} dy={-8} size={11}>p ≥ 1/n: land price infinite</Lbl>
              </g>
            )}
          </ChartPlot>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
            <LegendItem series="lib-c1">Demand at the current settings</LegendItem>
            <LegendItem series="lib-c2">Faint: demand with b = 0 (ring: its equilibrium)</LegendItem>
            <LegendItem series="lib-c3">Equilibrium</LegendItem>
          </ul>
        </Panel>
        <Panel title="Utility of a typical generation">
          {uBars.length ? (
            <ChartPlot
              x={[0, 3]}
              y={[0, ut[ut.length - 1]]}
              xTicks={[1, 2]}
              yTicks={ut}
              xFormat={(v) => (v === 1 ? 'b = 0' : 'current b')}
              yFormat={(v) => fmt(v, v % 1 ? 1 : 0)}
              yLabel="utility U"
              label={`Utility of a typical generation: ${fmt(ghost.U!, 4)} with b = 0 and ${fmt(r.U!, 4)} with the current b.`}
              height={(w) => Math.min(380, Math.max(270, w * 0.78))}
            >
              {(c) => (
                <g>
                  {uBars.map((b) => (
                    <g key={b.t}>
                      <SBar c={c} x={b.x} w={0.9} to={b.v} series={b.s} title={`${b.t}: ${fmt(b.v, 4)}`} />
                      <Lbl c={c} at={[b.x, b.v]} anchor="middle" dy={-6} size={11}>{fmt(b.v, 4)}</Lbl>
                    </g>
                  ))}
                </g>
              )}
            </ChartPlot>
          ) : (
            <p className="text-sm text-ink-muted">No utility to compare: there is no stationary equilibrium with land for these inputs.</p>
          )}
        </Panel>
      </PanelGrid>
      <div className="mt-5">
        <ControlGrid max={3}>
          <StrictSliderField name="a" label="Weight on young consumption a" value={prm.a} min={0.2} max={0.8} step={0.01} onChange={set('a')} format={(v) => fmt(v, 2)} />
          <StrictSliderField name="y" label="Endowment when young y" value={prm.y} min={1} max={6} step={0.1} unit="apples" onChange={set('y')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="o" label="Endowment when old o" value={prm.o} min={0.1} max={4} step={0.1} unit="apples" onChange={set('o')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="δ" label="Land output δ per young person per date" value={prm.delta} min={0} max={3} step={0.1} unit="apples" onChange={set('delta')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="n" label="Young per old, n" value={prm.n} min={0.5} max={3} step={0.1} onChange={set('n')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="b" label="Social Security transfer b per old person" value={prm.b} min={0} max={3} step={0.05} unit="apples" onChange={set('b')} format={(v) => fmt(v, 2)} />
        </ControlGrid>
        <div className="mt-4">
          <ResetButton onClick={reset} />
        </div>
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="Price ratio p*" value={f4(r.p)} emphasis />
          <Stat label="Interest factor 1 + r" value={r.oneR === null ? '—' : fmt(r.oneR, 3)} sub={r.r === null ? undefined : `r = ${pc1(r.r)} per period`} />
          <Stat label="r per year (30-year period)" value={pc2(r.rYear)} />
          <Stat
            label="n p*"
            value={r.np === null ? '—' : fmt(r.np, 3)}
            sub={r.np !== null && r.np < 1 ? <span style={{ color: 'var(--lib-c3)' }} className="font-semibold">1 + r &gt; n</span> : undefined}
          />
          <Stat label="Young consumption Y" value={f4(r.Y)} />
          <Stat label="Old consumption Z" value={f4(r.Z)} />
          <Stat label="Land price π" value={f4(r.land)} />
          <Stat label="Utility U" value={f4(r.U)} sub={`U at b = 0: ${f4(ghost.U)}`} />
          <Stat label="Generation 0 consumes" value={f4(r.gen0)} />
          <Stat label="PV of Social Security per young person" value={r.pvScheme === null ? '—' : signed(r.pvScheme, 4)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i6-2 ───────────────────────── */

function I62Fig() {
  const [prm, setPrm] = useState<AltParams>(ALT_DEFAULTS)
  const [good, setGood] = useState<AltParams>(ALT_DEFAULTS)
  const set = (k: keyof AltParams) => (v: number) => {
    const next = { ...prm, [k]: v }
    setPrm(next)
    if (alternating(next)) setGood(next)
  }
  const reset = () => {
    setPrm(ALT_DEFAULTS)
    setGood(ALT_DEFAULTS)
  }
  const live = useMemo(() => alternating(prm), [prm])
  const e = useMemo(() => live ?? alternating(good), [live, good])
  const stale = live === null
  const base = useMemo(() => alternating({ ...(live ? prm : good), m: 1 }), [live, prm, good])
  const path = useMemo(() => (e ? altPath(e) : []), [e])
  const pricePts = path.map((p) => [p.t, p.price] as Pt)
  const priceMax = Math.max(1, ...path.map((p) => p.price), base?.piS ?? 0) * 1.15
  const pT = niceTicks(0, priceMax, 4)
  const rates = path.map((p) => p.rate * 100)
  const rLo = Math.min(0, ...rates)
  const rHi = Math.max(1, ...rates)
  const rT = niceTicks(rLo * 1.1 - (rLo < 0 ? 5 : 0), rHi * 1.1, 5)
  const uMax = e ? Math.max(e.Us, e.Ub) * 1.2 : 1
  const uT = niceTicks(0, uMax, 4)
  const xT = (w: number): number[] => (w < 420 ? [1, 4, 8, 12] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])
  return (
    <Fig
      id="i6-2"
      number="6.6"
      kind="Interactive"
      title="Alternating big and small generations: interest rates and land prices that rise and fall predictably, with everyone rational."
      note="Odd dates have a small young generation, even dates a big one. The land price is high when the big generation is young and saving, low when it is old and selling, and in every period the land earns exactly that period's interest rate, so the predictable swings are not arbitrage opportunities."
    >
      {stale ? <p className="mb-3 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">no equilibrium with a finite land price for these parameters (the plots below show the last valid state, greyed out)</p> : null}
      {prm.m === 1 && !stale ? <p className="mb-3 text-sm text-ink" role="status">equal generations: the base economy</p> : null}
      {e ? (
        <div className={stale ? 'opacity-45' : undefined}>
          <PanelGrid>
            <Panel title="Land price at each date">
              <ChartPlot
                x={[0.5, 12.5]}
                y={[0, pT[pT.length - 1]]}
                xTicks={xT}
                yTicks={pT}
                yFormat={(v) => fmt(v, v % 1 ? 1 : 0)}
                yLabel="land price"
                label={`Land price at dates 1 to 12, alternating between ${fmt(e.piS, 4)} at odd dates (small generation young) and ${fmt(e.piB, 4)} at even dates (big generation young). A dashed line marks the base-economy price ${base ? fmt(base.piS, 4) : '—'}.`}
                height={(w) => Math.min(280, Math.max(210, w * 0.5))}
              >
                {(c) => (
                  <g>
                    {base ? <HRule c={c} y={base.piS} series="muted" /> : null}
                    <Trace pts={pricePts} c={c} series="lib-c1" width={2.5} />
                    {pricePts.map((p) => (
                      <ChartMarker key={p[0]} c={c} at={p} series="lib-c1" size={4} title={`date ${p[0]}: ${fmt(p[1], 4)}`} />
                    ))}
                    {base ? <Lbl c={c} at={[12.5, base.piS]} anchor="end" dx={-4} dy={-6} size={11}>base economy (m = 1)</Lbl> : null}
                  </g>
                )}
              </ChartPlot>
            </Panel>
            <Panel title="Interest rate per period">
              <ChartPlot
                x={[0.5, 12.5]}
                y={[rT[0], rT[rT.length - 1]]}
                xTicks={xT}
                yTicks={rT}
                yFormat={(v) => `${fmt(v, 0)}%`}
                xLabel="date t"
                yLabel="rate from t to t + 1"
                label={`Interest rate from each date to the next for dates 1 to 12: ${fmt(e.rS * 100, 1)} percent after odd dates and ${fmt(e.rB * 100, 1)} percent after even dates.`}
                height={(w) => Math.min(280, Math.max(210, w * 0.5))}
              >
                {(c) => (
                  <g>
                    <HRule c={c} y={0} series="lib-ink" dashed={false} width={1.5} />
                    {path.map((p) => (
                      <SBar key={p.t} c={c} x={p.t} w={0.6} to={p.rate * 100} series={p.rate < 0 ? 'lib-c4' : 'lib-c2'} title={`date ${p.t}: ${fmt(p.rate * 100, 1)}%`} />
                    ))}
                  </g>
                )}
              </ChartPlot>
            </Panel>
          </PanelGrid>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
            <LegendItem series="lib-c1">Land price (small generation young at odd dates, big at even dates)</LegendItem>
            <LegendItem series="lib-c2">Interest rate per period</LegendItem>
            <LegendItem series="lib-c4">Negative rate</LegendItem>
          </ul>
          <Panel title="Utility per person">
            <ChartPlot
              x={[0, 3]}
              y={[0, uT[uT.length - 1]]}
              xTicks={[1, 2]}
              yTicks={uT}
              xFormat={(v) => (v === 1 ? 'small' : 'big')}
              yFormat={(v) => fmt(v, v % 1 ? 1 : 0)}
              yLabel="utility"
              label={`Utility per person: small generation ${fmt(e.Us, 4)}, big generation ${fmt(e.Ub, 4)}.`}
              height={(w) => Math.min(260, Math.max(200, w * 0.45))}
            >
              {(c) => (
                <g>
                  <SBar c={c} x={1} w={0.8} to={e.Us} series="lib-c1" title={`small: ${fmt(e.Us, 4)}`} />
                  <SBar c={c} x={2} w={0.8} to={e.Ub} series="lib-c2" title={`big: ${fmt(e.Ub, 4)}`} />
                  <Lbl c={c} at={[1, e.Us]} anchor="middle" dy={-6} size={11}>{fmt(e.Us, 4)}</Lbl>
                  <Lbl c={c} at={[2, e.Ub]} anchor="middle" dy={-6} size={11}>{fmt(e.Ub, 4)}</Lbl>
                </g>
              )}
            </ChartPlot>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
              <LegendItem series="lib-c1">Small generation U_s</LegendItem>
              <LegendItem series="lib-c2">Big generation U_b</LegendItem>
            </ul>
          </Panel>
        </div>
      ) : null}
      <div className="mt-5">
        <ControlGrid max={3}>
          <StrictSliderField name="m" label="Size of the big generation m" value={prm.m} min={1} max={4} step={0.1} unit="persons" onChange={set('m')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="D" label="Land dividend D per date" value={prm.D} min={0.5} max={3} step={0.1} unit="apples" onChange={set('D')} format={(v) => fmt(v, 1)} />
          <StrictSliderField name="a" label="Weight on young consumption a" value={prm.a} min={0.3} max={0.7} step={0.01} onChange={set('a')} format={(v) => fmt(v, 2)} />
        </ControlGrid>
        <p className="mt-3 text-sm text-ink-muted">Fixed: endowment when young y = {ALT_Y}, when old o = {ALT_O} (not editable).</p>
        <div className="mt-4">
          <ResetButton onClick={reset} />
        </div>
      </div>
      {e ? (
        <div className="mt-5">
          <StatGrid cols={3}>
            <Stat label="Price ratio p_s (across a small generation)" value={f4(e.pS)} />
            <Stat label="Price ratio p_b (across a big generation)" value={f4(e.pB)} />
            <Stat label="Product p_s p_b" value={f4(e.prod)} />
            <Stat label="Interest rate r_s" value={pc1(e.rS)} sub={`${pc2(e.rSYear)} per year`} />
            <Stat label="Interest rate r_b" value={pc1(e.rB)} sub={`${pc2(e.rBYear)} per year`} />
            <Stat label="Land prices π_S, π_B" value={`${f4(e.piS)}, ${f4(e.piB)}`} />
            <Stat label="Utility per person U_s, U_b" value={`${f4(e.Us)}, ${f4(e.Ub)}`} />
            <Stat label="Return check (π_B + D)/π_S" value={f4(e.retS)} sub={`1/p_s = ${f4(1 / e.pS)}`} />
            <Stat label="Return check (π_S + D)/π_B" value={f4(e.retB)} sub={`1/p_b = ${f4(1 / e.pB)}`} />
          </StatGrid>
          {e.rB < 0 || e.rS < 0 ? (
            <Lines>
              <p>negative interest rate for one period; land price still finite because p_s p_b = {fmt(e.prod, 4)} &lt; 1</p>
            </Lines>
          ) : null}
        </div>
      ) : null}
    </Fig>
  )
}

export function Ch06Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f6-1':
      return <F61Fig />
    case 'f6-2':
      return <F62Fig />
    case 'f6-3':
      return <F63Fig />
    case 'f6-4':
      return <F64Fig />
    case 'i6-1':
      return <I61Fig />
    case 'i6-2':
      return <I62Fig />
    default:
      return null
  }
}
