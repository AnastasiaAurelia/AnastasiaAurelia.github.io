import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { BarChart, Raster, diverging, grey, type Bar } from '@/components/library/raster-kit'
import {
  ActionButton,
  Arrow,
  ButtonRow,
  CellMatrix,
  Dot,
  LegendItem,
  Plane,
  PlaneText,
  Poly,
  Segment,
  SeriesLine,
  StrictSliderField,
  fmt,
  fmtTrim,
  type Vec2,
} from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import {
  applyHouseMap,
  BASIS_DEFAULT,
  BASIS_PRESETS,
  BLOCK_KS,
  block2DApprox,
  block8,
  changeOfBasis,
  haar2D,
  haarApprox,
  haarProjectionCoefficients,
  haarVectors,
  HOUSE,
  HOUSE_MAPS,
  PIXELS8,
  pixelApprox,
  signalApprox,
  SIGNAL16,
  SIGNAL_DEFAULT,
  SIGNAL_ENERGY,
  skewGrid,
  sqLen,
  X_TEST,
} from './math-ch17'
import type { M2 } from './linalg'

const onOff = [
  { value: 'on', label: 'On' },
  { value: 'off', label: 'Off' },
]
const pair = (v: number[], d = 3): string => `(${v.map((x) => fmtTrim(x, d)).join(', ')})`

/* ───────────────────────── f17-1 ───────────────────────── */

function F171() {
  return (
    <Fig
      id="f17-1"
      number="17.1"
      title="The same house under four maps: three linear ones keep the origin fixed, the shift does not."
      note="Each panel applies one rule to every point of the house at once. In the three linear panels the straight edges stay straight and the origin stays where it is. The shift moves the origin, which no linear map can do."
    >
      <PanelGrid cols={2}>
        {HOUSE_MAPS.map((m) => {
          const out = HOUSE.map((p) => applyHouseMap(m, p))
          const tipLabel = `${pair(HOUSE[3], 3)} → ${pair(out[3], 3)}`
          return (
            <Panel key={m.id} title={m.title} footer={m.id === 'shift' ? <span>origin moved: T(0) = (2, 1) ≠ 0</span> : undefined}>
              <Plane x={[-4, 4]} y={[-4, 4]} tickStep={1} maxHeight={300} label={`House with vertices (0,0), (2,0), (2,1.5), (1,2.5), (0,1.5) in c1 and its image under the map "${m.title}" in c3. Roof tip ${tipLabel}.`}>
                <Poly pts={HOUSE} series="lib-c1" opacity={0.1} width={1} />
                <Poly pts={out} series="lib-c3" opacity={0.18} width={2} />
                <Dot at={[0, 0]} className="fill-[var(--lib-c4)]" r={4} />
                {m.id === 'shift' ? (
                  <>
                    <Arrow from={[0, 0]} to={[2, 1]} series="lib-c4" dashed width={1.5} />
                    <Dot at={[2, 1]} className="fill-[var(--lib-c4)]" r={4} />
                  </>
                ) : null}
                <PlaneText at={[-3.9, -3.4]} anchor="start" className="fill-ink text-[12px]">{tipLabel}</PlaneText>
              </Plane>
            </Panel>
          )
        })}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">input house</LegendItem>
        <LegendItem series="lib-c3">output house</LegendItem>
        <LegendItem series="lib-c4">the origin (and, in the last panel, where it goes)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f17-2 ───────────────────────── */

function F172() {
  const x: Vec2 = [3, 1]
  const px: Vec2 = [2, 2]
  const skew = useMemo(() => skewGrid([[1, 1], [1, -1]], 6), [])
  const common = (
    <>
      <SeriesLine p={[0, 0]} d={[1, 1]} series="lib-ink" width={1.25} muted />
      <Segment a={x} b={px} className="stroke-ink-muted" dashed width={1.5} />
    </>
  )
  return (
    <Fig
      id="f17-2"
      number="17.2"
      title="One projection, two descriptions: the arrows do not move, only the grid and the numbers do."
      note="Both panels show the same plane, the same line and the same vector x and its projection. Only the grid used to read coordinates differs. In the eigenvector grid the projection simply keeps the first coordinate and deletes the second."
    >
      <PanelGrid cols={2}>
        <Panel
          title="standard basis"
          footer={
            <span>
              matrix <InlineMath latex="\begin{bmatrix}0.5 & 0.5 \\ 0.5 & 0.5\end{bmatrix}" />; coordinates of x: (3, 1); of Px: (2, 2)
            </span>
          }
        >
          <Plane x={[-1, 4]} y={[-2, 4]} tickStep={1} maxHeight={380} label="Standard basis: line y = x, e1 = (1, 0), e2 = (0, 1), both projected to (0.5, 0.5), the vector x = (3, 1) and its projection Px = (2, 2) joined by a dashed perpendicular segment.">
            {common}
            <Arrow to={[1, 0]} series="lib-c1" label="e₁" labelOffset={[2, 16]} />
            <Arrow to={[0, 1]} series="lib-c2" label="e₂" labelOffset={[-22, 6]} />
            <Arrow to={[0.5, 0.5]} series="lib-c3" width={2} />
            <Arrow to={x} series="lib-c1" label="x" labelOffset={[6, 16]} />
            <Arrow to={px} series="lib-c3" label="Px" labelOffset={[-30, -8]} />
          </Plane>
        </Panel>
        <Panel
          title="eigenvector basis"
          footer={
            <span>
              matrix <InlineMath latex="\begin{bmatrix}1 & 0 \\ 0 & 0\end{bmatrix}" />; coordinates of x: (2, 1); of Px: (2, 0)
            </span>
          }
        >
          <Plane x={[-1, 4]} y={[-2, 4]} tickStep={1} maxHeight={380} label="Eigenvector basis: skew grid parallel to v1 = (1, 1) and v2 = (1, −1); x = 2 v1 + 1 v2 reached by the parallelogram path (0,0) to (2,2) to (3,1); Pv1 = v1 and Pv2 = 0; Px = (2, 2).">
            {skew.map((l, i) => (
              <SeriesLine key={i} p={l.p} d={l.d} series="lib-ink" muted width={1} opacity={0.35} />
            ))}
            {common}
            <Segment a={[0, 0]} b={[2, 2]} className="stroke-ink-muted" dashed width={1.25} />
            <Segment a={[2, 2]} b={x} className="stroke-ink-muted" dashed width={1.25} />
            <Arrow to={[1, 1]} series="lib-c1" label="v₁" labelOffset={[-22, -2]} />
            <Arrow to={[1, -1]} series="lib-c2" label="v₂" labelOffset={[6, 12]} />
            <Dot at={[0, 0]} className="fill-[var(--lib-c3)]" r={4.5} label="Pv₂ = 0" labelOffset={[-52, 16]} />
            <Arrow to={x} series="lib-c1" label="x" labelOffset={[6, 16]} />
            <Arrow to={px} series="lib-c3" label="Px" labelOffset={[-30, -8]} />
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">x = (3, 1) and the first basis vector (e₁ left, v₁ right)</LegendItem>
        <LegendItem series="lib-c2">the second basis vector (e₂ left, v₂ right)</LegendItem>
        <LegendItem series="lib-c3">images: Px = (2, 2), Pe₁ = Pe₂ = (0.5, 0.5), Pv₁ = v₁, Pv₂ = 0</LegendItem>
        <li>Dashed segment from x to Px: perpendicular to the line, direction (−1, 1), length 1.414. Right panel: x = 2v₁ + 1v₂ along the dashed parallelogram path.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i17-1 ───────────────────────── */

function I171() {
  const [presetId, setPresetId] = useState(BASIS_DEFAULT.preset)
  const [M, setMState] = useState<number[][]>(BASIS_DEFAULT.M.map((r) => r.slice()))
  const preset = BASIS_PRESETS.find((p) => p.id === presetId)!
  const res = useMemo(() => changeOfBasis(preset.A, M as M2), [preset, M])
  const grid = useMemo(() => skewGrid(M as M2, 5), [M])
  const set = (i: number, j: number) => (v: number) => setMState((prev) => prev.map((r, ii) => r.map((x, jj) => (ii === i && jj === j ? v : x))))
  const eigDisabled = preset.eigM === null
  const reset = () => {
    setPresetId(BASIS_DEFAULT.preset)
    setMState(BASIS_DEFAULT.M.map((r) => r.slice()))
  }
  const m1: Vec2 = [M[0][0], M[1][0]]
  const m2: Vec2 = [M[0][1], M[1][1]]
  const Ax = res.Ax
  const fieldLabels = [['a', 'm₁ x-component a', 0, 0], ['b', 'm₂ x-component b', 0, 1], ['c', 'm₁ y-component c', 1, 0], ['d', 'm₂ y-component d', 1, 1]] as const
  return (
    <Fig
      id="i17-1"
      number="17.3"
      kind="Interactive"
      title="Choose a basis and watch the matrix of the same transformation change."
      note="The transformation is the same in every state; only the basis changes. The matrix B lists, column by column, the coordinates of the images of m₁ and m₂ in the basis m₁, m₂. Trace and determinant never change."
    >
      <ButtonRow label="Transformation presets">
        {BASIS_PRESETS.map((p) => (
          <ActionButton key={p.id} pressed={p.id === presetId} onClick={() => setPresetId(p.id)}>
            {p.id}: {p.label}
          </ActionButton>
        ))}
      </ButtonRow>
      <div className="mt-4">
        <ControlGrid max={2}>
          {fieldLabels.map(([n, label, i, j]) => (
            <StrictSliderField key={n} name={`Entry ${n}`} message={`Entry ${n} must be between −3 and 3`} label={label} value={M[i][j]} min={-3} max={3} step={0.1} onChange={set(i, j)} format={(v) => fmt(v, 1)} />
          ))}
        </ControlGrid>
      </div>
      <ButtonRow label="Basis actions">
        <ActionButton disabled={eigDisabled} onClick={() => preset.eigM && setMState(preset.eigM.map((r) => r.slice()))}>
          Eigenvector basis
        </ActionButton>
        {eigDisabled ? <span className="text-sm text-ink-muted">No basis of eigenvectors exists for this matrix.</span> : null}
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-4">
        <Plane
          x={[-5, 5]}
          y={[-5, 5]}
          tickStep={1}
          maxHeight={460}
          label={`Plane with the skew grid of the basis m1 = ${pair(m1, 1)} and m2 = ${pair(m2, 1)}${res.degenerate ? ' (not a basis: the grid is greyed out)' : ''}. The vector x = (3, 1) and its image Ax = ${pair(Ax, 3)} under the transformation ${preset.label}.`}
        >
          {grid.map((l, i) => (
            <SeriesLine key={i} p={l.p} d={l.d} series={l.family === 1 ? 'lib-c1' : 'lib-c2'} muted={res.degenerate} width={1} opacity={res.degenerate ? 0.4 : 0.3} />
          ))}
          <Arrow to={m1} series="lib-c1" label="m₁" labelOffset={[6, -6]} />
          <Arrow to={m2} series="lib-c2" label="m₂" labelOffset={[6, 14]} />
          <Arrow to={X_TEST} series="lib-c4" label="x" labelOffset={[6, -8]} />
          <Arrow to={Ax} series="lib-c3" label="Ax" labelOffset={[6, -8]} />
        </Plane>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">m₁ = (a, c) and the grid lines parallel to it</LegendItem>
        <LegendItem series="lib-c2">m₂ = (b, d) and the grid lines parallel to it</LegendItem>
        <LegendItem series="lib-c4">x = (3, 1), fixed</LegendItem>
        <LegendItem series="lib-c3">Ax, the image of x</LegendItem>
      </LegendList>
      <div className="mt-4 flex flex-wrap items-start gap-x-8 gap-y-3">
        <CellMatrix m={M} label="Matrix M" caption="M" />
        <CellMatrix m={preset.A} label="Standard matrix A" caption="A" />
        {res.B ? <CellMatrix m={res.B} label="Matrix B = M inverse A M" caption="B = M⁻¹AM" cellStyle={(i, j) => (i === j ? { tint: 'lib-c3', opacity: 0.2 } : undefined)} /> : null}
      </div>
      <Lines mono>
        <p>det M = {fmt(res.detM, 3)}</p>
        {res.degenerate ? (
          <p className="font-sans font-semibold text-accent">m₁ and m₂ are (almost) parallel: they do not form a basis</p>
        ) : (
          <>
            <p>trace B = {fmt(res.traceB!, 3)}, det B = {fmt(res.detB!, 3)} (trace A = {fmt(preset.A[0][0] + preset.A[1][1], 3)}, det A = {fmt(preset.A[0][0] * preset.A[1][1] - preset.A[0][1] * preset.A[1][0], 3)})</p>
            <p>coordinates of x: c = M⁻¹x = {pair(res.c!)}</p>
            <p>output coordinates Bc = {pair(res.Bc!)}; M(Bc) = {pair(res.MBc!)}; Ax = {pair(res.Ax)}</p>
          </>
        )}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f17-3 ───────────────────────── */

const HAAR_GROUPS: { label: string; from: number; to: number }[] = [
  { label: 'whole row', from: 0, to: 2 },
  { label: 'half row', from: 2, to: 4 },
  { label: 'pairs', from: 4, to: 8 },
]

function F173() {
  const H = useMemo(() => haarVectors(8), [])
  return (
    <Fig
      id="f17-3"
      number="17.4"
      title="The eight Haar vectors of R⁸: one global average, then differences at three scales."
      note="Each panel is one basis vector, drawn as a bar over the eight pixel positions. The first vector measures overall brightness; the others measure differences between halves, quarters or neighbouring pairs. Their lengths differ, but every pair is perpendicular."
    >
      {HAAR_GROUPS.map((g) => (
        <div key={g.label} className="mb-4 last:mb-0">
          <p className="label-mono mb-1 text-ink-muted">{g.label}</p>
          <div className="@container">
            <div className="grid grid-cols-1 gap-3 @min-[28rem]:grid-cols-2 @min-[48rem]:grid-cols-4">
              {H.slice(g.from, g.to).map((h, i) => {
                const k = g.from + i
                const bars: Bar[] = h.map((v) => ({ value: v, series: v > 0 ? 'lib-c1' : 'lib-c2' }))
                return (
                  <BarChart
                    key={k}
                    bars={bars}
                    yDomain={[-1.5, 1.5]}
                    yTicks={[-1, 0, 1]}
                    height={130}
                    title={`h${k + 1} (${k < 2 ? '‖h‖² = ' : ''}${sqLen(h)})`}
                    label={`Bar chart of Haar vector h${k + 1}: ${h.map((v) => fmtTrim(v, 0)).join(', ')}; squared length ${sqLen(h)}.`}
                  />
                )
              })}
            </div>
          </div>
        </div>
      ))}
      <p className="mt-2 text-sm text-ink-muted">All 28 pairs of columns have dot product 0. Check: h₂·h₃ = 1 + 1 − 1 − 1 = 0; h₅·h₆ = 0 (disjoint supports); h₁·h₈ = 1 − 1 = 0.</p>
      <LegendList>
        <LegendItem series="lib-c1">positive entries (+1)</LegendItem>
        <LegendItem series="lib-c2">negative entries (−1)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f17-4 ───────────────────────── */

function F174() {
  const h2 = useMemo(() => haarApprox(PIXELS8, 2), [])
  const h4 = useMemo(() => haarApprox(PIXELS8, 4), [])
  const px = useMemo(() => pixelApprox(PIXELS8, 2), [])
  const cp = useMemo(() => haarProjectionCoefficients(PIXELS8), [])
  const energy = sqLen(PIXELS8)
  const panels = [
    { key: 'orig', title: 'Original p', recon: PIXELS8, foot: `squared length ‖p‖² = ${energy.toLocaleString('en-US')}`, series: 'lib-c1' as const, gaps: false },
    { key: 'h2', title: 'Haar, 2 coefficients', recon: h2.recon, foot: `kept c₁ = ${fmtTrim(cp[0], 1)}, c₂ = ${fmtTrim(cp[1], 1)}; squared error ${Math.round(h2.sqError)}, relative error ${fmt(h2.relError, 3)}`, series: 'lib-c2' as const, gaps: true },
    { key: 'h4', title: 'Haar, 4 coefficients', recon: h4.recon, foot: `kept c₁ … c₄; squared error ${Math.round(h4.sqError)}, relative error ${fmt(h4.relError, 3)}`, series: 'lib-c2' as const, gaps: true },
    { key: 'px', title: 'Pixels, 2 numbers', recon: px.recon, foot: `kept 195 and 197; squared error ${Math.round(px.sqError).toLocaleString('en-US')}, relative error ${fmt(px.relError, 3)}`, series: 'lib-c2' as const, gaps: true },
  ]
  return (
    <Fig
      id="f17-4"
      number="17.5"
      title="Eight pixels across an edge: two Haar coefficients keep the picture, two pixels do not."
      note="Each panel keeps the same number of coefficients and shows the row rebuilt from them, with the original outlined behind it. The error is the sum of squared vertical gaps. The Haar versions follow the step; keeping the largest pixels sets six pixels to black."
    >
      <PanelGrid cols={2}>
        {panels.map((p) => (
          <Panel key={p.key} title={p.title} footer={p.foot}>
            <BarChart
              bars={p.recon.map((v) => ({ value: v, series: p.series, opacity: p.key === 'orig' ? 0.6 : 0.75 }))}
              outline={p.key === 'orig' ? undefined : PIXELS8}
              gaps={p.gaps}
              yDomain={[0, 220]}
              yTicks={[0, 50, 100, 150, 200]}
              height={170}
              label={`${p.title}: bars ${p.recon.map((v) => fmtTrim(v, 1)).join(', ')} over pixel positions 1 to 8.`}
            />
          </Panel>
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">original pixels p = (87, 91, 93, 95, 188, 190, 195, 197) (outline)</LegendItem>
        <LegendItem series="lib-c2">approximation rebuilt from the kept numbers</LegendItem>
        <LegendItem series="lib-c4">error at each position (vertical gap between original and approximation)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i17-2 ───────────────────────── */

const SIGNAL_TOGGLE = [
  { value: 'haar', label: 'Haar' },
  { value: 'pixels', label: 'Pixels' },
]

function I172() {
  const [k, setK] = useState(SIGNAL_DEFAULT.k)
  const [basis, setBasis] = useState<'haar' | 'pixels'>(SIGNAL_DEFAULT.basis)
  const [both, setBoth] = useState(SIGNAL_DEFAULT.both)
  const res = useMemo(() => signalApprox(k, basis), [k, basis])
  const other = useMemo(() => signalApprox(k, basis === 'haar' ? 'pixels' : 'haar'), [k, basis])
  const lowerValues = basis === 'haar' ? res.coefficients : SIGNAL16
  const kept = new Set(res.keptIdx)
  const lo = Math.min(0, ...lowerValues)
  const hi = Math.max(...lowerValues)
  const ticks = niceTicks(lo, hi, 4).filter((t) => t >= lo - 1e-9 && t <= hi + 1e-9)
  const domain: [number, number] = [Math.min(lo, ticks[0] ?? lo), Math.max(hi, ticks[ticks.length - 1] ?? hi)]
  const reset = () => {
    setK(SIGNAL_DEFAULT.k)
    setBasis(SIGNAL_DEFAULT.basis)
    setBoth(SIGNAL_DEFAULT.both)
  }
  return (
    <Fig
      id="i17-2"
      number="17.6"
      kind="Interactive"
      title="Keep k coefficients: how much of a signal survives in the Haar basis and in the pixel basis?"
      note="The sixteen samples are a slowly rising stretch followed by a jump. The slider decides how many of the largest coefficients are kept; the others are set to zero before rebuilding. Compare the two bases at the same k."
    >
      <ControlGrid max={2}>
        <StrictSliderField name="k" message="k must be between 1 and 16" label="Number of coefficients kept k" value={k} min={1} max={16} step={1} unit="coefficients" onChange={setK} format={(v) => fmt(v, 0)} />
        <div className="flex flex-col gap-3 text-sm text-ink-muted">
          <span className="flex flex-wrap items-center gap-2">
            Basis
            <Toggle label="Basis" options={SIGNAL_TOGGLE} value={basis} onChange={(v) => setBasis(v as 'haar' | 'pixels')} />
          </span>
          <span className="flex flex-wrap items-center gap-2">
            Show both bases
            <Toggle label="Show both bases" options={onOff} value={both ? 'on' : 'off'} onChange={(v) => setBoth(v === 'on')} />
          </span>
        </div>
      </ControlGrid>
      <div className="mt-4 space-y-4">
        <Panel title={`signal and ${basis === 'haar' ? 'Haar' : 'pixel'} approximation (k = ${k})`}>
          <BarChart
            bars={res.recon.map((v) => ({ value: v, series: 'lib-c2', opacity: 0.7 }))}
            outline={SIGNAL16}
            ghost={both ? other.recon : undefined}
            yDomain={[0, 220]}
            yTicks={[0, 50, 100, 150, 200]}
            height={200}
            xTickEvery={1}
            label={`Bar chart of the 16 samples (outline) and the ${basis} approximation from ${k} coefficients (filled)${both ? ', with the other basis dashed' : ''}. Squared error ${fmt(res.sqError, 2)}.`}
          />
        </Panel>
        <Panel title={basis === 'haar' ? 'the 16 Haar coefficients (kept = highlighted)' : 'the 16 samples as pixel coefficients (kept = highlighted)'}>
          <BarChart
            bars={lowerValues.map((v, i) => ({ value: v, series: kept.has(i) ? 'lib-c4' : 'muted', opacity: kept.has(i) ? 0.9 : 0.45 }))}
            yDomain={domain}
            yTicks={ticks}
            height={170}
            label={`Bar chart of the ${basis === 'haar' ? 'sixteen orthonormal Haar coefficients' : 'sixteen pixel values'} by index; the ${k} kept ones are highlighted.`}
          />
        </Panel>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">original samples (outline)</LegendItem>
        <LegendItem series="lib-c2">approximation from the kept coefficients</LegendItem>
        {both ? <LegendItem series="lib-c3">the {basis === 'haar' ? 'pixel' : 'Haar'}-basis approximation (dashed marks)</LegendItem> : null}
        <LegendItem series="lib-c4">kept coefficients (lower chart)</LegendItem>
      </LegendList>
      <ButtonRow>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <Lines mono>
        <p>
          kept indices (1-based): {res.keptIdx.map((i) => i + 1).join(', ')}
          {res.tie ? <span className="font-sans text-ink-muted"> — tie broken by position</span> : null}
        </p>
        <p>squared error = {fmt(res.sqError, 2)}</p>
        <p>relative error ‖s − ŝ‖/‖s‖ = {fmt(res.relError, 4)} ({fmt(res.relError * 100, 2)}%)</p>
        <p>energy kept = {fmt(res.energyKept, 3)}% of ‖s‖² = {SIGNAL_ENERGY.toLocaleString('en-US')}</p>
        <p>compression ratio 16 : {k} = {fmt(res.ratio, 1)}</p>
        {res.exact ? <p className="font-sans font-semibold">exact: nothing discarded</p> : null}
        <p className="font-sans text-xs text-ink-muted">Squared error = Σ over discarded k of c_k²; relative error = √(squared error / 331,489).</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f17-5 ───────────────────────── */

function F175() {
  const X = useMemo(() => block8(), [])
  const C = useMemo(() => haar2D(X), [X])
  const tiles = useMemo(() => BLOCK_KS.map((k) => ({ k, r: block2DApprox(X, k) })), [X])
  const k5 = tiles.find((t) => t.k === 5)!.r
  const keptSet = new Set(k5.kept.map(([i, j]) => `${i},${j}`))
  const titles: Record<number, string> = { 1: '1 coeff', 2: '2 coeffs', 3: '3 coeffs', 5: '5 coeffs', 9: '9 coeffs = exact' }
  const cellsOf = (A: number[][]) => A.map((row) => row.map((v) => ({ fill: grey(v, 0, 255) })))
  const heat = C.map((row, i) =>
    row.map((v, j) => ({
      fill: Math.abs(v) < 1e-6 ? 'var(--color-paper)' : diverging(v, 1400, 'var(--color-paper)', 0.5),
      text: Math.abs(v) < 1e-6 ? undefined : fmtTrim(v, 1),
      outline: keptSet.has(`${i},${j}`) ? ('lib-c4' as const) : undefined,
    })),
  )
  return (
    <Fig
      id="f17-5"
      number="17.7"
      title="An 8 by 8 block with a vertical edge, rebuilt from 1, 2, 3, 5 and 9 Haar coefficients."
      note="Each tile rebuilds the same block from the k largest coefficients of its two-dimensional Haar transform. One coefficient gives the average, two give the left and right halves, and the remaining small coefficients add the slow rise down each column. The nine non-zero coefficients describe all 64 pixels exactly."
    >
      <PanelGrid cols={3}>
        <Panel title="original" footer="mean pixel value 131">
          <Raster cells={cellsOf(X)} border maxWidth={190} label="Original 8 by 8 block: left half rising from 50 to 92 down the rows, right half rising from 170 to 212." />
        </Panel>
        {tiles.map(({ k, r }) => (
          <Panel key={k} title={titles[k]} footer={`relative error ${fmt(r.relError, 3)}${k < 9 ? `; squared error ${Math.round(r.sqError).toLocaleString('en-US')}` : ''}`}>
            <Raster cells={cellsOf(r.recon)} border maxWidth={190} label={`Block rebuilt from ${k} Haar coefficients; relative error ${fmt(r.relError, 3)}.`} />
          </Panel>
        ))}
      </PanelGrid>
      <div className="mt-6">
        <p className="label-mono mb-2 text-ink-muted">coefficient array C = Hₙᵀ X Hₙ (rows and columns 1 to 8)</p>
        <Raster cells={heat} border maxWidth={420} label="Heat map of the 8 by 8 coefficient array: nine nonzero entries, the largest being 1048 at the top left and −480 next to it; the five largest are outlined." />
      </div>
      <LegendList>
        <LegendItem series="lib-c1">positive coefficient</LegendItem>
        <LegendItem series="lib-c2">negative coefficient (h₂ is left minus right, so the left-right difference is negative)</LegendItem>
        <LegendItem series="lib-c4">outlined: the five coefficients kept in the "5 coeffs" tile; all other 55 entries are 0</LegendItem>
      </LegendList>
    </Fig>
  )
}

export function Ch17Visual({ id }: { id: string }) {
  switch (id) {
    case 'f17-1':
      return <F171 />
    case 'f17-2':
      return <F172 />
    case 'i17-1':
      return <I171 />
    case 'f17-3':
      return <F173 />
    case 'f17-4':
      return <F174 />
    case 'i17-2':
      return <I172 />
    case 'f17-5':
      return <F175 />
    default:
      return null
  }
}

