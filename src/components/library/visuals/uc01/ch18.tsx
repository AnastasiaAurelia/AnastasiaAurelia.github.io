import { useMemo, useState, type ReactNode } from 'react'
import { ResetButton, Toggle } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { CurveArrow } from '@/components/library/raster-kit'
import { Scene3D, type Scene3DLine } from '@/components/library/surface-kit'
import { paramQuads, type P3 } from '@/components/library/view3d'
import {
  ActionButton,
  Arrow,
  ButtonRow,
  DragPoint,
  Dot,
  LegendItem,
  MatrixInput,
  MatrixView,
  ParamPlot,
  Plane,
  PlaneText,
  Poly,
  RightAngle,
  Segment,
  SeriesLine,
  StrictSliderField,
  WidthBox,
  fmt,
  type Vec2,
} from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import { decompose, f182Numbers, F182_B, F182_B_IN, F184 as DATA184, PINV_DEFAULT, PINV_PRESETS, pinvStatus } from './math-ch18'

const onOff = [
  { value: 'on', label: 'On' },
  { value: 'off', label: 'Off' },
]
const pair = (v: number[], d = 3): string => `(${v.map((x) => fmt(x, d)).join(', ')})`

const SMALL = 'fill-ink-muted text-[11px]'

/* ───────────────────────── shared schematic pieces ───────────────────────── */

/**
 * One box (R^n or R^m) of a four-subspace schematic centred at (cx, 0), 8 wide and 8 tall: a horizontal band for the
 * "range" space (row or column space) and a vertical band for the nullspace. `full` fills the whole box with the
 * range space; `nullDot` replaces the nullspace by a labelled dot "only 0".
 */
function SubspaceBox({ cx, title: fullTitle, range, rangeDim, nul, nulDim, full, nullDot, compact }: { cx: number; title: string; range: string; rangeDim: string; nul: string; nulDim: string; full?: boolean; nullDot?: boolean; /** Very narrow figure: names only, dimensions are left to the surrounding text. */ compact?: boolean }) {
  const title = compact ? fullTitle.split(' ')[0] : fullTitle
  return (
    <g>
      <Segment a={[cx - 4, -4]} b={[cx + 4, -4]} width={1.25} />
      <Segment a={[cx - 4, 4]} b={[cx + 4, 4]} width={1.25} />
      <Segment a={[cx - 4, -4]} b={[cx - 4, 4]} width={1.25} />
      <Segment a={[cx + 4, -4]} b={[cx + 4, 4]} width={1.25} />
      {full ? (
        <Poly pts={[[cx - 4, -4], [cx + 4, -4], [cx + 4, 4], [cx - 4, 4]]} series={title.startsWith('Rⁿ') ? 'lib-c1' : 'lib-c2'} opacity={0.14} width={0} />
      ) : (
        <>
          <Poly pts={[[cx - 4, -1], [cx + 4, -1], [cx + 4, 1], [cx - 4, 1]]} series={title.startsWith('Rⁿ') ? 'lib-c1' : 'lib-c2'} opacity={0.2} width={0} />
          {nullDot ? null : <Poly pts={[[cx - 1, -4], [cx + 1, -4], [cx + 1, 4], [cx - 1, 4]]} series="lib-c4" opacity={0.2} width={0} />}
        </>
      )}
      <PlaneText at={[cx, 4]} anchor="middle" offset={[0, -6]} className="fill-ink text-[12px] font-semibold">{title}</PlaneText>
      <PlaneText at={[cx - 3.9, full ? 2.8 : -1]} anchor="start" offset={[2, full ? 0 : 14]} className={SMALL}>{compact ? range : `${range}, ${rangeDim}`}</PlaneText>
      {nullDot ? (
        <>
          <Dot at={[cx, -2.6]} className="fill-[var(--lib-c4)]" r={4.5} />
          <PlaneText at={[cx, -2.6]} anchor="middle" offset={[0, -10]} className={SMALL}>{compact ? `${nul} = 0` : `${nul}: only 0`}</PlaneText>
        </>
      ) : full && nulDim === '' ? null : (
        <PlaneText at={[cx + 1, -4]} anchor="start" offset={[3, -5]} className={SMALL}>{compact ? nul : `${nul}, ${nulDim}`}</PlaneText>
      )}
    </g>
  )
}

/* ───────────────────────── f18-1 ───────────────────────── */

const CASES: { id: string; title: string; caption: ReactNode; shape: string; left: Parameters<typeof SubspaceBox>[0]; right: Parameters<typeof SubspaceBox>[0] }[] = [
  {
    id: 'square',
    title: 'r = m = n',
    shape: 'square, invertible',
    caption: <InlineMath latex="A^{-1}" />,
    left: { cx: -5, title: 'Rⁿ (inputs)', range: 'C(Aᵀ)', rangeDim: 'dim n', nul: 'N(A)', nulDim: '', full: true, nullDot: true },
    right: { cx: 5, title: 'Rᵐ (outputs)', range: 'C(A)', rangeDim: 'dim m', nul: 'N(Aᵀ)', nulDim: '', full: true, nullDot: true },
  },
  {
    id: 'left',
    title: 'r = n < m (full column rank)',
    shape: 'example 4 by 2, r = 2',
    caption: <>left inverse <InlineMath latex="(A^{\mathsf T}A)^{-1}A^{\mathsf T}" /></>,
    left: { cx: -5, title: 'Rⁿ (inputs)', range: 'C(Aᵀ)', rangeDim: 'dim n = 2', nul: 'N(A)', nulDim: '', full: true, nullDot: true },
    right: { cx: 5, title: 'Rᵐ (outputs)', range: 'C(A)', rangeDim: 'dim r = 2', nul: 'N(Aᵀ)', nulDim: 'm − r = 2' },
  },
  {
    id: 'right',
    title: 'r = m < n (full row rank)',
    shape: 'example 2 by 4, r = 2',
    caption: <>right inverse <InlineMath latex="A^{\mathsf T}(AA^{\mathsf T})^{-1}" /></>,
    left: { cx: -5, title: 'Rⁿ (inputs)', range: 'C(Aᵀ)', rangeDim: 'dim r = 2', nul: 'N(A)', nulDim: 'n − r = 2' },
    right: { cx: 5, title: 'Rᵐ (outputs)', range: 'C(A)', rangeDim: 'dim m = 2', nul: 'N(Aᵀ)', nulDim: '', full: true, nullDot: true },
  },
  {
    id: 'pinv',
    title: 'r < m and r < n',
    shape: 'example 4 by 5, r = 2',
    caption: <>pseudoinverse <InlineMath latex="A^{+}" /></>,
    left: { cx: -5, title: 'Rⁿ (inputs)', range: 'C(Aᵀ)', rangeDim: 'r = 2', nul: 'N(A)', nulDim: 'n − r = 3' },
    right: { cx: 5, title: 'Rᵐ (outputs)', range: 'C(A)', rangeDim: 'r = 2', nul: 'N(Aᵀ)', nulDim: 'm − r = 2' },
  },
]

function F181() {
  return (
    <Fig
      id="f18-1"
      number="18.1"
      title="The four cases of an inverse are the four ways the two nullspaces can be zero or not."
      note="Each panel shows Rⁿ on the left and Rᵐ on the right. A nullspace that has shrunk to a single dot is one that no longer blocks an inverse; the pieces that remain are exactly what a one-sided inverse cannot undo."
    >
      <PanelGrid cols={2}>
        {CASES.map((c) => (
          <Panel key={c.id} title={c.title} footer={<span>{c.caption} <span className="text-xs">({c.shape})</span></span>}>
            <WidthBox>
              {(w) => (
                <Plane
                  bare
                  equal={w >= 300}
                  aspect={0.95}
                  x={[-10, 10]}
                  y={[-4.6, 4.6]}
                  maxHeight={260}
                  label={`Case ${c.title}, ${c.shape}: left box Rⁿ and right box Rᵐ, each split into its range space and its nullspace; a nullspace that is only the zero vector is drawn as a dot.`}
                >
                  <SubspaceBox {...c.left} compact={w < 300} />
                  <SubspaceBox {...c.right} compact={w < 300} />
                  <Arrow from={[-0.7, 0]} to={[0.7, 0]} series="lib-ink" width={1.5} />
                </Plane>
              )}
            </WidthBox>
          </Panel>
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">row space C(Aᵀ) (left box)</LegendItem>
        <LegendItem series="lib-c2">column space C(A) (right box)</LegendItem>
        <LegendItem series="lib-c4">nullspaces N(A) and N(Aᵀ); a dot labelled "only 0" means the nullspace is zero</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f18-2 ───────────────────────── */

const a1: P3 = [1, 1, 1]
const a2: P3 = [0, 1, 3]

function F182() {
  const n = useMemo(() => f182Numbers(), [])


  const plane = useMemo(() => paramQuads((s, t) => [s * a1[0] + t * a2[0], s * a1[1] + t * a2[1], s * a1[2] + t * a2[2]], [-0.5, 2], [-0.3, 1.9], 10, 10), [])
  const p = n.p as P3
  const sa1: P3 = [(5 / 7) * a1[0], (5 / 7) * a1[1], (5 / 7) * a1[2]]
  const ta2: P3 = [(12 / 7) * a2[0], (12 / 7) * a2[1], (12 / 7) * a2[2]]
  const pn = Math.hypot(...p)
  const toO: P3 = [-p[0] / pn, -p[1] / pn, -p[2] / pn]
  const en = Math.hypot(...n.e)
  const eDir: P3 = [n.e[0] / en, n.e[1] / en, n.e[2] / en]
  const q = 0.3
  const corner: P3[] = [
    [p[0] + q * toO[0], p[1] + q * toO[1], p[2] + q * toO[2]],
    [p[0] + q * (toO[0] + eDir[0]), p[1] + q * (toO[1] + eDir[1]), p[2] + q * (toO[2] + eDir[2])],
    [p[0] + q * eDir[0], p[1] + q * eDir[1], p[2] + q * eDir[2]],
  ]
  const lines: Scene3DLine[] = [
    { pts: [[0, 0, 0], [7, 0, 0]], series: 'muted', width: 1, arrow: 'end' },
    { pts: [[0, 0, 0], [0, 7, 0]], series: 'muted', width: 1, arrow: 'end' },
    { pts: [[0, 0, 0], [0, 0, 7.5]], series: 'muted', width: 1, arrow: 'end' },
    { pts: [[0, 0, 0], a1], series: 'lib-c2', width: 2.5, arrow: 'end' },
    { pts: [[0, 0, 0], a2], series: 'lib-c2', width: 2.5, arrow: 'end' },
    { pts: [[0, 0, 0], sa1, p], series: 'lib-c1', width: 1.25, dashed: true },
    { pts: [[0, 0, 0], ta2, p], series: 'lib-c1', width: 1.25, dashed: true },
    { pts: [[0, 0, 0], F182_B as P3], series: 'lib-c3', width: 2.5, arrow: 'end' },
    { pts: [[0, 0, 0], p], series: 'lib-c1', width: 2.5, arrow: 'end' },
    { pts: [p, F182_B as P3], series: 'lib-c4', width: 2, dashed: true },
    { pts: corner, series: 'lib-ink', width: 1.25 },
  ]
  return (
    <Fig
      id="f18-2"
      number="18.2"
      title="The left inverse projects b onto the column space of A and then reads off the coordinates of the projection."
      note="The plane is the column space of A in R³. The vector b is not in it, so Ax = b has no solution; AL drops b perpendicularly onto the plane, and Lb gives the multiples (5/7, 12/7) of the two columns that make up p."
    >
      <Scene3D
        view={[40, 22]}
        bounds={[[-1, 7], [-1, 7], [-1, 8]]}
        quads={plane}
        quadSeries="lib-c2"
        quadOpacity={0.22}
        quadStroke="muted"
        lines={lines}
        dots={[
          { at: F182_B_IN as P3, series: 'lib-c2', r: 4 },
          { at: p, series: 'lib-c1', r: 5 },
        ]}
        labels={[
          { at: [7, 0, 0], text: 'x', anchor: 'start', offset: [6, 4] },
          { at: [0, 7, 0], text: 'y', anchor: 'start', offset: [6, 4] },
          { at: [0, 0, 7.5], text: 'z', anchor: 'middle', offset: [0, -6] },
          { at: a1, text: 'a₁', series: 'lib-c2', anchor: 'start', offset: [6, 14] },
          { at: a2, text: 'a₂', series: 'lib-c2', anchor: 'end', offset: [-6, 4] },
          { at: F182_B as P3, text: 'b', series: 'lib-c3', anchor: 'start', offset: [8, -4] },
          { at: p, text: 'p = A L b', series: 'lib-c1', anchor: 'start', offset: [10, 14] },
          { at: [(p[0] + F182_B[0]) / 2, (p[1] + F182_B[1]) / 2, (p[2] + F182_B[2]) / 2], text: "e, Aᵀe = 0", series: 'lib-c4', anchor: 'start', offset: [10, 0] },
          { at: F182_B_IN as P3, text: "b′ in C(A): L b′ = (1, 1)", series: 'lib-c2', anchor: 'end', offset: [-8, 4] },
        ]}
        maxHeight={420}
        aspectPad={30}
        label="Three-dimensional view of the plane C(A) spanned by the columns a1 = (1, 1, 1) and a2 = (0, 1, 3). The vector b = (1, 2, 6) sticks out of the plane; its projection p = (5/7, 17/7, 41/7) lies in the plane, reached as 5/7 of a1 plus 12/7 of a2; the dashed error e = (2/7, −3/7, 1/7) from p to b meets the plane at a right angle. The point b′ = (1, 2, 4) = A(1, 1) lies in the plane."
      />
      <LegendList>
        <LegendItem series="lib-c2">plane C(A), columns a₁ = (1, 1, 1), a₂ = (0, 1, 3); the hollow-style dot is b′ = (1, 2, 4) in C(A)</LegendItem>
        <LegendItem series="lib-c3">b = (1, 2, 6)</LegendItem>
        <LegendItem series="lib-c1">p = A x̂ = (5/7) a₁ + (12/7) a₂ = (0.714, 2.429, 5.857), with x̂ = L b = (0.714, 1.714); dashed parallelogram sides</LegendItem>
        <LegendItem series="lib-c4">e = b − p = (0.286, −0.429, 0.143), perpendicular to the plane</LegendItem>
      </LegendList>
      <Lines mono>
        <p>Aᵀe = {pair(n.Atw, 3)}</p>
        <p>|b|² = {fmt(n.b2, 0)} = |p|² + |e|² = {fmt(n.p2, 4)} + {fmt(n.e2, 4)} (|p|² = 1995/49, |e|² = 2/7)</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f18-3 ───────────────────────── */

function F183() {
  return (
    <Fig
      id="f18-3"
      number="18.3"
      title="A is a perfect one-to-one map from the row space onto the column space, and A+ is its inverse; both nullspaces are sent to zero."
      note="The left box is Rⁿ and the right box is Rᵐ. The top arrow is A and the bottom arrow is A⁺; between the two r-dimensional spaces they are inverse to each other. Everything that does not lie in those two spaces (the nullspaces) is mapped to zero."
    >
      <WidthBox>
        {(w) => {
          const tiny = w < 300 // very narrow: names only, taller plane
          return (
      <Plane
        bare
        equal={!tiny}
        aspect={1.5}
        x={[-10, 10]}
        y={[-5.4, 5.4]}
        maxHeight={420}
        label="Schematic. Left box Rⁿ: horizontal row-space band C(Aᵀ) of dimension r with the vector x_r, vertical nullspace band N(A) of dimension n − r with x_n, and x = x_r + x_n as the diagonal of their rectangle. Right box Rᵐ: column-space band C(A) with p = A x_r, left-nullspace band N(Aᵀ) with e, and b = p + e. The top curved arrow A takes x_r to p; A x_n = 0; the bottom curved arrow A⁺ takes p back to x_r; A⁺ e = 0."
      >
        <Poly pts={[[-9, -1], [-1, -1], [-1, 1], [-9, 1]]} series="lib-c1" opacity={0.18} width={0} />
        <Poly pts={[[-6, -4.4], [-4, -4.4], [-4, 4.4], [-6, 4.4]]} series="lib-c4" opacity={0.18} width={0} />
        <Poly pts={[[1, -1], [9, -1], [9, 1], [1, 1]]} series="lib-c2" opacity={0.18} width={0} />
        <Poly pts={[[4, -4.4], [6, -4.4], [6, 4.4], [4, 4.4]]} series="lib-c4" opacity={0.18} width={0} />
        <PlaneText at={[-5, 4.4]} anchor="middle" offset={[0, -6]} className="fill-ink text-[12px] font-semibold">Rⁿ</PlaneText>
        <PlaneText at={[5, 4.4]} anchor="middle" offset={[0, -6]} className="fill-ink text-[12px] font-semibold">Rᵐ</PlaneText>
        <PlaneText at={[-8.9, -1]} anchor="start" offset={[0, 13]} className={SMALL}>{tiny ? 'C(Aᵀ)' : 'C(Aᵀ), dim r'}</PlaneText>
        <PlaneText at={[-4, -4.4]} anchor="start" offset={[4, -4]} className={SMALL}>{tiny ? 'N(A)' : 'N(A), n − r'}</PlaneText>
        <PlaneText at={[1.1, -1]} anchor="start" offset={[0, 13]} className={SMALL}>{tiny ? 'C(A)' : 'C(A), dim r'}</PlaneText>
        <PlaneText at={[6, -4.4]} anchor="start" offset={[4, -4]} className={SMALL}>{tiny ? 'N(Aᵀ)' : 'N(Aᵀ), m − r'}</PlaneText>
        <Segment a={[-5, 0]} b={[-2.4, -2.6]} className="stroke-ink-muted" width={1.5} dashed />
        <Segment a={[-2.4, 0]} b={[-2.4, -2.6]} className="stroke-ink-muted" width={1} dashed />
        <Segment a={[-5, -2.6]} b={[-2.4, -2.6]} className="stroke-ink-muted" width={1} dashed />
        <Segment a={[5, 2.6]} b={[7.8, 2.6]} className="stroke-ink-muted" width={1} dashed />
        <Segment a={[7.8, 0]} b={[7.8, 2.6]} className="stroke-ink-muted" width={1} dashed />
        <Arrow from={[-5, 0]} to={[-2.4, -2.6]} series="lib-c3" width={2.25} label="x" labelOffset={[6, 14]} />
        <Arrow from={[-5, 0]} to={[-2.4, 0]} series="lib-c1" label="x_r" labelOffset={[-10, -8]} />
        <Arrow from={[-5, 0]} to={[-5, -2.6]} series="lib-c4" label="x_n" labelOffset={[-28, 4]} />
        <Arrow from={[5, 0]} to={[7.8, 2.6]} series="lib-c3" width={2.25} label="b" labelOffset={[6, -4]} />
        <Arrow from={[5, 0]} to={[7.8, 0]} series="lib-c1" label="p" labelOffset={[2, 18]} />
        <Arrow from={[5, 0]} to={[5, 2.6]} series="lib-c4" label="e" labelOffset={[-14, 0]} />
        <Dot at={[-5, 0]} r={3} className="fill-ink" />
        <Dot at={[5, 0]} r={3} className="fill-ink" />
        <CurveArrow from={[-2.4, 0.15]} to={[7.8, 0.15]} bend={3.5} label={tiny ? 'A' : 'A  (p = A x_r = A x)'} labelOffset={[0, -6]} />
        <CurveArrow from={[7.8, -0.15]} to={[-2.4, -0.15]} bend={1.2} label="A⁺" labelOffset={[0, 14]} />
        <CurveArrow from={[-5, -2.6]} to={[5, -0.2]} bend={-1.1} series="lib-c4" label={tiny ? undefined : 'A x_n = 0'} labelOffset={[0, 16]} />
        <CurveArrow from={[5, 2.6]} to={[-5, 0.2]} bend={-1.8} series="lib-c4" label={tiny ? undefined : 'A⁺ e = 0'} labelOffset={[0, -6]} />
      </Plane>
          )
        }}
      </WidthBox>
      <LegendList>
        <LegendItem series="lib-c1">x_r (row space) and p (column space): A and A⁺ undo each other here</LegendItem>
        <LegendItem series="lib-c3">x = x_r + x_n and b = p + e</LegendItem>
        <LegendItem series="lib-c4">x_n in N(A) and e in N(Aᵀ): both are sent to zero</LegendItem>
      </LegendList>
      <p className="mt-2 text-sm text-ink-muted">Dimension check for m = 4, n = 5, r = 2: left box 2 + 3 = 5, right box 2 + 2 = 4.</p>
      <div className="mt-3 grid gap-2 @container sm:grid-cols-2">
        <p className="rounded-sm border border-line-strong px-3 py-2 text-center text-ink"><InlineMath latex="A^{+}A = \text{projection onto } C(A^{\mathsf T})" /></p>
        <p className="rounded-sm border border-line-strong px-3 py-2 text-center text-ink"><InlineMath latex="AA^{+} = \text{projection onto } C(A)" /></p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i18-1 ───────────────────────── */

function I181() {
  const [A, setA] = useState<number[][]>(PINV_DEFAULT.A.map((r) => r.slice()))
  const [x, setX] = useState<Vec2>([...PINV_DEFAULT.x] as Vec2)
  const [showRound, setShowRound] = useState(PINV_DEFAULT.showRound)
  const d = useMemo(() => decompose(A, x), [A, x])
  const { p } = d
  const clampX = (v: number) => Math.min(5, Math.max(-5, v))
  const reset = () => {
    setA(PINV_DEFAULT.A.map((r) => r.slice()))
    setX([...PINV_DEFAULT.x] as Vec2)
    setShowRound(false)
  }
  const MSG = 'enter a number between −4 and 4'
  const status = pinvStatus(p)
  const dirLine = (dir: Vec2 | null, series: 'lib-c1' | 'lib-c4' | 'lib-c2', label: string, dashed?: boolean) => (dir ? <SeriesLine p={[0, 0]} d={dir} series={series} width={1.75} dashed={dashed} label={label} labelAt={0.9} labelOffset={[6, -6]} /> : null)
  return (
    <Fig
      id="i18-1"
      number="18.4"
      kind="Interactive"
      title="See what A+ recovers: the row space part of x and nothing else."
      note="The left plane is the input space and the right plane is the output space. Dragging x along the nullspace line changes x_n but not Ax; A⁺Ax always equals the row space part x_r, so only the row space part of x can be recovered."
    >
      <ButtonRow label="Presets">
        {PINV_PRESETS.map((pr) => (
          <ActionButton key={pr.id} onClick={() => setA(pr.A.map((r) => r.slice()))}>
            {pr.label}
          </ActionButton>
        ))}
      </ButtonRow>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <MatrixInput label="A" value={A} onChange={setA} min={-4} max={4} message={MSG} invalidMessage={MSG} />
      </div>
      <div className="mt-4 grid gap-x-10 gap-y-4 @container sm:grid-cols-2">
        <StrictSliderField name="x₁" message="x₁ must be between −5 and 5" label="x₁" value={x[0]} min={-5} max={5} step={0.25} onChange={(v) => setX([v, x[1]])} format={(v) => fmt(v, 2)} />
        <StrictSliderField name="x₂" message="x₂ must be between −5 and 5" label="x₂" value={x[1]} min={-5} max={5} step={0.25} onChange={(v) => setX([x[0], v])} format={(v) => fmt(v, 2)} />
      </div>
      <div className="mt-4">
        <PanelGrid cols={2}>
          <Panel title="input plane Rⁿ (drag x)">
            <Plane x={[-6, 6]} y={[-6, 6]} tickStep={1} maxHeight={360} label={`Input plane: x = ${pair(x, 2)} splits into the row-space part x_r = ${pair(d.xr)} and the nullspace part x_n = ${pair(d.xn)}.`}>
              {dirLine(p.rowDir, 'lib-c1', 'row space')}
              {dirLine(p.nullDir, 'lib-c4', 'nullspace', true)}
              <Segment a={[0, 0]} b={d.xr} className="stroke-[var(--lib-c1)]" width={2.5} />
              <Segment a={d.xr} b={x} className="stroke-[var(--lib-c4)]" width={2} dashed />
              <Arrow to={d.xr} series="lib-c1" label="x_r" labelOffset={[6, 14]} />
              {showRound ? <Dot at={d.AplusAx} className="fill-[var(--lib-c2)]" r={8} label="A⁺Ax" labelOffset={[10, 18]} /> : null}
              <DragPoint at={x} onChange={(v) => setX([clampX(v[0]), clampX(v[1])])} label="Input vector x" series="lib-c3" snap={0.25} step={0.25} shiftFactor={4} />
            </Plane>
          </Panel>
          <Panel title="output plane Rᵐ">
            <Plane x={[-6, 6]} y={[-6, 6]} tickStep={1} maxHeight={360} label={`Output plane: Ax = ${pair(d.Ax)}${p.rank === 0 ? '; the zero matrix sends every vector to the origin' : ''}.`}>
              {dirLine(p.colDir, 'lib-c2', 'column space')}
              {dirLine(p.leftNullDir, 'lib-c4', 'left nullspace', true)}
              <Arrow to={d.Ax} series="lib-c3" label="Ax" labelOffset={[6, -8]} />
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <LegendList>
        <LegendItem series="lib-c3">x (draggable point) and its image Ax</LegendItem>
        <LegendItem series="lib-c1">row space and x_r = V₁V₁ᵀx; column space in c2</LegendItem>
        <LegendItem series="lib-c4">nullspace and the dashed x_n = x − x_r; left nullspace in the output plane</LegendItem>
      </LegendList>
      <ButtonRow label="Display">
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Show A⁺Ax
          <Toggle label="Show A+ A x" options={onOff} value={showRound ? 'on' : 'off'} onChange={(v) => setShowRound(v === 'on')} />
        </span>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <MatrixView m={p.Aplus} digits={4} label="A⁺" />
      </div>
      <Lines mono>
        <p>rank r = {p.rank}</p>
        <p>σ1 = {fmt(p.sigma[0], 4)}, σ2 = {fmt(p.sigma[1], 4)}</p>
        <p>x_r = {pair(d.xr)}, x_n = {pair(d.xn)}</p>
        <p>Ax = {pair(d.Ax)}</p>
        <p>A⁺Ax = {pair(d.AplusAx)}</p>
        <p>|x_r|² + |x_n|² = {fmt(d.normCheck[0], 3)} = |x|² = {fmt(d.normCheck[1], 3)}</p>
        {status.map((s) => (
          <p key={s} className="font-sans font-semibold">{s}</p>
        ))}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f18-4 ───────────────────────── */

function F184() {
  const xp: Vec2 = DATA184.xPlus
  const [p05, p025] = DATA184.points
  return (
    <Fig
      id="f18-4"
      number="18.5"
      title="Among all least-squares solutions, the pseudoinverse picks the one closest to the origin."
      note="Every point of the slanted line fits the data equally well, because Ax is the same vector for all of them. The point where the row space line crosses the slanted line is the shortest of them, and it is the one the pseudoinverse returns."
    >
      <Plane
        x={[-1, 1]}
        y={[-0.5, 1]}
        tickStep={0.25}
        maxHeight={420}
        axisLabels={['x₁', 'x₂']}
        label="Plane (x1, x2) with the slanted line x1 + 2 x2 = 1/2 of all least-squares solutions, the row-space line through the origin with direction (1, 2), the dashed nullspace line with direction (−2, 1) parallel to the slanted line, and the point x+ = (0.1, 0.2) where the row-space line meets the slanted line at a right angle. A dotted circle about the origin through x+ is tangent to the slanted line."
      >
        <SeriesLine p={[0.5, 0]} d={[-2, 1]} series="lib-c3" width={2.5} label="x₁ + 2x₂ = 1/2" labelAt={0.2} labelOffset={[8, -8]} />
        <SeriesLine p={[0, 0]} d={[1, 2]} series="lib-c1" width={2} label="row space" labelAt={0.9} labelOffset={[8, 4]} />
        <SeriesLine p={[0, 0]} d={[-2, 1]} series="lib-c4" width={1.75} dashed label="nullspace" labelAt={0.1} labelOffset={[-6, 18]} labelAnchor="end" />
        <ParamPlot p={(t) => [DATA184.radius * Math.cos(t), DATA184.radius * Math.sin(t)]} t={[0, 2 * Math.PI]} muted dashed width={1.25} />
        <RightAngle at={xp} a={[-1, 0.5]} b={[-1, -2]} size={0.05} />
        <Dot at={p05.at} className="fill-[var(--lib-c3)]" r={4.5} label="A" labelOffset={[7, -8]} />
        <Dot at={p025.at} className="fill-[var(--lib-c3)]" r={4.5} label="B" labelOffset={[-16, -6]} />
        <Dot at={xp} className="fill-[var(--lib-c1)]" r={7} label="x⁺" labelOffset={[10, -8]} />
      </Plane>
      <LegendList>
        <LegendItem series="lib-c3">A = (0.5, 0): squared length {fmt(p05.sq, 4)}; B = (0, 0.25): squared length {fmt(p025.sq, 4)}</LegendItem>
        <LegendItem series="lib-c1">x⁺ = (1/10, 1/5) = (0.1, 0.2): squared length {fmt(DATA184.points[2].sq, 4)}, the smallest on the line; radius √0.05 = {fmt(DATA184.radius, 4)}</LegendItem>
        <LegendItem series="lib-c4">nullspace line (dashed), parallel to the slanted line</LegendItem>
      </LegendList>
    </Fig>
  )
}

export function Ch18Visual({ id }: { id: string }) {
  switch (id) {
    case 'f18-1':
      return <F181 />
    case 'f18-2':
      return <F182 />
    case 'f18-3':
      return <F183 />
    case 'i18-1':
      return <I181 />
    case 'f18-4':
      return <F184 />
    default:
      return null
  }
}

