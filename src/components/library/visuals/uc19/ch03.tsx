import { useDeferredValue, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, seriesColour } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow, DragPoint, Plane, PolyLine, Poly, Ring, StrictSliderField, usePlane } from '@/components/library/viz-kit'
import { ClipBox, Dot, Fig, HistBars, Key, Lbl, Lines, Panel, PanelGrid, Reading, SelectField, Seg, Trace, VRule, fixed, sample, snum, ticks } from './shared'
import { densityBars, normPdf } from './math-ch02'
import { F33_HIST } from './data-ch02-03'
import {
  ERROR_LABEL,
  F31_CEF,
  F31_P,
  F31_X,
  F34_DATA,
  F34_REF_SLOPE,
  F34_SALE_YEAR,
  I31_DEFAULT,
  I31_MAX_POINTS,
  I31_MIN_POINTS,
  I32_DEFAULT,
  SIX_WORKERS,
  TRUE_SLOPE,
  f33Bars,
  f33Peak,
  f33Sd,
  ols,
  popRegression,
  simulateSlope,
  slopeSe,
  slopeTheory,
  ssrLine,
  type ErrorKind,
  type Pt,
} from './math-ch03'

export function Ch03Visual({ id }: { id: string }) {
  switch (id) {
    case 'f3-1':
      return <F31Fig />
    case 'f3-2':
      return <F32Fig />
    case 'i3-1':
      return <I31Fig />
    case 'f3-3':
      return <F33Fig />
    case 'i3-2':
      return <I32Fig />
    case 'f3-4':
      return <F34Fig />
    default:
      return null
  }
}

/* ───────────────────────── f3-1 ───────────────────────── */

function F31Fig() {
  const r = popRegression()
  const gapText = r.gap.map((g) => snum(g, 3))
  const radius = F31_P.map((p) => 11 * Math.sqrt(p / 0.5))
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="A curved conditional expectation function and the population regression line that best approximates it."
      note="Dots are average log earnings at each schooling level (area proportional to the share of workers); the straight line is the population regression. The line minimises the probability-weighted squared gaps, so the rare 14-year group gets the largest miss."
    >
      <ChartPlot
        x={[11, 17]}
        y={[2.2, 3.0]}
        xTicks={[12, 13, 14, 15, 16]}
        yTicks={ticks(2.2, 3.0, 0.1)}
        yFormat={(v) => fixed(v, 1)}
        xLabel="Years of schooling"
        yLabel="Average log hourly earnings"
        height={(w) => Math.round(Math.min(420, Math.max(320, w * 0.7)))}
        label={`Average log earnings at 12, 14 and 16 years of schooling: ${F31_CEF.join(', ')}, with worker shares ${F31_P.join(', ')}. The population regression line is ${fixed(r.alpha, 3)} + ${fixed(r.beta, 3)} x. Gaps between the points and the line: ${gapText.join(', ')}. The point of means (${fixed(r.EX, 1)}, ${fixed(r.EY, 2)}) lies on the line.`}
      >
        {(c) => (
          <g>
            <Trace pts={F31_X.map((x, i) => [x, F31_CEF[i]] as [number, number])} c={c} series="lib-c1" dotted width={1.5} />
            <Trace
              pts={[
                [11, r.alpha + r.beta * 11],
                [17, r.alpha + r.beta * 17],
              ]}
              c={c}
              series="lib-c2"
              width={2.5}
            />
            {F31_X.map((x, i) => (
              <Seg key={x} c={c} a={[x, F31_CEF[i]]} b={[x, r.line[i]]} series="lib-c3" dashed width={1.5} />
            ))}
            {F31_X.map((x, i) => (
              <g key={x}>
                <Dot c={c} at={[x, F31_CEF[i]]} r={radius[i]} series="lib-c1" />
                <Lbl c={c} at={[x, F31_CEF[i]]} dy={-radius[i] - 5} anchor="middle" size={11}>
                  p = {F31_P[i]}
                </Lbl>
              </g>
            ))}
            <Lbl c={c} at={[12, r.line[0]]} dx={12} dy={20} size={11} series="lib-c3" bold>
              {gapText[0]}
            </Lbl>
            <Lbl c={c} at={[14, (F31_CEF[1] + r.line[1]) / 2]} dx={10} dy={4} size={11} series="lib-c3" bold>
              {gapText[1]}
            </Lbl>
            <Lbl c={c} at={[16, F31_CEF[2]]} dx={-radius[2] - 6} dy={4} anchor="end" size={11} series="lib-c3" bold>
              {gapText[2]}
            </Lbl>
            <Dot c={c} at={[r.EX, r.EY]} r={6} series="lib-c4" hollow stroke={2.5} />
            <Lbl c={c} at={[r.EX, r.EY]} dy={-12} anchor="middle" size={11} series="lib-c4" bold>
              means
            </Lbl>
            <Lbl c={c} at={[11, 2.97]} dx={6} size={11} series="lib-c2" bold>
              regression:
            </Lbl>
            <Lbl c={c} at={[11, 2.9]} dx={6} size={11} series="lib-c2" bold>
              {fixed(r.alpha, 3)} + {fixed(r.beta, 3)}x
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Average log earnings at each schooling level (dotted line joins them)' },
          { series: 'lib-c2', text: 'Population regression line' },
          { series: 'lib-c3', text: 'Gap CEF minus line (dashed)' },
          { series: 'lib-c4', text: 'Point of means (hollow)' },
        ]}
      />
      <Reading items={[`Gaps CEF minus line at 12, 14 and 16 years: ${gapText.join(', ')}. Line values: ${r.line.map((v) => fixed(v, 3)).join(', ')}.`]} />
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

function F32Fig() {
  const f = ols(SIX_WORKERS)
  const alpha = f.alpha as number
  const beta = f.beta as number
  return (
    <Fig
      id="f3-2"
      number="3.2"
      evidence="SYNTHESIS"
      title="Six workers, the least-squares line, and the residuals it makes small."
      note="Each vertical segment is a residual, the gap between a worker's wage and the fitted line. Least squares makes the sum of the squared segments as small as possible (3.10 here); the residuals sum to zero and the line passes through the point of means."
    >
      <ChartPlot
        x={[7, 17]}
        y={[8, 20]}
        xTicks={ticks(8, 16, 2)}
        yTicks={ticks(8, 20, 2)}
        xLabel="Years of schooling"
        yLabel="Hourly wage (dollars)"
        height={(w) => Math.round(Math.min(420, Math.max(320, w * 0.7)))}
        label={`Six workers (years of schooling, hourly wage): ${SIX_WORKERS.map((p) => `(${p.x}, ${p.y})`).join(', ')}. The least-squares line is y = ${fixed(alpha, 1)} + ${fixed(beta, 2)} x. Residuals: ${f.resid.map((e) => fixed(e, 1)).join(', ')}. Sum of squared residuals ${fixed(f.ssr as number, 2)}, R-squared ${fixed(f.r2 as number, 3)}. The line passes through the point of means (${f.xbar}, ${f.ybar}).`}
      >
        {(c) => (
          <g>
            <Trace
              pts={[
                [7, alpha + beta * 7],
                [17, alpha + beta * 17],
              ]}
              c={c}
              series="lib-c2"
              width={2.5}
            />
            {SIX_WORKERS.map((p, i) => (
              <g key={i}>
                <Seg c={c} a={[p.x, p.y]} b={[p.x, f.fitted[i]]} series="lib-c3" width={2} />
                <Lbl c={c} at={[p.x, (p.y + f.fitted[i]) / 2]} dx={p.x === 12 && i === 3 ? 7 : p.x === 12 ? 7 : 7} dy={4} size={11} series="lib-c3" bold>
                  {snum(f.resid[i], 1)}
                </Lbl>
              </g>
            ))}
            {SIX_WORKERS.map((p, i) => (
              <Dot key={i} c={c} at={[p.x, p.y]} r={4.5} series="lib-c1" />
            ))}
            <Dot c={c} at={[f.xbar, f.ybar]} r={7} series="lib-c4" hollow stroke={2.5} />
            <Lbl c={c} at={[f.xbar, f.ybar]} dx={-11} dy={-9} anchor="end" size={11} series="lib-c4" bold>
              (X̄, Ȳ)
            </Lbl>
            <HaloText x={c.box.l + 8} y={c.box.t + 16} size={11} bold>
              SSR = {fixed(f.ssr as number, 2)}
            </HaloText>
            <HaloText x={c.box.l + 8} y={c.box.t + 31} size={11} bold>
              R-squared = {fixed(f.r2 as number, 3)}
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Workers' },
          { series: 'lib-c2', text: 'Fitted line y = 0.2 + 1.15x' },
          { series: 'lib-c3', text: 'Residuals (wage minus fitted)' },
          { series: 'lib-c4', text: 'Point of means (12, 14)' },
        ]}
      />
      <Reading items={[`Residuals in order of schooling: ${f.resid.map((e) => snum(e, 1)).join(', ')} (sum 0). SSR = ${fixed(f.ssr as number, 2)}, R-squared = ${fixed(f.r2 as number, 3)}.`]} />
    </Fig>
  )
}

/* ───────────────────────── i3-1 ───────────────────────── */

/** A point in remove mode: focusable, click or Enter/Space removes it. */
function RemovablePoint({ at, label, onRemove }: { at: Pt; label: string; onRemove: () => void }) {
  const { sx, sy } = usePlane()
  return (
    <g
      tabIndex={0}
      role="button"
      aria-label={label}
      className="cursor-pointer outline-none"
      onClick={onRemove}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onRemove()
        }
      }}
    >
      <circle cx={sx(at.x)} cy={sy(at.y)} r={16} className="fill-transparent" />
      <circle cx={sx(at.x)} cy={sy(at.y)} r={8} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-accent)' }} strokeWidth={3} />
    </g>
  )
}

function I31Fig() {
  const [pts, setPts] = useState<Pt[]>(SIX_WORKERS)
  const [a, setA] = useState(I31_DEFAULT.a)
  const [b, setB] = useState(I31_DEFAULT.b)
  const [showOls, setShowOls] = useState(true)
  const [showManual, setShowManual] = useState(true)
  const [showSquares, setShowSquares] = useState(true)
  const [removing, setRemoving] = useState(false)
  const f = useMemo(() => ols(pts), [pts])
  const ssrManual = ssrLine(pts, a, b)
  const diff = f.ssr === null ? null : Math.max(0, ssrManual - f.ssr)
  const equalToOls = diff !== null && diff < 0.0005
  const sumResid = f.resid.reduce((s, e) => s + e, 0)
  const sumXResid = f.resid.reduce((s, e, i) => s + pts[i].x * e, 0)
  const manualRes = pts.map((p) => p.y - a - b * p.x)
  const canRemove = pts.length > I31_MIN_POINTS
  const reset = () => {
    setPts(SIX_WORKERS)
    setA(I31_DEFAULT.a)
    setB(I31_DEFAULT.b)
    setShowOls(true)
    setShowManual(true)
    setShowSquares(true)
    setRemoving(false)
  }
  return (
    <Fig
      id="i3-1"
      number="3.3"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Least-squares playground: drag the points, try to beat the OLS line."
      note="Drag the points or move the dashed manual line. The readouts compare the sum of squared residuals of your line with that of the OLS line, which is always lower or equal; the solid line always passes through the open circle at the point of means."
    >
      <ControlGrid max={2}>
        <StrictSliderField name="Manual intercept a" label="Manual intercept a" value={a} min={-10} max={15} step={0.1} onChange={setA} format={(v) => fixed(v, 1)} />
        <StrictSliderField name="Manual slope b" label="Manual slope b" value={b} min={-2} max={3} step={0.01} onChange={setB} format={(v) => fixed(v, 2)} />
      </ControlGrid>
      <ButtonRow label="Line and point actions">
        <ActionButton
          disabled={f.alpha === null}
          onClick={() => {
            if (f.alpha === null || f.beta === null) return
            setA(Number(Math.min(15, Math.max(-10, f.alpha)).toFixed(4)))
            setB(Number(Math.min(3, Math.max(-2, f.beta)).toFixed(4)))
          }}
        >
          Snap manual line to OLS
        </ActionButton>
        <ActionButton disabled={pts.length >= I31_MAX_POINTS} onClick={() => setPts((p) => [...p, { x: 10, y: 10 }])}>
          Add point
        </ActionButton>
        <ActionButton pressed={removing} onClick={() => setRemoving((v) => !v)}>
          Remove mode: {removing ? 'on (select a point)' : 'off'}
        </ActionButton>
        <ActionButton pressed={showOls} onClick={() => setShowOls((v) => !v)}>
          OLS line
        </ActionButton>
        <ActionButton pressed={showManual} onClick={() => setShowManual((v) => !v)}>
          Manual line
        </ActionButton>
        <ActionButton pressed={showSquares} onClick={() => setShowSquares((v) => !v)}>
          Show squares
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-6">
        <Plane
          x={[0, 20]}
          y={[0, 25]}
          tickStep={[5, 5]}
          axisLabels={['x: years of schooling', 'y: hourly wage']}
          label={`Scatter of ${pts.length} points with the OLS line${f.beta === null ? ' (not defined: all x are equal)' : ` y = ${fixed(f.alpha as number, 4)} + ${fixed(f.beta, 4)} x`} and the manual line y = ${fixed(a, 1)} + ${fixed(b, 2)} x. Sum of squared residuals: OLS ${f.ssr === null ? 'not defined' : fixed(f.ssr, 3)}, manual ${fixed(ssrManual, 3)}.`}
        >
          {showManual && showSquares
            ? pts.map((p, i) => {
                const s = Math.abs(manualRes[i])
                const yl = a + b * p.x
                return s < 1e-9 ? null : <Poly key={`sq${i}`} pts={[[p.x, yl], [p.x + s, yl], [p.x + s, p.y], [p.x, p.y]]} series="lib-c3" opacity={0.2} width={1} />
              })
            : null}
          {showManual ? (
            <>
              <PolyLine pts={[[0, a], [20, a + 20 * b]]} series="lib-c3" width={2.25} dashed />
              {pts.map((p, i) => (
                <PolyLine key={`mr${i}`} pts={[[p.x, p.y], [p.x, a + b * p.x]]} series="lib-c3" width={1.25} dashed />
              ))}
            </>
          ) : null}
          {showOls && f.alpha !== null && f.beta !== null ? (
            <>
              <PolyLine pts={[[0, f.alpha], [20, f.alpha + 20 * f.beta]]} series="lib-c2" width={2.5} />
              {pts.map((p, i) => (
                <PolyLine key={`or${i}`} pts={[[p.x, p.y], [p.x, f.fitted[i]]]} series="lib-c2" width={1.5} />
              ))}
            </>
          ) : null}
          <Ring at={[f.xbar, f.ybar]} series="lib-c4" r={7} width={2.5} />
          {pts.map((p, i) =>
            removing ? (
              <RemovablePoint key={i} at={p} label={canRemove ? `Remove point ${i + 1} at (${fixed(p.x, 1)}, ${fixed(p.y, 1)})` : `Point ${i + 1}: at least ${I31_MIN_POINTS} points are required`} onRemove={() => canRemove && setPts((all) => all.filter((_, k) => k !== i))} />
            ) : (
              <DragPoint key={i} at={[p.x, p.y]} label={`Point ${i + 1}`} series="lib-c1" snap={0.1} step={0.1} shiftFactor={10} onChange={([x, y]) => setPts((all) => all.map((q, k) => (k === i ? { x, y } : q)))} />
            ),
          )}
        </Plane>
        <Key
          items={[
            { series: 'lib-c1', text: removing ? 'Points (remove mode: select one to delete it)' : 'Points (drag, or use arrow keys; Shift = 1.0)' },
            { series: 'lib-c2', text: 'OLS line and its residuals' },
            { series: 'lib-c3', text: 'Manual line (dashed) and its squared residuals' },
            { series: 'lib-c4', text: 'Point of means (open circle)' },
          ]}
        />
      </div>
      <Lines>
        {f.beta === null ? <p className="text-accent">All points have the same x: the OLS slope is not defined.</p> : null}
        {f.beta !== null && f.r2 === null ? <p>R-squared not defined: y has no variation.</p> : null}
        {pts.length === 2 && f.beta !== null ? <p>Two points: the line fits exactly.</p> : null}
        {removing && !canRemove ? <p>At least {I31_MIN_POINTS} points are required.</p> : null}
        {pts.length >= I31_MAX_POINTS ? <p>Maximum of {I31_MAX_POINTS} points reached.</p> : null}
        {diff === null ? null : equalToOls ? <p>Equal to OLS.</p> : <p>OLS is lower by {fixed(diff, 3)}.</p>}
      </Lines>
      <StatGrid cols={3} className="mt-4">
        <Stat label="α̂ (OLS intercept)" value={f.alpha === null ? '—' : fixed(f.alpha, 4)} />
        <Stat label="β̂ (OLS slope)" value={f.beta === null ? '—' : fixed(f.beta, 4)} />
        <Stat label="SSR of OLS" value={f.ssr === null ? '—' : fixed(f.ssr, 3)} />
        <Stat label="R²" value={f.r2 === null ? '—' : fixed(f.r2, 4)} />
        <Stat label="SSR of manual line" value={fixed(ssrManual, 3)} emphasis />
        <Stat label="SSR manual − SSR OLS" value={diff === null ? '—' : fixed(diff, 3)} />
        <Stat label="Sum of OLS residuals" value={f.ssr === null ? '—' : fixed(Math.abs(sumResid) < 0.0005 ? 0 : sumResid, 3)} />
        <Stat label="Sum of x × OLS residual" value={f.ssr === null ? '—' : fixed(Math.abs(sumXResid) < 0.0005 ? 0 : sumXResid, 3)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f3-3 ───────────────────────── */

function F33Fig() {
  const bars = { A: f33Bars('A'), B: f33Bars('B') }
  const top = Math.max(5.8, 1.06 * Math.max(...bars.A.map((b) => b.d), ...bars.B.map((b) => b.d)))
  return (
    <Fig
      id="f3-3"
      number="3.4"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Sampling distributions of the OLS slope for two designs: spreading out X halves the standard deviation."
      note="Each histogram shows 5000 OLS slopes from samples of 20 observations drawn from the same line with the same error variance. Stretching the X values to twice their distance from the centre quadruples SST_X and halves the spread of the estimates; both distributions are centred on the true slope 0.5."
    >
      <ChartPlot
        x={[0, 1]}
        y={[0, top]}
        xTicks={(w) => (w < 400 ? ticks(0, 1, 0.25) : ticks(0, 1, 0.1))}
        yTicks={niceTicks(0, top, 5)}
        xFormat={(v) => fixed(v, v * 4 === Math.round(v * 4) ? 2 : 1)}
        xLabel="Estimated slope"
        yLabel="Density"
        height={(w) => Math.round(Math.min(400, Math.max(290, w * 0.65)))}
        label={`Histograms of 5000 simulated OLS slopes. Design A (SST_X = 165) has standard deviation ${fixed(f33Sd('A'), 3)}, design B (SST_X = 660) has ${fixed(f33Sd('B'), 3)}. Both are centred on the true slope 0.5 and follow the normal curves with peaks ${fixed(f33Peak('A'), 2)} and ${fixed(f33Peak('B'), 2)}.`}
      >
        {(c) => (
          <ClipBox c={c}>
            <HistBars c={c} bars={bars.A} series="lib-c1" opacity={0.5} gap={0.25} />
            <HistBars c={c} bars={bars.B} series="lib-c2" opacity={0.5} gap={0.25} />
            <Trace pts={sample((x) => normPdf(x, 0.5, f33Sd('A')), 0, 1, 300)} c={c} series="lib-c1" width={2.5} />
            <Trace pts={sample((x) => normPdf(x, 0.5, f33Sd('B')), 0, 1, 300)} c={c} series="lib-c2" width={2.5} />
            <VRule c={c} x={0.5} series="lib-c3" dashed width={1.75} />
            <HaloText x={c.sx(0.5) + 5} y={c.box.t + 13} size={11} series="lib-c3">
              true slope 0.5
            </HaloText>
          </ClipBox>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: `Design A: SST_X = 165, sd = ${fixed(f33Sd('A'), 3)}` },
          { series: 'lib-c2', text: `Design B: SST_X = 660, sd = ${fixed(f33Sd('B'), 3)}` },
          { series: 'lib-c3', text: 'True slope 0.5 (dashed)' },
        ]}
      />
      <Reading items={[`Simulated sd of the 5000 slopes: design A ${fixed(F33_HIST.A.sd, 3)}, design B ${fixed(F33_HIST.B.sd, 3)}; means ${fixed(F33_HIST.A.mean, 3)} and ${fixed(F33_HIST.B.mean, 3)}. Curves are the normal densities with sd 2/√165 and 2/√660.`]} />
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

const ERROR_OPTIONS = (['normal', 'skewed', 'heteroskedastic'] as ErrorKind[]).map((k) => ({ value: k, label: ERROR_LABEL[k] }))

function CoverageBars({ conv, robust }: { conv: number; robust: number }) {
  const rows = [
    { name: 'Conventional', v: conv, y: 1.5, series: 'lib-c1' as const },
    { name: 'Robust', v: robust, y: 0.5, series: 'lib-c2' as const },
  ]
  return (
    <ChartPlot
      x={[0, 1]}
      y={[0, 2]}
      xTicks={[0, 0.25, 0.5, 0.75, 1]}
      yTicks={[]}
      xFormat={(v) => fixed(v, 2)}
      xLabel="Coverage of the nominal 95 percent interval"
      height={() => 150}
      label={`Coverage of nominal 95 percent confidence intervals for the slope: conventional ${fixed(conv, 3)}, robust ${fixed(robust, 3)}. The reference line is at 0.95.`}
    >
      {(c) => (
        <g>
          {rows.map((r) => (
            <g key={r.name}>
              <rect x={c.sx(0)} y={c.sy(r.y + 0.3)} width={Math.max(0, c.sx(r.v) - c.sx(0))} height={c.sy(r.y - 0.3) - c.sy(r.y + 0.3)} style={{ fill: seriesColour(r.series), fillOpacity: 0.8 }} />
              <HaloText x={c.sx(0) + 6} y={c.sy(r.y) + 4} size={11} bold>
                {r.name} {fixed(r.v, 3)}
              </HaloText>
            </g>
          ))}
          <VRule c={c} x={0.95} series="lib-c3" dashed width={1.75} />
        </g>
      )}
    </ChartPlot>
  )
}

function I32Fig() {
  const D = I32_DEFAULT
  const [kind, setKind] = useState<ErrorKind>(D.kind)
  const [n, setN] = useState(D.n)
  const [k, setK] = useState(D.k)
  const [sigma, setSigma] = useState(D.sigma)
  const [r, setR] = useState(D.r)
  const [seed, setSeed] = useState(D.seed)
  const params = useDeferredValue({ kind, n, k, sigma, r, seed })
  const th = slopeTheory(n, k, sigma, kind)
  const sim = useMemo(() => simulateSlope(params.n, params.k, params.sigma, params.kind, params.r, params.seed), [params])
  const pending = params.kind !== kind || params.n !== n || params.k !== k || params.sigma !== sigma || params.r !== r || params.seed !== seed
  const noVariation = th.trueSd === null
  const winLo = th.trueSd === null ? 0 : TRUE_SLOPE - 4 * th.trueSd
  const winHi = th.trueSd === null ? 1 : TRUE_SLOPE + 4 * th.trueSd
  const win: [number, number] = [winLo, winHi]
  const hist = useMemo(() => (sim ? densityBars(sim.betas, winLo, winHi, 40) : { bars: [], outside: 0 }), [sim, winLo, winHi])
  const peak = th.trueSd ? 1 / (Math.sqrt(2 * Math.PI) * th.trueSd) : 1
  const top = Math.max(peak, ...hist.bars.map((b) => b.d)) * 1.12
  const reset = () => {
    setKind(D.kind)
    setN(D.n)
    setK(D.k)
    setSigma(D.sigma)
    setR(D.r)
    setSeed(D.seed)
  }
  const sample1 = sim?.sample
  return (
    <Fig
      id="i3-2"
      number="3.5"
      kind="Interactive"
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      title="Slope laboratory: the sampling distribution of the OLS slope, and when conventional standard errors fail."
      note="Each replication draws a new sample of n observations from the same line and records the OLS slope and both standard errors. The histogram shows the slopes, the bars show how often each nominal 95 percent interval contains the true slope 0.5."
    >
      <ControlGrid>
        <SelectField label="Error type" value={kind} onChange={(v) => setKind(v as ErrorKind)} options={ERROR_OPTIONS} />
        <StrictSliderField name="Sample size n" label="Sample size n" value={n} min={10} max={400} step={10} onChange={setN} format={(v) => String(v)} />
        <StrictSliderField name="Spread multiplier k" label="Spread multiplier k" value={k} min={0.25} max={3} step={0.25} onChange={setK} format={(v) => fixed(v, 2)} />
        <StrictSliderField name="Error sd σ" label="Error sd σ" value={sigma} min={0.5} max={5} step={0.1} onChange={setSigma} format={(v) => fixed(v, 1)} />
        <StrictSliderField name="Replications r" label="Replications r" value={r} min={200} max={5000} step={100} onChange={setR} format={(v) => String(v)} />
      </ControlGrid>
      <ButtonRow label="Simulation">
        <ActionButton onClick={() => setSeed((s) => s + 1)}>Draw again (new seed)</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-6" aria-busy={pending}>
        <PanelGrid>
          <Panel title={`Estimated slope across ${params.r} replications`}>
            <ChartPlot
              x={win}
              y={[0, top]}
              xTicks={(w) => niceTicks(win[0], win[1], w < 400 ? 3 : 5)}
              yTicks={niceTicks(0, top, 4)}
              xFormat={(v) => fixed(v, 2)}
              yFormat={(v) => String(Number(v.toPrecision(3)))}
              xLabel="Estimated slope"
              yLabel="Density"
              height={(w) => Math.round(Math.min(320, Math.max(240, w * 0.7)))}
              label={noVariation ? 'No variation in X: the slope is undefined.' : `Histogram of ${params.r} simulated OLS slopes with the normal curve centred on the true slope 0.5 with standard deviation ${fixed(th.trueSd as number, 5)}.`}
            >
              {(c) => (
                <ClipBox c={c}>
                  <HistBars c={c} bars={hist.bars} series="lib-c1" opacity={0.7} gap={0.25} />
                  {th.trueSd ? <Trace pts={sample((x) => normPdf(x, TRUE_SLOPE, th.trueSd as number), win[0], win[1], 240)} c={c} series="lib-c2" width={2.25} /> : null}
                  <VRule c={c} x={TRUE_SLOPE} series="lib-c3" dashed width={1.75} />
                </ClipBox>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="One simulated sample and its fitted line">
            {sample1 ? <SamplePanel s={sample1} /> : null}
          </Panel>
        </PanelGrid>
        <Key
          items={[
            { series: 'lib-c1', text: 'Estimated slopes' },
            { series: 'lib-c2', text: 'Normal(0.5, true sd²)' },
            { series: 'lib-c3', text: 'True slope 0.5 (dashed)' },
            { series: 'lib-c4', text: 'One sample (first replication) and its OLS line' },
          ]}
        />
        {sim ? (
          <div className="mt-4">
            <CoverageBars conv={sim.covConv} robust={sim.covRobust} />
          </div>
        ) : null}
      </div>
      <Lines>
        {noVariation ? <p className="text-accent">No variation in X: slope undefined.</p> : null}
        {n < 30 ? <p>Small sample: the 1.96 cut-off is approximate.</p> : null}
        {hist.outside > 0 ? (
          <p>
            {hist.outside} of {params.r} slopes fall outside the plotted window and are not drawn.
          </p>
        ) : null}
      </Lines>
      <StatGrid cols={3} className="mt-4">
        <Stat label="SST_X" value={fixed(th.sst, 1)} />
        <Stat label="True sd of β̂" value={th.trueSd === null ? '—' : fixed(th.trueSd, 5)} emphasis />
        <Stat label="Conventional target σ/√SST_X" value={th.conventional === null ? '—' : fixed(th.conventional, 5)} />
        <Stat label="Simulated mean of β̂" value={sim ? fixed(sim.meanBeta, 4) : '—'} />
        <Stat label="Simulated sd of β̂" value={sim ? fixed(sim.sdBeta, 5) : '—'} />
        <Stat label="Average conventional se" value={sim ? fixed(sim.avgSeConv, 5) : '—'} />
        <Stat label="Average robust se" value={sim ? fixed(sim.avgSeRobust, 5) : '—'} />
        <Stat label="Coverage, conventional" value={sim ? fixed(sim.covConv, 3) : '—'} />
        <Stat label="Coverage, robust" value={sim ? fixed(sim.covRobust, 3) : '—'} />
      </StatGrid>
    </Fig>
  )
}

function SamplePanel({ s }: { s: { x: number[]; y: number[]; alpha: number; beta: number } }) {
  const xs = s.x
  const lo = Math.min(...xs)
  const hi = Math.max(...xs)
  const padX = Math.max(0.5, (hi - lo) * 0.08)
  const ylo = Math.min(...s.y, s.alpha + s.beta * lo, s.alpha + s.beta * hi)
  const yhi = Math.max(...s.y, s.alpha + s.beta * lo, s.alpha + s.beta * hi)
  const padY = Math.max(0.5, (yhi - ylo) * 0.08)
  const X: [number, number] = [lo - padX, hi + padX]
  const Y: [number, number] = [ylo - padY, yhi + padY]
  return (
    <ChartPlot
      x={X}
      y={Y}
      xTicks={(w) => niceTicks(X[0], X[1], w < 400 ? 3 : 5)}
      yTicks={niceTicks(Y[0], Y[1], 4)}
      xFormat={(v) => String(Number(v.toPrecision(3)))}
      yFormat={(v) => String(Number(v.toPrecision(3)))}
      xLabel="X"
      yLabel="Y"
      height={(w) => Math.round(Math.min(320, Math.max(240, w * 0.7)))}
      label={`Scatter of one simulated sample of ${xs.length} observations with its OLS line, slope ${fixed(s.beta, 3)}.`}
    >
      {(c) => (
        <ClipBox c={c}>
          <Trace
            pts={[
              [X[0], s.alpha + s.beta * X[0]],
              [X[1], s.alpha + s.beta * X[1]],
            ]}
            c={c}
            series="lib-c4"
            width={2.25}
          />
          {xs.map((x, i) => (
            <Dot key={i} c={c} at={[x, s.y[i]]} r={2.75} series="lib-c4" />
          ))}
        </ClipBox>
      )}
    </ChartPlot>
  )
}

/* ───────────────────────── f3-4 ───────────────────────── */

function F34Fig() {
  const f = ols(F34_DATA)
  const alpha = f.alpha as number
  const beta = f.beta as number
  const se = slopeSe(F34_DATA) as number
  const refIntercept = f.ybar - F34_REF_SLOPE * f.xbar
  const years = [4, 24, 44, 64, 84, 104]
  return (
    <Fig
      id="f3-4"
      number="3.6"
      evidence={['SYNTHESIS', 'FORMAL MODEL']}
      title="Log auction price against age for fourteen vintages (illustrative data), with the fitted line whose slope estimates the discount rate."
      note="Each point is one vintage's log auction price against its age; the data are invented for illustration, not the course's Chateau Latour data. The solid line is the OLS fit, nearly parallel to the dashed line with the hypothesised 3 percent slope; the vertical scatter around it reflects differences in vintage quality."
    >
      <ChartPlot
        x={[0, 110]}
        y={[2.8, 7.0]}
        xTicks={(w) => (w < 400 ? ticks(0, 100, 50) : ticks(0, 100, 20))}
        yTicks={ticks(3, 7, 1)}
        yFormat={(v) => fixed(v, 0)}
        xLabel="Age of wine at sale (years)"
        yLabel="Log price"
        height={(w) => Math.round(Math.min(420, Math.max(320, w * 0.7)))}
        label={`Log auction price against age for ${F34_DATA.length} invented vintages. The fitted line is ln P = ${fixed(alpha, 3)} + ${fixed(beta, 4)} J (slope standard error ${fixed(se, 4)}). A dashed reference line has slope 0.03 through the point of means. R-squared ${fixed(f.r2 as number, 3)}. A top axis shows the vintage year, 1986 minus age.`}
      >
        {(c) => (
          <g>
            <g className="fill-ink-muted text-[11px]">
              {years
                .filter((_, i) => c.width >= 400 || i % 2 === 0)
                .map((j) => (
                  <text key={j} x={c.sx(j)} y={c.box.t + 11} textAnchor="middle">
                    {F34_SALE_YEAR - j}
                  </text>
                ))}
            </g>
            {F34_DATA.map((p, i) => (
              <Seg key={`r${i}`} c={c} a={[p.x, p.y]} b={[p.x, f.fitted[i]]} series="lib-c1" width={1.25} />
            ))}
            <Trace
              pts={[
                [0, f.ybar - F34_REF_SLOPE * f.xbar],
                [110, f.ybar + F34_REF_SLOPE * (110 - f.xbar)],
              ]}
              c={c}
              series="lib-c3"
              dashed
              width={2}
            />
            <Trace
              pts={[
                [0, alpha],
                [110, alpha + beta * 110],
              ]}
              c={c}
              series="lib-c2"
              width={2.5}
            />
            {F34_DATA.map((p, i) => (
              <Dot key={i} c={c} at={[p.x, p.y]} r={4.5} series="lib-c1" />
            ))}
            <Lbl c={c} at={[2, 6.55]} dx={2} size={11} series="lib-c3" bold>
              slope 0.03 (r = 3 percent)
            </Lbl>
            <Lbl c={c} at={[2, 6.25]} dx={2} size={11} series="lib-c2" bold>
              fitted: slope {fixed(beta, 4)}
            </Lbl>
            <Lbl c={c} at={[2, 5.98]} dx={2} size={11} series="lib-c2" bold>
              (se {fixed(se, 4)})
            </Lbl>
            <Lbl c={c} at={[2, 5.68]} dx={2} size={11} bold>
              R-squared = {fixed(f.r2 as number, 3)}, n = {f.n}
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Vintages (residuals as thin segments)' },
          { series: 'lib-c2', text: `Fitted line ${fixed(alpha, 3)} + ${fixed(beta, 4)} J` },
          { series: 'lib-c3', text: `Slope 0.03 through the means, intercept ${fixed(refIntercept, 4)} (dashed)` },
        ]}
      />
      <Reading items={['Top axis: vintage year = 1986 − age (age 4 is 1982, age 104 is 1882).']} />
    </Fig>
  )
}
