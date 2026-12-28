import { useMemo, useState } from 'react'
import { ControlGrid, Figure, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { ActionButton, ButtonRow, DragPoint, LegendItem, MatrixView, Plane, PlaneText, Poly, Ring, fmt, fmtTrim } from '@/components/library/viz-kit'
import { Curve, TickGrid, VLine, HLine, sampleFn } from '@/components/library/plot-kit'
import { ClampField, Fig, LegendList, Lines, MutedItem, Panel, PanelGrid, SeriesDot, ToolRow, WideOnly, ticks } from './shared'
import { ArrowPath, ClippedTrace, Head, LineOf } from './phase'
import { eigText, fmtAny, sampleParam, type Mat2, type Pt } from './lin2'
import {
  F161_CROSS_T,
  F161_CROSS_VALUE,
  F162_STARTS,
  F162_T,
  F163_ENV_X,
  F163_ENV_Y,
  I161_DEFAULT,
  I161_T_END,
  I162_DEFAULT,
  I162_T_START,
  I162_ZOOMS,
  analyze,
  companion,
  f162,
  f162Fast,
  f162Slow,
  f163X,
  f163Y,
  f164,
  fmtU,
  i161Info,
  i161Range,
  i161XRange,
  oscillator,
  sampleSolution,
  slowWhite,
  slowYolk,
  white,
  yolk,
  type I161State,
  type I162State,
} from './math-ch16'

const alert = (text: string) => (
  <p role="status" className="mt-4 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
    {text}
  </p>
)

/* ───────────────────────── f16-1 ───────────────────────── */

function F161Fig() {
  const yk = useMemo(() => sampleFn(yolk, 0, 1.5, 400), [])
  const wh = useMemo(() => sampleFn(white, 0, 1.5, 400), [])
  const sy = useMemo(() => sampleFn(slowYolk, 0, 1.5, 200), [])
  const sw = useMemo(() => sampleFn(slowWhite, 0, 1.5, 200), [])
  return (
    <Fig
      id="f16-1"
      number="16.1"
      title="An egg dropped into an ice bath: the white cools fast, the yolk lags, and the curves cross."
      note="Temperatures are measured above the water bath. Both curves decay to 0. Dashed lines show the slow exponential e^{−2t} alone; the solid curves approach them once the fast exponential has died away."
    >
      <Plane x={[0, 1.5]} y={[0, 90]} equal={false} bare aspect={0.62} maxHeight={460} label="Temperatures above the bath against time t from 0 to 1.5, vertical axis 0 to 90. The yolk starts at 60 and the white at 80; the white falls fast, the curves cross at t = 0.0325 at about 60.9, and after t = 0.25 both follow the slow exponential e to the minus 2t, with the yolk at three times the white.">
        <TickGrid xTicks={ticks(0, 1.5, 0.25, 2)} yTicks={ticks(0, 90, 10)} xLabel="t" yLabel="T" />
        <Poly pts={[[0.25, 0], [1.5, 0], [1.5, 90], [0.25, 90]]} series="lib-ink" opacity={0.06} width={0} />
        <VLine x={0.25} dashed series="lib-ink" width={1} />
        <Curve pts={sy} series="lib-c1" dashed width={1.5} />
        <Curve pts={sw} series="lib-c2" dashed width={1.5} />
        <Curve pts={yk} series="lib-c1" width={3} />
        <Curve pts={wh} series="lib-c2" width={3} />
        <SeriesDot at={[0, 60]} series="lib-c1" r={4.5} />
        <SeriesDot at={[0, 80]} series="lib-c2" r={4.5} />
        <SeriesDot at={[F161_CROSS_T, F161_CROSS_VALUE]} series="lib-c4" r={6} />
        <WideOnly min={380}>
          <PlaneText at={[0, 60]} anchor="start" offset={[10, 18]} className="fill-ink text-[12px]">(0, 60)</PlaneText>
          <PlaneText at={[0, 80]} anchor="start" offset={[10, -6]} className="fill-ink text-[12px]">(0, 80)</PlaneText>
          <PlaneText at={[F161_CROSS_T, F161_CROSS_VALUE]} anchor="start" offset={[14, -24]} className="fill-ink text-[12px]">T2 = T1 at t = 0.0325</PlaneText>
          <PlaneText at={[0.27, 86]} anchor="start" offset={[4, 0]} className="fill-ink-muted text-[12px]">fast mode e^(−12t) gone by t = 0.25</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">yolk T1 = 78 e^(−2t) − 18 e^(−12t), starts at (0, 60)</LegendItem>
        <LegendItem series="lib-c2">white T2 = 26 e^(−2t) + 54 e^(−12t), starts at (0, 80)</LegendItem>
        <LegendItem series="lib-c4">crossing at t = ln(18/13)/10 = 0.0325, value about 60.9</LegendItem>
        <MutedItem dashed>slow mode alone: 78 e^(−2t) and 26 e^(−2t), same colours dashed; the shaded band from t = 0.25 is where the fast mode e^(−12t) is gone</MutedItem>
      </LegendList>
      <p className="mt-2 text-sm text-ink-muted">fast mode e^(−12t) gone by t = 0.25; crossing: T2 = T1 at t = 0.0325</p>
    </Fig>
  )
}

/* ───────────────────────── f16-2 ───────────────────────── */

function F162Fig() {
  const paths = useMemo(() => F162_STARTS.map((u0) => sampleParam((t) => f162(u0, t), F162_T[0], F162_T[1], 500)), [])
  const fast = useMemo(() => sampleParam(f162Fast, 0, 0.7, 120), [])
  const slow = useMemo(() => sampleParam(f162Slow, 0, 3, 120), [])
  return (
    <Fig
      id="f16-2"
      number="16.3"
      title="Distinct real eigenvalues: two eigenlines and one solution that bends from one to the other."
      note="Axes are the two components x and y of u. Dashed or thin lines are the eigenlines. Arrowheads show the direction of increasing time. The coefficient matrix is fixed."
    >
      <Plane x={[-12, 12]} y={[-12, 12]} tickStep={4} axisLabels={['x', 'y']} maxHeight={520} label="Phase plane of u' = A u with A = [[1, 2], [3, 2]], both axes from −12 to 12. Eigenline for eigenvalue 4 along (2, 3), eigenline for eigenvalue −1 along (1, −1). The solution through (7, 3) comes in near the line y = −x and is pushed out along y = 1.5 x; at t = 0.5 it is at (31.4, 42.5), off the window. Context solutions through (−7, −3), (3, 2) and (−3, 2).">
        <LineOf v={[2, 3]} series="lib-c3" width={1.5} dashed label="λ = 4, v = (2, 3)" labelAt={0.2} labelOffset={[8, 16]} />
        <LineOf v={[1, -1]} series="lib-c4" width={1.5} dashed label="λ = −1, v = (1, −1)" labelAt={0.08} labelOffset={[8, 16]} />
        {paths.slice(1).map((pts, i) => (
          <ArrowPath key={i} pts={pts} series="lib-c1" width={2} opacity={0.5} headFrac={0.6} />
        ))}
        <ArrowPath pts={paths[0]} series="lib-c1" width={3.25} headFrac={0.55} />
        <ArrowPath pts={fast} series="lib-c3" width={3.25} headFrac={0.4} />
        <ArrowPath pts={slow} series="lib-c4" width={3.25} headFrac={0.35} />
        <SeriesDot at={[0, 0]} series="lib-ink" r={4} />
        <SeriesDot at={[7, 3]} series="lib-c1" r={5.5} />
        <SeriesDot at={[2, 3]} series="lib-c3" r={4} />
        <SeriesDot at={[1, -1]} series="lib-c4" r={4} />
        <WideOnly min={420}>
          <PlaneText at={[7, 3]} anchor="start" offset={[8, 18]} className="fill-ink text-[12px]">t = 0: (7, 3)</PlaneText>
          <PlaneText at={[-11.6, 10.2]} anchor="start" className="fill-ink-muted text-[12px]">main path continues to (31.4, 42.5) at t = 0.5, off the top right</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c3">eigenline for λ = 4, v = (2, 3): solutions e^(4t)(2, 3) leave outwards</LegendItem>
        <LegendItem series="lib-c4">eigenline for λ = −1, v = (1, −1): solutions e^(−t)(1, −1) go to the origin</LegendItem>
        <LegendItem series="lib-c1">u(t) = (4e^(4t) + 3e^(−t), 6e^(4t) − 3e^(−t)) from (7, 3), t from −2 to 0.55; it continues to (31.4, 42.5) at t = 0.5, off the window (top right). Fainter: solutions through (−7, −3), (3, 2), (−3, 2)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f16-3 ───────────────────────── */

function F163Fig() {
  const spiral = useMemo(() => sampleParam((t) => [f163X(t), f163Y(t)], 0, 4, 600), [])
  const xs = useMemo(() => sampleFn(f163X, 0, 4, 500), [])
  const ys = useMemo(() => sampleFn(f163Y, 0, 4, 500), [])
  const env = (c: number, s: number) => sampleFn((t) => s * c * Math.exp(-t), 0, 4, 80)
  const headT = 1.2
  const headPt: Pt = [f163X(headT), f163Y(headT)]
  const headDir: Pt = [f163X(headT + 0.01) - headPt[0], f163Y(headT + 0.01) - headPt[1]]
  return (
    <Fig
      id="f16-3"
      number="16.4"
      title="Complex eigenvalues −1 plus or minus 2i: a spiral into the origin and the two decaying oscillations behind it."
      note="Left, the path of the point (x(t), y(t)). Right, the same two functions against time, between decaying envelopes. The factor e^(−t) (real part −1) shrinks both; the angle 2t (imaginary part 2) turns the point, one full turn every π."
    >
      <PanelGrid cols={2}>
        <Panel title="phase plane: A = [[−1, −4], [1, −1]]" footer="counterclockwise; velocity at (1, 0) is A(1, 0) = (−1, 1)">
          <Plane x={[-4, 4]} y={[-4, 4]} tickStep={1} axisLabels={['x', 'y']} maxHeight={380} label="Spiral u(t) = e^(−t)(2 cos 2t − 6 sin 2t, 3 cos 2t + sin 2t) for t from 0 to 4 in the plane, axes −4 to 4. It starts at (2, 3), turns counterclockwise and winds into the origin. A small arrow at (1, 0) shows the velocity (−1, 1).">
            <ClippedTrace pts={spiral} series="lib-c1" width={3} />
            <Head at={headPt} dir={headDir} series="lib-c1" size={11} />
            <Ring at={[1, 0]} series="lib-c3" r={4} width={2} />
            <Arrow2 from={[1, 0]} to={[0, 1]} />
            <SeriesDot at={[2, 3]} series="lib-c1" r={5.5} />
            <SeriesDot at={[0, 0]} series="lib-ink" r={3.5} />
            <WideOnly min={300}>
              <PlaneText at={[2, 3]} anchor="start" offset={[8, -8]} className="fill-ink text-[12px]">u(0) = (2, 3)</PlaneText>
              <PlaneText at={[1, 0]} anchor="start" offset={[8, 16]} className="fill-ink-muted text-[12px]">(−1, 1) at (1, 0)</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
        <Panel title="the same solution against time" footer="envelopes ± √40 e^(−t) for x and ± √10 e^(−t) for y; one period of cos 2t, sin 2t has length π">
          <Plane x={[0, 4]} y={[-4, 4]} equal={false} bare aspect={0.95} maxHeight={380} label="x(t) in series 1 and y(t) in series 2 for t from 0 to 4, vertical axis −4 to 4, between dashed decaying envelopes plus and minus square root of 40 times e to the minus t for x and plus and minus square root of 10 times e to the minus t for y. One period of length π is marked on the horizontal axis.">
            <TickGrid xTicks={ticks(0, 4, 1)} yTicks={ticks(-4, 4, 1)} xLabel="t" />
            <HLine y={0} dashed={false} />
            <Curve pts={env(F163_ENV_X, 1)} muted dashed width={1.25} />
            <Curve pts={env(F163_ENV_X, -1)} muted dashed width={1.25} />
            <Curve pts={env(F163_ENV_Y, 1)} muted dashed width={1.25} opacity={0.7} />
            <Curve pts={env(F163_ENV_Y, -1)} muted dashed width={1.25} opacity={0.7} />
            <Curve pts={xs} series="lib-c1" width={2.75} />
            <Curve pts={ys} series="lib-c2" width={2.75} />
            <Curve pts={[[0, -3.6], [Math.PI, -3.6]]} series="lib-ink" width={2} />
            <Curve pts={[[0, -3.4], [0, -3.8]]} series="lib-ink" width={2} />
            <Curve pts={[[Math.PI, -3.4], [Math.PI, -3.8]]} series="lib-ink" width={2} />
            <PlaneText at={[Math.PI / 2, -3.6]} anchor="middle" offset={[0, -8]} className="fill-ink text-[12px]">one period π</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">x(t) = e^(−t)(2 cos 2t − 6 sin 2t); the spiral (left)</LegendItem>
        <LegendItem series="lib-c2">y(t) = e^(−t)(3 cos 2t + sin 2t)</LegendItem>
        <LegendItem series="lib-c3">velocity (−1, 1) at the point (1, 0)</LegendItem>
        <MutedItem dashed>envelopes: amplitude of 2 cos 2t − 6 sin 2t is √40, of 3 cos 2t + sin 2t is √10</MutedItem>
      </LegendList>
    </Fig>
  )
}

function Arrow2({ from, to }: { from: [number, number]; to: [number, number] }) {
  return <ArrowPath pts={[from, to]} series="lib-c3" width={2.75} headFrac={0.9} headSize={10} />
}

/* ───────────────────────── f16-4 ───────────────────────── */

function F164Fig() {
  const mk = (c1: number, c2: number) => sampleParam((t) => f164(c1, c2, t), -3, 0.8, 500)
  const main = useMemo(() => mk(1, 3), [])
  const p01 = useMemo(() => mk(0, 1), [])
  const p0m = useMemo(() => mk(0, -1), [])
  const straight = useMemo(() => mk(1, 0), [])
  return (
    <Fig
      id="f16-4"
      number="16.5"
      title="A defective eigenvalue: one eigenline, and every solution bends round to it."
      note="Only one straight-line solution exists. Every other trajectory leaves along that line's direction for large t, and for very negative t arrives at the origin tangent to the same line."
    >
      <Plane x={[-12, 12]} y={[-12, 12]} tickStep={4} axisLabels={['x', 'y']} maxHeight={520} label="Phase plane of u' = A u with A = [[3, 1], [−1, 1]], double eigenvalue 2, eigenline y = −x, axes −12 to 12. The solution through (1, 2) is marked at t = 0.5 at (6.80, 1.36) and at t = −1 at (−0.27, 0.68); solutions through (0, 1) and (0, −1) and the straight solution through (1, −1) are drawn with arrowheads for increasing time.">
        <LineOf v={[1, -1]} series="lib-c4" width={1.5} dashed />
        <ArrowPath pts={p01} series="lib-c2" width={2.75} headFrac={0.6} />
        <ArrowPath pts={p0m} series="lib-c3" width={2.75} headFrac={0.6} />
        <ArrowPath pts={main} series="lib-c1" width={3.25} headFrac={0.55} />
        <ArrowPath pts={straight} series="lib-c4" width={3.25} headFrac={0.5} />
        <SeriesDot at={[1, 2]} series="lib-c1" r={5.5} />
        <SeriesDot at={[0, 1]} series="lib-c2" r={4.5} />
        <SeriesDot at={[0, -1]} series="lib-c3" r={4.5} />
        <SeriesDot at={[1, -1]} series="lib-c4" r={4.5} />
        <SeriesDot at={[0, 0]} series="lib-ink" r={3.5} />
        <SeriesDot at={f164(1, 3, 0.5)} series="lib-c1" r={3.5} />
        <SeriesDot at={f164(1, 3, -1)} series="lib-c1" r={3.5} />
        <WideOnly min={380}>
          <PlaneText at={[1, 2]} anchor="start" offset={[8, -8]} className="fill-ink text-[12px]">t = 0: (1, 2)</PlaneText>
          <PlaneText at={f164(1, 3, 0.5)} anchor="start" offset={[8, -6]} className="fill-ink text-[12px]">t = 0.5: (6.80, 1.36)</PlaneText>
          <PlaneText at={f164(1, 3, -1)} anchor="start" offset={[10, -10]} className="fill-ink text-[12px]">t = −1: (−0.27, 0.68)</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">u = e^(2t)(1 + 3t, 2 − 3t) from (1, 2); marked at t = 0.5 → (6.80, 1.36) and t = −1 → (−0.27, 0.68)</LegendItem>
        <LegendItem series="lib-c2">e^(2t)(t, 1 − t) from (0, 1)</LegendItem>
        <LegendItem series="lib-c3">−e^(2t)(t, 1 − t) from (0, −1)</LegendItem>
        <LegendItem series="lib-c4">the eigenline y = −x and the one straight-line solution e^(2t)(1, −1) from (1, −1)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f16-5 ───────────────────────── */

function Branch({ series, title, body, example }: { series: 'lib-c1' | 'lib-c2' | 'lib-c3'; title: string; body: React.ReactNode; example: React.ReactNode }) {
  return (
    <div className="min-w-0 rounded-sm border px-3 py-3 text-sm leading-snug text-ink" style={{ borderColor: `var(--${series})`, background: `color-mix(in srgb, var(--${series}) 11%, transparent)` }}>
      <p className="font-semibold">{title}</p>
      <div className="mt-2">{body}</div>
      <p className="mt-2 text-[13px] italic text-ink-muted">{example}</p>
    </div>
  )
}

function Arrowdown() {
  return <p aria-hidden="true" className="my-1 text-center text-lg leading-none text-ink-muted">↓</p>
}

function F165Fig() {
  return (
    <Figure
      idPrefix="uc05-f16-5"
      number="16.6"
      kind="Figure"
      title="Which case am I in? From trace and determinant to the form of the general solution."
      evidence={['SYNTHESIS']}
      note="The same three-way split as for second-order equations in Chapter 7: the discriminant of the characteristic polynomial decides. Nothing here depends on the size of the entries."
    >
      <div role="img" aria-label="Decision chart. Start: u' = A u, compute the trace and determinant, characteristic polynomial lambda squared minus trace times lambda plus determinant. Then test the discriminant D = (tr A)^2 minus 4 det A. If D is positive: two distinct real eigenvalues, solve (A − λI)v = 0 for each, u = c1 e^(λ1 t) v1 + c2 e^(λ2 t) v2, for example A = [[1, 2], [3, 2]] with eigenvalues 4 and −1. If D is negative: eigenvalues alpha plus or minus i beta with one eigenvector v1 + i v2, take real and imaginary parts of e^((alpha + i beta) t) v, for example A = [[−1, −4], [1, −1]] with −1 plus or minus 2i. If D is zero: ask whether A equals lambda times the identity; if yes u = e^(λt)(c1, c2), for example A = 5I; if no it is defective, find v1 and w with (A − λI) w = v1 and u = e^(λt)(c1 v1 + c2 (t v1 + w)), for example A = [[3, 1], [−1, 1]] with 2 repeated. In every case fit c1 and c2 to u(0)." className="@container mx-auto max-w-[56rem]">
        <div className="mx-auto max-w-md rounded-sm border border-line bg-paper px-3 py-2 text-center text-sm text-ink">
          <InlineMath latex="u' = Au" />: compute tr A and det A; <InlineMath latex="p(\lambda) = \lambda^2 - (\operatorname{tr}A)\lambda + \det A" />
        </div>
        <Arrowdown />
        <div className="mx-auto max-w-xs rounded-md border-2 border-ink-muted px-3 py-2 text-center text-sm font-semibold text-ink">
          ◇ <InlineMath latex="D = (\operatorname{tr}A)^2 - 4\det A" />
        </div>
        <Arrowdown />
        <div className="grid grid-cols-1 gap-3 @min-[44rem]:grid-cols-3">
          <Branch
            series="lib-c1"
            title="D > 0"
            body={
              <>
                <p>two distinct real eigenvalues; for each, solve <InlineMath latex="(A - \lambda I)v = 0" /></p>
                <p className="mt-2"><InlineMath latex="u = c_1 e^{\lambda_1 t} v_1 + c_2 e^{\lambda_2 t} v_2" /></p>
              </>
            }
            example={<>example A = [[1, 2], [3, 2]]: 4 and −1</>}
          />
          <Branch
            series="lib-c2"
            title="D < 0"
            body={
              <>
                <p>eigenvalues <InlineMath latex="\alpha \pm i\beta" />; one eigenvector <InlineMath latex="v = v_1 + i v_2" /></p>
                <p className="mt-2">take real and imaginary parts of <InlineMath latex="e^{(\alpha + i\beta)t} v" /></p>
              </>
            }
            example={<>example A = [[−1, −4], [1, −1]]: −1 ± 2i</>}
          />
          <Branch
            series="lib-c3"
            title="D = 0"
            body={
              <>
                <p className="rounded-md border-2 border-ink-muted px-2 py-1 text-center font-semibold">◇ <InlineMath latex="A = \lambda I\,?" /></p>
                <p className="mt-2"><span className="font-semibold">yes:</span> <InlineMath latex="u = e^{\lambda t}(c_1, c_2)" /> <span className="italic text-ink-muted">(example A = 5I)</span></p>
                <p className="mt-2"><span className="font-semibold">no, defective:</span> <InlineMath latex="v_1" /> and <InlineMath latex="w" /> with <InlineMath latex="(A - \lambda I)w = v_1" />; <InlineMath latex="u = e^{\lambda t}\big(c_1 v_1 + c_2 (t v_1 + w)\big)" /></p>
              </>
            }
            example={<>example A = [[3, 1], [−1, 1]]: 2 repeated</>}
          />
        </div>
        <Arrowdown />
        <div className="mx-auto max-w-xs rounded-sm border border-line bg-paper px-3 py-2 text-center text-sm font-semibold text-ink">fit <InlineMath latex="c_1, c_2" /> to <InlineMath latex="u(0)" /></div>
      </div>
    </Figure>
  )
}

/* ───────────────────────── i16-1 ───────────────────────── */

function I161Fig() {
  const [s, setS] = useState<I161State>(I161_DEFAULT)
  const set = (k: keyof I161State) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const o = useMemo(() => oscillator(s.b, s.k, s.x0, s.v0), [s.b, s.k, s.x0, s.v0])
  const info = useMemo(() => i161Info(o), [o])
  const range = useMemo(() => i161Range(o), [o])
  const xr = useMemo(() => i161XRange(o), [o])
  const curve = useMemo(() => sampleParam((t) => [o.x(t), o.v(t)], 0, I161_T_END, 600), [o])
  const xt = useMemo(() => sampleFn(o.x, 0, I161_T_END, 600), [o])
  const C = companion(s.b, s.k)
  const m = range.m
  const here: Pt = [o.x(s.t), o.v(s.t)]
  const cs = ['lib-c3', 'lib-c4'] as const
  const eigLabel = (l: number) => `λ = ${fmtAny(l, 2)}`
  const capped = range.capped || xr.capped
  const growth = Math.abs(here[0]) >= 1e6 || Math.abs(here[1]) >= 1e6
  const ytick = (mm: number) => {
    const step = mm / 2
    return ticks(-mm, mm, step, 0, (v) => fmtTrim(v, 2))
  }
  return (
    <Fig
      id="i16-1"
      number="16.2"
      kind="Interactive"
      title="Change the damping and stiffness and watch the companion matrix and eigenvalues follow."
      note="Left, the curve (x(t), x′(t)) of the companion system. Right, x(t) alone. Changing b and k changes the matrix and the eigenvalues; the initial values only choose which solution is drawn."
    >
      <ControlGrid>
        <ClampField label="Damping b" value={s.b} min={-6} max={6} step={0.1} onChange={set('b')} format={(v) => fmt(v, 1)} />
        <ClampField label="Stiffness k" value={s.k} min={-6} max={12} step={0.1} onChange={set('k')} format={(v) => fmt(v, 1)} />
        <ClampField label="Initial position x0" value={s.x0} min={-3} max={3} step={0.1} onChange={set('x0')} format={(v) => fmt(v, 1)} />
        <ClampField label="Initial velocity v0 = x′(0)" value={s.v0} min={-3} max={3} step={0.1} onChange={set('v0')} format={(v) => fmt(v, 1)} />
        <ClampField label="Time t" unit="time units" value={s.t} min={0} max={I161_T_END} step={0.05} onChange={set('t')} format={(v) => fmt(v, 2)} />
      </ControlGrid>
      <ToolRow>
        <ResetButton onClick={() => setS(I161_DEFAULT)} />
      </ToolRow>
      <div className="@container mt-5">
        <div className="grid grid-cols-1 gap-6 @min-[40rem]:grid-cols-2">
          <Panel title="phase plane (x, x′)">
            <Plane x={[-m, m]} y={[-m, m]} maxHeight={380} axisLabels={['x', "x′"]} label={`Phase plane with x horizontal and x′ vertical, both from ${fmt(-m, 0)} to ${fmt(m, 0)}. The curve of the solution for t from 0 to 8 starts at (${fmt(s.x0, 1)}, ${fmt(s.v0, 1)}). ${info.caseText}. Eigenvalues ${info.eigenText}. At t = ${fmt(s.t, 2)} the point is at (${fmtAny(here[0])}, ${fmtAny(here[1])}).`}>
              {info.lines.map((v, i) => (
                <LineOf key={i} v={v} series={cs[i]} width={1.75} dashed label={eigLabel(i === 0 ? o.r1 : o.r2)} labelAt={0.9} labelOffset={[-6, i === 0 ? -8 : 16]} />
              ))}
              <ClippedTrace pts={curve} series="lib-c1" width={3} />
              <SeriesDot at={[s.x0, s.v0]} series="lib-c1" r={4.5} />
              <SeriesDot at={here} series="lib-c3" r={6.5} />
              <SeriesDot at={[0, 0]} series="lib-ink" r={3.5} />
            </Plane>
          </Panel>
          <Panel title="x(t)">
            <Plane x={[0, I161_T_END]} y={[-xr.m, xr.m]} equal={false} bare aspect={0.8} maxHeight={380} label={`Graph of x(t) for t from 0 to 8, vertical range ±${fmt(xr.m, 0)}. At t = ${fmt(s.t, 2)}, x = ${fmtAny(o.x(s.t))}.`}>
              <TickGrid xTicks={ticks(0, 8, 1)} yTicks={ytick(xr.m)} xLabel="t" yLabel="x" />
              <HLine y={0} dashed={false} />
              <VLine x={s.t} dotted series="lib-ink" />
              <Curve pts={xt} series="lib-c2" width={3} />
              {Math.abs(o.x(s.t)) <= xr.m ? <SeriesDot at={[s.t, o.x(s.t)]} series="lib-c2" r={6} /> : null}
            </Plane>
          </Panel>
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">curve (x, x′) for t from 0 to 8; dot at t = 0</LegendItem>
        <LegendItem series="lib-c3">moving dot at the slider time; eigenline for the larger eigenvalue (real case)</LegendItem>
        <LegendItem series="lib-c4">eigenline for the other real eigenvalue, direction (1, λ)</LegendItem>
        <LegendItem series="lib-c2">x(t) and its moving dot (right)</LegendItem>
      </LegendList>
      {capped ? alert('growing beyond the window: the solution exceeds 1e6 on [0, 8]; the plot window is limited to ±1e6') : null}
      {growth ? alert('the point at this time is beyond ±1e6') : null}
      {info.notes.map((n) => (
        <p key={n} role="status" className="mt-2 text-sm text-ink">{n}</p>
      ))}
      <Lines>
        <p>{info.ode}</p>
        <p className="flex flex-wrap items-center gap-2">companion matrix C = <MatrixView m={C} digits={2} label="C" /></p>
        <p>tr = −b = {fmt(o.tr, 2)}, det = k = {fmt(o.det, 2)}, discriminant D = b² − 4k = {fmt(o.D, 2)}</p>
        <p>{info.caseText}</p>
        <p>eigenvalues {info.eigenText}</p>
        <p>eigenvectors {info.vecText}</p>
      </Lines>
      <StatGrid cols={2}>
        <Stat label={`x(${fmt(s.t, 2)})`} value={fmtAny(o.x(s.t))} emphasis />
        <Stat label={`x′(${fmt(s.t, 2)})`} value={fmtAny(o.v(s.t))} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── i16-2 ───────────────────────── */

function I162Fig() {
  const [s, setS] = useState<I162State>(I162_DEFAULT)
  const set = (k: keyof I162State) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const A: Mat2 = [[s.a, s.b], [s.c, s.d]]
  const an = useMemo(() => analyze(A, [s.p, s.q]), [s.a, s.b, s.c, s.d, s.p, s.q]) // eslint-disable-line react-hooks/exhaustive-deps
  const { pts, big } = useMemo(() => sampleSolution(an, I162_T_START, s.t, 500), [an, s.t])
  const [ut0, ut1] = an.u(s.t)
  const here: Pt = [ut0, ut1]
  const w = s.zoom
  const inWin = (q: Pt) => Math.abs(q[0]) <= w && Math.abs(q[1]) <= w
  const zi = I162_ZOOMS.indexOf(w)
  const e = an.e
  const lines =
    e.kind === 'real'
      ? [{ v: an.v1, l: e.l1, c: 'lib-c3' as const }, { v: an.v2, l: e.l2, c: 'lib-c4' as const }]
      : e.kind === 'repeated' && !an.complete && !an.zeroMatrix
        ? [{ v: an.v1, l: e.l1, c: 'lib-c3' as const }]
        : []
  const tickStep = w <= 5 ? 1 : w <= 10 ? 2 : w <= 20 ? 5 : 10
  const finite = Number.isFinite(ut0) && Number.isFinite(ut1)
  const vecR = (v: Pt) => `(${fmtAny(v[0])}, ${fmtAny(v[1])})`
  const vecU = (v: Pt) => `(${fmtTrim(v[0])}, ${fmtTrim(v[1])})`
  return (
    <Fig
      id="i16-2"
      number="16.7"
      kind="Interactive"
      title="The eigen workbench: enter a 2 by 2 matrix and an initial point."
      note="Axes are the components x and y of u. The coloured lines are the eigenlines (real eigenvalues only). Changing the matrix changes which of the three cases occurs; moving the initial point changes only c1 and c2."
    >
      <ControlGrid>
        <ClampField label="Entry a" value={s.a} min={-4} max={4} step={0.1} onChange={set('a')} format={(v) => fmt(v, 1)} />
        <ClampField label="Entry b" value={s.b} min={-4} max={4} step={0.1} onChange={set('b')} format={(v) => fmt(v, 1)} />
        <ClampField label="Entry c" value={s.c} min={-4} max={4} step={0.1} onChange={set('c')} format={(v) => fmt(v, 1)} />
        <ClampField label="Entry d" value={s.d} min={-4} max={4} step={0.1} onChange={set('d')} format={(v) => fmt(v, 1)} />
        <ClampField label="Initial x, p" value={s.p} min={-10} max={10} step={0.1} onChange={set('p')} format={(v) => fmt(v, 1)} />
        <ClampField label="Initial y, q" value={s.q} min={-10} max={10} step={0.1} onChange={set('q')} format={(v) => fmt(v, 1)} />
        <ClampField label="Time t" unit="time units" value={s.t} min={0} max={3} step={0.01} onChange={set('t')} format={(v) => fmt(v, 2)} />
      </ControlGrid>
      <ToolRow>
        <ButtonRow label="Zoom">
          <ActionButton onClick={() => setS((o) => ({ ...o, zoom: I162_ZOOMS[Math.max(0, zi - 1)] }))} disabled={zi <= 0}>Zoom in (range ±{I162_ZOOMS[Math.max(0, zi - 1)]})</ActionButton>
          <ActionButton onClick={() => setS((o) => ({ ...o, zoom: I162_ZOOMS[Math.min(I162_ZOOMS.length - 1, zi + 1)] }))} disabled={zi >= I162_ZOOMS.length - 1}>Zoom out (range ±{I162_ZOOMS[Math.min(I162_ZOOMS.length - 1, zi + 1)]})</ActionButton>
        </ButtonRow>
        <ResetButton onClick={() => setS(I162_DEFAULT)} />
      </ToolRow>
      <div className="mt-5">
        <Plane x={[-w, w]} y={[-w, w]} tickStep={tickStep} axisLabels={['x', 'y']} maxHeight={520} label={`Phase plane with both axes from −${w} to ${w}. Matrix [[${fmt(s.a, 1)}, ${fmt(s.b, 1)}], [${fmt(s.c, 1)}, ${fmt(s.d, 1)}]], initial point (${fmt(s.p, 1)}, ${fmt(s.q, 1)}). ${an.caseLabel}. At t = ${fmt(s.t, 2)} the solution is at ${vecR(here)}${inWin(here) ? '' : ', outside the window'}.`}>
          {lines.map((l) => (
            <LineOf key={l.c} v={l.v} series={l.c} width={2} label={`λ = ${fmtAny(l.l, 2)}`} labelAt={l.c === 'lib-c3' ? 0.88 : 0.12} labelOffset={[6, -8]} />
          ))}
          {an.zeroMatrix || an.zeroStart ? null : <ClippedTrace pts={pts} series="lib-c1" width={3} />}
          {inWin([s.p, s.q]) ? <DragPoint at={[s.p, s.q]} onChange={(q) => setS((o) => ({ ...o, p: Math.max(-10, Math.min(10, q[0])), q: Math.max(-10, Math.min(10, q[1])) }))} label="Initial point" series="lib-c2" /> : null}
          {finite && inWin(here) && !big ? <SeriesDot at={here} series="lib-c3" r={6.5} /> : null}
          <SeriesDot at={[0, 0]} series="lib-ink" r={3} />
        </Plane>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">solution curve for t from −3 to the slider time, clipped at the frame</LegendItem>
        <LegendItem series="lib-c2">initial point u0 = (p, q): drag it, or use the arrow keys, or the number fields</LegendItem>
        <LegendItem series="lib-c3">eigenline of the larger eigenvalue; moving dot at the slider time</LegendItem>
        <LegendItem series="lib-c4">eigenline of the other real eigenvalue</LegendItem>
      </LegendList>
      {!inWin([s.p, s.q]) ? alert(`the initial point (${fmt(s.p, 1)}, ${fmt(s.q, 1)}) is outside the window: zoom out or use the number fields`) : null}
      {big ? alert('growing beyond the window') : null}
      {an.notes.map((n) => (
        <p key={n} role="status" className="mt-2 text-sm text-ink">{n}</p>
      ))}
      <Lines>
        <p className="flex flex-wrap items-center gap-2">A = <MatrixView m={A} digits={1} label="A" /></p>
        <p>tr A = {fmtAny(e.T)}, det A = {fmtAny(e.D)}, D = tr² − 4 det = {fmtAny(e.delta)}</p>
        <p className="font-semibold">{an.caseLabel}</p>
        <p>eigenvalues {eigText(e)}</p>
        {e.kind === 'real' ? (
          <>
            <p>λ1 = {fmtAny(e.l1)} with v1 = {vecR(an.s1)}; λ2 = {fmtAny(e.l2)} with v2 = {vecR(an.s2)} (scaled so the larger component is 1)</p>
            <p>c1 = {fmtAny(an.c1)}, c2 = {fmtAny(an.c2)} for the unscaled eigenvectors {vecU(an.v1)} and {vecU(an.v2)}</p>
          </>
        ) : e.kind === 'complex' ? (
          <p>eigenvector v1 + i v2 with v1 = {vecR(an.v1)}, v2 = {vecR(an.v2)}; c1 = {fmtAny(an.c1)}, c2 = {fmtAny(an.c2)}</p>
        ) : an.complete ? (
          <p>every vector is an eigenvector; c1 = {fmtAny(an.c1)}, c2 = {fmtAny(an.c2)}</p>
        ) : (
          <p>v1 = {vecR(an.v1)}, w = {vecR(an.v2)}; c1 = {fmtAny(an.c1)}, c2 = {fmtAny(an.c2)}</p>
        )}
        <p>{an.formula}</p>
        <p>
          u({fmt(s.t, 2)}) = {finite ? `(${fmtU(ut0)}, ${fmtU(ut1)})` : 'not defined'}
          {finite && !inWin(here) ? ' — this point is outside the window' : ''}
        </p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch16Visual({ id }: { id: string }) {
  switch (id) {
    case 'f16-1':
      return <F161Fig />
    case 'i16-1':
      return <I161Fig />
    case 'f16-2':
      return <F162Fig />
    case 'f16-3':
      return <F163Fig />
    case 'f16-4':
      return <F164Fig />
    case 'f16-5':
      return <F165Fig />
    case 'i16-2':
      return <I162Fig />
    default:
      return null
  }
}
