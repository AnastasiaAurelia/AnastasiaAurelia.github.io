import { useId, useMemo, useState } from 'react'
import { ChartFrame, ControlGrid, ResetButton, SliderField, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { DragPoint, Plane } from '@/components/library/viz-kit'
import { OnOff } from '@/components/library/visuals/uc04/shared'
import { Fig, HaloText, INK_MUTED, Key, LegendList, Lines, Panel, PanelGrid, SelectField, colour } from './shared'
import { Arr, DenseCurve, Fx, Lbl, MiniGrid, MiniTable, Mk, Seg, Shade, SlopeLine, columnPath } from './graph'
import { Dots, HLine as XHLine, PolyLine, VLine as XVLine, XYPlot } from './seqplot'
import { fixedN, sciE, sig } from './math-ch07'
import {
  B_RANGE91,
  DEFAULT92,
  DEFS91,
  DEFS92,
  F91,
  F94,
  READOUT92,
  WEIER_ROWS,
  actualError92,
  bound92,
  constrain91,
  def91,
  def92,
  exactError92D,
  g91,
  g94,
  K92,
  samePoly92,
  samples92,
  secantSlope91,
  solve91,
  taylor92,
  weierSamples,
  type Fn91,
  type Fn92,
  type Kind92,
} from './math-ch09'

const M = (s: string | number): string => String(s).replace('-', '−')

/* ───────────────────────── f9-1 ───────────────────────── */

export function F91Fig() {
  const para = (x: number) => x * x
  const fromX = 1.9
  const toX = 1.62
  return (
    <Fig
      id="f9-1"
      number="9.1"
      title="As the second point slides along the parabola towards (1, 1), the secant lines pivot onto the tangent line of slope 2."
      note="The secant through (1, 1) and (x, x²) has slope x + 1. As x approaches 1 the secants (thin lines) pivot towards the dashed tangent line of slope 2, the derivative of x² at 1. The point (1, 1) stays fixed; only the second point moves."
    >
      <Plane x={[-0.5, 2.5]} y={[-1, 6]} equal={false} aspect={0.95} tickStep={[0.5, 1]} label="Graph of x squared from −0.5 to 2.5 with the fixed point P = (1, 1) and three secant lines through P and the points Q1 = (2, 4), Q2 = (1.5, 2.25) and Q3 = (1.2, 1.44), with slopes 3, 2.5 and 2.2. They pivot towards the dashed tangent line at P of slope 2, y = 2x − 1.">
        <Fx f={para} from={-0.5} to={2.5} series="lib-c1" width={2.6} />
        {F91.xs.map((x, i) => (
          <SlopeLine key={x} x0={1} y0={1} slope={secantSlope91(x)} series="lib-c2" width={1.5} opacity={[0.95, 0.7, 0.45][i]} />
        ))}
        <SlopeLine x0={1} y0={1} slope={2} series="lib-c3" width={3} dashed />
        <Arr from={[fromX + 0.12, para(fromX)]} to={[toX + 0.12, para(toX)]} series="lib-c3" width={1.8} />
        <Lbl at={[2.02, 3.3]} series="lib-c3" dx={4} dy={0} size={11}>x → 1</Lbl>
        {F91.xs.map((x) => (
          <g key={x}>
            <Mk at={[x, x * x]} kind="open" series="lib-c2" r={4.5} />
          </g>
        ))}
        <Mk at={[1, 1]} kind="dot" series="lib-c1" r={5} />
        <Lbl at={[1, 1]} dx={-8} dy={18} anchor="end" size={11}>(1, 1)</Lbl>
        <Lbl at={[2, 4]} dx={-8} dy={-8} anchor="end" size={11}>(2, 4)</Lbl>
        <Lbl at={[1.5, 2.25]} dx={-8} dy={-8} anchor="end" size={11}>(1.5, 2.25)</Lbl>
        <Lbl at={[1.2, 1.44]} dx={-8} dy={-8} anchor="end" size={11}>(1.2, 1.44)</Lbl>
        <Lbl at={[2.5, 5.5]} anchor="end" dx={-2} dy={-4} size={11} series="lib-c2">slope 3</Lbl>
        <Lbl at={[2.5, 4.75]} anchor="end" dx={-2} dy={-4} size={11} series="lib-c2">slope 2.5</Lbl>
        <Lbl at={[2.5, 4.3]} anchor="end" dx={-2} dy={-4} size={11} series="lib-c2">slope 2.2</Lbl>
        <Lbl at={[2.5, 4]} anchor="end" dx={-2} dy={16} size={11} series="lib-c3">tangent, slope 2</Lbl>
      </Plane>
      <LegendList>
        <Key c="lib-c2">secants through P with slopes 3, 2.5, 2.2 (lighter as Q approaches P): y = 3x − 2, y = 2.5x − 1.5, y = 2.2x − 1.2</Key>
        <Key c="lib-c3" dashed>tangent at P: slope f′(1) = 2, y = 2x − 1</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f9-2 ───────────────────────── */

const TITLE92: Record<Kind92, string> = { A: '|x|', B: 'x sin(1/x)', C: 'x² sin(1/x)' }

function Panel92({ kind, half, cut, row }: { kind: Kind92; half: number; cut: number; row: 1 | 2 }) {
  const s = useMemo(() => samples92(kind, half, cut), [kind, half, cut])
  const label = `Graph of ${TITLE92[kind]} on the window from −${half} to ${half} (${row === 1 ? 'original' : 'magnified ten times'}), equal scales on both axes. ${kind === 'A' ? 'A corner at 0 with half-tangents y = x and y = −x.' : kind === 'B' ? 'It oscillates between the dashed lines y = x and y = −x and looks the same at every scale.' : 'It is trapped between the dashed parabolas y = ±x² and merges with its tangent line y = 0.'}`
  const t = half / 2
  return (
    <Panel title={`${TITLE92[kind]} · ${row === 1 ? 'window ±0.2' : 'magnified ×10: window ±0.02'}`} footer={READOUT92[kind]}>
      <Plane x={[-half, half]} y={[-half, half]} equal maxHeight={300} grid tickStep={t} label={label}>
        {kind === 'B' ? (
          <g>
            <Seg a={[-half, -half]} b={[half, half]} series="lib-c2" dashed width={1.4} />
            <Seg a={[-half, half]} b={[half, -half]} series="lib-c2" dashed width={1.4} />
            <Shade pts={[[-cut, cut], [0, 0], [-cut, -cut]]} series="lib-c1" opacity={0.5} />
            <Shade pts={[[cut, cut], [0, 0], [cut, -cut]]} series="lib-c1" opacity={0.5} />
          </g>
        ) : null}
        {kind === 'C' ? (
          <g>
            <Fx f={(x) => x * x} from={-half} to={half} n={200} series="lib-c2" dashed width={1.4} />
            <Fx f={(x) => -x * x} from={-half} to={half} n={200} series="lib-c2" dashed width={1.4} />
            <Seg a={[-half, 0]} b={[half, 0]} series="lib-c3" dotted width={2} />
            <Shade pts={[[-cut, cut * cut], [cut, cut * cut], [cut, -cut * cut], [-cut, -cut * cut]]} series="lib-c1" opacity={0.5} />
          </g>
        ) : null}
        <DenseCurve xs={s.xs} ys={s.ys} series="lib-c1" width={1.5} lo={-half * 1.2} hi={half * 1.2} />
        {kind === 'A' ? (
          <g>
            <Seg a={[0, 0]} b={[half, half]} series="lib-c3" dotted width={2.4} />
            <Seg a={[-half, half]} b={[0, 0]} series="lib-c3" dotted width={2.4} />
          </g>
        ) : null}
        <Mk at={[0, 0]} kind="dot" series="lib-c1" r={3} />
      </Plane>
    </Panel>
  )
}

export function F92Fig() {
  const kinds: Kind92[] = ['A', 'B', 'C']
  return (
    <Fig
      id="f9-2"
      number="9.2"
      title="Under magnification a corner stays a corner, x sin(1/x) keeps oscillating, and x² sin(1/x) flattens onto its tangent line."
      note="Each column shows a function near 0 (top) and the same function magnified ten times (bottom). The corner of |x| and the oscillation of x sin(1/x) between the lines y = ±x look the same at every scale, so neither is differentiable at 0. The graph of x² sin(1/x), trapped between y = ±x², becomes indistinguishable from its tangent line y = 0."
    >
      <MiniGrid>
        {kinds.map((k) => (
          <Panel92 key={`${k}1`} kind={k} half={0.2} cut={1e-4} row={1} />
        ))}
        {kinds.map((k) => (
          <Panel92 key={`${k}2`} kind={k} half={0.02} cut={1e-5} row={2} />
        ))}
      </MiniGrid>
      <LegendList>
        <Key c="lib-c1">the function (all values 0 at x = 0)</Key>
        <Key c="lib-c2" dashed>envelopes: y = ±x (column 2), y = ±x² (column 3)</Key>
        <Key c="lib-c3" dashed>half-tangents y = x (x ≥ 0) and y = −x (x ≤ 0) of |x|, which lie on its graph; tangent line y = 0 of x² sin(1/x)</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f9-3 ───────────────────────── */

function Weier({ W, H, top, bot }: { W: number; H: number; top: { xs: Float64Array; ys: Float64Array }; bot: { s1: { xs: Float64Array; ys: Float64Array }; s2: { xs: Float64Array; ys: Float64Array } } }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const L = 50
  const R = W - 14
  const topH = Math.round((H - 130) * 0.38)
  const T1 = 16
  const B1 = T1 + topH
  const T2 = B1 + 70
  const B2 = H - 34
  const sx1 = (x: number) => L + (x / (2 * Math.PI)) * (R - L)
  const sy1 = (y: number) => B1 - ((y + 1.4) / 2.8) * (B1 - T1)
  const sx2 = (x: number) => L + (x / 0.04) * (R - L)
  const sy2 = (y: number) => B2 - ((y - 0.6) / 0.8) * (B2 - T2)
  const rx0 = sx1(0)
  const rx1 = Math.max(sx1(0.04), rx0 + 4)
  const ticks1 = [0, 0.5, 1, 1.5, 2].map((k) => ({ v: k * Math.PI }))
  const lab = ['0', 'π/2', 'π', '3π/2', '2π']
  const d1 = columnPath(top.xs, top.ys, sx1, sy1)
  const d2a = columnPath(bot.s1.xs, bot.s1.ys, sx2, sy2, 0.6, 1.4)
  const d2b = columnPath(bot.s2.xs, bot.s2.ys, sx2, sy2, 0.6, 1.4)
  return (
    <g>
      <defs>
        <clipPath id={`${uid}a`}>
          <rect x={L} y={T1} width={R - L} height={B1 - T1} />
        </clipPath>
        <clipPath id={`${uid}b`}>
          <rect x={L} y={T2} width={R - L} height={B2 - T2} />
        </clipPath>
      </defs>
      {[-1, 0, 1].map((v) => (
        <g key={`ya${v}`}>
          <line x1={L} x2={R} y1={sy1(v)} y2={sy1(v)} style={{ stroke: 'var(--color-line)' }} opacity={0.7} />
          <text x={L - 6} y={sy1(v) + 4} textAnchor="end" className="fill-ink-muted text-[12px]">{M(v)}</text>
        </g>
      ))}
      {[0.6, 0.8, 1, 1.2, 1.4].map((v) => (
        <g key={`yb${v}`}>
          <line x1={L} x2={R} y1={sy2(v)} y2={sy2(v)} style={{ stroke: 'var(--color-line)' }} opacity={0.7} />
          <text x={L - 6} y={sy2(v) + 4} textAnchor="end" className="fill-ink-muted text-[12px]">{v}</text>
        </g>
      ))}
      <line x1={L} x2={R} y1={B1} y2={B1} style={{ stroke: INK_MUTED }} strokeWidth={1.25} />
      <line x1={L} x2={L} y1={T1} y2={B1} style={{ stroke: INK_MUTED }} strokeWidth={1.25} />
      <line x1={L} x2={R} y1={B2} y2={B2} style={{ stroke: INK_MUTED }} strokeWidth={1.25} />
      <line x1={L} x2={L} y1={T2} y2={B2} style={{ stroke: INK_MUTED }} strokeWidth={1.25} />
      {ticks1.map((tk, i) => (
        <g key={`xa${i}`}>
          <line x1={sx1(tk.v)} x2={sx1(tk.v)} y1={B1} y2={B1 + 5} style={{ stroke: INK_MUTED }} />
          <text x={sx1(tk.v)} y={B1 + 19} textAnchor={i === 0 ? 'start' : i === 4 ? 'end' : 'middle'} className="fill-ink-muted text-[12px]">{lab[i]}</text>
        </g>
      ))}
      {[0, 0.01, 0.02, 0.03, 0.04].map((v, i) => (
        <g key={`xb${v}`}>
          <line x1={sx2(v)} x2={sx2(v)} y1={B2} y2={B2 + 5} style={{ stroke: INK_MUTED }} />
          <text x={sx2(v)} y={B2 + 19} textAnchor={i === 0 ? 'start' : i === 4 ? 'end' : 'middle'} className="fill-ink-muted text-[12px]">{v}</text>
        </g>
      ))}
      <g clipPath={`url(#${uid}a)`}>
        <path d={d1} fill="none" style={{ stroke: colour('lib-c1') }} strokeWidth={1.3} />
      </g>
      <rect x={rx0} y={sy1(1.4)} width={rx1 - rx0} height={sy1(0.6) - sy1(1.4)} fill="none" style={{ stroke: colour('lib-c3') }} strokeWidth={1.6} />
      <line x1={rx0} y1={sy1(0.6)} x2={L} y2={T2} style={{ stroke: INK_MUTED }} strokeWidth={0.9} />
      <line x1={rx1} y1={sy1(0.6)} x2={R} y2={T2} style={{ stroke: INK_MUTED }} strokeWidth={0.9} />
      <g clipPath={`url(#${uid}b)`}>
        <path d={d2a} fill="none" style={{ stroke: colour('lib-c1') }} strokeWidth={1.2} strokeDasharray="5 3" />
        <path d={d2b} fill="none" style={{ stroke: colour('lib-c2') }} strokeWidth={1.4} />
      </g>
      <HaloText x={R - 4} y={T1 + 14} anchor="end" series="lib-c1" size={12}>S₁ = cos x + cos(160x)/4</HaloText>
      <HaloText x={R - 4} y={T2 + 14} anchor="end" series="lib-c2" size={12}>S₂ = S₁ + cos(25600x)/16</HaloText>
      {(W < 420 ? ['magnified: x from 0 to 0.04,', 'y from 0.6 to 1.4'] : ['magnified: x from 0 to 0.04, y from 0.6 to 1.4']).map((line, i, all) => (
        <text key={line} x={Math.max((L + R) / 2, W / 2)} y={T2 - 8 - (all.length - 1 - i) * 14} textAnchor="middle" className="fill-ink-muted text-[11px]">{line}</text>
      ))}
    </g>
  )
}

export function F93Fig() {
  const top = useMemo(() => weierSamples(1, 0, 2 * Math.PI, 40000), [])
  const bot = useMemo(() => ({ s1: weierSamples(1, 0, 0.04, 60000), s2: weierSamples(2, 0, 0.04, 60000) }), [])
  return (
    <Fig
      id="f9-3"
      number="9.3"
      title="Weierstrass’s function is built from waves that get 4 times smaller but 160 times faster, so every magnification reveals a new layer of wiggles."
      note="Top: the first two terms of Weierstrass’s series on one period of cos x. Bottom: the boxed stretch magnified, with the third term added as a dense fringe of about 163 tiny waves. Each new term is 4 times smaller but 160 times faster, so its slopes are 40 times steeper; the sum is continuous, yet no magnification ever shows a straight piece."
    >
      <ChartFrame label="Two stacked plots. Top: S_1(x) = cos x + cos(160x)/4 on 0 to 2π, a slow cosine wave carrying 160 fast small wiggles; a small box marks the stretch from 0 to 0.04 at heights 0.6 to 1.4. Bottom: that stretch magnified, with S_1 dashed (about one wave) and S_2 = S_1 + cos(25600x)/16 solid, a dense fringe of about 163 tiny waves." height={(w) => Math.round(Math.min(600, Math.max(420, w * 0.95)))}>
        {(W, H) => <Weier W={W} H={H} top={top} bot={bot} />}
      </ChartFrame>
      <LegendList>
        <Key c="lib-c1">S₁ (top; thin dashed in the magnified view)</Key>
        <Key c="lib-c2">S₂ = S₁ + cos(25600x)/16 (magnified view)</Key>
        <Key c="lib-c3" box>box in the top panel: [0, 0.04] × [0.6, 1.4], shown magnified below</Key>
      </LegendList>
      <MiniTable
        caption="Term k of the series: cos(160^k x)/4^k"
        head={['k', 'amplitude 4^−k', 'period 2π/160^k', 'steepest slope 40^k']}
        rows={WEIER_ROWS.map(([k, a, p, sl]) => [k, M(sig(a, 4)), M(sig(p, 4)), sl])}
      />
    </Fig>
  )
}

/* ───────────────────────── f9-4 ───────────────────────── */

export function F94Fig() {
  const { c, gc, m } = F94
  return (
    <Fig
      id="f9-4"
      number="9.4"
      title="The Mean Value Theorem is Rolle’s theorem tilted: subtracting the chord from x³ on [0, 2] gives x³ − 4x, whose horizontal tangent sits at the same point c = 2/√3."
      note="Left: g(x) = x³ − 4x has equal values at 0 and 2, so Rolle’s theorem gives a horizontal tangent, at c = 2/√3. Right: x³ with its chord of slope 4; at the same c the tangent is parallel to the chord, and the vertical gap between chord and graph there equals |g(c)|. Subtracting the chord turns the right picture into the left one."
    >
      <PanelGrid cols={2}>
        <Panel title="Rolle: g(x) = x³ − 4x">
          <Plane x={[-0.2, 2.2]} y={[-3.5, 1]} equal={false} aspect={0.95} tickStep={[0.5, 0.5]} label="Graph of g(x) = x cubed − 4x on [0, 2]: it starts at (0, 0), dips to a minimum of about −3.079 at c = 2/√3 ≈ 1.155 where the tangent is horizontal (dashed line), and returns to (2, 0).">
            <Seg a={[-0.2, gc]} b={[2.2, gc]} series="lib-c3" dashed width={1.6} />
            <Fx f={g94} from={0} to={2} series="lib-c1" width={2.6} />
            <Mk at={[0, 0]} kind="dot" series="lib-c1" r={4.5} />
            <Mk at={[2, 0]} kind="dot" series="lib-c1" r={4.5} />
            <Mk at={[c, gc]} kind="dot" series="lib-c2" r={5} />
            <Lbl at={[2.2, gc]} anchor="end" dx={-4} dy={-8} series="lib-c3" size={11}>g′(c) = 0</Lbl>
            <Lbl at={[c, gc]} dx={-8} dy={18} anchor="middle" series="lib-c2" size={11}>c ≈ 1.155</Lbl>
          </Plane>
          <p className="mt-2 text-sm text-ink-muted">c = 2/√3 ≈ 1.155, g′(c) = 0; g(c) = −16/(3√3) ≈ −3.079</p>
        </Panel>
        <Panel title="MVT: f(x) = x³">
          <Plane x={[-0.2, 2.2]} y={[-3.5, 9]} equal={false} aspect={0.95} tickStep={[0.5, 1]} label="Graph of x cubed on [0, 2] with the chord from (0, 0) to (2, 8), of slope 4. At c = 2/√3 ≈ 1.155 the dashed tangent line y = 4x − 3.079 is parallel to the chord; the vertical segment between chord and graph at c has length 3.079, equal to |g(c)|.">
            <Fx f={(x) => x ** 3} from={-0.2} to={2.2} series="lib-c1" width={2.6} />
            <Seg a={[0, 0]} b={[2, 8]} series="lib-c2" width={2.2} />
            <Seg a={[0.3, 4 * 0.3 + gc]} b={[2, 8 + gc]} series="lib-c3" dashed width={2} />
            <Seg a={[c, c ** 3]} b={[c, m * c]} series="lib-c4" width={3} />
            <Mk at={[c, c ** 3]} kind="dot" series="lib-c3" r={5} />
            <Mk at={[0, 0]} kind="dot" series="lib-c2" r={4} />
            <Mk at={[2, 8]} kind="dot" series="lib-c2" r={4} />
            <Lbl at={[0.9, 3.6]} anchor="end" dx={-4} dy={0} series="lib-c2" size={11}>chord, slope 4</Lbl>
            <Lbl at={[1.7, 4 * 1.7 + gc]} anchor="start" dx={8} dy={18} series="lib-c3" size={11}>tangent at c</Lbl>
            <Lbl at={[c, (c ** 3 + m * c) / 2]} dx={6} dy={0} series="lib-c4" size={11}>|g(c)| ≈ 3.079</Lbl>
          </Plane>
          <p className="mt-2 text-sm text-ink-muted">chord slope 4; tangent at c has slope 3c² = 4; vertical gap 4c − c³ = 3.079</p>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i9-1 ───────────────────────── */

export function I91Fig() {
  const [id, setId] = useState<Fn91>('A')
  const [a, setA] = useState(def91('A').aDefault)
  const [b, setB] = useState(def91('A').bDefault)
  const [showG, setShowG] = useState(false)
  const reset = () => {
    setId('A')
    setA(def91('A').aDefault)
    setB(def91('A').bDefault)
    setShowG(false)
  }
  const d = def91(id)
  const res = useMemo(() => solve91(id, a, b), [id, a, b])
  const span = b - a
  const wx0 = d.nonneg ? Math.max(0, a - 0.25 * span) : a - 0.25 * span
  const wx1 = b + 0.25 * span
  const [ylo, yhi] = useMemo(() => {
    let lo = Infinity
    let hi = -Infinity
    for (let i = 0; i <= 200; i++) {
      const v = d.f(wx0 + ((wx1 - wx0) * i) / 200)
      if (Number.isFinite(v)) {
        lo = Math.min(lo, v)
        hi = Math.max(hi, v)
      }
    }
    lo = Math.min(lo, d.f(a), d.f(b))
    hi = Math.max(hi, d.f(a), d.f(b))
    const pad = 0.12 * (hi - lo || 1)
    return [lo - pad, hi + pad] as [number, number]
  }, [d, wx0, wx1, a, b])
  const handleY = ylo <= 0 && yhi >= 0 ? 0 : ylo + 0.06 * (yhi - ylo)
  const tanHalf = 0.3 * span
  const tangents = res.kind === 'list' ? res.cs.map((q) => ({ c: q.c, slope: q.d })) : res.kind === 'all' ? res.reps.map((c) => ({ c, slope: res.m })) : []
  const gVals = useMemo(() => {
    const pts: [number, number][] = []
    for (let i = 0; i <= 200; i++) {
      const x = a + (span * i) / 200
      pts.push([x, g91(id, a, b, x)])
    }
    return pts
  }, [id, a, b, span])
  const gLo = Math.min(0, ...gVals.map((p) => p[1]))
  const gHi = Math.max(0, ...gVals.map((p) => p[1]))
  const gPad = 0.15 * (gHi - gLo || 1)
  const shown = res.cs.slice(0, 6)
  const aMin = d.aMin
  const bMin = d.nonneg ? 0.05 : B_RANGE91[0]
  return (
    <Fig
      id="i9-1"
      number="9.5"
      kind="Interactive"
      title="Choose a function and an interval: the explorer draws the chord and every tangent parallel to it, or explains why none exists."
      note="The solid line is the chord from (a, f(a)) to (b, f(b)); dashed lines are tangents at the points c where the instantaneous slope equals the chord’s average slope. The Mean Value Theorem guarantees at least one such c whenever f is continuous on [a, b] and differentiable on (a, b); the absolute value across 0 shows what happens when it is not."
    >
      <ControlGrid max={2}>
        <SelectField
          label="Function"
          value={id}
          onChange={(v) => {
            const nd = def91(v as Fn91)
            setId(v as Fn91)
            setA(nd.aDefault)
            setB(nd.bDefault)
          }}
          options={DEFS91.map((f) => ({ value: f.id, label: `(${f.id}) ${f.label}` }))}
        />
        <div />
        <SliderField label="Left end a" value={a} min={aMin} max={3} step={0.01} onChange={(v) => { const r = constrain91(id, v, b, 'a'); setA(r[0]); setB(r[1]) }} format={(v) => M(v.toFixed(2))} />
        <SliderField label="Right end b" value={b} min={bMin} max={B_RANGE91[1]} step={0.01} onChange={(v) => { const r = constrain91(id, a, v, 'b'); setA(r[0]); setB(r[1]) }} format={(v) => M(v.toFixed(2))} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <OnOff label="show g(x), distance to chord" value={showG} onChange={setShowG} />
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <Plane x={[wx0, wx1]} y={[ylo, yhi]} equal={false} aspect={0.7} axisLabels={['x', 'y']} label={`Graph of ${d.label} on [${fixedN(a, 2)}, ${fixedN(b, 2)}] with the chord of slope ${fixedN(res.m, 4)}${res.kind === 'list' && res.total > 0 ? ` and ${res.total} tangent ${res.total === 1 ? 'line' : 'lines'} parallel to it at c = ${shown.map((q) => fixedN(q.c, 4)).join(', ')}` : res.kind === 'none' ? '; no tangent is parallel to the chord because |x| has a corner at 0' : res.kind === 'all' ? ' and tangents parallel to it everywhere' : ''}.`}>
          <Fx f={d.f} from={wx0} to={wx1} n={500} series="lib-c1" width={2.4} />
          <Seg a={[a, d.f(a)]} b={[b, d.f(b)]} series="lib-c2" width={2.4} />
          <Mk at={[a, d.f(a)]} kind="dot" series="lib-c2" r={4} />
          <Mk at={[b, d.f(b)]} kind="dot" series="lib-c2" r={4} />
          {tangents.map((q, i) => {
            const y0 = d.f(q.c)
            return (
              <g key={i}>
                <Seg a={[q.c - tanHalf, y0 - q.slope * tanHalf]} b={[q.c + tanHalf, y0 + q.slope * tanHalf]} series="lib-c3" dashed width={2} />
                <Mk at={[q.c, y0]} kind="dot" series="lib-c3" r={4.5} />
                <Seg a={[q.c, ylo]} b={[q.c, ylo + 0.05 * (yhi - ylo)]} series="lib-c3" width={2.6} />
              </g>
            )
          })}
          {id === 'E' && res.kind === 'none' ? <Mk at={[0, 0]} kind="ring" series="lib-c4" r={9} /> : null}
          <DragPoint at={[a, handleY]} onChange={(p) => { const r = constrain91(id, p[0], b, 'a'); setA(r[0]); setB(r[1]) }} label="Left end a" series="lib-c1" snap={0.01} step={0.01} shiftFactor={10} />
          <DragPoint at={[b, handleY]} onChange={(p) => { const r = constrain91(id, a, p[0], 'b'); setA(r[0]); setB(r[1]) }} label="Right end b" series="lib-c2" snap={0.01} step={0.01} shiftFactor={10} />
        </Plane>
      </div>
      <LegendList>
        <Key c="lib-c1">graph of f; the handles on the x-axis (arrow keys also work) move a and b</Key>
        <Key c="lib-c2">chord from (a, f(a)) to (b, f(b))</Key>
        <Key c="lib-c3" dashed>tangent at each c with f′(c) = m (tick at the bottom marks c)</Key>
      </LegendList>
      {showG ? (
        <div className="mt-4">
          <p className="label-mono mb-2 text-ink-muted">g(x) = f(x) − f(b) + m(b − x), distance to the chord</p>
          <Plane x={[a, b]} y={[gLo - gPad, gHi + gPad]} equal={false} aspect={0.4} label={`Graph of g, the vertical distance from the chord to the graph, on [${fixedN(a, 2)}, ${fixedN(b, 2)}]; g is zero at both ends and g′(c) = 0 at each marked point.`}>
            <Seg a={[a, 0]} b={[b, 0]} series="muted" width={1} />
            <Fx f={(x) => g91(id, a, b, x)} from={a} to={b} n={300} series="lib-c4" width={2.2} />
            {res.cs.map((q) => (
              <Mk key={q.c} at={[q.c, g91(id, a, b, q.c)]} kind="dot" series="lib-c3" r={4.5} />
            ))}
          </Plane>
        </div>
      ) : null}
      <div className="mt-4">
        <StatGrid cols={2}>
          <Stat label="chord slope m = (f(b) − f(a))/(b − a) =" value={fixedN(res.m, 4)} />
          <Stat label="number of such c" value={res.kind === 'all' ? 'every c in (a, b)' : String(res.total)} />
        </StatGrid>
      </div>
      <Lines>
        <p>points c with f′(c) = m:</p>
        {res.kind === 'list' && res.total > 0
          ? shown.map((q) => (
              <p key={q.c} className="font-mono">
                c = {fixedN(q.c, 4)}, f′(c) = {fixedN(q.d, 4)}
                {showG ? `, g(c) = ${fixedN(g91(id, a, b, q.c), 4)}` : ''}
              </p>
            ))
          : null}
        {res.kind === 'list' && res.total > 6 ? <p>… ({res.total} in total)</p> : null}
        {res.kind === 'list' && res.total === 0 ? <p>none inside (a, b)</p> : null}
        {res.kind === 'none' ? <p>No c exists: |x| is not differentiable at 0, which lies in (a, b), so the MVT does not apply.</p> : null}
        {res.kind === 'all' ? <p>Every c in (a, b) works (f′ = m = {res.m > 0 ? '1' : '−1'} there)</p> : null}
        {id === 'C' && a === 0 ? <p>√x is continuous at 0 but not differentiable there; the MVT only needs (a, b)</p> : null}
        <p>number of such c: {res.kind === 'all' ? 'every c in (a, b)' : res.kind === 'none' ? '0' : res.total}</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── i9-2 ───────────────────────── */

const BELOW = 1e-15
const errText = (v: number): string => (v < BELOW ? '< 1e−15 (rounding level)' : sciE(v, 4))

export function I92Fig() {
  const [id, setId] = useState<Fn92>(DEFAULT92.id)
  const [n, setN] = useState(DEFAULT92.n)
  const [x, setX] = useState(def92(DEFAULT92.id).xDefault)
  const [strip, setStrip] = useState(DEFAULT92.showStrip)
  const reset = () => {
    setId(DEFAULT92.id)
    setN(DEFAULT92.n)
    setX(def92(DEFAULT92.id).xDefault)
    setStrip(DEFAULT92.showStrip)
  }
  const d = def92(id)
  const fx = d.f(x)
  const px = taylor92(id, n, x)
  const err = actualError92(id, n, x)
  const K = K92(id, n, x)
  const bd = bound92(id, n, x)
  const holds = err <= bd * (1 + 1e-6) + 1e-15
  const atCentre = x === d.x0
  const { x: wx, y: wy } = d.win
  const f0 = d.f
  const yMid = Math.min(wy[1] * 0.97, Math.max(wy[0] * 0.97, fx))
  const series = useMemo(() => {
    const out: { n: number; e: number; b: number }[] = []
    for (let k = 0; k <= 12; k++) out.push({ n: k, e: actualError92(id, k, x), b: bound92(id, k, x) })
    return out
  }, [id, x])
  const logv = (v: number): number => Math.log10(Math.max(v, 1e-16))
  const stripVals = series.flatMap((s) => [s.e > 0 ? logv(s.e) : null, s.b > 0 ? logv(s.b) : null]).filter((v): v is number => v !== null)
  const sLo = Math.floor(Math.min(...stripVals, -1)) - 0.5
  const sHi = Math.ceil(Math.max(...stripVals, 0)) + 0.5
  const hint = samePoly92(id, n) ? bound92(id, n + 1, x) : null
  return (
    <Fig
      id="i9-2"
      number="9.6"
      kind="Interactive"
      title="Compare a function with its Taylor polynomial: how the actual error and the Lagrange bound change with the degree n and the point x."
      note="The solid curve is the function, the second curve its Taylor polynomial of degree n at x₀, and the short vertical segment at x is the actual error. Taylor’s theorem guarantees the error never exceeds the Lagrange bound shown; increasing n shrinks the error rapidly for sine, while for 1/(1 − x) improvement happens only for |x| < 1."
    >
      <ControlGrid max={2}>
        <SelectField label="Function" value={id} onChange={(v) => { setId(v as Fn92); setX(def92(v as Fn92).xDefault) }} options={DEFS92.map((f) => ({ value: f.id, label: `(${f.id}) ${f.label}` }))} />
        <SliderField label="Degree n" value={n} min={0} max={12} step={1} onChange={setN} format={(v) => String(v)} />
        <SliderField label="Point x" value={x} min={d.xRange[0]} max={d.xRange[1]} step={0.01} onChange={setX} format={(v) => M(v.toFixed(2))} />
        <div className="flex items-end">
          <OnOff label="show error versus n strip" value={strip} onChange={setStrip} />
        </div>
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <Plane x={wx} y={wy} equal={false} aspect={0.66} axisLabels={['x', 'y']} label={`Graph of ${d.label} (solid) and its Taylor polynomial of degree ${n} (second curve). At x = ${fixedN(x, 2)} the polynomial gives ${sig(px, 7)}, the function ${sig(fx, 7)}; the vertical segment is the error ${errText(err)}.`}>
          <Seg a={[d.x0, wy[0]]} b={[d.x0, wy[1]]} series="muted" dotted width={1.4} />
          <Fx f={f0} from={id === 'C' ? 0.05 : wx[0]} to={id === 'D' ? 0.95 : wx[1]} n={500} series="lib-c1" width={2.6} />
          <Fx f={(t) => taylor92(id, n, t)} from={wx[0]} to={wx[1]} n={500} series="lib-c2" width={2.2} />
          <Seg a={[x, px]} b={[x, fx]} series="lib-c4" width={3.4} />
          <Mk at={[x, px]} kind="dot" series="lib-c2" r={3.4} />
          <Lbl at={[d.x0, wy[1]]} dx={6} dy={14} size={11}>x₀</Lbl>
          <DragPoint at={[x, yMid]} onChange={(p) => setX(Math.min(d.xRange[1], Math.max(d.xRange[0], p[0])))} label="Point x" series="lib-c1" snap={0.01} step={0.01} shiftFactor={10} />
        </Plane>
      </div>
      <LegendList>
        <Key c="lib-c1">f</Key>
        <Key c="lib-c2">Taylor polynomial P_n of degree {n} at x₀ = {d.x0}</Key>
        <Key c="lib-c4">actual error |f(x) − P_n(x)| at the chosen x</Key>
      </LegendList>
      {strip ? (
        <div className="mt-4">
          <p className="label-mono mb-2 text-ink-muted">log₁₀ of the actual error and of the bound versus n (at the current x)</p>
          <XYPlot
            label={`Strip: log base 10 of the actual error (circles) and of the Lagrange bound (squares) for n = 0 to 12 at x = ${fixedN(x, 2)}. The bound always lies on or above the error.`}
            x={[-0.5, 12.5]}
            y={[sLo, sHi]}
            xTicks={[0, 2, 4, 6, 8, 10, 12]}
            yTicks={niceTicks(sLo, sHi, 5).filter((t) => Number.isInteger(t))}
            xLabel="n"
            left={44}
            height={(w) => Math.min(250, Math.max(190, w * 0.38))}
          >
            {(c) => (
              <g clipPath={c.clip}>
                <XVLine c={c} px={c.sx(n)} col="muted" dotted width={1.2} />
                <XHLine c={c} py={c.sy(-15)} col="muted" dashed width={1} opacity={0.5} />
                <PolyLine pts={series.filter((s) => s.b > 0).map((s) => [c.sx(s.n), c.sy(logv(s.b))])} c="lib-c4" width={1.4} />
                <PolyLine pts={series.filter((s) => s.e > 0).map((s) => [c.sx(s.n), c.sy(logv(s.e))])} c="lib-c3" width={1.4} />
                {series.filter((s) => s.b > 0).map((s) => <rect key={`b${s.n}`} x={c.sx(s.n) - 3.5} y={c.sy(logv(s.b)) - 3.5} width={7} height={7} style={{ fill: colour('lib-c4') }} />)}
                <Dots pts={series.filter((s) => s.e > 0).map((s) => [c.sx(s.n), c.sy(logv(s.e))])} c="lib-c3" r={3.8} />
              </g>
            )}
          </XYPlot>
          <LegendList>
            <Key c="lib-c3">actual error (circles)</Key>
            <Key c="lib-c4">Lagrange bound (squares); values below 1e−16 are not drawn exactly (rounding level)</Key>
          </LegendList>
        </div>
      ) : null}
      <div className="mt-4">
        <StatGrid cols={2}>
          <Stat label="P_n(x) =" value={sig(px, 7)} />
          <Stat label="f(x) =" value={sig(fx, 7)} />
          <Stat label="actual error |f(x) − P_n(x)| =" value={atCentre ? '0' : errText(err)} />
          <Stat label="Lagrange bound K|x − x₀|^(n+1)/(n+1)! =" value={atCentre ? '0' : sciE(bd, 4)} sub={`K = ${sig(K, 4)}`} />
        </StatGrid>
      </div>
      <Lines>
        {atCentre ? <p>x = x₀: P_n(x₀) = f(x₀) exactly; error 0, bound 0</p> : null}
        {id === 'D' ? <p>exact error |x|^(n+1)/(1 − x) = {sciE(exactError92D(n, x), 4)}</p> : null}
        <p>{holds ? '✓ bound holds' : 'bound holds up to rounding'}{id === 'A' || id === 'B' ? ' (using |f^(n+1)| ≤ 1)' : ''}</p>
        {hint !== null ? <p>P_n = P_(n+1) here: the bound for n + 1 also applies = {sciE(hint, 4)}</p> : null}
        {id === 'D' && x <= -1 ? <p>outside |x| &lt; 1 the Taylor polynomials of 1/(1 − x) do not converge as n grows; the error at fixed n is still given by the theorem</p> : null}
      </Lines>
    </Fig>
  )
}

/** Dispatcher for chapter 9. */
export function Ch09Visual({ id }: { id: string }) {
  switch (id) {
    case 'f9-1':
      return <F91Fig />
    case 'f9-2':
      return <F92Fig />
    case 'f9-3':
      return <F93Fig />
    case 'f9-4':
      return <F94Fig />
    case 'i9-1':
      return <I91Fig />
    case 'i9-2':
      return <I92Fig />
    default:
      return null
  }
}
