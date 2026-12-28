import { useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { ChartFrame, ControlGrid, ResetButton, SliderField, Toggle } from '@/components/long-form/chart-kit'
import { ActionButton } from '@/components/library/viz-kit'
import { DiagGrid, Fig, HAxis, HaloText, Hop, INK, INK_MUTED, Key, LegendList, LINE, Lines, Panel, PxArrow, SelectField } from './shared'
import {
  ALL_SUBSETS,
  DIAG_DEFAULT,
  F23_AXIS,
  F23_IN_E,
  F23_UPPER,
  F23_ZOOM,
  F24,
  I22_DEFAULT,
  ROOT2,
  X_MAX,
  X_MIN,
  analyzeDiagonal,
  cloneBits,
  copyBIntoRow,
  infFromSup,
  rootN2,
  setText,
  stepInfo,
  bToSet,
  type Bits,
} from './math-ch02'

const M = (s: string | number): string => String(s).replace('-', '−')
const C3_TINT = 'color-mix(in srgb, var(--lib-c3) 28%, transparent)'

/* ───────────────────────── f2-1 ───────────────────────── */

export function F21Fig() {
  const a = analyzeDiagonal(DIAG_DEFAULT)
  return (
    <Fig
      id="f2-1"
      number="2.1"
      title="Cantor's diagonal set for a map from {1, 2, 3, 4} to its power set disagrees with every row."
      note="Row x lists which elements belong to g(x). The outlined diagonal answers “is x in g(x)?”; flipping it gives the set B, which disagrees with row x in column x for every x. This is the whole proof of Cantor's theorem in a finite picture."
    >
      <DiagGrid
        ariaLabel="Membership table of g from {1,2,3,4} to subsets of {1,2,3,4}: rows 1100, 0010, 1011, 0000; the diagonal 1, 0, 1, 0 is outlined; flipping it gives the row B = 0101, that is B = {2, 4}"
        rows={4}
        cols={4}
        rowLabel={(r) => `x = ${r + 1}`}
        colHeader={(c) => `y=${c + 1}`}
        renderCell={(r, c) => DIAG_DEFAULT[r][c]}
        rowSuffix={(r) => `g(${r + 1}) = ${setText(bToSet(DIAG_DEFAULT[r]))}`}
        resultLabel="B"
        resultCell={(c) => a.b[c]}
        resultSuffix={`B = ${setText(a.bSet)}`}
        arrowLabel="flip"
        cell={46}
      />
      <p className="mt-4 text-sm text-ink">16 subsets, {a.k} values of g, {a.missed} missed; B is one of them.</p>
      <LegendList>
        <Key c="lib-c1">outlined diagonal: is x in g(x)? (1, 0, 1, 0)</Key>
        <Key c="lib-c2">B row: the flipped diagonal; it differs from row x in column x</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i2-1 ───────────────────────── */

export function I21Fig() {
  const [m, setM] = useState<Bits>(() => cloneBits(DIAG_DEFAULT))
  const [copyRow, setCopyRow] = useState('1')
  const [note, setNote] = useState<string | null>(null)
  const a = useMemo(() => analyzeDiagonal(m), [m])
  const toggle = (r: number, c: number) => {
    const n = cloneBits(m)
    n[r][c] = 1 - n[r][c]
    setM(n)
    setNote(null)
  }
  const reset = () => {
    setM(cloneBits(DIAG_DEFAULT))
    setNote(null)
    setCopyRow('1')
  }
  const copy = () => {
    const row = Number(copyRow)
    setM(copyBIntoRow(m, row - 1))
    setNote(`Row ${row} now equals the old B, so its diagonal entry flipped and B changed.`)
  }
  const bText = a.bSet.length === 0 ? 'B = ∅ (the empty set is a subset too)' : a.bSet.length === 4 ? 'B = {1, 2, 3, 4}' : `B = ${setText(a.bSet)}`
  return (
    <Fig
      id="i2-1"
      number="2.2"
      kind="Interactive"
      title="Try to build a map from {1, 2, 3, 4} onto its power set, and watch the diagonal set escape."
      note="Toggle cells to choose the sets g(1) to g(4). The flipped diagonal B is recomputed every time and always disagrees with row x at column x, so no choice of g reaches every subset. Copying B into a row only makes B move."
    >
      <DiagGrid
        ariaLabel="Editable 4 by 4 membership table; the diagonal is outlined and the flipped diagonal B is shown under the grid"
        rows={4}
        cols={4}
        rowLabel={(r) => `x = ${r + 1}`}
        colHeader={(c) => `y=${c + 1}`}
        cell={44}
        renderCell={(r, c) => (
          <button
            type="button"
            aria-pressed={m[r][c] === 1}
            aria-label={`g(${r + 1}) contains ${c + 1}: ${m[r][c] ? 'yes' : 'no'}`}
            onClick={() => toggle(r, c)}
            className="h-full w-full rounded-[1px] font-mono text-base text-ink focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus"
            style={{ background: r === c ? C3_TINT : m[r][c] ? 'color-mix(in srgb, var(--lib-c1) 18%, transparent)' : 'transparent' }}
          >
            {m[r][c]}
          </button>
        )}
        rowSuffix={(r) => (
          <span className="block">
            <span className="font-mono">g({r + 1}) = {setText(bToSet(m[r]))}</span>{' '}
            <span className="inline-block rounded-sm px-1.5 py-0.5 text-xs" style={{ border: '1px solid var(--lib-c3)' }}>
              differs from B at column {r + 1}
            </span>
          </span>
        )}
        resultLabel="B"
        resultCell={(c) => a.b[c]}
        resultSuffix={bText}
        arrowLabel="flip"
        resultTint
      />
      <div className="mt-5">
        <p className="label-mono mb-2 text-ink-muted">All 16 subsets of A as 4-bit strings (element 1 first)</p>
        <ol className="grid grid-cols-4 gap-1.5 @min-[30rem]:grid-cols-8" aria-label="All sixteen subsets of A">
          {ALL_SUBSETS.map((code) => {
            const isVal = a.values.has(code)
            const isB = code === a.bCode
            return (
              <li
                key={code}
                className="rounded-sm px-1 py-1 text-center font-mono text-xs text-ink"
                style={{ background: isVal ? 'color-mix(in srgb, var(--lib-c1) 30%, transparent)' : 'transparent', border: isB ? '3px solid var(--lib-c2)' : `1px solid ${LINE}` }}
              >
                {code}
                <span className="block text-[11px] leading-tight text-ink-muted">{isB ? 'B (not a value)' : isVal ? 'value of g' : ''}</span>
              </li>
            )
          })}
        </ol>
      </div>
      <ControlGrid max={2}>
        <SelectField label="Copy B into row" value={copyRow} onChange={setCopyRow} options={[1, 2, 3, 4].map((r) => ({ value: String(r), label: String(r) }))} />
        <div className="flex flex-wrap items-end gap-3">
          <ActionButton onClick={copy}>Copy</ActionButton>
          <ResetButton onClick={reset} />
        </div>
      </ControlGrid>
      <Lines>
        <p>Diagonal (is x in g(x)?): {a.diag.join(' ')}</p>
        <p>{bText}</p>
        <p>Values of g: {a.k} distinct</p>
        <p>Subsets missed by g: {16 - a.k}</p>
        <p className="font-semibold">Is B a value of g? {a.bIsValue ? 'internal error' : 'No'}</p>
        {note ? <p className="text-ink-muted">{note}</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

export function F22Fig() {
  const levels = [
    { name: 'ℝ', c: 'lib-c4', ex: '√2 ∈ ℝ∖ℚ', eq: 'x² − 2 = 0' },
    { name: 'ℚ', c: 'lib-c3', ex: '−1/2 ∈ ℚ∖ℤ', eq: '2x + 1 = 0' },
    { name: 'ℤ', c: 'lib-c2', ex: '−3 ∈ ℤ∖ℕ', eq: 'x + 3 = 0' },
  ]
  return (
    <Fig
      id="f2-2"
      number="2.3"
      evidence={['SYNTHESIS']}
      title="From N to R: each enlargement of the number system repairs a defect."
      note="Each step outward adds the solutions of an equation the previous system could not solve. Q is already an ordered field; what R adds is completeness, the least upper bound property, which is a property of the order rather than of the algebra."
    >
      <ChartFrame
        label="Four nested boxes ℕ inside ℤ inside ℚ inside ℝ. Going outward, ℤ adds −3 (x + 3 = 0 has no solution in ℕ), ℚ adds −1/2 (2x + 1 = 0 has no solution in ℤ), ℝ adds √2 (x² − 2 = 0 has no solution in ℚ). ℝ also has the least upper bound property."
        height={(w) => 392 + (w < 300 ? 44 : 0)}
      >
        {(W) => {
          const dx = Math.min(30, W * 0.07)
          const band = 70
          // ℝ keeps a bottom band (40 px, 70 px when the tag wraps onto four lines) for its tag; the inner boxes end a little above each other.
          const narrow = W < 300
          const tagLines = narrow ? ['ℝ: ordered field', '+ contains ℚ', '+ least upper bound', 'property'] : ['ℝ: ordered field + contains ℚ', '+ least upper bound property']
          const bottoms = [388 + (narrow ? 44 : 0), 348, 342, 336]
          const rects = [0, 1, 2, 3].map((k) => ({ x: 4 + k * dx, y: 4 + k * band, w: W - 8 - 2 * k * dx }))
          const bottom = (k: number) => bottoms[k]
          const colours = ['lib-c4', 'lib-c3', 'lib-c2', 'lib-c1']
          return (
            <g>
              {rects.map((r, k) => (
                <rect key={k} x={r.x} y={r.y} width={r.w} height={bottom(k) - r.y} rx={10} style={{ fill: `var(--${colours[k]})`, stroke: `var(--${colours[k]})` }} fillOpacity={0.09} strokeWidth={2.25} />
              ))}
              {levels.map((l, k) => {
                const r = rects[k]
                const inner = rects[k + 1]
                const ax = r.x + r.w * 0.66
                return (
                  <g key={l.name}>
                    <HaloText x={r.x + 12} y={r.y + 22} series={l.c as 'lib-c1'} bold size={16}>
                      {l.name}
                    </HaloText>
                    <HaloText x={r.x + 38} y={r.y + 22} size={12}>
                      new: {l.ex}
                    </HaloText>
                    <PxArrow x1={ax} y1={inner.y - 2} x2={ax} y2={r.y + 34} c="muted" />
                    <HaloText x={ax + 8} y={(inner.y + r.y + 34) / 2 + 4} size={12}>
                      {l.eq}
                    </HaloText>
                  </g>
                )
              })}
              <HaloText x={rects[3].x + 12} y={rects[3].y + 24} series="lib-c1" bold size={16}>
                ℕ
              </HaloText>
              <HaloText x={rects[3].x + 38} y={rects[3].y + 24} size={12}>
                1, 2, 3, …
              </HaloText>
              {tagLines.map((line, i) => (
                <HaloText key={line} x={rects[0].x + 12} y={bottom(1) + 18 + i * (narrow ? 19 : 15)} size={12} series="lib-c4">
                  {line}
                </HaloText>
              ))}
            </g>
          )
        }}
      </ChartFrame>
      <ol className="mt-4 space-y-1 text-sm leading-snug text-ink-muted">
        <li>ℕ: x + 3 = 0 has no solution in ℕ (the solution −3 lies in ℤ).</li>
        <li>ℤ: 2x + 1 = 0 has no solution in ℤ (the solution −1/2 lies in ℚ).</li>
        <li>ℚ: x² − 2 = 0 has no solution in ℚ (the positive solution √2 ≈ 1.41421 lies in ℝ, not in ℚ).</li>
        <li>ℝ: least upper bound property: every nonempty set bounded above has a supremum.</li>
      </ol>
    </Fig>
  )
}

/* ───────────────────────── i2-2 ───────────────────────── */

function DragMarker({ x, y, r, sx, inv, step, label, valueText, onMove }: { x: number; y: number; r: number; sx: (v: number) => number; inv: (px: number) => number; step: number; label: string; valueText: string; onMove: (v: number) => void }) {
  const ref = useRef<SVGGElement>(null)
  const clamp = (v: number) => Math.min(X_MAX, Math.max(X_MIN, Math.round(v / step) * step))
  const fromEvent = (e: PointerEvent<SVGGElement>) => {
    const svg = e.currentTarget.ownerSVGElement
    if (!svg) return
    onMove(Number(clamp(inv(e.clientX - svg.getBoundingClientRect().left)).toFixed(3)))
  }
  const key = (e: KeyboardEvent<SVGGElement>) => {
    const mult = e.shiftKey ? 10 : 1
    const d = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -1 : 0
    if (!d) return
    e.preventDefault()
    onMove(Number(clamp(x + d * mult * step).toFixed(3)))
  }
  return (
    <g
      ref={ref}
      tabIndex={0}
      role="slider"
      aria-label={label}
      aria-valuemin={X_MIN}
      aria-valuemax={X_MAX}
      aria-valuenow={x}
      aria-valuetext={valueText}
      onKeyDown={key}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        fromEvent(e)
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) fromEvent(e)
      }}
      className="cursor-ew-resize outline-none [&:focus-visible>circle:first-child]:stroke-[3px]"
    >
      <circle cx={sx(x)} cy={y} r={r + 8} fill="transparent" />
      <circle cx={sx(x)} cy={y} r={r} style={{ fill: 'var(--lib-c3)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
    </g>
  )
}

function I22Plot({ x, n, onMove }: { x: number; n: 2 | 3; onMove: (v: number) => void }) {
  const s = stepInfo(x, n)
  const root = rootN2(n)
  const rootName = n === 2 ? '√2' : '∛2'
  return (
    <ChartFrame
      label={`Number line from 0.5 to 2.5. Elements q with q to the power ${n} less than 2 are shaded below ${rootName} ≈ ${root.toFixed(5)}; upper bounds are shaded above it. The candidate x = ${x.toFixed(3)}${s.point !== null ? `; the proof's new point is ${s.point.toFixed(8)}` : ''}. A zoom strip of width 0.1 centred on x is shown below.`}
      height={() => 300}
    >
      {(W) => {
        const L = 24
        const R = W - 24
        const sx = (v: number) => L + ((v - X_MIN) / (X_MAX - X_MIN)) * (R - L)
        const inv = (px: number) => X_MIN + ((px - L) / (R - L)) * (X_MAX - X_MIN)
        const y0 = 118
        const ticks = Array.from({ length: 21 }, (_, i) => Number((0.5 + i * 0.1).toFixed(1)))
        const zl = x - 0.05
        const zr = x + 0.05
        const zx = (v: number) => L + ((v - zl) / (zr - zl)) * (R - L)
        const zy = 246
        const zticks = Array.from({ length: 11 }, (_, i) => Number((zl + i * 0.01).toFixed(3)))
        const inZoom = (v: number) => v >= zl - 1e-9 && v <= zr + 1e-9
        return (
          <g>
            <rect x={sx(X_MIN)} y={y0 - 9} width={sx(root) - sx(X_MIN)} height={9} style={{ fill: 'var(--lib-c1)' }} opacity={0.5} />
            <rect x={sx(root)} y={y0 - 9} width={sx(X_MAX) - sx(root)} height={9} style={{ fill: 'var(--lib-c2)' }} opacity={0.5} />
            <HAxis sx={sx} y={y0} from={X_MIN} to={X_MAX} ticks={ticks} labelled={[0.5, 1, 1.5, 2, 2.5]} fmtLabel={(v) => v.toFixed(1)} />
            <line x1={sx(root)} y1={y0 - 12} x2={sx(root)} y2={30} style={{ stroke: INK_MUTED }} strokeWidth={1} strokeDasharray="2 3" />
            <circle cx={sx(root)} cy={y0} r={6} style={{ fill: 'var(--color-paper)', stroke: INK }} strokeWidth={2} />
            <HaloText x={Math.min(Math.max(sx(root), 80), W - 80)} y={24} anchor="middle" size={12}>
              {rootName} (not rational)
            </HaloText>
            <HaloText x={sx(0.9)} y={y0 + 42} anchor="middle" size={12} series="lib-c1">
              E: x^{n} &lt; 2
            </HaloText>
            <HaloText x={sx(2.0)} y={y0 + 42} anchor="middle" size={12} series="lib-c2">
              upper bounds
            </HaloText>
            {s.point !== null ? (
              <g>
                <Hop x1={sx(x)} x2={sx(s.point)} y={y0 - 6} lift={20} c="lib-c4" width={2} label="h" />
                <path d={`M${sx(s.point)},${y0 - 9} l6,9 l-6,9 l-6,-9 z`} style={{ fill: 'var(--lib-c4)', stroke: 'var(--color-paper)' }} strokeWidth={1.2} />
                <HaloText x={Math.min(Math.max(sx(s.point), 40), W - 60)} y={y0 + 70} anchor="middle" size={12} series="lib-c4">
                  {s.kind === 'below' ? 'x + h' : 'x − h'}
                </HaloText>
              </g>
            ) : null}
            <DragMarker x={x} y={y0} r={7} sx={sx} inv={inv} step={0.001} label="Candidate x" valueText={`x = ${x.toFixed(3)}`} onMove={onMove} />
            <HaloText x={sx(x)} y={y0 + 56} anchor="middle" size={12} series="lib-c3">
              x
            </HaloText>
            {/* zoom strip */}
            <HAxis sx={zx} y={zy} from={zl} to={zr} ticks={zticks} labelled={[zticks[0], zticks[5], zticks[10]]} fmtLabel={(v) => v.toFixed(3)} />
            <HaloText x={L} y={zy - 38} size={12}>
              {W < 260 ? 'zoom (width 0.1)' : 'zoom (width 0.1, centred on x)'}
            </HaloText>
            {inZoom(root) ? <circle cx={zx(root)} cy={zy} r={5} style={{ fill: 'var(--color-paper)', stroke: INK }} strokeWidth={2} /> : null}
            <circle cx={zx(x)} cy={zy} r={6} style={{ fill: 'var(--lib-c3)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            {s.point !== null && inZoom(s.point) ? <path d={`M${zx(s.point)},${zy - 8} l5,8 l-5,8 l-5,-8 z`} style={{ fill: 'var(--lib-c4)', stroke: 'var(--color-paper)' }} /> : null}
            {s.point !== null && !inZoom(s.point) ? (
              <HaloText x={R} y={zy - 20} anchor="end" size={12} series="lib-c4">
                {s.kind === 'below' ? 'x + h' : 'x − h'} lies outside this zoom
              </HaloText>
            ) : null}
          </g>
        )
      }}
    </ChartFrame>
  )
}

export function I22Fig() {
  const [x, setX] = useState<number>(I22_DEFAULT.x)
  const [n, setN] = useState<2 | 3>(I22_DEFAULT.n)
  const s = stepInfo(x, n)
  const reset = () => {
    setX(I22_DEFAULT.x)
    setN(I22_DEFAULT.n)
  }
  const p = (v: number | null, d: number) => (v === null ? '—' : v.toFixed(d))
  return (
    <Fig
      id="i2-2"
      number="2.4"
      kind="Interactive"
      title="No candidate is the supremum: watch the step h from the proof beat any guess for √2 or ∛2."
      note="Drag the candidate along the line. Below the boundary, the step h from Step 1 of the proof gives a bigger member of E; above it, the step from Step 2 gives a smaller upper bound. Every rational candidate is beaten, which is why E has no supremum in Q, while in R the supremum exists and equals √2 (or ∛2)."
    >
      <ControlGrid max={2}>
        <SliderField label="Candidate x" value={x} min={X_MIN} max={X_MAX} step={0.001} onChange={setX} format={(v) => v.toFixed(3)} />
        <div className="grid content-start gap-2">
          <span className="text-sm text-ink">Exponent n</span>
          <Toggle
            label="Exponent n"
            value={String(n)}
            onChange={(v) => setN(v === '3' ? 3 : 2)}
            options={[
              { value: '2', label: 'square (n = 2)' },
              { value: '3', label: 'cube (n = 3)' },
            ]}
          />
        </div>
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <I22Plot x={x} n={n} onMove={setX} />
      </div>
      <Lines mono>
        <p>x = {x.toFixed(3)}</p>
        <p>
          x^{n} = {s.xn.toFixed(6)}
        </p>
        {s.kind === 'below' ? (
          <p className="font-sans font-semibold">
            x^{n} &lt; 2: x is not an upper bound; x + h is in E
          </p>
        ) : s.kind === 'above' ? (
          <p className="font-sans font-semibold">
            x^{n} &gt; 2: x is an upper bound but not the least; x − h is a smaller upper bound
          </p>
        ) : (
          <p className="font-sans font-semibold">x^{n} = 2 to machine precision: only the irrational number 2^(1/{n}) can be the supremum</p>
        )}
        {s.kind !== 'exact' ? (
          <>
            <p>h = {p(s.h, 8)}</p>
            <p className="font-sans text-ink-muted">{s.formula}</p>
            <p>new point = {p(s.point, 8)} ({s.kind === 'below' ? 'x + h' : 'x − h'})</p>
            <p>
              (new point)^{n} = {p(s.pointN, 8)}
            </p>
            {s.kind === 'below' ? (
              <p>
                proof&apos;s bound (x^{n} + 2)/2 = {p(s.bound, 7)}
              </p>
            ) : null}
          </>
        ) : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f2-3 ───────────────────────── */

function QRAxis({ kind }: { kind: 'Q' | 'R' }) {
  const isQ = kind === 'Q'
  return (
    <ChartFrame
      label={
        isQ
          ? 'Number line for the rationals from 0 to 2.2. The rational elements of E, below √2, and the rational upper bounds, above √2, are drawn as dotted segments; the point √2 is a hollow circle labelled no least upper bound in Q. A zoom strip covers 1.40 to 1.43.'
          : 'Number line for the reals from 0 to 2.2. E is a solid segment below √2 and the upper bounds are a solid segment from √2 up; √2 is a filled circle labelled sup E = √2. A zoom strip covers 1.40 to 1.43.'
      }
      height={() => 196}
    >
      {(W) => {
        const L = 20
        const R = W - 20
        const [a, b] = F23_AXIS
        const sx = (v: number) => L + ((v - a) / (b - a)) * (R - L)
        const y0 = 62
        const [za, zb] = F23_ZOOM
        const zx = (v: number) => L + ((v - za) / (zb - za)) * (R - L)
        const zy = 150
        const bar = (x1: number, x2: number, f: (v: number) => number, y: number, c: string) =>
          isQ ? <line x1={f(x1)} y1={y - 5} x2={f(x2)} y2={y - 5} style={{ stroke: c }} strokeWidth={7} strokeDasharray="1.5 3.5" /> : <rect x={f(x1)} y={y - 9} width={f(x2) - f(x1)} height={8} style={{ fill: c }} opacity={0.55} />
        return (
          <g>
            {bar(0.0001, ROOT2, sx, y0, 'var(--lib-c1)')}
            {bar(ROOT2, 2.2, sx, y0, 'var(--lib-c2)')}
            <HAxis sx={sx} y={y0} from={a} to={b} ticks={[0, 0.5, 1, 1.5, 2]} labelled={[0, 0.5, 1, 1.5, 2]} fmtLabel={(v) => String(v)} />
            <circle cx={sx(ROOT2)} cy={y0} r={6} style={{ fill: isQ ? 'var(--color-paper)' : 'var(--lib-c3)', stroke: isQ ? INK : 'var(--lib-c3)' }} strokeWidth={2} />
            <HaloText x={sx(ROOT2)} y={22} anchor="middle" size={12} series={isQ ? undefined : 'lib-c3'} bold>
              {isQ ? 'no least upper bound in Q' : 'sup E = √2'}
            </HaloText>
            <HaloText x={sx(0.7)} y={y0 - 16} anchor="middle" size={12} series="lib-c1">
              E
            </HaloText>
            <HaloText x={sx(1.85)} y={y0 - 16} anchor="middle" size={12} series="lib-c2">
              upper bounds
            </HaloText>
            <HaloText x={L} y={y0 + 40} size={12} bold>
              {kind}
            </HaloText>
            {F23_UPPER.filter((v) => v > zb).map((v) => (
              <line key={v} x1={sx(v)} y1={y0 - 7} x2={sx(v)} y2={y0 + 7} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.5} />
            ))}
            {F23_UPPER.filter((v) => v > zb).map((v) => (
              <HaloText key={`t${v}`} x={sx(v)} y={y0 + 34} anchor="middle" size={11} series="lib-c2">
                {v}
              </HaloText>
            ))}
            {/* zoom */}
            <line x1={sx(za)} y1={y0 + 8} x2={zx(za)} y2={zy - 14} style={{ stroke: INK_MUTED }} strokeWidth={0.75} strokeDasharray="2 3" />
            <line x1={sx(zb)} y1={y0 + 8} x2={zx(zb)} y2={zy - 14} style={{ stroke: INK_MUTED }} strokeWidth={0.75} strokeDasharray="2 3" />
            {bar(za, ROOT2, zx, zy, 'var(--lib-c1)')}
            {bar(ROOT2, zb, zx, zy, 'var(--lib-c2)')}
            <HAxis sx={zx} y={zy} from={za} to={zb} ticks={[1.4, 1.41, 1.42, 1.43]} labelled={[]} />
            <circle cx={zx(ROOT2)} cy={zy} r={5} style={{ fill: isQ ? 'var(--color-paper)' : 'var(--lib-c3)', stroke: isQ ? INK : 'var(--lib-c3)' }} strokeWidth={2} />
            {F23_IN_E.map((v, i) => (
              <g key={v}>
                <line x1={zx(v)} y1={zy} x2={zx(v)} y2={zy + 8} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={2.5} />
                <HaloText x={zx(v)} y={zy + 20 + (i % 2) * 14} anchor="middle" size={11} series="lib-c1">
                  {v}
                </HaloText>
              </g>
            ))}
            {F23_UPPER.filter((v) => v <= zb).map((v, i) => (
              <g key={v}>
                <line x1={zx(v)} y1={zy - 8} x2={zx(v)} y2={zy} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={2.5} />
                <HaloText x={zx(v)} y={zy - 12 - (i % 2) * 14} anchor="middle" size={11} series="lib-c2">
                  {v}
                </HaloText>
              </g>
            ))}
          </g>
        )
      }}
    </ChartFrame>
  )
}

export function F23Fig() {
  return (
    <Fig
      id="f2-3"
      number="2.5"
      title="The same set E on two number lines: a hole in Q, a point in R."
      note="Top: rationals in E (left) and rational upper bounds (right) approach √2 from both sides, but √2 is not rational, so the upper bounds have no smallest member. Bottom: in R the least upper bound property guarantees sup E exists, and Theorem 2.9 shows it is √2."
    >
      <div className="space-y-6">
        <Panel title="E = {q > 0 : q² < 2} in ℚ (dotted: rational points only)">
          <QRAxis kind="Q" />
        </Panel>
        <Panel title="The same set in ℝ (solid)">
          <QRAxis kind="R" />
        </Panel>
      </div>
      <LegendList>
        <Key c="lib-c1">elements of E: 1.4² = 1.96, 1.41² = 1.9881, 1.414² = 1.999396 (all below 2)</Key>
        <Key c="lib-c2">upper bounds: 1.5² = 2.25, 1.42² = 2.0164, 1.415² = 2.002225 (all above 2)</Key>
        <li>√2 ≈ 1.41421356; the zoom strips cover [1.40, 1.43].</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f2-4 ───────────────────────── */

function Star({ cx, cy, r, c }: { cx: number; cy: number; r: number; c: string }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const rad = i % 2 === 0 ? r : r * 0.45
    const ang = -Math.PI / 2 + (i * Math.PI) / 5
    return `${cx + rad * Math.cos(ang)},${cy + rad * Math.sin(ang)}`
  }).join(' ')
  return <polygon points={pts} style={{ fill: c, stroke: 'var(--color-paper)' }} strokeWidth={1} />
}

export function F24Fig() {
  const inf = infFromSup(F24.supNegA)
  return (
    <Fig
      id="f2-4"
      number="2.6"
      title="Reflecting a set through 0 turns its infimum into a supremum."
      note="The negatives of the points of A form −A. Any lower bound b of A reflects to an upper bound −b of −A, so the least upper bound of −A reflects back to the greatest lower bound of A: here sup(−A) = −1 and inf A = 1."
    >
      <ChartFrame
        label="Number line from −4 to 4. A = (1, 3] is a bar with an open circle at 1 and a filled circle at 3. Its reflection −A = [−3, −1) has a filled circle at −3 and an open circle at −1. A dashed mirror line at 0. A lower bound b = 0.5 of A reflects to the upper bound −0.5 of −A. The supremum of −A is −1 and reflects to the infimum of A, which is 1."
        height={(w) => (w < 300 ? 270 : 250)}
      >
        {(W) => {
          const L = 22
          const R = W - 22
          const stack = W < 300
          const sx = (v: number) => L + ((v + 4) / 8) * (R - L)
          const y0 = 150
          const yb = 120
          const ticks = Array.from({ length: 17 }, (_, i) => -4 + i * 0.5)
          const circ = (v: number, filled: boolean, c: string) => <circle cx={sx(v)} cy={yb} r={5.5} style={{ fill: filled ? c : 'var(--color-paper)', stroke: c }} strokeWidth={2.25} />
          return (
            <g>
              <line x1={sx(0)} y1={56} x2={sx(0)} y2={y0 + 12} style={{ stroke: INK_MUTED }} strokeWidth={1.5} strokeDasharray="5 4" />
              <HaloText x={sx(0)} y={50} anchor="middle" size={12}>
                mirror x ↦ −x
              </HaloText>
              <line x1={sx(1)} y1={yb} x2={sx(3)} y2={yb} style={{ stroke: 'var(--lib-c1)' }} strokeWidth={6} />
              <line x1={sx(F24.negA[0])} y1={yb} x2={sx(F24.negA[1])} y2={yb} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={6} />
              {circ(1, false, 'var(--lib-c1)')}
              {circ(3, true, 'var(--lib-c1)')}
              {circ(-3, true, 'var(--lib-c2)')}
              {circ(-1, false, 'var(--lib-c2)')}
              <HaloText x={sx(2)} y={yb - 14} anchor="middle" size={12} series="lib-c1">
                A = (1, 3]
              </HaloText>
              <HaloText x={sx(-2)} y={yb - 14} anchor="middle" size={12} series="lib-c2">
                −A = [−3, −1)
              </HaloText>
              <HAxis sx={sx} y={y0} from={-4} to={4} ticks={ticks} labelled={[-4, -3, -2, -1, 0, 1, 2, 3, 4]} />
              {/* b and −b */}
              <Hop x1={sx(-0.5)} x2={sx(0.5)} y={y0 - 4} lift={22} c="lib-c3" width={1.5} />
              <path d={`M${sx(0.5)},${y0 - 9} l6,10 l-12,0 z`} style={{ fill: 'var(--lib-c3)' }} />
              <path d={`M${sx(-0.5)},${y0 - 9} l6,10 l-12,0 z`} style={{ fill: 'var(--lib-c3)' }} />
              {/* sup(−A) → inf A */}
              <Hop x1={sx(-1)} x2={sx(1)} y={y0 - 4} lift={42} c="lib-c4" width={1.75} />
              <Star cx={sx(-1)} cy={y0 - 4} r={9} c="var(--lib-c4)" />
              <circle cx={sx(1)} cy={y0 - 4} r={6} fill="none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={2.25} />
              {/* Narrow containers stack the four captions in two left-aligned / right-aligned pairs so none runs off the edge or collides. */}
              <HaloText x={stack ? 4 : sx(-0.5) + 10} y={200} anchor={stack ? 'start' : 'end'} size={12} series="lib-c3">
                upper bound −b of −A
              </HaloText>
              <HaloText x={stack ? W - 4 : sx(0.5) - 10} y={stack ? 218 : 200} anchor={stack ? 'end' : 'start'} size={12} series="lib-c3">
                lower bound b of A
              </HaloText>
              <HaloText x={stack ? 4 : sx(-1) + 10} y={stack ? 240 : 222} anchor={stack ? 'start' : 'end'} size={12} series="lib-c4" bold>
                sup(−A) = {M(F24.supNegA)}
              </HaloText>
              <HaloText x={stack ? W - 4 : sx(1) - 10} y={stack ? 258 : 222} anchor={stack ? 'end' : 'start'} size={12} series="lib-c4" bold>
                inf A = {inf}
              </HaloText>
            </g>
          )
        }}
      </ChartFrame>
      <LegendList>
        <Key c="lib-c1">A = {'{x : 1 < x ≤ 3}'}: open circle at 1, filled circle at 3</Key>
        <Key c="lib-c2">−A = {'{x : −3 ≤ x < −1}'}: filled circle at −3, open circle at −1</Key>
        <Key c="lib-c3" dashed>
          dotted arc: b = 0.5 and −b = −0.5 (triangles)
        </Key>
        <Key c="lib-c4">arc and star: sup(−A) = −1 reflects to inf A = 1</Key>
      </LegendList>
    </Fig>
  )
}

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'f2-1':
      return <F21Fig />
    case 'i2-1':
      return <I21Fig />
    case 'f2-2':
      return <F22Fig />
    case 'i2-2':
      return <I22Fig />
    case 'f2-3':
      return <F23Fig />
    case 'f2-4':
      return <F24Fig />
    default:
      return null
  }
}
