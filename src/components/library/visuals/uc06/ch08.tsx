import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, DragPoint, Plane } from '@/components/library/viz-kit'
import { OnOff } from '@/components/library/visuals/uc04/shared'
import { Status } from '@/components/library/visuals/uc02/shared'
import { Fig, HaloText, Key, LegendList, Lines, Panel, PanelGrid, SelectField, colour } from './shared'
import { Arr, Band, Cross, Fx, Lbl, Mk, MiniTable, Seg, Shade } from './graph'
import { Dots, HLine as XHLine, PolyLine, VLine as XVLine, XYPlot } from './seqplot'
import { fixedN, sig, sigFull } from './math-ch07'
import {
  BISECT_FNS,
  DEFAULT82,
  DEFS82,
  F81,
  F84,
  MAX_STEP81,
  bisect81,
  bisectFn,
  def82,
  deltaCurve82,
  deltaMax82,
  f81,
  f82b,
  f82c,
  flipped81,
  inf82,
  lectureDelta82,
  limit81,
  sig12,
  width81,
  window81,
  xn81,
  type Fn81,
  type Fn82,
} from './math-ch08'

const M = (s: string | number): string => String(s).replace('-', '−')
const SUB = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉']

/* ───────────────────────── f8-1 ───────────────────────── */

export function F81Fig() {
  const ns = [1, 2, 3, 4, 5, 6, 7, 8]
  const rank = useMemo(() => {
    const sorted = [...ns].sort((p, q) => xn81(p) - xn81(q))
    return Object.fromEntries(sorted.map((n, i) => [n, i]))
  }, [])
  return (
    <Fig
      id="f8-1"
      number="8.1"
      title="In the proof of the Min–Max theorem, values f(x_n) climb to the supremum L while a subsequence of the points x_n converges to a point d where the maximum is achieved."
      note="The values f(x_n) climb towards the supremum L = 2 while the points x_n jump from side to side of −1. Bolzano–Weierstrass picks a convergent subsequence (highlighted), its limit d = −1 lies in the closed interval, and continuity gives f(d) = L. The minimum value −2 is reached at two points: the theorem gives existence, not uniqueness."
    >
      <Plane x={[-2.2, 1.7]} y={[-2.5, 2.5]} equal={false} aspect={0.95} tickStep={0.5} label="Graph of f(x) = x cubed minus 3x on the closed interval from −2 to 1.5, with solid end points (−2, −2) and (1.5, −1.125). A dashed line at height 2 marks the supremum L = 2. Points (x_n, f(x_n)) with x_n = −1 + (−1)^n · 0.6/n for n = 1 to 8 climb towards the maximum at (−1, 2); the even-indexed points, highlighted, form the subsequence converging to d = −1. Hollow rings mark the minimum value −2 attained at x = −2 and x = 1.">
        <Seg a={[-2, 2]} b={[1.7, 2]} series="lib-c3" dashed width={1.6} />
        <Fx f={f81} from={-2} to={1.5} series="lib-c1" width={2.4} />
        <Mk at={[-2, -2]} kind="dot" series="lib-c1" r={4} />
        <Mk at={[1.5, -1.125]} kind="dot" series="lib-c1" r={4} />
        {ns.map((n) => {
          const x = xn81(n)
          const sub = n % 2 === 0
          return (
            <g key={n}>
              <Seg a={[x, f81(x)]} b={[x, 0]} series={sub ? 'lib-c2' : 'muted'} dotted width={1.2} />
              <Mk at={[x, f81(x)]} kind="dot" series={sub ? 'lib-c2' : 'muted'} r={sub ? 4.2 : 3.6} />
              <Mk at={[x, 0]} kind="dot" series={sub ? 'lib-c2' : 'muted'} r={2.4} />
              <Lbl at={[x, 0]} dx={0} dy={30 + 12 * (rank[n] % 4)} anchor="middle" size={11} series={sub ? 'lib-c2' : undefined}>
                x{SUB[n]}
              </Lbl>
            </g>
          )
        })}
        <Mk at={[F81.d, F81.L]} kind="ring" series="lib-c2" r={9} />
        <Mk at={[F81.d, F81.L]} kind="dot" series="lib-c2" r={4} />
        <Mk at={[-2, -2]} kind="ring" series="lib-c4" r={8} />
        <Mk at={[1, -2]} kind="ring" series="lib-c4" r={8} />
        {/* The dashed line is named in the legend below ("L = sup f([a, b]) = 2"); an in-plot caption collided with the other labels in a narrow container. */}
        <Lbl at={[-1, 2]} dx={12} dy={22} series="lib-c2">maximum at d = −1</Lbl>
        <Lbl at={[-0.2, 0.9]} series="lib-c2" dx={0} dy={0}>subsequence → d</Lbl>
        <Lbl at={[-2, -2]} series="lib-c4" dx={10} dy={-10}>min −2</Lbl>
        <Lbl at={[1, -2]} series="lib-c4" dx={4} dy={-12}>min −2</Lbl>
        <Seg a={[-2, -2.4]} b={[1.5, -2.4]} series="lib-ink" width={2} />
        <Seg a={[-2, -2.3]} b={[-2, -2.5]} series="lib-ink" width={2} />
        <Seg a={[1.5, -2.3]} b={[1.5, -2.5]} series="lib-ink" width={2} />
        <Lbl at={[-0.25, -2.4]} anchor="middle" dx={0} dy={-6}>[a, b] closed</Lbl>
      </Plane>
      <LegendList>
        <Key c="lib-c3" dashed>L = sup f([a, b]) = 2</Key>
        <Key c="muted">points x₁ … x₈ (odd-indexed: grey); drop lines to the x-axis</Key>
        <Key c="lib-c2">subsequence x_(n_k), n = 2, 4, 6, 8 → d; the large marker at (−1, 2) is f(d) = L: maximum at d = −1</Key>
        <Key c="lib-c4">hollow rings: minimum −2, achieved twice (x = −2 and x = 1)</Key>
        <Key c="lib-ink">bracket under the axis: [a, b] closed, so the limit d stays inside</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f8-2 ───────────────────────── */

export function F82Fig() {
  return (
    <Fig
      id="f8-2"
      number="8.2"
      title="Drop a hypothesis and the conclusion can fail: four counterexamples to the Min–Max theorem and the intermediate value theorem."
      note="Each panel violates exactly one hypothesis. In (a)–(c) the function has no largest or smallest value; in (d) it has both, but jumps over the values between 1/2 and 3/2. With continuity on a closed bounded interval none of this can happen."
    >
      <PanelGrid cols={2}>
        <Panel title="(a) f discontinuous on [0, 1]" footer="f(x) = x on (0, 1), f(0) = f(1) = 1/2: image (0, 1), sup 1 and inf 0 not attained">
          <Plane x={[-0.1, 1.1]} y={[-0.1, 1.15]} equal={false} aspect={0.85} tickStep={[0.5, 0.5]} label="Graph of f on [0, 1]: f(x) = x for x strictly between 0 and 1, with open circles at (0, 0) and (1, 1) and solid dots at (0, 0.5) and (1, 0.5). Dashed lines at y = 1 and y = 0 mark the supremum 1 and infimum 0, neither attained.">
            <Seg a={[-0.1, 1]} b={[1.1, 1]} series="lib-c3" dashed width={1.5} />
            <Seg a={[-0.1, 0]} b={[1.1, 0]} series="lib-c3" dashed width={1.5} />
            <Seg a={[0, 0]} b={[1, 1]} series="lib-c1" width={2.5} />
            <Mk at={[0, 0]} kind="open" series="lib-c1" r={4.5} />
            <Mk at={[1, 1]} kind="open" series="lib-c1" r={4.5} />
            <Mk at={[0, 0.5]} kind="dot" series="lib-c1" r={4.5} />
            <Mk at={[1, 0.5]} kind="dot" series="lib-c1" r={4.5} />
            <Lbl at={[0.02, 1]} series="lib-c3" dy={-6}>sup 1 not attained</Lbl>
            <Lbl at={[0.98, 0]} series="lib-c3" anchor="end" dy={-6}>inf 0 not attained</Lbl>
          </Plane>
        </Panel>
        <Panel title="(b) continuous on (0, 1)" footer="f(x) = 1/x − 1/(1 − x): f(1/2) = 0, f(0.1) ≈ 8.889, f(0.9) ≈ −8.889; unbounded near both ends">
          <Plane x={[-0.05, 1.05]} y={[-10, 10]} equal={false} aspect={0.85} tickStep={[0.5, 5]} label="Graph of 1/x − 1/(1 − x) on the open interval (0, 1), cut off at heights ±10: it rises without bound near x = 0 and falls without bound near x = 1, crossing zero at x = 1/2. Vertical dashed asymptotes at x = 0 and x = 1.">
            <Seg a={[0, -10]} b={[0, 10]} series="muted" dashed width={1.4} />
            <Seg a={[1, -10]} b={[1, 10]} series="muted" dashed width={1.4} />
            <Fx f={f82b} from={0.02} to={0.98} n={500} series="lib-c1" width={2.5} />
            <Mk at={[0.5, 0]} kind="dot" series="lib-c1" r={3.6} />
            <Arr from={[0.09, 6]} to={[0.09, 9.3]} series="lib-c3" />
            <Arr from={[0.91, -6]} to={[0.91, -9.3]} series="lib-c3" />
            <Lbl at={[0.1, 7]} series="lib-c3" dx={4} dy={0}>unbounded</Lbl>
            <Lbl at={[0.9, -7]} series="lib-c3" anchor="end" dx={-4} dy={0}>unbounded</Lbl>
          </Plane>
        </Panel>
        <Panel title="(c) continuous and bounded on R" footer="f(x) = x/(1 + |x|) on a window [−10, 10] of R: f(10) ≈ 0.909; sup 1 and inf −1 are never attained">
          <Plane x={[-10, 10]} y={[-1.2, 1.2]} equal={false} aspect={0.85} tickStep={[5, 0.5]} label="Graph of x/(1 + |x|) on the window from −10 to 10: an increasing S-shaped curve between the dashed horizontal lines y = 1 and y = −1, which it approaches but never reaches.">
            <Seg a={[-10, 1]} b={[10, 1]} series="lib-c3" dashed width={1.5} />
            <Seg a={[-10, -1]} b={[10, -1]} series="lib-c3" dashed width={1.5} />
            <Fx f={f82c} from={-10} to={10} n={400} series="lib-c1" width={2.5} />
            <Lbl at={[-9.6, 1]} series="lib-c3" dy={-6}>sup 1, not attained</Lbl>
            <Lbl at={[9.6, -1]} series="lib-c3" anchor="end" dy={16}>inf −1, not attained</Lbl>
          </Plane>
        </Panel>
        <Panel title="(d) discontinuous: IVT fails" footer="f(x) = x on [0, 1/2), x + 1 on [1/2, 1]: min f(0) = 0 and max f(1) = 2 are attained, but no value in [0.5, 1.5) is taken">
          <Plane x={[-0.1, 1.1]} y={[-0.1, 2.1]} equal={false} aspect={0.85} tickStep={[0.5, 0.5]} label="Graph of a function on [0, 1] with a jump: f(x) = x up to x = 1/2 (open circle at (0.5, 0.5)), then x + 1 from x = 1/2 (solid dot at (0.5, 1.5)) to (1, 2). The horizontal band of heights from 0.5 to 1.5 is shaded: these values are skipped.">
            <Band y={[0.5, 1.5]} series="lib-c4" opacity={0.18} />
            <Seg a={[0, 0]} b={[0.5, 0.5]} series="lib-c1" width={2.5} />
            <Seg a={[0.5, 1.5]} b={[1, 2]} series="lib-c1" width={2.5} />
            <Mk at={[0, 0]} kind="dot" series="lib-c1" r={4.5} />
            <Mk at={[0.5, 0.5]} kind="open" series="lib-c1" r={4.5} />
            <Mk at={[0.5, 1.5]} kind="dot" series="lib-c1" r={4.5} />
            <Mk at={[1, 2]} kind="dot" series="lib-c1" r={4.5} />
            <Lbl at={[0.98, 1]} series="lib-c4" anchor="end" dy={4}>values skipped</Lbl>
          </Plane>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f8-3 ───────────────────────── */

const BF = bisectFn('A')

export function F83Fig() {
  const steps = useMemo(() => bisect81('A', 6), [])
  const root = limit81('A')
  const rowY = (n: number) => 6.25 - n
  return (
    <Fig
      id="f8-3"
      number="8.3"
      title="Bisection traps the root of x³ − x − 1 in nested intervals that halve at every step."
      note="Each row is one interval [a_n, b_n]; the midpoint’s sign decides which half survives, so f stays negative at the left end and nonnegative at the right end. The widths halve each time, so the intervals shrink to a single point c, where continuity forces f(c) = 0."
    >
      <Plane x={[0.9, 2.1]} y={[-1.5, 5.5]} equal={false} aspect={0.65} tickStep={[0.1, 1]} label="Graph of f(x) = x cubed − x − 1 for x from 0.9 to 2.1 with a dashed vertical line at the root c ≈ 1.3247. The midpoints m_1 = 1.5, m_2 = 1.25, m_3 = 1.375, m_4 = 1.3125 and m_5 = 1.34375 are marked on the axis and as dots on the graph: m_1, m_3 and m_5 have f(m) ≥ 0 and become the new right end; m_2 and m_4 have f(m) < 0 and become the new left end.">
        <Seg a={[root, -1.5]} b={[root, 5.5]} series="lib-c3" dashed width={1.6} />
        <Fx f={BF.f} from={0.9} to={2.1} series="lib-c1" width={2.4} />
        {steps.slice(0, 5).map((s) => (
          <g key={s.n}>
            <Seg a={[s.m, 0]} b={[s.m, 0.35]} series={s.fm >= 0 ? 'lib-c2' : 'lib-c4'} width={2.2} />
            <Mk at={[s.m, s.fm]} kind="dot" series={s.fm >= 0 ? 'lib-c2' : 'lib-c4'} r={4} />
          </g>
        ))}
        <Lbl at={[root, 5.5]} series="lib-c3" dx={6} dy={14}>c ≈ 1.3247</Lbl>
        <Lbl at={[1.5, 0.875]} series="lib-c2" dx={6} dy={-8} size={11}>m₁</Lbl>
        <Lbl at={[1.25, -0.296875]} series="lib-c4" dx={-6} dy={14} anchor="end" size={11}>m₂</Lbl>
      </Plane>
      <div className="mt-2">
        <XYPlot
          label="Six stacked bars, row n showing the interval [a_n, b_n] on the axis from 0.9 to 2.1: [1, 2], [1, 1.5], [1.25, 1.5], [1.25, 1.375], [1.3125, 1.375], [1.3125, 1.34375]. A minus sign marks each left end and a plus sign each right end. The widths are 1, 1/2, 1/4, 1/8, 1/16 and 1/32."
          x={[0.9, 2.1]}
          y={[0, 6]}
          xTicks={[1, 1.25, 1.5, 1.75, 2]}
          yTicks={steps.map((s) => rowY(s.n))}
          yFormat={(v) => `n = ${Math.round(6.25 - v)}`}
          xLabel="x"
          left={52}
          right={64}
          height={() => 230}
        >
          {(c) => (
            <g>
              <XVLine c={c} px={c.sx(root)} col="lib-c3" dashed width={1.4} />
              {steps.map((s) => {
                const x0 = c.sx(s.a)
                const x1 = Math.max(c.sx(s.b), x0 + 3)
                return (
                  <g key={s.n}>
                    <rect x={x0} y={c.sy(rowY(s.n) + 0.25)} width={x1 - x0} height={c.sy(rowY(s.n) - 0.25) - c.sy(rowY(s.n) + 0.25)} style={{ fill: colour('lib-c2') }} fillOpacity={0.35} stroke={colour('lib-c2')} strokeWidth={1.4} />
                    <HaloText x={x0 - 4} y={c.sy(rowY(s.n)) + 4} anchor="end" series="lib-c4" bold>−</HaloText>
                    <HaloText x={x1 + 4} y={c.sy(rowY(s.n)) + 4} series="lib-c2" bold>+</HaloText>
                    <text x={c.R + 8} y={c.sy(rowY(s.n)) + 4} className="fill-ink-muted text-[11px]">
                      {s.n === 1 ? 'w = 1' : `w = 1/${2 ** (s.n - 1)}`}
                    </text>
                  </g>
                )
              })}
            </g>
          )}
        </XYPlot>
      </div>
      <MiniTable
        caption="The intervals and midpoints (f(1) = −1, f(2) = 5)"
        head={['n', 'a_n', 'b_n', 'm_n', 'f(m_n)', 'width']}
        rows={steps.map((s) => [s.n, M(s.a), M(s.b), s.n < 6 ? M(s.m) : '—', s.n < 6 ? M(sig(s.fm, 6)) : '—', M(width81('A', s.n))])}
      />
      <LegendList>
        <Key c="lib-c2">midpoint with f(m_n) ≥ 0: becomes the new right end (+)</Key>
        <Key c="lib-c4">midpoint with f(m_n) &lt; 0: becomes the new left end (−)</Key>
        <Key c="lib-c3" dashed>c ≈ 1.3247</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i8-1 ───────────────────────── */

export function I81Fig() {
  const [id, setId] = useState<Fn81>('A')
  const [n, setN] = useState(1)
  const [zoom, setZoom] = useState(false)
  const reset = () => {
    setId('A')
    setN(1)
    setZoom(false)
  }
  const d = bisectFn(id)
  const steps = useMemo(() => bisect81(id), [id])
  const s = steps[n - 1]
  const [x0, x1] = window81(id, s, zoom)
  const w = s.b - s.a
  const wExpected = width81(id, n)
  const flip = flipped81(id)
  const limit = useMemo(() => limit81(id), [id])
  const sign = (v: number) => (v < 0 ? '−' : '+')
  const widthText = sig(w, 6)
  const rowH = 5
  const summary = `Graph of ${d.label}. Step n = ${n}: interval from ${sig12(s.a)} to ${sig12(s.b)}, width ${widthText}; midpoint ${sig12(s.m)} with f(m) = ${sig(s.fm, 6)}.`
  return (
    <Fig
      id="i8-1"
      number="8.4"
      kind="Interactive"
      title="Step through the bisection construction and watch the bracket shrink onto a zero, or onto a jump."
      note="The shaded band is the current interval [a_n, b_n]; f is negative at its left end and nonnegative at its right end. Each step halves the band. For the continuous functions the bands close in on a zero; for the step function they close in on the jump, which is not a zero."
    >
      <ControlGrid max={2}>
        <SelectField label="Function" value={id} onChange={(v) => { setId(v as Fn81); setN(1) }} options={BISECT_FNS.map((f) => ({ value: f.id, label: `(${f.id}) ${f.label}` }))} />
        <SliderField label="Run to n" value={n} min={1} max={MAX_STEP81} step={1} onChange={setN} format={(v) => String(v)} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <ActionButton onClick={() => setN((v) => Math.min(MAX_STEP81, v + 1))} disabled={n >= MAX_STEP81}>
          Step (n → n + 1)
        </ActionButton>
        <OnOff label="Zoom" value={zoom} onChange={setZoom} />
        <ResetButton onClick={reset} />
      </div>
      {n >= MAX_STEP81 ? <p className="mt-2 text-sm text-ink-muted">40 steps: width below 10^-12</p> : null}
      <div className="mt-5">
        <Plane x={[x0, x1]} y={d.y} equal={false} aspect={0.62} label={summary} axisLabels={['x', 'y']}>
          <Band x={[s.a, s.b]} series="lib-c2" opacity={0.22} />
          <Seg a={[s.a, d.y[0]]} b={[s.a, d.y[1]]} series="lib-c2" width={1.4} />
          <Seg a={[s.b, d.y[0]]} b={[s.b, d.y[1]]} series="lib-c2" width={1.4} />
          {id === 'E' ? (
            <g>
              <Seg a={[x0, -1]} b={[1.3, -1]} series="lib-c1" width={2.5} />
              <Seg a={[1.3, 1]} b={[x1, 1]} series="lib-c1" width={2.5} />
              <Mk at={[1.3, -1]} kind="open" series="lib-c1" />
              <Mk at={[1.3, 1]} kind="dot" series="lib-c1" />
            </g>
          ) : (
            <Fx f={d.f} from={x0} to={x1} n={500} series="lib-c1" width={2.4} />
          )}
          <Seg a={[s.m, d.y[0]]} b={[s.m, d.y[1]]} series="lib-c3" dashed width={1.4} />
          <Mk at={[s.m, s.fm]} kind="dot" series="lib-c3" r={4.5} />
          <Mk at={[s.a, s.fa]} kind="dot" series="lib-c2" r={4} />
          <Mk at={[s.b, s.fb]} kind="dot" series="lib-c2" r={4} />
          <Lbl at={[s.a, d.y[1]]} anchor="end" dx={-4} dy={14} series="lib-c2" size={11}>{`a${n < 10 ? SUB[n] : `_${n}`} (${sign(s.fa)})`}</Lbl>
          <Lbl at={[s.b, d.y[1]]} dx={4} dy={14} series="lib-c2" size={11}>{`b${n < 10 ? SUB[n] : `_${n}`} (${sign(s.fb)})`}</Lbl>
        </Plane>
      </div>
      <div className="mt-3">
        <XYPlot
          label={`History strip: the ${n} intervals so far, one row each, stacked downward; the last row is highlighted.`}
          x={[x0, x1]}
          y={[0, MAX_STEP81 + 1]}
          xTicks={niceTicks(x0, x1, 5)}
          yTicks={[]}
          left={14}
          xLabel="x (history of the intervals, n = 1 at the top)"
          height={() => MAX_STEP81 * rowH + 56}
        >
          {(c) => (
            <g clipPath={c.clip}>
              {steps.slice(0, n).map((t) => {
                const xa = c.sx(t.a)
                const xb = Math.max(c.sx(t.b), xa + 1.5)
                return <rect key={t.n} x={xa} y={c.T + (t.n - 1) * rowH + 0.5} width={xb - xa} height={rowH - 1.5} style={{ fill: colour(t.n === n ? 'lib-c2' : 'lib-c1') }} fillOpacity={t.n === n ? 0.9 : 0.45} />
              })}
            </g>
          )}
        </XYPlot>
      </div>
      <Lines>
        <p>n = {n}</p>
        <p>
          a_n = {sig12(s.a)}, b_n = {sig12(s.b)}
        </p>
        <p>
          f(a_n) = {sig(s.fa, 6)}, f(b_n) = {sig(s.fb, 6)}
        </p>
        <p>
          midpoint m_n = {sig12(s.m)}, f(m_n) = {sig(s.fm, 6)}
        </p>
        <p>
          width b_n − a_n = {widthText} = (b − a)/2^(n−1)
          {Math.abs(w - wExpected) > 1e-18 ? ` (formula: ${sig(wExpected, 6)})` : ''}
        </p>
        {flip ? <p>f(a) &gt; 0 &gt; f(b): bisecting −f</p> : null}
        {s.exactZero ? <p>midpoint is an exact zero</p> : null}
        {id !== 'E' ? (
          <p>
            limit c ≈ {fixedN(limit, 10)}, f(c) ≈ {sig(d.f(limit), 3)}
          </p>
        ) : null}
      </Lines>
      {id === 'E' ? <Status>brackets shrink to c = 1.3, but f(1.3) = 1 ≠ 0: f is not continuous at 1.3, so Theorem 8.3 does not apply</Status> : null}
    </Fig>
  )
}

/* ───────────────────────── i8-2 ───────────────────────── */

const decadeLabel = (v: number): string => `1e${String(Math.round(Math.log10(v))).replace('-', '−')}`

export function I82Fig() {
  const [id, setId] = useState<Fn82>(DEFAULT82.id)
  const [eps, setEps] = useState(DEFAULT82.eps)
  const [c, setC] = useState(def82(DEFAULT82.id).cDefault)
  const reset = () => {
    setId(DEFAULT82.id)
    setEps(DEFAULT82.eps)
    setC(def82(DEFAULT82.id).cDefault)
  }
  const d = def82(id)
  const cc = Math.min(d.cRange[1], Math.max(d.cRange[0], c))
  const r = deltaMax82(id, eps, cc)
  const inf = inf82(id, eps)
  const fc = d.f(cc)
  const lo = r.delta === null ? d.dom[0] : Math.max(d.dom[0], cc - r.delta)
  const hi = r.delta === null ? d.dom[1] : Math.min(d.dom[1], cc + r.delta)
  const curve = useMemo(() => deltaCurve82(id, eps), [id, eps])
  const logY = id === 'A' || id === 'C'
  const vals = curve.map((p) => p[1]).filter((v) => Number.isFinite(v) && v > 0)
  const vmin = vals.length ? Math.min(...vals, inf > 0 ? inf : Infinity) : 1e-3
  const vmax = vals.length ? Math.max(...vals) : 1
  const yDom: [number, number] = logY ? [10 ** Math.floor(Math.log10(vmin)), 10 ** Math.ceil(Math.log10(vmax * 1.0001))] : [0, vmax * 1.1]
  const decades: number[] = []
  if (logY) for (let e = Math.log10(yDom[0]); e <= Math.log10(yDom[1]) + 1e-9; e++) decades.push(10 ** Math.round(e))
  const yMax = d.y[1]
  const uniform = inf > 0
  return (
    <Fig
      id="i8-2"
      number="8.5"
      kind="Interactive"
      title="Drag the point c and see the largest δ that works there; a function is uniformly continuous when these δ’s stay bounded away from 0."
      note="The horizontal band is the target f(c) ± ε; the vertical band is the widest window around c that keeps the graph inside the target. Its half-width δ_max(c) shrinks to 0 near the blow-up of 1/x and far out on x², but stays at least the “best uniform δ” for x² and √x on [0, 1]."
    >
      <ControlGrid max={2}>
        <SelectField label="Function" value={id} onChange={(v) => { setId(v as Fn82); setC(def82(v as Fn82).cDefault) }} options={DEFS82.map((f) => ({ value: f.id, label: `(${f.id}) ${f.label}` }))} />
        <SliderField label="Tolerance ε" value={eps} min={0.01} max={1} step={0.01} onChange={setEps} format={(v) => v.toFixed(2)} />
        <SliderField label="Point c" value={cc} min={d.cRange[0]} max={d.cRange[1]} step={d.cStep} onChange={setC} format={(v) => String(v)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <Plane x={d.x} y={d.y} equal={false} aspect={0.7} label={`Graph of ${d.label} with the point c = ${sig(cc, 4)} (draggable). The horizontal band f(c) ± ε = ${sig(fc, 4)} ± ${sig(eps, 3)} and the vertical band of half-width δ_max = ${r.delta === null ? 'every δ works' : sigFull(r.delta, 6)} around c are shaded.${r.bad !== null ? ` The nearest bad point is x = ${sigFull(r.bad, 6)}.` : ''}`} axisLabels={['x', 'y']}>
          <Band y={[fc - eps, fc + eps]} series="lib-c3" opacity={0.2} />
          <Band x={[lo, hi]} series="lib-c2" opacity={0.2} />
          <Fx f={d.f} from={d.curveFrom} to={d.curveTo} n={500} series="lib-c1" width={2.4} />
          <Seg a={[lo, fc - eps]} b={[hi, fc - eps]} series="lib-c2" width={1.2} />
          <Seg a={[lo, fc + eps]} b={[hi, fc + eps]} series="lib-c2" width={1.2} />
          {r.bad !== null ? (
            <g>
              <Cross at={[r.bad, d.f(r.bad)]} series="lib-c4" size={6} />
              <Lbl at={[r.bad, d.f(r.bad)]} series="lib-c4" dx={8} dy={-8} size={11}>bad point</Lbl>
            </g>
          ) : null}
          <DragPoint at={[cc, Math.min(fc, yMax * 0.97)]} onChange={(p) => setC(Math.min(d.cRange[1], Math.max(d.cRange[0], p[0])))} label="Point c" series="lib-c2" snap={d.cStep} step={id === 'C' ? 0.1 : 0.01} shiftFactor={10} />
        </Plane>
      </div>
      <div className="mt-4">
        <p className="label-mono mb-2 text-ink-muted">δ_max(c) over the slider range</p>
        <XYPlot
          label={`Inset: the largest admissible δ, δ_max(c), against c${logY ? ' on a logarithmic scale' : ''}. The marker is at the current c = ${sig(cc, 4)}.${uniform ? ` A dashed line at the infimum ${sigFull(inf, 6)} marks the best uniform δ.` : ' The infimum is 0, so there is no uniform δ.'}`}
          x={d.cRange}
          y={yDom}
          yLog={logY}
          xTicks={niceTicks(d.cRange[0], d.cRange[1], 5)}
          yTicks={logY ? decades : niceTicks(0, yDom[1], 4)}
          yFormat={logY ? decadeLabel : undefined}
          xLabel="c"
          left={54}
          height={(wd) => Math.min(260, Math.max(190, wd * 0.4))}
        >
          {(cx) => (
            <g clipPath={cx.clip}>
              <PolyLine pts={curve.filter((p) => Number.isFinite(p[1])).map((p) => [cx.sx(p[0]), cx.sy(p[1])])} c="lib-c2" width={2.2} />
              {uniform ? <XHLine c={cx} py={cx.sy(inf)} col="lib-c3" dashed width={1.6} /> : null}
              <XVLine c={cx} px={cx.sx(cc)} col="muted" dotted width={1.2} />
              {r.delta !== null ? <Dots pts={[[cx.sx(cc), cx.sy(r.delta)]]} c="lib-c2" r={5} ring="lib-ink" /> : null}
              {uniform ? <HaloText x={cx.R - 4} y={cx.sy(inf) - 6} anchor="end" series="lib-c3" size={11}>best uniform δ</HaloText> : null}
            </g>
          )}
        </XYPlot>
      </div>
      <div className="mt-4">
        <StatGrid cols={2}>
          <Stat label="δ_max(c)" value={r.delta === null ? 'every δ works' : sigFull(r.delta, 6)} />
          <Stat label="nearest bad point x" value={r.bad === null ? 'none' : sigFull(r.bad, 6)} />
        </StatGrid>
      </div>
      <Lines>
        <p>
          inf over the domain = {inf === 0 ? '0' : sigFull(inf, 6)} {uniform ? '→ uniformly continuous for this ε' : '→ no single δ works: not uniformly continuous'}
        </p>
        {id === 'C' ? <p>approached as c → ∞, never attained</p> : null}
        {id === 'A' ? <p>lecture’s δ = min{'{'}c/2, c²ε/2{'}'} = {sigFull(lectureDelta82(eps, cc), 6)}</p> : null}
        {r.delta === null ? <p>no bad point exists: the vertical band covers the whole domain</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f8-4 ───────────────────────── */

export function F84Fig() {
  const { cone1, cone2 } = F84
  const wedge = (x0: number, y0: number, far: number) => (
    [
      [[x0, y0], [x0 + far, y0 + far], [x0 + far, y0 - far]],
      [[x0, y0], [x0 - far, y0 + far], [x0 - far, y0 - far]],
    ] as [number, number][][]
  )
  return (
    <Fig
      id="f8-4"
      number="8.6"
      title="Lipschitz means bounded secant slopes: the graph of cos stays inside a cone of slopes ±1, while the secants of the cube root at 0 get ever steeper."
      note="On the left, a cone of slopes ±1 placed at any point of the graph of cos contains the whole graph; that is Lipschitz continuity with L = 1. On the right, the secant slopes of x^(1/3) from the origin are h^(−2/3), which grow without bound, so no Lipschitz constant exists; but the changes h^(1/3) still tend to 0, so the function is uniformly continuous."
    >
      <PanelGrid cols={2}>
        <Panel title="cos x: Lipschitz with L = 1" footer="|cos x − cos y| ≤ |x − y|: L = 1. The cone at x₀ = 1 (strong) and a second, lighter cone at x₀ = −2 both contain the whole graph.">
          <Plane x={[-4, 4]} y={[-2.5, 2.5]} equal={false} aspect={0.9} tickStep={[1, 1]} label="Graph of cosine on −4 to 4. A double cone of slopes plus and minus 1 through the point (1, cos 1 ≈ 0.540) is shaded (left and right wedges between the two dashed lines), and a lighter cone through (−2, cos −2 ≈ −0.416). The whole graph lies inside both cones.">
            {wedge(cone1.x0, cone1.y0, 6).map((pts, i) => (
              <Shade key={`a${i}`} pts={pts} series="lib-c3" opacity={0.12} />
            ))}
            {wedge(cone2.x0, cone2.y0, 6).map((pts, i) => (
              <Shade key={`b${i}`} pts={pts} series="lib-c3" opacity={0.05} />
            ))}
            {[1, -1].map((s) => (
              <g key={s}>
                <Seg a={[-4, cone1.y0 + s * (-4 - cone1.x0)]} b={[4, cone1.y0 + s * (4 - cone1.x0)]} series="lib-c3" dashed width={1.5} />
                <Seg a={[-4, cone2.y0 + s * (-4 - cone2.x0)]} b={[4, cone2.y0 + s * (4 - cone2.x0)]} series="lib-c3" dotted width={1.2} opacity={0.7} />
              </g>
            ))}
            <Fx f={Math.cos} from={-4} to={4} n={400} series="lib-c1" width={2.6} />
            <Mk at={[cone1.x0, cone1.y0]} kind="dot" series="lib-c2" r={5.5} />
            <Mk at={[cone2.x0, cone2.y0]} kind="dot" series="lib-c2" r={4} />
            <Lbl at={[1, cone1.y0]} series="lib-c2" dx={8} dy={-10}>(1, cos 1)</Lbl>
          </Plane>
        </Panel>
        <Panel title="x^(1/3): uniformly continuous, not Lipschitz" footer="slopes → ∞: not Lipschitz. Changes h^(1/3) → 0: uniformly continuous (δ = ε³).">
          <Plane x={[0, 1.05]} y={[0, 1.1]} equal={false} aspect={0.9} tickStep={[0.25, 0.25]} label="Graph of the cube root on [0, 1] with three secants from the origin: to (1, 1) with slope 1, to (1/8, 1/2) with slope 4 and to (1/64, 1/4) with slope 16, getting steeper and darker. The slopes grow without bound as the second point approaches 0.">
            <Fx f={Math.cbrt} from={0} to={1} n={600} series="lib-c1" width={2.6} />
            {F84.rows.map(([h, y], i) => (
              <g key={h}>
                <Seg a={[0, 0]} b={[h, y]} series="lib-c4" width={2} opacity={[0.45, 0.7, 1][i]} />
                <Mk at={[h, y]} kind="dot" series="lib-c4" r={3.6} />
              </g>
            ))}
            <Lbl at={[1, 1]} series="lib-c4" anchor="end" dx={-8} dy={16}>slope 1</Lbl>
            <Lbl at={[0.125, 0.5]} series="lib-c4" dx={8} dy={16}>slope 4</Lbl>
            <Lbl at={[0.015625, 0.25]} series="lib-c4" dx={8} dy={-6}>slope 16</Lbl>
          </Plane>
          <MiniTable head={['h', 'change h^(1/3)', 'slope h^(−2/3)']} rows={F84.rows.map(([h, ch, sl]) => [h === 1 ? '1' : `1/${Math.round(1 / h)}`, fixedN(ch, 2), fixedN(sl, 0)])} />
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/** Dispatcher for chapter 8. */
export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81Fig />
    case 'f8-2':
      return <F82Fig />
    case 'f8-3':
      return <F83Fig />
    case 'i8-1':
      return <I81Fig />
    case 'i8-2':
      return <I82Fig />
    case 'f8-4':
      return <F84Fig />
    default:
      return null
  }
}
