import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, seriesColour } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, StrictSliderField } from '@/components/library/viz-kit'
import { DArr } from '../uc17/shared'
import { ClipBox, Dot, Fig, Key, Lbl, Lines, Reading, Seg, TextNumberField, Trace, VRule, fixed, narrow, sample, snum, ticks } from './shared'
import {
  F26_CRIT,
  F51_GROUPS,
  F54_ROWS,
  F55_ROWS,
  I51_DEFAULT,
  I51_LS_SSR,
  I52_DEFAULT,
  I52_PRESETS,
  MEN,
  WOMEN,
  crossing,
  dummyCoefficients,
  f26Pdf,
  f26Upper,
  f54Gap,
  f54Interaction,
  fPdf,
  fText,
  fTest,
  groupMeans,
  groupSsr,
  interactedFit,
  isClose,
  pText,
  parallelFit,
  pooledFit,
  ssrRatioText,
  ssrTwoLines,
  type FInputs,
} from './math-ch05'

export function Ch05Visual({ id }: { id: string }) {
  switch (id) {
    case 'f5-1':
      return <F51Fig />
    case 'f5-2':
      return <F52Fig />
    case 'i5-1':
      return <I51Fig />
    case 'f5-3':
      return <F53Fig />
    case 'i5-2':
      return <I52Fig />
    case 'f5-4':
      return <F54Fig />
    case 'f5-5':
      return <F55Fig />
    default:
      return null
  }
}

const logTicks = (lo: number, hi: number, step: number) => ticks(lo, hi, step)

/* ───────────────────────── f5-1 ───────────────────────── */

function F51Fig() {
  const means = groupMeans()
  const base = dummyCoefficients(0)
  const other = dummyCoefficients(2)
  const ssr = groupSsr()
  return (
    <Fig
      id="f5-1"
      number="5.1"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="A regression on a full set of group dummies is three horizontal segments at the group means."
      note="Each dot is a worker; each segment is the fitted value of the regression on group dummies, which is that group's mean log wage. The arrows are the dummy coefficients when White is the base. Choosing another base group relabels the arrows but leaves the segments where they are."
    >
      <ChartPlot
        x={[0.5, 3.5]}
        y={[2.8, 3.6]}
        xTicks={[1, 2, 3]}
        xFormat={(v) => F51_GROUPS[Math.round(v) - 1]?.name ?? ''}
        yTicks={logTicks(2.8, 3.6, 0.1)}
        yFormat={(v) => fixed(v, 1)}
        yLabel="Log hourly wage"
        height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.7)))}
        label={`Nine workers in three groups. Group means: White ${fixed(means[0], 1)}, Black ${fixed(means[1], 1)}, Other ${fixed(means[2], 1)}. With White as the base the constant is ${fixed(base.constant, 1)}, Black ${snum(base.diffs[1] as number, 1)}, Other ${snum(base.diffs[2] as number, 1)}. Sum of squared residuals ${fixed(ssr, 2)}.`}
      >
        {(c) => (
          <ClipBox c={c}>
            <Seg c={c} a={[0.5, base.constant]} b={[3.5, base.constant]} series="muted" dashed width={1.5} />
            {F51_GROUPS.map((g, i) => (
              <g key={g.name}>
                <Seg c={c} a={[i + 0.7, means[i]]} b={[i + 1.3, means[i]]} series="lib-c2" width={4} />
                {g.values.map((v, k) => (
                  <Dot key={k} c={c} at={[i + 1 + g.offsets[k], v]} r={4.5} series="lib-c1" />
                ))}
              </g>
            ))}
            <DArr c={c} a={[2.32, 3.2]} b={[2.32, 3.0]} series="lib-c3" width={2} />
            <Lbl c={c} at={[2.32, 3.1]} dx={7} dy={4} size={11} series="lib-c3" bold>
              −0.2
            </Lbl>
            <DArr c={c} a={[3.32, 3.2]} b={[3.32, 3.4]} series="lib-c3" width={2} />
            <Lbl c={c} at={[3.32, 3.3]} dx={-7} dy={4} anchor="end" size={11} series="lib-c3" bold>
              +0.2
            </Lbl>
            <Lbl c={c} at={[0.5, 3.2]} dx={4} dy={-5} size={11}>
              base line 3.2
            </Lbl>
          </ClipBox>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Workers' },
          { series: 'lib-c2', text: 'Group mean = fitted value' },
          { series: 'lib-c3', text: 'Dummy coefficients (White as base)' },
        ]}
      />
      <Reading
        items={[
          `Base White: constant ${fixed(base.constant, 1)}, Black ${snum(base.diffs[1] as number, 1)}, Other ${snum(base.diffs[2] as number, 1)}.`,
          `Base Other: constant ${fixed(other.constant, 1)}, White ${snum(other.diffs[0] as number, 1)}, Black ${snum(other.diffs[1] as number, 1)}.`,
          `Same fitted values either way; SSR = ${fixed(ssr, 2)}. The dashed line is the base-group intercept 3.2.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── shared lines for f5-2 / i5-1 ───────────────────────── */

const XT = ticks(0, 14, 2)
const YT = ticks(2.2, 3.3, 0.1)
const fit = interactedFit()
const pooled = pooledFit()

function TwoGroupPoints({ c }: { c: Parameters<typeof Dot>[0]['c'] }) {
  return (
    <g>
      {WOMEN.map((p, i) => (
        <Dot key={`w${i}`} c={c} at={[p.x, p.y]} r={4.5} series="lib-c1" />
      ))}
      {MEN.map((p, i) => (
        <Dot key={`m${i}`} c={c} at={[p.x, p.y]} r={4.5} series="lib-c2" />
      ))}
    </g>
  )
}

/* ───────────────────────── f5-2 ───────────────────────── */

function F52Fig() {
  const w = (x: number) => fit.b0 + fit.b1 * x
  const m = (x: number) => fit.b0 + fit.d + (fit.b1 + fit.g) * x
  const p = (x: number) => (pooled.alpha as number) + (pooled.beta as number) * x
  const pSsr = pooled.ssr as number
  return (
    <Fig
      id="f5-2"
      number="5.2"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Separate lines for men and women fit the ten workers far better than one pooled line."
      note="Dots are the ten invented workers; solid lines are the separate regressions (equivalently, the interacted model). The dashed line ignores sex. The gap between the solid lines is 0.09 at X = 0 and grows by 0.032 for each extra year."
    >
      <ChartPlot
        x={[0, 14]}
        y={[2.2, 3.3]}
        xTicks={XT}
        yTicks={YT}
        yFormat={(v) => fixed(v, 1)}
        xLabel="Potential experience X (years)"
        yLabel="Log hourly wage"
        height={(wd) => Math.round(Math.min(440, Math.max(330, wd * 0.8)))}
        label={`Ten workers. Women's line y = ${fixed(fit.b0, 3)} + ${fixed(fit.b1, 3)} x, men's line y = ${fixed(fit.b0 + fit.d, 3)} + ${fixed(fit.b1 + fit.g, 3)} x, pooled line y = ${fixed(pooled.alpha as number, 4)} + ${fixed(pooled.beta as number, 4)} x. The gap at X = 0 is ${fixed(fit.d, 3)}; at X = 7 it is ${fixed(m(7) - w(7), 3)}. Interacted SSR ${fixed(fit.ssr, 5)}, pooled SSR ${fixed(pSsr, 4)}.`}
      >
        {(c) => {
          const wide = !narrow(c)
          return (
            <g>
              <Trace pts={[[0, p(0)], [14, p(14)]]} c={c} series="lib-c3" dashed width={2.25} />
              <Trace pts={[[0, w(0)], [14, w(14)]]} c={c} series="lib-c1" width={2.5} />
              <Trace pts={[[0, m(0)], [14, m(14)]]} c={c} series="lib-c2" width={2.5} />
              <TwoGroupPoints c={c} />
              <DArr c={c} a={[0.15, w(0)]} b={[0.15, m(0)]} series="lib-ink" width={1.75} />
              <Lbl c={c} at={[0.15, 2.235]} dx={6} size={11} bold>
                δ̂ = 0.090
              </Lbl>
              <DArr c={c} a={[7, w(7)]} b={[7, m(7)]} series="lib-ink" width={1.75} />
              <Lbl c={c} at={[7, 2.6]} dx={8} size={11} bold>
                {wide ? 'gap at X = 7: 0.314' : '0.314'}
              </Lbl>
              {wide ? (
                <HaloText x={c.box.r - 4} y={c.box.b - 8} anchor="end" size={11} bold>
                  Interacted SSR = {fixed(fit.ssr, 5)}
                </HaloText>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: `Women: slope ${fixed(fit.b1, 3)}` },
          { series: 'lib-c2', text: `Men: slope ${fixed(fit.b1 + fit.g, 3)}` },
          { series: 'lib-c3', text: `Pooled (dashed): slope ${fixed(pooled.beta as number, 3)} (SSR ${fixed(pSsr, 4)})` },
        ]}
      />
      <Reading items={[`Interacted SSR = ${fixed(fit.ssr, 5)}; pooled SSR = ${fixed(pSsr, 4)}. Gap at X = 0: δ̂ = 0.090; gap at X = 7: 0.314.`]} />
    </Fig>
  )
}

/* ───────────────────────── i5-1 ───────────────────────── */

const PAR = (() => {
  const f = parallelFit()
  return { b0: Number(f.b0.toFixed(3)), b1: Number(f.b1.toFixed(3)), d: Number(f.d.toFixed(3)) }
})()

function I51Fig() {
  const D = I51_DEFAULT
  const [b0, setB0] = useState<number>(D.b0)
  const [b1, setB1] = useState<number>(D.b1)
  const [d, setD] = useState<number>(D.d)
  const [g, setG] = useState<number>(D.g)
  const [at, setAt] = useState<number>(D.at)
  const [centre, setCentre] = useState(false)
  const reset = () => {
    setB0(D.b0)
    setB1(D.b1)
    setD(D.d)
    setG(D.g)
    setAt(D.at)
    setCentre(false)
  }
  const ssr = ssrTwoLines(b0, b1, d, g)
  const cross = crossing(d, g)
  const gapAt = d + g * at
  const w = (x: number) => b0 + b1 * x
  const m = (x: number) => b0 + d + (b1 + g) * x
  return (
    <Fig
      id="i5-1"
      number="5.3"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Move the two lines and watch what the dummy coefficient means."
      note="Dots are the ten invented workers (women orange, men blue). Sliders set the two lines. The least-squares lines minimise the sum of squared vertical segments. Notice that d changes meaning as you change g: the gap at the evaluation point is what stays comparable."
    >
      <ControlGrid max={2}>
        <StrictSliderField name="b0" label="b0, women's intercept" value={b0} min={2} max={3} step={0.001} onChange={setB0} format={(v) => fixed(v, 3)} message="value must be between 2 and 3" />
        <StrictSliderField name="b1" label="b1, women's slope" value={b1} min={-0.05} max={0.15} step={0.001} onChange={setB1} format={(v) => fixed(v, 3)} message="value must be between −0.05 and 0.15" />
        <StrictSliderField name="d" label="d, intercept gap at X = 0" value={d} min={-0.5} max={0.8} step={0.001} onChange={setD} format={(v) => fixed(v, 3)} message="value must be between −0.5 and 0.8" />
        <StrictSliderField name="g" label="g, slope difference" value={g} min={-0.1} max={0.1} step={0.001} onChange={setG} format={(v) => fixed(v, 3)} message="value must be between −0.1 and 0.1" />
        <StrictSliderField name="X" label="evaluate the gap at X" value={at} min={0} max={14} step={0.5} onChange={setAt} format={(v) => fixed(v, 1)} message="value must be between 0 and 14" />
      </ControlGrid>
      <ButtonRow label="Line actions">
        <ActionButton
          onClick={() => {
            setB0(Number(fit.b0.toFixed(3)))
            setB1(Number(fit.b1.toFixed(3)))
            setD(Number(fit.d.toFixed(3)))
            setG(Number(fit.g.toFixed(3)))
          }}
        >
          Snap to least squares
        </ActionButton>
        <ActionButton
          onClick={() => {
            setG(0)
            setB1(PAR.b1)
            setB0(PAR.b0)
            setD(PAR.d)
          }}
        >
          Parallel lines (g = 0, refit)
        </ActionButton>
        <ActionButton pressed={centre} onClick={() => setCentre((v) => !v)}>
          Centre X at the evaluation point: {centre ? 'on' : 'off'}
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-6">
        <ChartPlot
          x={[0, 14]}
          y={[2.2, 3.3]}
          xTicks={XT}
          yTicks={YT}
          yFormat={(v) => fixed(v, 1)}
          xLabel="Potential experience X (years)"
          yLabel="Log hourly wage"
          height={(wd) => Math.round(Math.min(440, Math.max(330, wd * 0.8)))}
          label={`Ten workers with two adjustable lines: women y = ${fixed(b0, 3)} + ${fixed(b1, 3)} x, men y = ${fixed(b0 + d, 3)} + ${fixed(b1 + g, 3)} x. Gap at X = ${fixed(at, 1)}: ${fixed(gapAt, 3)}. Sum of squared residuals ${fixed(ssr, 5)}.`}
        >
          {(c) => (
            <ClipBox c={c}>
              {WOMEN.map((p, i) => (
                <Seg key={`rw${i}`} c={c} a={[p.x, p.y]} b={[p.x, w(p.x)]} series="lib-c1" width={1.25} />
              ))}
              {MEN.map((p, i) => (
                <Seg key={`rm${i}`} c={c} a={[p.x, p.y]} b={[p.x, m(p.x)]} series="lib-c2" width={1.25} />
              ))}
              <Trace pts={[[0, w(0)], [14, w(14)]]} c={c} series="lib-c1" width={2.5} />
              <Trace pts={[[0, m(0)], [14, m(14)]]} c={c} series="lib-c2" width={2.5} />
              <TwoGroupPoints c={c} />
              <VRule c={c} x={at} series="muted" dashed width={1.5} />
              <DArr c={c} a={[at, w(at)]} b={[at, m(at)]} series="lib-ink" width={2} />
            </ClipBox>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c1', text: 'Women: points, line and residuals' },
            { series: 'lib-c2', text: 'Men: points, line and residuals' },
            { series: 'lib-ink', text: 'Gap arrow at the evaluation point (dashed vertical marker)' },
          ]}
        />
      </div>
      <Lines>
        <p aria-live="polite">{cross === null ? 'Crossing point: none (parallel lines)' : `Crossing point: ${fixed(cross, 1)}${cross < 0 || cross > 14 ? ' (outside the data range)' : ''}`}</p>
      </Lines>
      <StatGrid cols={3} className="mt-4">
        <Stat label="Women's slope b1" value={fixed(b1, 3)} />
        <Stat label="Men's slope b1 + g" value={fixed(b1 + g, 3)} />
        <Stat label="Gap at X = 0: d" value={fixed(d, 3)} />
        <Stat label={`Gap at X = ${fixed(at, 1)}: d + g X`} value={fixed(gapAt, 3)} />
        <Stat label={`Dummy coefficient after centring at X = ${fixed(at, 1)}`} value={fixed(gapAt, 3)} emphasis={centre} />
        <Stat label="Crossing point −d/g" value={cross === null ? 'none' : fixed(cross, 1)} />
        <Stat label="SSR" value={fixed(ssr, 5)} emphasis />
        <Stat label="Times the least-squares SSR" value={ssrRatioText(ssr)} sub={`least-squares SSR ${I51_LS_SSR}`} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f5-3 ───────────────────────── */

function F53Fig() {
  const xMax = 15
  const tail = sample(f26Pdf, F26_CRIT, xMax, 200)
  const area: [number, number][] = [[F26_CRIT, 0], ...tail, [xMax, 0]]
  return (
    <Fig
      id="f5-3"
      number="5.4"
      title="The F distribution with 2 and 6 degrees of freedom, its 5 percent rejection region, and the observed statistics."
      note="Horizontal axis: value of F; vertical axis: density when the restrictions are true. Shaded: values of F that would be rejected at the 5 percent level. The observed F for the common-line test of Worked example 5.4 lies far to the right of the plotted range."
    >
      <ChartPlot
        x={[0, xMax]}
        y={[0, 1]}
        xTicks={(w) => (w < 400 ? ticks(0, 15, 5) : ticks(0, 15, 1))}
        yTicks={ticks(0, 1, 0.2)}
        yFormat={(v) => fixed(v, 1)}
        xLabel="Value of F"
        yLabel="Density"
        height={(w) => Math.round(Math.min(380, Math.max(290, w * 0.62)))}
        label={`Density of the F distribution with 2 and 6 degrees of freedom, f(x) = (1 + x/3)^−4, starting at 1. The 5 percent critical value is ${fixed(F26_CRIT, 2)}; the area to its right is ${fixed(f26Upper(F26_CRIT), 2)}. Test B, F = 142.6 (p about 0.00001), is far off the scale to the right.`}
      >
        {(c) => {
          const wide = c.width >= 430
          return (
            <g>
              <polygon points={area.map((p) => `${c.sx(p[0])},${c.sy(p[1])}`).join(' ')} style={{ fill: seriesColour('lib-c2'), fillOpacity: 0.4 }} />
              <Trace pts={sample(f26Pdf, 0, xMax, 300)} c={c} series="lib-c1" width={2.75} />
              <VRule c={c} x={F26_CRIT} series="lib-c2" dashed={false} width={2} />
              <Lbl c={c} at={[F26_CRIT, 0.95]} dx={6} size={11} series="lib-c2" bold>
                {wide ? '5% critical value 5.14' : 'critical 5.14'}
              </Lbl>
              <Lbl c={c} at={[10, 0.1]} anchor="middle" size={11} series="lib-c2" bold>
                area 0.05: reject
              </Lbl>
              <path d={`M ${c.box.r - 38} ${c.sy(0.4)} L ${c.box.r - 4} ${c.sy(0.4)}`} style={{ stroke: seriesColour('lib-c3') }} strokeWidth={2.25} />
              <polygon points={`${c.box.r - 2},${c.sy(0.4)} ${c.box.r - 11},${c.sy(0.4) - 5} ${c.box.r - 11},${c.sy(0.4) + 5}`} style={{ fill: seriesColour('lib-c3') }} />
              {wide ? (
                <HaloText x={c.box.r - 4} y={c.sy(0.4) - 10} anchor="end" size={11} series="lib-c3" bold>
                  Test B: F = 142.6, p about 0.00001 (off the scale)
                </HaloText>
              ) : (
                <g>
                  <HaloText x={c.box.r - 4} y={c.sy(0.4) - 24} anchor="end" size={11} series="lib-c3" bold>
                    Test B: F = 142.6,
                  </HaloText>
                  <HaloText x={c.box.r - 4} y={c.sy(0.4) - 11} anchor="end" size={11} series="lib-c3" bold>
                    off the scale
                  </HaloText>
                </g>
              )}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Density f(x) = (1 + x/3)⁻⁴' },
          { series: 'lib-c2', text: 'Rejection region (area 0.05) and 5% critical value 5.1433' },
          { series: 'lib-c3', text: 'Test B: F = 142.6, p about 0.00001 (arrow: off the scale)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i5-2 ───────────────────────── */

type FKey = keyof FInputs
const FIELDS: { key: FKey; label: string; min: number; max: number; int: boolean }[] = [
  { key: 'ssrR', label: 'SSR_r (restricted)', min: 0, max: 1000000, int: false },
  { key: 'ssrUr', label: 'SSR_ur (unrestricted)', min: 0.0000001, max: 1000000, int: false },
  { key: 'n', label: 'n (observations)', min: 3, max: 1000000, int: true },
  { key: 'K', label: 'K (regressors, no constant)', min: 1, max: 999, int: true },
  { key: 'q', label: 'q (restrictions)', min: 1, max: 999, int: true },
]
const toTexts = (v: FInputs): Record<FKey, string> => ({ ssrR: String(v.ssrR), ssrUr: String(v.ssrUr), n: String(v.n), K: String(v.K), q: String(v.q) })

/** Error text for one field, or null when the text is a valid number in range. */
function fieldError(f: (typeof FIELDS)[number], text: string): string | null {
  const t = text.replace(/[,\s]/g, '').replace('−', '-')
  const v = Number(t)
  if (t === '' || !Number.isFinite(v)) return 'Enter a number'
  if (f.int && !Number.isInteger(v)) return 'Enter a whole number'
  if (v < f.min || v > f.max) return `Enter a value between ${f.min} and ${f.max}`
  return null
}

function densityTop(q: number, df2: number, xMax: number, crit: number): number {
  let top = 0
  for (let i = 1; i <= 300; i++) {
    const x = (xMax * i) / 300
    if (q === 1 && x < crit * 0.05) continue
    const v = fPdf(x, q, df2)
    if (Number.isFinite(v) && v > top) top = v
  }
  if (q === 2) top = Math.max(top, 1)
  return top > 0 ? top * 1.1 : 1
}

function I52Fig() {
  const [texts, setTexts] = useState<Record<FKey, string>>(toTexts(I52_DEFAULT))
  const [applied, setApplied] = useState<FInputs>(I52_DEFAULT)
  const errors = FIELDS.map((f) => fieldError(f, texts[f.key]))
  const stale = errors.some((e) => e !== null)
  const edit = (key: FKey, text: string) => {
    const next = { ...texts, [key]: text }
    setTexts(next)
    if (FIELDS.every((f) => fieldError(f, next[f.key]) === null)) {
      setApplied({ ssrR: Number(next.ssrR.replace(/[,\s]/g, '')), ssrUr: Number(next.ssrUr.replace(/[,\s]/g, '')), n: Number(next.n.replace(/[,\s]/g, '')), K: Number(next.K.replace(/[,\s]/g, '')), q: Number(next.q.replace(/[,\s]/g, '')) })
    }
  }
  const load = (v: FInputs) => {
    setTexts(toTexts(v))
    setApplied(v)
  }
  const r = useMemo(() => fTest(applied), [applied])
  const stateMsg = r.state === 'ssr-order' ? 'SSR_r must be at least SSR_ur (a restricted model cannot fit better)' : r.state === 'df' ? 'Not enough observations: n must exceed K + 1' : r.state === 'q-too-big' ? 'q cannot exceed K' : null
  return (
    <Fig
      id="i5-2"
      number="5.5"
      kind="Interactive"
      title="An F-test calculator: type in two sums of squared residuals and see the verdict."
      note="The calculator uses the classical formula, valid when the errors are homoskedastic. Presets reproduce the F statistics of this chapter. Try shrinking n with the SSRs fixed to see how the same fit improvement becomes less convincing."
    >
      <ControlGrid>
        {FIELDS.map((f, i) => (
          <TextNumberField key={f.key} label={f.label} text={texts[f.key]} onText={(t) => edit(f.key, t)} error={errors[i]} />
        ))}
      </ControlGrid>
      <ButtonRow label="Presets">
        {I52_PRESETS.map((p) => (
          <ActionButton key={p.name} onClick={() => load(p.v)}>
            {p.name}
          </ActionButton>
        ))}
        <ResetButton onClick={() => load(I52_DEFAULT)} />
      </ButtonRow>
      {stale ? <p className="mt-3 text-sm text-accent">Fix the highlighted field: the result below is the last valid one (greyed).</p> : null}
      <div className={stale ? 'opacity-50' : undefined} aria-live="polite">
        {stateMsg ? <p className="mt-4 text-sm text-accent">{stateMsg}</p> : null}
        {r.state === 'ok' ? <FResult r={r} applied={applied} /> : null}
      </div>
    </Fig>
  )
}

function FResult({ r, applied }: { r: Extract<ReturnType<typeof fTest>, { state: 'ok' }>; applied: FInputs }) {
  const crit = r.crit
  const xMax = Math.max(2 * crit, Math.min(r.F + 1, 4 * crit))
  const beyond = r.F > xMax
  const top = useMemo(() => densityTop(r.df1, r.df2, xMax, crit), [r.df1, r.df2, xMax, crit])
  const rejectArea = useMemo(() => {
    const pts = sample((x) => Math.min(top, fPdf(x, r.df1, r.df2)), crit, xMax, 160)
    return [[crit, 0], ...pts, [xMax, 0]] as [number, number][]
  }, [r.df1, r.df2, crit, xMax, top])
  return (
    <div className="mt-4">
      <ChartPlot
        x={[0, xMax]}
        y={[0, top]}
        xTicks={(w) => ticks(0, Math.floor(xMax), Math.max(1, Math.round(xMax / (w < 400 ? 3 : 6))))}
        yTicks={[]}
        xLabel="Value of F"
        yLabel="Density"
        height={(w) => Math.round(Math.min(340, Math.max(250, w * 0.55)))}
        label={`Density of F with ${r.df1} and ${r.df2} degrees of freedom. Critical value ${fixed(crit, 3)}. Observed F = ${fText(r.F)}${beyond ? ', beyond the right edge of the plot' : ''}. ${r.reject ? 'Reject' : 'Do not reject'} at 5 percent.`}
      >
        {(c) => (
          <ClipBox c={c}>
            <polygon points={rejectArea.map((p) => `${c.sx(p[0])},${c.sy(p[1])}`).join(' ')} style={{ fill: seriesColour('lib-c2'), fillOpacity: 0.4 }} />
            <Trace pts={sample((x) => fPdf(x, r.df1, r.df2), xMax / 300, xMax, 300)} c={c} series="lib-c1" width={2.5} />
            <VRule c={c} x={crit} series="lib-c2" dashed={false} width={2} />
            {beyond ? (
              <g>
                <path d={`M ${c.box.r - 40} ${c.sy(top * 0.45)} L ${c.box.r - 4} ${c.sy(top * 0.45)}`} style={{ stroke: seriesColour('lib-c3') }} strokeWidth={2.25} />
                <polygon points={`${c.box.r - 2},${c.sy(top * 0.45)} ${c.box.r - 11},${c.sy(top * 0.45) - 5} ${c.box.r - 11},${c.sy(top * 0.45) + 5}`} style={{ fill: seriesColour('lib-c3') }} />
                <HaloText x={c.box.r - 4} y={c.sy(top * 0.45) - 10} anchor="end" size={11} series="lib-c3" bold>
                  F = {fText(r.F)}
                </HaloText>
              </g>
            ) : (
              <VRule c={c} x={r.F} series="lib-c3" dashed={false} width={2.25} />
            )}
          </ClipBox>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: `Density of F(${r.df1}, ${r.df2})` },
          { series: 'lib-c2', text: `Rejection region, critical value ${fixed(r.crit, 3)}` },
          { series: 'lib-c3', text: beyond ? `Observed F = ${fText(r.F)} (arrow: beyond the plotted range)` : `Observed F = ${fText(r.F)}` },
        ]}
      />
      <StatGrid cols={3} className="mt-4">
        <Stat label="F" value={fText(r.F)} emphasis />
        <Stat label="df1 = q, df2 = n − K − 1" value={`${r.df1}, ${r.df2}`} />
        <Stat label="Critical value at 5 %" value={fixed(r.crit, 3)} />
        <Stat label="p-value" value={pText(r.p)} />
        <Stat label="Verdict" value={r.reject ? 'Reject at 5%' : 'Do not reject at 5%'} emphasis />
        <Stat label="Share of SSR removed" value={`${fixed(r.removed * 100, 2)} %`} sub={`SSR_r ${applied.ssrR} → SSR_ur ${applied.ssrUr}`} />
      </StatGrid>
    </div>
  )
}

/* ───────────────────────── f5-4 ───────────────────────── */

function F54Fig() {
  const interactions = F54_ROWS.map((_, i) => (Math.abs(f54Interaction(i)) < 0.005 ? '0' : snum(f54Interaction(i), 2)))
  return (
    <Fig
      id="f5-4"
      number="5.6"
      evidence="SYNTHESIS"
      title="Predicted log wages in the ten race-by-sex cells for a 25-year-old with 12 years of schooling."
      note="Each dot is one of the ten cells of the fully interacted model, for X = 7 and 12 years of schooling. The vertical segment is the male-female gap in that race. Without the interactions all five segments would have length 0.20."
    >
      <ChartPlot
        x={[0.5, 5.5]}
        y={[1.85, 2.4]}
        xTicks={[1, 2, 3, 4, 5]}
        xFormat={(v) => String(v)}
        yTicks={ticks(1.85, 2.4, 0.05)}
        yFormat={(v) => fixed(v, 2)}
        yLabel="Predicted log hourly wage"
        padBottom={20}
        height={(w) => Math.round(Math.min(440, Math.max(340, w * 0.8)))}
        label={`Predicted log wages for women and men in five race groups. Gaps (men minus women): ${F54_ROWS.map((r, i) => `${r.race} ${fixed(f54Gap(i), 2)}`).join(', ')}. A dashed line marks the White women's value ${fixed(F54_ROWS[0].women, 4)}.`}
      >
        {(c) => {
          const wide = c.width >= 430
          return (
            <g>
              <Seg c={c} a={[0.5, F54_ROWS[0].women]} b={[5.5, F54_ROWS[0].women]} series="lib-c3" dashed width={1.75} />
              {F54_ROWS.map((r, i) => (
                <g key={r.race}>
                  <Seg c={c} a={[i + 1, r.women]} b={[i + 1, r.men]} series="muted" width={2.5} />
                  <Dot c={c} at={[i + 1, r.women]} r={6} series="lib-c1" />
                  <Dot c={c} at={[i + 1, r.men]} r={6} series="lib-c2" />
                  <Lbl c={c} at={[i + 1, (r.women + r.men) / 2]} dx={9} dy={4} size={11} bold>
                    {fixed(f54Gap(i), 2)}
                  </Lbl>
                  {wide ? (
                    r.race === 'American Indian' ? (
                      <g>
                        <HaloText x={c.sx(i + 1)} y={c.box.b + 30} anchor="middle" size={11}>
                          American
                        </HaloText>
                        <HaloText x={c.sx(i + 1)} y={c.box.b + 43} anchor="middle" size={11}>
                          Indian
                        </HaloText>
                      </g>
                    ) : (
                      <HaloText x={c.sx(i + 1)} y={c.box.b + 30} anchor="middle" size={11}>
                        {r.race}
                      </HaloText>
                    )
                  ) : null}
                </g>
              ))}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Women' },
          { series: 'lib-c2', text: 'Men' },
          { series: 'lib-c3', text: `White women's value ${fixed(F54_ROWS[0].women, 4)} (dashed)` },
        ]}
      />
      <Reading
        items={[
          `Races: ${F54_ROWS.map((r, i) => `${i + 1} ${r.race}`).join(', ')}.`,
          `Interaction coefficient = gap minus 0.20: ${interactions.join(', ')}.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f5-5 ───────────────────────── */

const ROW_SHORT = ['1. 0.090 vs 0.098', '2. 0.050 vs 0.098', '3. Computer use', '4. Schooling', '5. Union']

function F55Fig() {
  return (
    <Fig
      id="f5-5"
      number="5.7"
      evidence="SYNTHESIS"
      title="How far is my coefficient from the published one, in standard errors?"
      note="The horizontal axis counts standard errors between the replicated and published values. The shaded band is this book's working definition of close; the course itself gives only the two examples in rows 1 and 2."
    >
      <ChartPlot
        x={[-3, 3]}
        y={[0, 5]}
        xTicks={ticks(-3, 3, 1)}
        yTicks={[]}
        xFormat={(v) => (v < 0 ? `−${Math.abs(v)}` : String(v))}
        xLabel="z = (mine − published)/se"
        height={(w) => Math.round(Math.min(380, Math.max(300, w * 0.65)))}
        label={`Standardised gaps z for five replications: ${F55_ROWS.map((r, i) => `row ${i + 1} (${r.label}) z = ${fixed(r.z, 2)}`).join('; ')}. Rows with |z| at most 1 are close; row 2 is not.`}
      >
        {(c) => (
          <g>
            <rect x={c.sx(-1)} y={c.box.t} width={c.sx(1) - c.sx(-1)} height={c.box.b - c.box.t} style={{ fill: 'var(--color-ink)', fillOpacity: 0.08 }} />
            <VRule c={c} x={0} series="muted" dashed={false} width={1.25} />
            {F55_ROWS.map((r, i) => {
              const y = 4.5 - i
              const close = isClose(r.z)
              return (
                <g key={i}>
                  <Dot c={c} at={[r.z, y]} r={6} series={close ? 'lib-c1' : 'lib-c3'} />
                  <Lbl c={c} at={[-3, y]} dx={4} dy={-14} size={11} bold>
                    {ROW_SHORT[i]}
                  </Lbl>
                  <Lbl c={c} at={[r.z, y]} dx={r.z > 1.6 ? -10 : 10} dy={4} anchor={r.z > 1.6 ? 'end' : 'start'} size={11} series={close ? 'lib-c1' : 'lib-c3'} bold>
                    {snum(r.z, Math.abs(r.z) === 2.4 || Math.abs(r.z) === 0.4 ? 1 : 2)}
                  </Lbl>
                </g>
              )
            })}
            <Lbl c={c} at={[0, 0]} dy={-8} anchor="middle" size={11}>
              {c.width >= 430 ? 'close (|z| at most 1)' : 'close'}
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Close: |z| at most 1' },
          { series: 'lib-c3', text: 'Not close: |z| above 1' },
        ]}
      />
      <Reading
        items={[
          ...F55_ROWS.map((r, i) => `Row ${i + 1}: ${r.label}; z = ${snum(r.z, 2)}.`),
          'Rows 3 to 5: my simulated data against invented targets; rows 1 and 2: the examples in the problem set. Sign and significance must also match.',
        ]}
      />
    </Fig>
  )
}
