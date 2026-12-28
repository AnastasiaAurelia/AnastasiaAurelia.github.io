import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import {
  ActionButton,
  Arrow,
  ButtonRow,
  DragPoint,
  Dot,
  FnPlot,
  LegendItem,
  MatrixInput,
  ParamPlot,
  Plane,
  PlaneText,
  Poly,
  RightAngle,
  Segment,
  SeriesLine,
  StrictSliderField,
  fmt,
  usePlane,
  type Vec2,
} from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import {
  coordinates91,
  F91,
  FOURIER_TERMS,
  GS2_CAPTIONS,
  GS2_DEFAULT,
  GS2_LIMIT,
  GS3_DEFAULT,
  GS3_LIMIT,
  GS3_PRESETS,
  GS3_STEPS,
  gramSchmidt2,
  gramSchmidt3,
  gs2Message,
  gs3Message,
  isExactInteger,
  partialSum,
  Q_REF,
  Q_ROT,
  ROT_ANGLE_DEG,
  signedArea,
  squareWave,
  squaredError,
  TILE,
  transformTile,
  type Cols3,
  type Vec3,
} from './math-ch09'

const pair = (v: number[], d = 3): string => `(${v.map((x) => fmt(x, d)).join(', ')})`

/* ───────────────────────── f9-1 ───────────────────────── */

function Fig91() {
  const r = useMemo(() => coordinates91(), [])
  const { q1, q2, v } = F91
  return (
    <Fig
      id="f9-1"
      number="9.1"
      title="Coordinates in an orthonormal basis are dot products: v = (2, 4) = (22/5) q1 + (4/5) q2."
      note="The basis vectors q₁ and q₂ are perpendicular unit vectors. The coefficients of v are the dot products q₁ᵀv = 22/5 and q₂ᵀv = 4/5, the lengths of its shadows on the two axes; no equations need to be solved."
    >
      <Plane x={[-1.5, 4.5]} y={[-0.8, 4.8]} tickStep={1} maxHeight={480} label="Plane with the perpendicular unit vectors q1 = (0.6, 0.8) and q2 = (−0.8, 0.6) and the vector v = (2, 4). The components 4.4 q1 = (2.64, 3.52) and 0.8 q2 = (−0.64, 0.48) are the sides of a rectangle whose diagonal is v">
        <SeriesLine p={[0, 0]} d={q1} series="lib-c2" dashed opacity={0.4} width={1.5} />
        <SeriesLine p={[0, 0]} d={q2} series="lib-c2" dashed opacity={0.4} width={1.5} />
        <Segment a={r.p1} b={v} dashed className="stroke-ink-muted" width={1.25} />
        <Segment a={r.p2} b={v} dashed className="stroke-ink-muted" width={1.25} />
        <Arrow to={r.p1} series="lib-c3" width={2.5} />
        <Arrow to={r.p2} series="lib-c3" width={2.5} />
        <Arrow to={v} series="lib-c1" width={2.5} label="v = (2, 4)" labelOffset={[8, -6]} />
        <Arrow to={q1} series="lib-c2" width={3} label="q₁" labelOffset={[8, 14]} />
        <Arrow to={q2} series="lib-c2" width={3} label="q₂" labelOffset={[-22, 14]} />
        <RightAngle at={r.p1} a={[-q1[0], -q1[1]]} b={q2} size={0.2} />
        <RightAngle at={r.p2} a={[-q2[0], -q2[1]]} b={q1} size={0.2} />
        <PlaneText at={r.p1} series="lib-c3" anchor="start" offset={[12, 24]}>q₁ᵀv = 22/5</PlaneText>
        <PlaneText at={r.p2} series="lib-c3" anchor="end" offset={[-10, 4]}>q₂ᵀv = 4/5</PlaneText>
      </Plane>
      <Lines>
        <p className="font-mono">c₁² + c₂² = {fmt(r.c1 ** 2)} + {fmt(r.c2 ** 2)} = {fmt(r.normSq, 0)} = ‖v‖²</p>
        <LegendList>
          <LegendItem series="lib-c2">q₁ = (3/5, 4/5) and q₂ = (−4/5, 3/5), with their axis lines (dashed)</LegendItem>
          <LegendItem series="lib-c3">components (22/5) q₁ = (2.64, 3.52) and (4/5) q₂ = (−0.64, 0.48)</LegendItem>
          <LegendItem series="lib-c1">v = (2, 4), the diagonal of the dashed rectangle</LegendItem>
        </LegendList>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f9-2 ───────────────────────── */

function TilePanel({ kind }: { kind: 'tile' | 'rot' | 'ref' }) {
  const m = kind === 'rot' ? Q_ROT : Q_REF
  const img = kind === 'tile' ? null : transformTile(m)
  const corner: Vec2 | null = img ? img[1] : null
  const label =
    kind === 'tile'
      ? 'The L-shaped tile with corners (0, 0), (1, 0), (1, 0.4), (0.4, 0.4), (0.4, 1.2), (0, 1.2)'
      : kind === 'rot'
        ? 'The tile and its image under the rotation through about 53 degrees, drawn with the same size and orientation'
        : 'The tile and its image under the reflection across the line through (2, 1): same size, mirror-image orientation'
  return (
    <Plane x={[-1.4, 1.6]} y={[-1.0, 1.6]} tickStep={1} maxHeight={300} label={label}>
      <Poly pts={TILE} series="lib-c1" opacity={kind === 'tile' ? 0.3 : 0.12} width={1.25} />
      {img ? <Poly pts={img} series="lib-c2" opacity={0.35} width={1.5} /> : null}
      {kind === 'ref' ? <SeriesLine p={[0, 0]} d={[2, 1]} series="lib-c4" dashed width={1.75} /> : null}
      {kind === 'rot' ? <ParamPlot p={(t) => [0.4 * Math.cos(t), 0.4 * Math.sin(t)]} t={[0, (ROT_ANGLE_DEG * Math.PI) / 180]} series="lib-ink" width={1.5} /> : null}
      {kind === 'rot' ? <PlaneText at={[0.5 * Math.cos(0.46), 0.5 * Math.sin(0.46)]} offset={[8, 4]}>θ</PlaneText> : null}
      <Dot at={[1, 0]} className="fill-[var(--lib-c1)]" r={4} />
      {corner ? <Dot at={corner} className="fill-[var(--lib-c2)]" r={4} /> : null}
    </Plane>
  )
}

function F92() {
  const areas = [signedArea(TILE), signedArea(transformTile(Q_ROT)), signedArea(transformTile(Q_REF))]
  return (
    <Fig
      id="f9-2"
      number="9.2"
      title="The two kinds of 2 by 2 orthogonal matrices acting on an L-shaped tile: a rotation and a reflection."
      note="Left: the tile. Middle: the rotation [[3/5, −4/5], [4/5, 3/5]] turns it through about 53°. Right: the reflection [[3/5, 4/5], [4/5, −3/5]] mirrors it across the line through (2, 1). Lengths and angles are unchanged in both; only the reflection reverses the tile’s orientation."
    >
      <PanelGrid cols={3}>
        <Panel title="the tile" footer={<p className="font-mono">signed area {fmt(areas[0])}</p>}>
          <TilePanel kind="tile" />
        </Panel>
        <Panel
          title="rotation"
          footer={
            <>
              <p className="font-mono">Q = [[0.6, −0.8], [0.8, 0.6]]</p>
              <p>θ ≈ {fmt(ROT_ANGLE_DEG)}° (cos θ = 3/5, sin θ = 4/5); signed area {fmt(areas[1])}</p>
            </>
          }
        >
          <TilePanel kind="rot" />
        </Panel>
        <Panel
          title="reflection"
          footer={
            <>
              <p className="font-mono">Q = [[0.6, 0.8], [0.8, −0.6]]</p>
              <p>mirror line, direction (2, 1), angle θ/2 ≈ 26.57°; signed area {fmt(areas[2])} (orientation reversed)</p>
            </>
          }
        >
          <TilePanel kind="ref" />
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">the original tile (faint in the other panels) and its corner (1, 0)</LegendItem>
        <LegendItem series="lib-c2">the image tile and where the corner went</LegendItem>
        <LegendItem series="lib-c4">mirror line (dashed)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i9-1 ───────────────────────── */

function I91() {
  const [a, setA] = useState<Vec2>(GS2_DEFAULT.a)
  const [b, setB] = useState<Vec2>(GS2_DEFAULT.b)
  const [step, setStep] = useState(0)
  const r = useMemo(() => gramSchmidt2(a, b), [a, b])
  const stopped = r.status === 'a-zero'
  const eff = stopped ? 0 : step
  const msg = gs2Message(r.status)
  const ok = r.status === 'ok'
  const reset = () => {
    setA(GS2_DEFAULT.a)
    setB(GS2_DEFAULT.b)
    setStep(0)
  }
  const MSG = 'coordinates must lie between −4 and 5'
  const field = (label: string, v: number, on: (x: number) => void) => (
    <StrictSliderField name="coordinates" message={MSG} label={label} value={v} min={GS2_LIMIT.min} max={GS2_LIMIT.max} step={0.1} onChange={on} format={(x) => fmt(x, 1)} />
  )
  const dim = (from: number) => (eff >= from ? '' : 'opacity-50')
  return (
    <Fig
      id="i9-1"
      number="9.3"
      kind="Interactive"
      title="Gram–Schmidt step by step in the plane: normalise a, project b onto q1, subtract, normalise."
      note="Each press of “Next step” performs one move of Gram–Schmidt. The vector B is the part of b perpendicular to a (the error of projecting b onto a); dividing a and B by their lengths gives the orthonormal pair q₁, q₂. The numbers ‖a‖, q₁ᵀb and ‖B‖ are the entries of R."
    >
      <p className="mb-2 text-sm font-semibold text-ink" aria-live="polite">{GS2_CAPTIONS[eff]}</p>
      <Plane x={[-4, 5]} y={[-4, 5]} tickStep={1} maxHeight={480} label={stopped ? 'Plane with the vectors a (nearly zero) and b' : `Plane with a = ${pair(a, 2)}, b = ${pair(b, 2)} and the Gram–Schmidt construction up to step ${eff}`}>
        {eff >= 1 && !stopped ? <UnitCircle /> : null}
        {!stopped ? <SeriesLine p={[0, 0]} d={a} series="lib-c2" dashed opacity={0.4} width={1.75} /> : null}
        <Arrow to={a} series="lib-c1" width={2} label="a" labelOffset={[8, -8]} />
        <Arrow to={b} series="lib-c1" width={2} label="b" labelOffset={[8, -8]} />
        {eff >= 1 && !stopped ? <Arrow to={r.q1} series="lib-c2" width={3.5} label="q₁" labelOffset={[8, 16]} /> : null}
        {eff >= 2 && !stopped ? <Arrow to={r.proj} series="lib-c3" width={2.5} label="(q₁ᵀb) q₁" labelOffset={[6, 18]} /> : null}
        {eff >= 3 && !stopped ? <Segment a={r.proj} b={b} className="stroke-[var(--lib-c4)]" width={2.5} /> : null}
        {eff >= 3 && ok ? <RightAngle at={r.proj} a={[-r.q1[0], -r.q1[1]]} b={r.B} size={0.2} /> : null}
        {eff >= 3 && !stopped ? <Arrow to={r.B} series="lib-c4" width={2.5} label="B" labelOffset={[-18, 6]} /> : null}
        {eff >= 4 && ok ? <Arrow to={r.q2} series="lib-c2" width={3.5} label="q₂" labelOffset={[-22, 6]} /> : null}
        <DragPoint at={b} onChange={setB} label="Tip of b" series="lib-c1" snap={0.1} step={0.1} shiftFactor={10} />
        <DragPoint at={a} onChange={setA} label="Tip of a" series="lib-c1" snap={0.1} step={0.1} shiftFactor={10} />
      </Plane>
      <ButtonRow label="Steps">
        <ActionButton disabled={step <= 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>Previous step</ActionButton>
        <ActionButton disabled={stopped || step >= 4} onClick={() => setStep((s) => Math.min(4, s + 1))}>Next step</ActionButton>
        <ActionButton disabled={stopped} onClick={() => setStep(4)}>Show all steps</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <ControlGrid max={2}>
          {field('a1', a[0], (x) => setA([x, a[1]]))}
          {field('a2', a[1], (x) => setA([a[0], x]))}
          {field('b1', b[0], (x) => setB([x, b[1]]))}
          {field('b2', b[1], (x) => setB([b[0], x]))}
        </ControlGrid>
      </div>
      <Lines mono>
        {msg ? <p className={stopped ? 'font-sans font-semibold text-accent' : 'font-sans font-semibold'}>{msg}</p> : null}
        <p className={dim(1)}>‖a‖ = r₁₁ = {fmt(r.r11, 3)}, q₁ = {stopped ? '—' : pair(r.q1)}</p>
        <p className={dim(2)}>q₁ᵀb = r₁₂ = {fmt(r.r12, 3)}, projection = {stopped ? '—' : pair(r.proj)}</p>
        <p className={dim(3)}>B = b − (q₁ᵀb) q₁ = {stopped ? '—' : pair(r.B)}, aᵀB = {fmt(r.aTB, 3)}</p>
        <p className={dim(4)}>‖B‖ = r₂₂ = {ok ? fmt(r.r22, 3) : '—'}, q₂ = {ok ? pair(r.q2) : '—'}, q₁ᵀq₂ = {ok ? fmt(r.q1Tq2, 3) : '—'}</p>
        <p className={`break-words ${dim(4)}`}>R = [[{fmt(r.R[0][0], 3)}, {fmt(r.R[0][1], 3)}], [{stopped ? '—' : '0.000'}, {fmt(r.R[1][1], 3)}]]</p>
        <p className={`break-words ${dim(4)}`}>QR = {ok ? `[[${fmt(r.QR[0][0], 3)}, ${fmt(r.QR[0][1], 3)}], [${fmt(r.QR[1][0], 3)}, ${fmt(r.QR[1][1], 3)}]] = [a b]` : '—'}</p>
        <p className="font-sans text-xs text-ink-muted">Dimmed lines belong to steps not reached yet; drag a and b at any step and everything shown is recomputed.</p>
      </Lines>
    </Fig>
  )
}

/** Thin unit circle (q₁ and q₂ end on it). */
function UnitCircle() {
  const { sx, sy, unit } = usePlane()
  return <circle cx={sx(0)} cy={sy(0)} r={unit} className="fill-none stroke-ink-muted" strokeWidth={1} />
}

/* ───────────────────────── i9-2 ───────────────────────── */

const toRows = (cols: Cols3): number[][] => [0, 1, 2].map((i) => [cols[0][i], cols[1][i], cols[2][i]])
const toCols = (rows: number[][]): Cols3 => [0, 1, 2].map((j) => rows.map((r) => r[j])) as Cols3

/** Number with an optional "exact" tag when it is an integer within 1e-9. */
function Num({ v, hi }: { v: number; hi?: boolean }) {
  return (
    <span className={hi ? 'font-semibold' : undefined} style={hi ? { color: 'var(--lib-c3)' } : undefined}>
      {fmt(v, 4)}
      {isExactInteger(v) ? <sup className="ml-0.5 text-[10px] font-normal text-ink-muted">exact</sup> : null}
    </span>
  )
}

function Vec({ v, hi }: { v: Vec3; hi?: boolean }) {
  return (
    <span className={hi ? 'font-semibold' : undefined} style={hi ? { color: 'var(--lib-c3)' } : undefined}>
      ({v.map((x) => fmt(x, 4)).join(', ')})
    </span>
  )
}

function NumGrid({ rows, label }: { rows: number[][]; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-grid gap-x-3 gap-y-1 font-mono text-sm tabular-nums" style={{ gridTemplateColumns: `repeat(${rows[0]?.length ?? 1}, auto)` }}>
      {rows.flat().map((v, k) => (
        <span key={k} className="text-right">
          {Number.isFinite(v) ? <Num v={v} /> : '—'}
        </span>
      ))}
    </div>
  )
}

function I92() {
  const [cols, setCols] = useState<Cols3>(GS3_DEFAULT)
  const [step, setStep] = useState(0)
  const r = useMemo(() => gramSchmidt3(cols), [cols])
  const msg = gs3Message(r)
  const [, b, c] = cols
  const q = r.q
  const reset = () => {
    setCols(GS3_DEFAULT)
    setStep(0)
  }
  const load = (cs: Cols3) => {
    setCols(cs.map((v) => v.slice()) as Cols3)
    setStep(0)
  }
  const final = step >= 4
  const scale = (s: number, v: Vec3): Vec3 => v.map((x) => s * x)
  const rank = r.rank
  const Qrows: number[][] = [0, 1, 2].map((k) => [0, 1, 2].map((j) => (q[j] ? q[j]![k] : NaN)))
  const Rrows: number[][] = r.R.slice(0, Math.max(rank, 1))
  const dev = (v: number | null) => (v === null ? '—' : fmt(v, 4))
  return (
    <Fig
      id="i9-2"
      number="9.4"
      kind="Interactive"
      title="Gram–Schmidt with three vectors: type a, b, c and step through the subtractions; see Q, R and the checks QᵀQ = I and QR = A."
      note="Gram–Schmidt removes from each new column its components along the q’s already built, then normalises. The numbers removed and the lengths are the entries of the upper triangular R, and QR rebuilds A. With the “dependent” preset the third remainder is zero, which reveals that the columns have rank 2."
    >
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <MatrixInput label="A = [a b c]" value={toRows(cols)} onChange={(m) => setCols(toCols(m))} min={GS3_LIMIT.min} max={GS3_LIMIT.max} message="entries must lie between −20 and 20" />
      </div>
      <p className="text-xs text-ink-muted">The columns of A are a (first column), b (second) and c (third).</p>
      <ButtonRow label="Steps">
        <ActionButton disabled={step <= 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>Previous step</ActionButton>
        <ActionButton disabled={step >= 4} onClick={() => setStep((s) => Math.min(4, s + 1))}>
          {step >= 3 ? 'Final' : 'Next step'}
        </ActionButton>
        <ActionButton onClick={() => setStep(4)}>Show all</ActionButton>
      </ButtonRow>
      <ButtonRow label="Presets">
        {GS3_PRESETS.map((p) => (
          <ActionButton key={p.id} onClick={() => load(p.cols)}>{p.label}</ActionButton>
        ))}
        <ResetButton onClick={reset} />
      </ButtonRow>
      <p className="mt-4 text-sm font-semibold text-ink" aria-live="polite">{GS3_STEPS[Math.min(step, 4)]}</p>
      <div aria-live="polite" className="mt-2 space-y-3 text-sm leading-relaxed text-ink">
        {msg && step >= (r.status === 'a-zero' ? 1 : r.status === 'b-dependent' ? 2 : 3) ? <p className="font-semibold text-accent">{msg}</p> : null}
        {r.status === 'b-dependent' && r.cIndependentOfA && step >= 2 ? <p className="text-xs text-ink-muted">Here c is not a multiple of a, so the full rank is 2 — put another column second to continue.</p> : null}
        {step >= 1 ? (
          <div className="font-mono break-words">
            <p className="font-sans text-xs text-ink-muted">Step 1</p>
            <p>r₁₁ = ‖a‖ = {Number.isFinite(r.r11) ? <Num v={r.r11} /> : '—'}</p>
            <p>q₁ = a / r₁₁ = {q[0] ? <Vec v={q[0]} /> : '—'}</p>
          </div>
        ) : null}
        {step >= 2 && q[0] ? (
          <div className="font-mono break-words">
            <p className="font-sans text-xs text-ink-muted">Step 2</p>
            <p>r₁₂ = q₁ᵀb = <Num v={r.r12} /></p>
            <p>
              B = b − r₁₂ q₁ = <Vec v={b} /> − <Vec v={scale(r.r12, q[0]!)} hi={step === 2} /> = {r.B ? <Vec v={r.B} /> : '—'}
            </p>
            <p>r₂₂ = ‖B‖ = {Number.isFinite(r.r22) ? <Num v={r.r22} /> : '—'}</p>
            <p>q₂ = B / r₂₂ = {q[1] ? <Vec v={q[1]!} /> : '—'}</p>
          </div>
        ) : null}
        {step >= 3 && q[0] && q[1] ? (
          <div className="font-mono break-words">
            <p className="font-sans text-xs text-ink-muted">Step 3</p>
            <p>r₁₃ = q₁ᵀc = <Num v={r.r13} />, r₂₃ = q₂ᵀc = <Num v={r.r23} /></p>
            <p>
              C = c − r₁₃ q₁ − r₂₃ q₂ = <Vec v={c} /> − <Vec v={scale(r.r13, q[0]!)} hi={step === 3} /> − <Vec v={scale(r.r23, q[1]!)} hi={step === 3} /> = {r.C ? <Vec v={r.C} /> : '—'}
            </p>
            <p>r₃₃ = ‖C‖ = {Number.isFinite(r.r33) ? <Num v={r.r33} /> : '—'}</p>
            <p>q₃ = C / r₃₃ = {q[2] ? <Vec v={q[2]!} /> : '—'}</p>
          </div>
        ) : null}
        {final && rank > 0 ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-start gap-x-8 gap-y-3">
              <div>
                <p className="label-mono mb-1 text-ink-muted">Q ({rank === 3 ? '3 × 3' : `3 × ${rank}`})</p>
                <NumGrid rows={Qrows.map((row) => row.slice(0, rank))} label="Q" />
              </div>
              <div>
                <p className="label-mono mb-1 text-ink-muted">R ({rank} × 3)</p>
                <NumGrid rows={Rrows} label="R" />
              </div>
            </div>
            <p className="font-mono">
              QᵀQ = I {r.orthDev !== null && r.orthDev < 1e-9 ? '✓' : '✗'} <span className="text-ink-muted">max |QᵀQ − I| = {dev(r.orthDev)}</span>
            </p>
            <p className="font-mono">
              QR = A {r.qrDev !== null && r.qrDev < 1e-9 ? '✓' : '✗'} <span className="text-ink-muted">max |QR − A| = {dev(r.qrDev)}</span>
            </p>
          </div>
        ) : null}
        {final && rank === 0 ? <p>Q and R are not defined: the first column is zero.</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f9-3 ───────────────────────── */

const TWO_PI = 2 * Math.PI
const X_TICKS: [number, string][] = [[0, '0'], [Math.PI / 2, 'π/2'], [Math.PI, 'π'], [(3 * Math.PI) / 2, '3π/2'], [TWO_PI, '2π']]
const Y_TICKS = [-1, 0, 1]
const COLOURS = ['lib-c2', 'lib-c3', 'lib-c4'] as const

function F93Plot() {
  return (
    <>
      {Y_TICKS.map((t) => (
        <Segment key={`y${t}`} a={[0, t]} b={[TWO_PI, t]} className={t === 0 ? 'stroke-ink-muted' : 'stroke-line'} width={1} />
      ))}
      {X_TICKS.map(([t]) => (
        <Segment key={`x${t}`} a={[t, -1.6]} b={[t, 1.6]} className="stroke-line" width={1} />
      ))}
      {X_TICKS.map(([t, s]) => (
        <PlaneText key={`xl${t}`} at={[t, 0]} anchor="middle" offset={[0, 16]} className="fill-ink-muted text-[11px]">{s}</PlaneText>
      ))}
      {Y_TICKS.filter((t) => t !== 0).map((t) => (
        <PlaneText key={`yl${t}`} at={[0, t]} anchor="start" offset={[4, -4]} className="fill-ink-muted text-[11px]">{fmt(t, 0)}</PlaneText>
      ))}
      <Segment a={[Math.PI, 1]} b={[Math.PI, -1]} dashed className="stroke-ink-muted" width={1.25} />
      <Segment a={[TWO_PI, -1]} b={[TWO_PI, 1]} dashed className="stroke-ink-muted" width={1.25} />
      {FOURIER_TERMS.map((t, i) => (
        <FnPlot key={t.name} f={(x) => partialSum(t.maxK, x)} series={COLOURS[i]} samples={800} width={2} />
      ))}
      <Segment a={[0, 1]} b={[Math.PI, 1]} className="stroke-ink" width={2.5} />
      <Segment a={[Math.PI, -1]} b={[TWO_PI, -1]} className="stroke-ink" width={2.5} />
    </>
  )
}

function F93() {
  const errs = FOURIER_TERMS.map((t) => squaredError(t.maxK))
  const legend: { series: (typeof COLOURS)[number] | 'lib-ink'; text: ReactNode }[] = [{ series: 'lib-ink', text: 'f' }, ...FOURIER_TERMS.map((t, i) => ({ series: COLOURS[i], text: t.label }))]
  return (
    <Fig
      id="f9-3"
      number="9.5"
      title="A square wave and its Fourier partial sums with 1, 2 and 3 terms."
      note="The coefficients b_k = 4/(kπ) (odd k) are inner products with sin kx divided by π, exactly like projections onto orthogonal vectors. Each extra term is a projection onto a new orthogonal direction, so the squared error decreases; near the jumps an overshoot remains."
    >
      <Plane equal={false} aspect={0.42} maxHeight={380} x={[0, TWO_PI]} y={[-1.6, 1.6]} bare label="Square wave equal to 1 on 0 to π and −1 on π to 2π, with the partial sums S1, S3 and S5 of its Fourier series; the approximation improves as terms are added and overshoots near the jumps">
        <F93Plot />
      </Plane>
      <LegendList>
        {legend.map((l, i) => (
          <LegendItem key={i} series={l.series}>{l.text}</LegendItem>
        ))}
      </LegendList>
      <table className="mt-3 border-collapse font-mono text-xs tabular-nums" aria-label="Squared error of each partial sum">
        <thead>
          <tr className="text-ink-muted">
            <th scope="col" className="pr-4 text-left font-normal">squared error</th>
            {FOURIER_TERMS.map((t) => (
              <th key={t.name} scope="col" className="px-2 text-right font-normal">{t.label.split(': ')[1]}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row" className="pr-4 text-left font-normal text-ink-muted">∫ (f − S)² dx over [0, 2π]</th>
            {errs.map((e, i) => (
              <td key={i} className="px-2 text-right">{fmt(e, 3)}</td>
            ))}
          </tr>
        </tbody>
      </table>
      <p className="mt-2 text-xs text-ink-muted">S₁(π/2) ≈ {fmt(partialSum(1, Math.PI / 2), 4)}, S₃(π/2) ≈ {fmt(partialSum(3, Math.PI / 2), 4)}, S₅(π/2) ≈ {fmt(partialSum(5, Math.PI / 2), 4)}; f(π/2) = {fmt(squareWave(Math.PI / 2), 0)}.</p>
    </Fig>
  )
}

export function Ch09Visual({ id }: { id: string }) {
  switch (id) {
    case 'f9-1':
      return <Fig91 />
    case 'f9-2':
      return <F92 />
    case 'i9-1':
      return <I91 />
    case 'i9-2':
      return <I92 />
    case 'f9-3':
      return <F93 />
    default:
      return null
  }
}
