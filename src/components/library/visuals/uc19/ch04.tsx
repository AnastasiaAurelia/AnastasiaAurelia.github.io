import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, seriesColour } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, DragPoint, Plane, PlaneText, PolyLine, StrictSliderField, usePlane } from '@/components/library/viz-kit'
import { Chip } from '../uc13/shared'
import { ClipBox, Dot, FineSliderField, Fig, Key, Lbl, Lines, Panel, PanelGrid, Reading, Seg, Trace, VRule, fixed, narrow, snum, ticks } from './shared'
import {
  F41_WORKERS,
  F42_LONG,
  F43_ROWS,
  F44,
  I41_DEFAULT,
  I41_DELTA_RANGE,
  I41_GAMMA_RANGE,
  I41_PRESETS,
  I42_DEFAULT,
  biasTone,
  gammaOffChart,
  groupControl,
  longLine,
  ovb,
  ovbSentence,
  profile,
  profilePeak,
  profileSlope,
  regressionAnatomy,
  tangentAt10,
  type GroupIn,
} from './math-ch04'

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'f4-1':
      return <F41Fig />
    case 'i4-2':
      return <I42Fig />
    case 'f4-2':
      return <F42Fig />
    case 'i4-1':
      return <I41Fig />
    case 'f4-3':
      return <F43Fig />
    case 'f4-4':
      return <F44Fig />
    default:
      return null
  }
}

const wageTicks = ticks(8, 36, 4)
const sizeFor = (w: number) => Math.round(Math.min(380, Math.max(300, w * 0.95)))

/* ───────────────────────── f4-1 ───────────────────────── */

/** Label offsets (px) that keep the six worker numbers apart in each panel. */
const LEFT_OFF: [number, number][] = [[6, -6], [7, 13], [7, -6], [6, -6], [6, -6], [-12, 4]]
const RIGHT_OFF: [number, number][] = [[6, -6], [6, -6], [6, -6], [6, -6], [6, -6], [6, -6]]

function F41Fig() {
  const a = regressionAnatomy()
  const short = a.short
  const partial = a.partial
  const r = a.resid
  const sa = short.alpha as number
  const sb = short.beta as number
  const pa = partial.alpha as number
  const pb = partial.beta as number
  const mk = (kind: 'left' | 'right') => (c: Parameters<typeof Dot>[0]['c']) => {
    const off = kind === 'left' ? LEFT_OFF : RIGHT_OFF
    return (
      <g>
        {F41_WORKERS.map((w, i) => {
          const x = kind === 'left' ? w.S : r[i]
          return (
            <g key={i}>
              <Dot c={c} at={[x, w.Y]} r={4.5} series="lib-c1" />
              <Lbl c={c} at={[x, w.Y]} dx={off[i][0]} dy={off[i][1]} size={11} bold={i >= 4}>
                {i + 1}
              </Lbl>
            </g>
          )
        })}
      </g>
    )
  }
  const left = mk('left')
  const right = mk('right')
  return (
    <Fig
      id="f4-1"
      number="4.1"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Regression anatomy: the multivariate schooling coefficient is the slope of wages on the part of schooling the test score does not explain."
      note="Left: wages against years of schooling, with the short regression line. Right: the same wages against the part of schooling not predicted by the test score (the residual from regressing schooling on the score). The slope on the right equals the coefficient on schooling in the regression of wages on schooling and the score."
    >
      <PanelGrid>
        <Panel title="Wages against schooling (short regression)">
          <ChartPlot
            x={[9, 21]}
            y={[8, 36]}
            xTicks={(w) => (w < 300 ? ticks(9, 21, 4) : ticks(9, 21, 2))}
            yTicks={wageTicks}
            xLabel="Years of schooling S"
            yLabel="Hourly wage Y (dollars)"
            height={sizeFor}
            label={`Six workers, wage against years of schooling. The short regression line is y = ${fixed(sa, 1)} + ${fixed(sb, 2)} x, slope ${fixed(sb, 2)}.`}
          >
            {(c) => (
              <ClipBox c={c}>
                <Trace pts={[[9, sa + sb * 9], [21, sa + sb * 21]]} c={c} series="lib-c2" width={2.5} />
                {left(c)}
                <Lbl c={c} at={[21, 13]} dx={-4} anchor="end" size={11} series="lib-c2" bold>
                  short slope {fixed(sb, 2)}
                </Lbl>
              </ClipBox>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Wages against the schooling residual">
          <ChartPlot
            x={[-3, 5]}
            y={[8, 36]}
            xTicks={(w) => (w < 300 ? ticks(-2, 4, 2) : ticks(-3, 5, 1))}
            yTicks={wageTicks}
            xLabel="Schooling residual (S given test score)"
            yLabel="Hourly wage Y (dollars)"
            height={sizeFor}
            label={`The same six wages against the schooling residual ${r.map((v) => fixed(v, 0)).join(', ')}. The regression line is y = ${fixed(pa, 0)} + ${fixed(pb, 0)} x, slope ${fixed(pb, 0)}, the multivariate coefficient on schooling. Worker 2 has residual 0 and no weight.`}
          >
            {(c) => (
              <ClipBox c={c}>
                <Trace pts={[[-3, pa - 3 * pb], [5, pa + 5 * pb]]} c={c} series="lib-c3" width={2.5} />
                {right(c)}
                <Lbl c={c} at={[5, 20.4]} dx={-4} anchor="end" size={11} series="lib-c3" bold>
                  slope {fixed(pb, 0)}
                </Lbl>
                <Lbl c={c} at={[1, 11]} anchor="middle" size={11}>
                  worker 2: residual 0,
                </Lbl>
                <Lbl c={c} at={[1, 9]} anchor="middle" size={11}>
                  no weight
                </Lbl>
              </ClipBox>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Workers 1 to 6 (workers 5 and 6 in bold in both panels)' },
          { series: 'lib-c2', text: `Short regression, slope ${fixed(sb, 2)}` },
          { series: 'lib-c3', text: `Slope ${fixed(pb, 0)} = multivariate coefficient on schooling (passes through (0, ${fixed(pa, 0)}))` },
        ]}
      />
      <Reading items={[`Schooling residuals S − 12 − A: ${r.map((v) => snum(v, 0)).join(', ')}. Worker 2 has residual 0 and therefore no weight in the right-hand slope.`]} />
    </Fig>
  )
}

/* ───────────────────────── i4-2 ───────────────────────── */

function ShareBar({ shares }: { shares: [number, number] | null }) {
  if (!shares) return <p className="text-sm text-ink-muted">No weights to show.</p>
  const label = `Weight shares: group 1 ${fixed(shares[0], 4)}, group 2 ${fixed(shares[1], 4)}.`
  return (
    <div role="img" aria-label={label}>
      <div className="flex h-8 w-full overflow-hidden rounded-sm border border-line-strong">
        <div style={{ width: `${shares[0] * 100}%`, background: seriesColour('lib-c3') }} />
        <div style={{ width: `${shares[1] * 100}%`, background: seriesColour('lib-c4') }} />
      </div>
      <p className="mt-1 flex flex-wrap gap-x-4 text-sm text-ink-muted">
        <span>
          <Chip series="lib-c3" /> Group 1: {fixed(shares[0], 4)}
        </span>
        <span>
          <Chip series="lib-c4" /> Group 2: {fixed(shares[1], 4)}
        </span>
      </p>
    </div>
  )
}

function I42Fig() {
  const [g, setG] = useState<[GroupIn, GroupIn]>(I42_DEFAULT)
  const r = useMemo(() => groupControl(g), [g])
  const set = (i: 0 | 1, patch: Partial<GroupIn>) => setG((cur) => (i === 0 ? [{ ...cur[0], ...patch }, cur[1]] : [cur[0], { ...cur[1], ...patch }]))
  const equalNeeded = g[1].m0 + (g[0].m1 - g[0].m0)
  const equalOk = equalNeeded >= 0 && equalNeeded <= 150
  const means = [g[0].m1, g[0].m0, g[1].m1, g[1].m0]
  const lo = Math.min(...means) - 5
  const hi = Math.max(...means) + 5
  const total = g[0].n + g[1].n
  const split = g[0].n / total
  const bands: [number, number][] = [[0, split], [split, 1]]
  const deltas = r.groups.map((q) => q.delta).filter((d): d is number => d !== null)
  const nlLo = deltas.length ? Math.min(...deltas) - 1 : 0
  const nlHi = deltas.length ? Math.max(...deltas) + 1 : 1
  const rawText = r.raw === null ? null : fixed(r.raw, 4)
  const groupField = (i: 0 | 1) => {
    const n = i + 1
    return (
      <Panel title={`Group ${n}`}>
        <ControlGrid max={2}>
          <StrictSliderField name={`Group ${n} size n`} label={`Group ${n} size n${n}`} value={g[i].n} min={10} max={1000} step={5} onChange={(v) => set(i, { n: v })} format={(v) => String(v)} />
          <StrictSliderField name={`Group ${n} treated share p`} label={`Group ${n} treated share p${n}`} value={g[i].p} min={0} max={1} step={0.01} onChange={(v) => set(i, { p: v })} format={(v) => fixed(v, 2)} />
          <StrictSliderField name={`Group ${n} treated mean m1`} label={`Group ${n} treated mean`} value={g[i].m1} min={0} max={150} step={1} onChange={(v) => set(i, { m1: v })} format={(v) => String(v)} />
          <StrictSliderField name={`Group ${n} untreated mean m0`} label={`Group ${n} untreated mean`} value={g[i].m0} min={0} max={150} step={1} onChange={(v) => set(i, { m0: v })} format={(v) => String(v)} />
        </ControlGrid>
      </Panel>
    )
  }
  return (
    <Fig
      id="i4-2"
      number="4.2"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Control by comparing within groups: how regression with group dummies weights the within-group differences."
      note="Each group compares its own treated and untreated members (the vertical segments). Regression with a dummy for each group averages these within-group differences, giving most weight to large groups with a treated share near one half; the raw difference also compares across groups and absorbs their different earnings levels."
    >
      <PanelGrid>
        {groupField(0)}
        {groupField(1)}
      </PanelGrid>
      <ButtonRow label="Presets">
        <ActionButton disabled={!equalOk} onClick={() => set(1, { m1: equalNeeded })}>
          Equal effects
        </ActionButton>
        <ResetButton onClick={() => setG(I42_DEFAULT)} />
      </ButtonRow>
      {!equalOk ? <p className="mt-2 text-sm text-accent">Equal effects would need group 2 treated mean {fixed(equalNeeded, 0)}, outside 0 to 150: change an untreated mean first.</p> : null}
      <div className="mt-6">
        <ChartPlot
          x={[0, 1]}
          y={[lo, hi]}
          xTicks={[]}
          yTicks={ticks(Math.ceil(lo / 10) * 10, Math.floor(hi / 10) * 10, 10)}
          yFormat={(v) => fixed(v, 0)}
          yLabel="Mean earnings (thousand dollars)"
          padBottom={0}
          height={(w) => Math.round(Math.min(380, Math.max(300, w * 0.6)))}
          label={`Mean earnings of treated and untreated members in two groups. Group 1 (${g[0].n} people): treated ${g[0].m1}, untreated ${g[0].m0}. Group 2 (${g[1].n} people): treated ${g[1].m1}, untreated ${g[1].m0}. Band widths are proportional to group size.`}
        >
          {(c) => (
            <g>
              {bands.map(([a, b], i) => {
                const centre = (a + b) / 2
                const q = r.groups[i]
                const d = q.delta
                const cx = c.sx(centre)
                const near = cx > c.box.r - 70
                return (
                  <g key={i}>
                    <rect x={c.sx(a)} y={c.box.t} width={Math.max(0, c.sx(b) - c.sx(a))} height={c.box.b - c.box.t} style={{ fill: 'var(--color-ink)', fillOpacity: i === 0 ? 0.05 : 0.1 }} />
                    <HaloText x={i === 0 ? c.sx(a) + 4 : c.sx(b) - 4} y={c.box.b + 16} anchor={i === 0 ? 'start' : 'end'} size={11} bold>
                      Group {i + 1}
                    </HaloText>
                    <Seg c={c} a={[centre, g[i].m0]} b={[centre, g[i].m1]} series={d === null ? 'muted' : 'lib-ink'} width={d === null ? 1.25 : 2.5} dashed={d === null} />
                    <Dot c={c} at={[centre, g[i].m1]} r={6} series="lib-c1" hollow={q.treated === 0} />
                    <Dot c={c} at={[centre, g[i].m0]} r={6} series="lib-c2" hollow={q.untreated === 0} />
                    <Lbl c={c} at={[centre, (g[i].m1 + g[i].m0) / 2]} dx={near ? -10 : 10} anchor={near ? 'end' : 'start'} dy={4} size={11} bold series={d === null ? 'muted' : undefined}>
                      {d === null ? 'no comparison' : `Δ${i + 1} = ${fixed(d, 2)}`}
                    </Lbl>
                  </g>
                )
              })}
            </g>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c1', text: 'Treated mean (hollow: nobody treated)' },
            { series: 'lib-c2', text: 'Untreated mean (hollow: nobody untreated)' },
            { series: 'lib-ink', text: 'Within-group difference Δ (dashed grey: no comparison). Band width ∝ group size' },
          ]}
        />
      </div>
      <div className="mt-4">
        <p className="mb-1 text-sm text-ink">Weight shares w = n p (1 − p)</p>
        <ShareBar shares={r.weightShares} />
      </div>
      <StatGrid cols={2} className="mt-4">
        <Stat label="Raw difference" value={rawText ?? '—'} emphasis sub={rawText === null ? 'Raw difference not defined: no treated (or no untreated) people' : undefined} />
        <Stat label="Controlled (regression) estimate" value={r.controlled === null ? '—' : fixed(r.controlled, 4)} emphasis sub={r.controlled === null ? 'No group contains both treated and untreated people: the controlled estimate is not defined' : undefined} />
      </StatGrid>
      <div className="mt-4">
        {deltas.length ? (
          <ChartPlot
            x={[nlLo, nlHi]}
            y={[0, 1]}
            xTicks={(w) => {
              const t = [...new Set(deltas.map((d) => Number(d.toFixed(4))))].sort((p, q) => p - q)
              return t.filter((v, k) => k === 0 || ((v - t[k - 1]) / (nlHi - nlLo)) * w > 44)
            }}
            yTicks={[]}
            xFormat={(v) => fixed(v, 2)}
            xLabel="Within-group differences Δ (ticks) and the controlled estimate (diamond)"
            height={() => 96}
            label={`Number line from ${fixed(nlLo, 2)} to ${fixed(nlHi, 2)} with the within-group differences${r.controlled === null ? '' : ` and the controlled estimate ${fixed(r.controlled, 4)} between them`}.`}
          >
            {(c) => (
              <g>
                {deltas.map((d, k) => (
                  <Seg key={k} c={c} a={[d, 0.3]} b={[d, 0.7]} series="lib-ink" width={2.5} />
                ))}
                {r.controlled !== null ? (
                  <g>
                    <polygon points={`${c.sx(r.controlled)},${c.sy(0.85)} ${c.sx(r.controlled) + 7},${c.sy(0.5)} ${c.sx(r.controlled)},${c.sy(0.15)} ${c.sx(r.controlled) - 7},${c.sy(0.5)}`} style={{ fill: seriesColour('lib-c3'), stroke: 'var(--color-paper)' }} />
                  </g>
                ) : null}
              </g>
            )}
          </ChartPlot>
        ) : null}
      </div>
      <StatGrid cols={3} className="mt-4">
        <Stat label="Treated mean" value={r.treatedMean === null ? '—' : fixed(r.treatedMean, 4)} />
        <Stat label="Untreated mean" value={r.untreatedMean === null ? '—' : fixed(r.untreatedMean, 4)} />
        <Stat label="Δ₁, Δ₂" value={`${r.groups[0].delta === null ? '—' : fixed(r.groups[0].delta, 2)}, ${r.groups[1].delta === null ? '—' : fixed(r.groups[1].delta, 2)}`} />
        <Stat label="Weights w₁, w₂" value={`${fixed(r.groups[0].weight, 2)}, ${fixed(r.groups[1].weight, 2)}`} />
        <Stat label="Weight shares" value={r.weightShares ? `${fixed(r.weightShares[0], 4)}, ${fixed(r.weightShares[1], 4)}` : '—'} />
        <Stat label="Controlled estimate" value={r.controlled === null ? '—' : fixed(r.controlled, 4)} emphasis />
      </StatGrid>
      <Lines>
        {r.groups.map((q, i) => (q.delta === null ? <p key={i}>Group {i + 1}: Δ{i + 1} = no comparison (everyone or no one treated).</p> : null))}
        {r.raw === null ? <p className="text-accent">Raw difference not defined: no treated (or no untreated) people.</p> : null}
        {r.controlled === null ? <p className="text-accent">No group contains both treated and untreated people: the controlled estimate is not defined.</p> : null}
        <p>Selection share of the raw gap: raw − controlled = {r.selection === null ? '—' : fixed(r.selection, 4)}</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f4-2 ───────────────────────── */

const SCORES = [0, 2, 4, 6]
/** Sequential shade of series c1 for test score A (0 lightest, 6 darkest). */
const shade = (a: number) => `color-mix(in srgb, var(--lib-c1) ${Math.round(30 + (70 * a) / 6)}%, var(--color-paper))`

function F42Fig() {
  const a = regressionAnatomy()
  const sa = a.short.alpha as number
  const sb = a.short.beta as number
  const aux = a.aux
  const delta = aux.beta as number
  const gamma = F42_LONG.gamma
  return (
    <Fig
      id="f4-2"
      number="4.3"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Why the short regression is steeper: high-score workers sit higher and further right."
      note="Dots are the six workers, shaded by test score. Dashed lines: the long regression at each score, all with slope 1. Solid line: the short regression of wages on schooling alone, slope 1.75. The inset shows that the score rises by 0.5 per year of schooling, which is why omitting it adds 1.5 × 0.5 = 0.75 to the schooling slope."
    >
      <ChartPlot
        x={[9, 21]}
        y={[8, 36]}
        xTicks={(w) => (w < 400 ? ticks(9, 21, 4) : ticks(9, 21, 2))}
        yTicks={wageTicks}
        xLabel="Years of schooling S"
        yLabel="Hourly wage Y (dollars)"
        padRight={46}
        height={(w) => Math.round(Math.min(440, Math.max(340, w * 0.8)))}
        label={`Six workers, wage against schooling, shaded by test score A. Dashed long-regression lines y = 2 + x + 1.5 A for A = 0, 2, 4, 6 all have slope 1. The short regression y = ${fixed(sa, 2)} + ${fixed(sb, 2)} x has slope ${fixed(sb, 2)} = 1 + ${gamma} × ${fixed(delta, 1)}. Inset: the score rises ${fixed(delta, 1)} per year of schooling.`}
      >
        {(c) => {
          const iw = narrow(c) ? 92 : 112
          const ih = narrow(c) ? 74 : 86
          const ix = c.box.l + 6
          const iy = c.box.t + 6
          const ax = (s: number) => ix + 16 + ((s - 9) / 12) * (iw - 22)
          const ay = (v: number) => iy + 6 + (1 - (v + 1) / 8) * (ih - 24)
          return (
            <g>
              {SCORES.map((s) => (
                <g key={s}>
                  <Trace pts={[[9, longLine(s, 9)], [21, longLine(s, 21)]]} c={c} colour={shade(s)} dashed width={2} />
                  <HaloText x={c.sx(21) + 4} y={c.sy(longLine(s, 21)) + 4} size={11} bold>
                    A = {s}
                  </HaloText>
                </g>
              ))}
              <Trace pts={[[9, sa + sb * 9], [21, sa + sb * 21]]} c={c} series="lib-c2" width={2.5} />
              {F41_WORKERS.map((w, i) => <circle key={i} cx={c.sx(w.S)} cy={c.sy(w.Y)} r={5.5} style={{ fill: shade(w.A), stroke: seriesColour('lib-c1') }} strokeWidth={1.5} />)}
              <Lbl c={c} at={[21, 35.2]} dx={-4} anchor="end" size={11} series="lib-c2" bold>
                short regression,
              </Lbl>
              <Lbl c={c} at={[21, 33.4]} dx={-4} anchor="end" size={11} series="lib-c2" bold>
                slope {fixed(sb, 2)}
              </Lbl>
              <Lbl c={c} at={[21, 10.6]} dx={-4} anchor="end" size={11} bold>
                1.75 = 1 + 1.5 × 0.5
              </Lbl>
              <Lbl c={c} at={[21, 9]} dx={-4} anchor="end" size={11}>
                (long + γ × δ)
              </Lbl>
              <rect x={ix} y={iy} width={iw} height={ih} rx={3} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-line-strong)' }} />
              <line x1={ax(9)} x2={ax(21)} y1={ay(-1)} y2={ay(-1)} className="stroke-ink-muted" />
              <line x1={ax(9)} x2={ax(9)} y1={ay(-1)} y2={ay(7)} className="stroke-ink-muted" />
              <line x1={ax(9)} y1={ay(-0.5)} x2={ax(21)} y2={ay(5.5)} style={{ stroke: seriesColour('lib-c3') }} strokeWidth={2.25} />
              <g className="fill-ink-muted text-[11px]">
                <text x={ax(9)} y={iy + ih - 3} textAnchor="start">
                  S
                </text>
                <text x={ax(21)} y={iy + ih - 3} textAnchor="end">
                  A against S
                </text>
              </g>
              <HaloText x={ix + 22} y={iy + 14} size={11} series="lib-c3" bold>
                slope δ = {fixed(delta, 1)}
              </HaloText>
            </g>
          )
        }}
      </ChartPlot>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted" aria-label="Test score shades">
        <span>test score A = 0, 2, 4, 6:</span>
        {SCORES.map((s) => (
          <span key={s}>
            <span aria-hidden="true" className="mr-1 inline-block h-3 w-4 translate-y-0.5 rounded-[2px] border" style={{ background: shade(s), borderColor: seriesColour('lib-c1') }} />A = {s}
          </span>
        ))}
      </div>
      <Key
        items={[
          { series: 'lib-c2', text: `Short regression, slope ${fixed(sb, 2)}` },
          { series: 'lib-c3', text: 'Inset: A on S, slope δ = 0.5' },
        ]}
      />
      <Reading items={['Dashed lines: long regression Y = 2 + S + 1.5 A at A = 0, 2, 4, 6 (slope 1 each). A = 4 and A = 6 have one worker each.', `Short slope ${fixed(sb, 2)} = 1 + γ δ = 1 + 1.5 × 0.5.`]} />
    </Fig>
  )
}

/* ───────────────────────── i4-1 ───────────────────────── */

const [D0, D1] = I41_DELTA_RANGE
const [G0, G1] = I41_GAMMA_RANGE
const CONTOURS = [-2, -1, -0.5, 0.5, 1, 2]
const COLS = 40
const ROWS = 30

const tint = (b: number) => {
  const t = Math.abs(biasTone(b))
  return `color-mix(in srgb, var(${b >= 0 ? '--lib-c1' : '--lib-c2'}) ${Math.round(t * 55)}%, var(--color-paper))`
}

/** Heat map of bias = gamma × delta, white at 0, warm (c1) for positive and cool (c2) for negative, limits ±3. */
function BiasHeat() {
  const { sx, sy } = usePlane()
  const cells = []
  for (let i = 0; i < COLS; i++)
    for (let j = 0; j < ROWS; j++) {
      const d0 = D0 + ((D1 - D0) * i) / COLS
      const d1 = D0 + ((D1 - D0) * (i + 1)) / COLS
      const g0 = G0 + ((G1 - G0) * j) / ROWS
      const g1 = G0 + ((G1 - G0) * (j + 1)) / ROWS
      cells.push(<rect key={`${i}-${j}`} x={sx(d0)} y={sy(g1)} width={sx(d1) - sx(d0) + 0.6} height={sy(g0) - sy(g1) + 0.6} style={{ fill: tint(((d0 + d1) / 2) * ((g0 + g1) / 2)) }} />)
    }
  return <g aria-hidden="true">{cells}</g>
}

function Contours() {
  const { sy } = usePlane()
  const room = sy(0) - sy(0.5) >= 13
  return (
    <g>
      {CONTOURS.map((b) => {
        const branch = (sign: 1 | -1) => {
          const pts: [number, number][] = []
          const lo = Math.abs(b) / 3
          for (let k = 0; k <= 60; k++) {
            const m = lo + ((1 - lo) * k) / 60
            const d = sign * m
            pts.push([d, b / d])
          }
          return pts
        }
        return (
          <g key={b}>
            <PolyLine pts={branch(1)} series="lib-ink" width={1} opacity={0.45} />
            <PolyLine pts={branch(-1)} series="lib-ink" width={1} opacity={0.45} />
            {room || Math.abs(b) >= 1 ? (
              <PlaneText at={[1, b]} anchor="end" offset={[-3, -3]} className="fill-ink text-[11px]">
                {snum(b, Math.abs(b) < 1 ? 1 : 0)}
              </PlaneText>
            ) : null}
          </g>
        )
      })}
    </g>
  )
}

/** Corner captions naming the sign of the bias; very narrow planes get short captions so they cannot collide. */
function QuadrantLabels() {
  const { width } = usePlane()
  const narrow = width < 300
  const up = narrow ? '+ bias' : 'upward bias'
  const down = narrow ? '− bias' : 'downward bias'
  return (
    <g>
      <PlaneText at={[D1, G1]} anchor="end" offset={[-4, 24]} className="fill-ink-muted text-[11px]">
        {up}
      </PlaneText>
      <PlaneText at={[D0, G0]} offset={[4, -22]} className="fill-ink-muted text-[11px]">
        {up}
      </PlaneText>
      <PlaneText at={[D0, G1]} offset={[4, 24]} className="fill-ink-muted text-[11px]">
        {down}
      </PlaneText>
      <PlaneText at={[D1, G0]} anchor="end" offset={[-4, -22]} className="fill-ink-muted text-[11px]">
        {down}
      </PlaneText>
    </g>
  )
}

function OffChartMarker({ delta }: { delta: number }) {
  const { sx, sy } = usePlane()
  const x = sx(delta)
  const y = sy(G1) - 9
  return <polygon points={`${x},${y - 8} ${x - 7},${y + 4} ${x + 7},${y + 4}`} style={{ fill: 'var(--color-accent)', stroke: 'var(--color-paper)' }} />
}

function BiasBars({ rho, bias, short }: { rho: number; bias: number; short: number }) {
  const rows = [
    { name: 'ρ', v: rho, y: 2.5, colour: 'var(--lib-c3)' },
    { name: 'bias γδ', v: bias, y: 1.5, colour: bias >= 0 ? 'var(--lib-c1)' : 'var(--lib-c2)' },
    { name: 'ρˢ', v: short, y: 0.5, colour: 'var(--lib-c4)' },
  ]
  return (
    <ChartPlot
      x={[-4, 5]}
      y={[0, 3]}
      xTicks={(w) => (w < 400 ? ticks(-4, 4, 4) : ticks(-4, 5, 1))}
      yTicks={[]}
      xFormat={(v) => fixed(v, 0)}
      xLabel="Coefficient value"
      height={() => 170}
      label={`Bars on a common axis from −4 to 5: true coefficient ρ = ${fixed(rho, 4)}, bias γδ = ${fixed(bias, 4)}, short coefficient ρˢ = ${fixed(short, 4)}.`}
    >
      {(c) => (
        <g>
          {rows.map((r) => {
            const x0 = c.sx(0)
            const x1 = c.sx(Math.max(-4, Math.min(5, r.v)))
            return (
              <g key={r.name}>
                <rect x={Math.min(x0, x1)} y={c.sy(r.y + 0.3)} width={Math.max(1.5, Math.abs(x1 - x0))} height={c.sy(r.y - 0.3) - c.sy(r.y + 0.3)} style={{ fill: r.colour, fillOpacity: 0.85 }} />
                <HaloText x={r.v >= 0 ? c.box.l + 4 : c.box.r - 4} y={c.sy(r.y) - 18} anchor={r.v >= 0 ? 'start' : 'end'} size={11} bold>
                  {r.name} = {fixed(r.v, 4)}
                </HaloText>
              </g>
            )
          })}
          <VRule c={c} x={0} series="lib-ink" dashed={false} width={1.25} />
        </g>
      )}
    </ChartPlot>
  )
}

function I41Fig() {
  const [delta, setDelta] = useState<number>(I41_DEFAULT.delta)
  const [gamma, setGamma] = useState<number>(I41_DEFAULT.gamma)
  const [rho, setRho] = useState<number>(I41_DEFAULT.rho)
  const res = ovb(rho, delta, gamma)
  const off = gammaOffChart(gamma)
  const shownGamma = Math.max(G0, Math.min(G1, gamma))
  const dDigits = Math.abs(delta) < 0.01 && delta !== 0 ? 4 : 2
  const gDigits = Math.abs(gamma) < 0.01 && gamma !== 0 ? 4 : 2
  const reset = () => {
    setDelta(I41_DEFAULT.delta)
    setGamma(I41_DEFAULT.gamma)
    setRho(I41_DEFAULT.rho)
  }
  const preset = (p: { delta: number; gamma: number; rho?: number }) => {
    setDelta(p.delta)
    setGamma(p.gamma)
    if (p.rho !== undefined) setRho(p.rho)
  }
  return (
    <Fig
      id="i4-1"
      number="4.4"
      kind="Interactive"
      title="The omitted-variable bias plane: drag the omitted variable's two links and watch the short coefficient move."
      note="Each point is a pair (δ, γ): how strongly the omitted variable moves with the included regressor, and how strongly it affects the outcome. The colour shows the bias γ × δ that leaving it out adds to the true coefficient ρ; along either axis the bias is zero."
    >
      <ControlGrid max={3}>
        <FineSliderField label="δ, omitted variable on S" value={delta} min={-1} max={1} sliderStep={0.01} decimals={4} onChange={setDelta} />
        <StrictSliderField name="γ, effect of omitted variable on Y" label="γ, effect of omitted variable on Y" value={gamma} min={-3} max={3} step={0.05} onChange={setGamma} format={(v) => fixed(v, 2)} />
        <StrictSliderField name="ρ, true effect of S" label="ρ, true effect of S" value={rho} min={-2} max={3} step={0.05} onChange={setRho} format={(v) => fixed(v, 2)} />
      </ControlGrid>
      <ButtonRow label="Presets">
        <ActionButton onClick={() => preset(I41_PRESETS.ability)}>Ability bias</ActionButton>
        <ActionButton onClick={() => preset(I41_PRESETS.wine)}>Wine: temperature omitted</ActionButton>
        <ActionButton onClick={() => preset(I41_PRESETS.uncorrelated)}>Uncorrelated omitted variable</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-6">
        <Plane
          x={[D0, D1]}
          y={[G0, G1]}
          equal={false}
          aspect={0.8}
          maxHeight={420}
          tickStep={[0.5, 1]}
          axisLabels={['δ: omitted variable on S', 'γ: effect on Y']}
          label={`Bias plane: horizontal axis δ from −1 to 1, vertical axis γ from −3 to 3, background colour the bias γ × δ. Current point δ = ${fixed(delta, dDigits)}, γ = ${fixed(gamma, gDigits)}, bias ${fixed(res.bias, 4)}.`}
        >
          <BiasHeat />
          <Contours />
          <PolyLine pts={[[D0, 0], [D1, 0]]} series="lib-ink" width={2.5} />
          <PolyLine pts={[[0, G0], [0, G1]]} series="lib-ink" width={2.5} />
          <PlaneText at={[D0, 0]} offset={[4, -5]} className="fill-ink text-[11px] font-semibold">
            no bias (γ = 0)
          </PlaneText>
          <PlaneText at={[0, G0]} offset={[5, -6]} className="fill-ink text-[11px] font-semibold">
            no bias (δ = 0)
          </PlaneText>
          <QuadrantLabels />
          <PolyLine pts={[[delta, shownGamma], [delta, 0]]} series="lib-c1" width={1.25} dashed />
          <PolyLine pts={[[delta, shownGamma], [0, shownGamma]]} series="lib-c1" width={1.25} dashed />
          {off ? <OffChartMarker delta={delta} /> : null}
          <DragPoint
            at={[Math.max(D0, Math.min(D1, delta)), shownGamma]}
            label={`Bias point: delta ${fixed(delta, dDigits)}, gamma ${fixed(gamma, gDigits)}`}
            series="lib-c1"
            snap={0.01}
            step={0.05}
            shiftFactor={2}
            onChange={([x, y]) => {
              setDelta(Math.max(D0, Math.min(D1, Number(x.toFixed(2)))))
              setGamma(Math.max(G0, Math.min(G1, Number((Math.round(y / 0.05) * 0.05).toFixed(2)))))
            }}
          />
        </Plane>
        <Key
          items={[
            { series: 'lib-c1', text: 'Warm background: upward bias (γδ > 0); cool background: downward bias (γδ < 0); contour labels give the bias' },
          ]}
        />
      </div>
      {off ? (
        <p className="mt-2 text-sm text-accent" role="status">
          γ = {fixed(gamma, 2)} is off the chart; bias = {fixed(gamma, 2)} × ({fixed(delta, dDigits)}) = {fixed(res.bias, 4)}
        </p>
      ) : null}
      <div className="mt-4">
        <BiasBars rho={rho} bias={res.bias} short={res.short} />
        <p className="mt-2 text-sm text-ink-muted" aria-live="polite">
          {ovbSentence(rho, delta, gamma)}
        </p>
      </div>
      <StatGrid cols={3} className="mt-4">
        <Stat label="δ" value={fixed(delta, dDigits)} />
        <Stat label="γ" value={fixed(gamma, gDigits)} />
        <Stat label="Bias γ × δ" value={fixed(res.bias, 4)} emphasis sub={res.sign === 'none' ? 'no bias' : res.sign === 'upward' ? 'upward bias' : 'downward bias'} />
        <Stat label="Short coefficient ρˢ = ρ + γδ" value={fixed(res.short, 4)} emphasis />
        <Stat label="Relative bias (ρˢ − ρ)/ρ" value={res.relative === null ? 'relative bias not defined (ρ = 0)' : `${fixed(res.relative * 100, 1)} %`} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f4-3 ───────────────────────── */

const ROW_Y = [2.5, 1.5, 0.5]

function F43Fig() {
  return (
    <Fig
      id="f4-3"
      number="4.5"
      evidence="SYNTHESIS"
      title="The wine discount rate under three specifications: a precision gain, then a bias correction."
      note="Each row shows the estimated discount rate with its 95 percent confidence interval. Rainfall barely changes the estimate because it is unrelated to age, but it explains price variation and narrows the interval; temperature, which is related to age in these data, removes a downward omitted-variable bias."
    >
      <ChartPlot
        x={[-0.01, 0.045]}
        y={[0, 3]}
        xTicks={(w) => (w < 420 ? [0, 0.02, 0.04] : [-0.01, 0, 0.01, 0.02, 0.03, 0.04])}
        yTicks={[]}
        xFormat={(v) => fixed(v, 2)}
        xLabel="Estimated discount rate r (per year)"
        height={(w) => Math.round(Math.min(400, Math.max(340, w * 0.7)))}
        label={`Estimates of the discount rate r with 95 percent intervals: ${F43_ROWS.map((r) => `${r.label}: ${fixed(r.est, 4)} [${fixed(r.lo, 4)}, ${fixed(r.hi, 4)}]`).join('; ')}. Reference lines at 0 and at 0.03.`}
      >
        {(c) => {
          const wide = c.width >= 430
          return (
            <g>
              <VRule c={c} x={0} series="muted" dashed={false} width={1.5} />
              <VRule c={c} x={0.03} series="muted" dotted width={1.75} />
              <Lbl c={c} at={[0.03, 3]} dx={4} dy={12} size={11}>
                3 percent
              </Lbl>
              {F43_ROWS.map((r, i) => {
                const y = ROW_Y[i]
                const series = i === 2 ? 'lib-c2' : 'lib-c1'
                return (
                  <g key={r.label}>
                    <Seg c={c} a={[r.lo, y]} b={[r.hi, y]} series={series} width={3} />
                    <Seg c={c} a={[r.lo, y - 0.08]} b={[r.lo, y + 0.08]} series={series} width={2} />
                    <Seg c={c} a={[r.hi, y - 0.08]} b={[r.hi, y + 0.08]} series={series} width={2} />
                    <Dot c={c} at={[r.est, y]} r={6} series={series} />
                    <Lbl c={c} at={[-0.01, y + 0.3]} dx={4} size={11} bold>
                      {r.label}
                    </Lbl>
                    <Lbl c={c} at={[-0.01, y - 0.22]} dx={4} size={11}>
                      {fixed(r.est, 4)} [{fixed(r.lo, 4)}, {fixed(r.hi, 4)}]
                    </Lbl>
                  </g>
                )
              })}
              {wide ? (
                <g>
                  <Lbl c={c} at={[-0.01, 2.0]} dx={4} size={11} series="lib-c3" bold>
                    same estimate, narrower interval (precision gain)
                  </Lbl>
                  <Lbl c={c} at={[-0.01, 1.0]} dx={4} size={11} series="lib-c3" bold>
                    estimate doubles (omitted temperature removed)
                  </Lbl>
                </g>
              ) : (
                <g>
                  <Lbl c={c} at={[-0.01, 2.06]} dx={4} size={11} series="lib-c3" bold>
                    same estimate, narrower
                  </Lbl>
                  <Lbl c={c} at={[-0.01, 1.94]} dx={4} dy={2} size={11} series="lib-c3" bold>
                    interval (precision gain)
                  </Lbl>
                  <Lbl c={c} at={[-0.01, 1.06]} dx={4} size={11} series="lib-c3" bold>
                    estimate doubles (omitted
                  </Lbl>
                  <Lbl c={c} at={[-0.01, 0.94]} dx={4} dy={2} size={11} series="lib-c3" bold>
                    temperature removed)
                  </Lbl>
                </g>
              )}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Rows (1) and (2): estimate and 95 percent interval' },
          { series: 'lib-c2', text: 'Row (3): with temperature' },
        ]}
      />
      <Reading items={['Vertical lines: 0 (solid grey) and 3 percent (dotted). Intervals use t critical values 2.1448, 2.1604 and 2.1788 on 14, 13 and 12 degrees of freedom.']} />
    </Fig>
  )
}

/* ───────────────────────── f4-4 ───────────────────────── */

function F44Fig() {
  const peak = profilePeak()
  const ageTicks = [25, 30, 35, 40, 45, 50, 55, 60]
  const curve = Array.from({ length: 89 }, (_, i) => [i / 2, profile(i / 2)] as [number, number])
  return (
    <Fig
      id="f4-4"
      number="4.6"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="A quadratic experience profile: steep early, flat at the peak, and an extrapolated tail."
      note="The curve is the illustrative experience profile of Worked example 4.8. Its slope, the return to an extra year, falls from 4.8 percent at the start to zero at 30 years; the dashed tangent shows the 3.2 percent return at 10 years. Shaded parts correspond to ages outside the 25 to 50 sample for a high school graduate and are extrapolations."
    >
      <ChartPlot
        x={[0, F44.xMax]}
        y={[0, 0.9]}
        xTicks={(w) => (w < 400 ? ticks(0, 40, 10) : ticks(0, 40, 5))}
        yTicks={ticks(0, 0.9, 0.1)}
        yFormat={(v) => fixed(v, 1)}
        xLabel="Potential experience X (years)"
        yLabel="Log wage relative to X = 0"
        height={(w) => Math.round(Math.min(420, Math.max(320, w * 0.7)))}
        label={`Quadratic experience profile y = 0.048 x − 0.0008 x², peak at X = ${fixed(peak, 0)} (value ${fixed(profile(peak), 2)}). Tangent at X = 10 with slope ${fixed(profileSlope(10), 3)}. Slope at X = 0 is 0.048. Experience below 7 and above 32 years corresponds to ages outside 25 to 50 for a high school graduate.`}
      >
        {(c) => {
          const wide = c.width >= 430
          return (
            <g>
              <g style={{ fill: 'var(--color-ink)', fillOpacity: 0.08 }}>
                <rect x={c.sx(0)} y={c.box.t} width={c.sx(7) - c.sx(0)} height={c.box.b - c.box.t} />
                <rect x={c.sx(32)} y={c.box.t} width={c.sx(F44.xMax) - c.sx(32)} height={c.box.b - c.box.t} />
              </g>
              <g className="fill-ink-muted text-[11px]">
                {ageTicks
                  .filter((a) => wide || a % 10 === 0)
                  .map((a) => (
                    <text key={a} x={c.sx(a - F44.startAge)} y={c.box.t - 3} textAnchor="middle">
                      {a}
                    </text>
                  ))}
                <text x={c.box.l + 2} y={c.box.t - 3} textAnchor="start">
                  Age:
                </text>
              </g>
              <ClipBox c={c}>
                <Trace pts={[[0, tangentAt10(0)], [25, tangentAt10(25)]]} c={c} series="lib-c2" dashed width={2} />
                <Trace pts={curve} c={c} series="lib-c1" width={3.25} />
                <VRule c={c} x={peak} y0={0} y1={profile(peak)} series="lib-c3" dotted width={1.75} />
              </ClipBox>
              <Dot c={c} at={[peak, profile(peak)]} r={6} series="lib-c3" />
              <Dot c={c} at={[F44.tangentAt, profile(F44.tangentAt)]} r={4} series="lib-c2" />
              <Lbl c={c} at={[14, 0.25]} size={11} series="lib-c2" bold>
                slope 0.032
              </Lbl>
              <Lbl c={c} at={[14, 0.2]} dy={2} size={11} series="lib-c2" bold>
                at X = 10
              </Lbl>
              {wide ? (
                <g>
                  <Lbl c={c} at={[peak, profile(peak)]} dx={9} dy={-9} size={11} series="lib-c3" bold>
                    peak: X = 30 (age 48)
                  </Lbl>
                  <Lbl c={c} at={[8, 0.07]} size={11} bold>
                    slope at X = 0 is β₁ = 0.048
                  </Lbl>
                  <Lbl c={c} at={[F44.xMax, 0.04]} dx={-4} anchor="end" size={11}>
                    outside the sample's ages
                  </Lbl>
                </g>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Profile 0.048 X − 0.0008 X²' },
          { series: 'lib-c2', text: 'Tangent at X = 10 (dashed), slope 0.032' },
          { series: 'lib-c3', text: 'Peak at X = 30 (age 48 for a high school graduate)' },
        ]}
      />
      <Reading
        items={[
          'Top axis: age of a high school graduate (12 years of schooling) = X + 18.',
          'Grey bands (X below 7 and above 32): outside the sample’s ages (25 to 50); these parts are extrapolations.',
          'Slope at X = 0 is β₁ = 0.048; the slope falls by 0.0016 per year of experience and is zero at the peak.',
        ]}
      />
    </Fig>
  )
}
