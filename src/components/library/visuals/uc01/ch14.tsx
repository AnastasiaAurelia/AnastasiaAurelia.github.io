import { useId, useMemo, useState } from 'react'
import { ResetButton, SliderField, Toggle } from '@/components/long-form/chart-kit'
import {
  ActionButton,
  ButtonRow,
  CellGrid,
  Dot,
  LegendItem,
  ParamPlot,
  Plane,
  PlaneText,
  PolyLine,
  Segment,
  fmt,
  usePlane,
  type TextCell,
  type Vec2,
} from '@/components/library/viz-kit'
import { Fig, LegendList, Lines, Panel, PanelGrid } from './shared'
import {
  analyze141,
  count142,
  eighthRoots,
  entryText,
  factors142,
  fmtComplex,
  FOURTH_ROOT_LABELS,
  groupDec1,
  groupInt,
  I141_PRESETS,
  I142_DEFAULT_P,
  isTwiddleCell,
  nonzeroCount,
  parseComponent,
  selfTWarning,
  squareTarget,
  type C,
} from './math-ch14'

const SUP_DIGITS: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
const sup = (n: number): string => String(n).replace(/\d/g, (d) => SUP_DIGITS[d])

/* ───────────────────────── f14-1 ───────────────────────── */

const UNIT_CIRCLE = (t: number): Vec2 => [Math.cos(t), Math.sin(t)]

/** Anchor/offset for a label just outside the point at angle `deg`; the axis points use middle anchors so labels stay inside the window. */
function radialLabel(deg: number, push = 15): { anchor: 'start' | 'middle' | 'end'; offset: Vec2 } {
  const c = Math.cos((deg * Math.PI) / 180)
  const s = Math.sin((deg * Math.PI) / 180)
  const d = ((deg % 360) + 360) % 360
  if (d === 0 || d === 180) return { anchor: 'middle', offset: [0, -push + 2] }
  if (d === 90) return { anchor: 'start', offset: [10, 4] }
  if (d === 270) return { anchor: 'start', offset: [10, 4] }
  return { anchor: c > 0 ? 'start' : 'end', offset: [c * push * 0.6 + (c > 0 ? 4 : -4), -s * push + 4] }
}

function F141() {
  const roots = useMemo(() => eighthRoots(), [])
  const sumRe = roots.reduce((s, r) => s + r.w[0], 0)
  const sumIm = roots.reduce((s, r) => s + r.w[1], 0)
  return (
    <Fig
      id="f14-1"
      number="14.2"
      title="The eight eighth roots of 1 round the unit circle, and squaring folds them onto the four fourth roots."
      note="Left: the eight powers of W = e^{2πi/8} lie on the unit circle, 45° apart. Right: squaring each one doubles its angle, so the eight points land two at a time on the four fourth roots of 1. The same collapse in size (8 to 4, 64 to 32) is what lets F₂ₘ be built from two copies of Fₘ."
    >
      <PanelGrid>
        <Panel title="n = 8: the powers of W = e^{2πi/8}" footer={<p>The eight vectors add up to 0 (computed sum: {fmt(sumRe, 3)} + {fmt(sumIm, 3)}i).</p>}>
          <Plane x={[-1.4, 1.4]} y={[-1.4, 1.4]} tickStep={0.5} maxHeight={400} axisLabels={['Re', 'Im']} label="Complex plane with the unit circle and the eight powers W^0 to W^7 of W = e^{2πi/8} at angles 0, 45, 90, 135, 180, 225, 270 and 315 degrees; W^1 is highlighted and a dashed arc marks the 45 degree step">
            <ParamPlot p={UNIT_CIRCLE} t={[0, 2 * Math.PI]} muted width={1.25} />
            <ParamPlot p={(t) => [0.4 * Math.cos(t), 0.4 * Math.sin(t)]} t={[0, Math.PI / 4]} series="lib-c3" dashed width={2} samples={40} />
            <PlaneText at={[0.12, -0.17]} anchor="start" className="fill-ink text-[12px]">2π/8 = 45°</PlaneText>
            {roots.map((r) => {
              const lab = radialLabel(r.deg)
              const hi = r.k === 1
              return (
                <g key={r.k}>
                  <Dot at={r.w} className={hi ? 'fill-[var(--lib-c4)]' : 'fill-[var(--lib-c1)]'} r={hi ? 6.5 : 5} />
                  <PlaneText at={r.w} anchor={lab.anchor} offset={lab.offset} className="fill-ink text-[12px]">
                    {r.k === 0 ? 'W⁰ = 1' : `W${sup(r.k)}`}
                  </PlaneText>
                </g>
              )
            })}
          </Plane>
        </Panel>
        <Panel title="squared: the fourth roots of 1 (W₄ = i)" footer={<p>Every image point is hit twice: (W^k)² = W^2k, and W⁸ = 1.</p>}>
          <Plane x={[-1.4, 1.4]} y={[-1.4, 1.4]} tickStep={0.5} maxHeight={400} axisLabels={['Re', 'Im']} label="Complex plane with the unit circle and the four fourth roots of 1, 1, i, −1 and −i, each marked times two because two of the eight roots square to it">
            <ParamPlot p={UNIT_CIRCLE} t={[0, 2 * Math.PI]} muted width={1.25} />
            {[0, 1, 2, 3].map((j) => {
              const p: Vec2 = [Math.cos((Math.PI * j) / 2), Math.sin((Math.PI * j) / 2)]
              const lab = radialLabel(90 * j)
              return (
                <g key={j}>
                  <Dot at={[Math.round(p[0]), Math.round(p[1])]} className="fill-[var(--lib-c2)]" r={6} />
                  <PlaneText at={[Math.round(p[0]), Math.round(p[1])]} anchor={lab.anchor} offset={lab.offset} className="fill-ink text-[12px]">
                    {FOURTH_ROOT_LABELS[j]} ×2
                  </PlaneText>
                </g>
              )
            })}
          </Plane>
        </Panel>
      </PanelGrid>
      <div className="mt-4">
        <p className="label-mono mb-2 text-ink-muted">where each W^k goes when squared</p>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-1 font-mono text-sm text-ink @min-[30rem]:grid-cols-4" aria-label="Squaring map">
          {roots.map((r) => (
            <li key={r.k}>
              W{sup(r.k)} → {FOURTH_ROOT_LABELS[squareTarget(r.k)]}
            </li>
          ))}
        </ul>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">the eight roots; the highlighted one (purple) is W = W¹</LegendItem>
        <LegendItem series="lib-c2">the four fourth roots of 1, each reached twice</LegendItem>
        <LegendItem series="lib-c3">the 45° step from W⁰ to W¹</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f14-2 ───────────────────────── */

function SparsePanel({ factor }: { factor: ReturnType<typeof factors142>[number] }) {
  const cells: TextCell[][] = factor.m.map((row) =>
    row.map((z, j) => {
      const text = entryText(z, factor.block > 0)
      if (text === null) return { text: '' }
      const twiddle = isTwiddleCell(factor.block, j)
      return { text, tint: twiddle ? 'lib-c2' : 'lib-c1', opacity: twiddle ? 0.45 : 0.3 }
    }),
  )
  return (
    <Plane x={[-0.9, 8.1]} y={[-0.1, 8.9]} bare maxHeight={300} label={`${factor.name}: an 8 by 8 grid with ${nonzeroCount(factor.m)} filled cells where the entry is not zero`}>
      <CellGrid cells={cells} x0={0} yTop={8} font={11} />
      {Array.from({ length: 8 }, (_, k) => (
        <g key={k}>
          <PlaneText at={[k + 0.5, 8.0]} anchor="middle" offset={[0, -3]} className="fill-ink-muted text-[11px]">{k}</PlaneText>
          <PlaneText at={[-0.15, 7.5 - k]} anchor="end" offset={[0, 4]} className="fill-ink-muted text-[11px]">{k}</PlaneText>
        </g>
      ))}
    </Plane>
  )
}

function F142() {
  const facs = useMemo(() => factors142(), [])
  const total = facs.reduce((s, f) => s + (f.id === 'F8' ? 0 : f.mults), 0)
  return (
    <Fig
      id="f14-2"
      number="14.3"
      title="F₈ is full, but it factors into three sparse matrices and a permutation."
      note="Each grid is an 8 by 8 matrix, with a filled cell wherever an entry is not zero. The full Fourier matrix F₈ (left) equals the product of the three sparse matrices S₈, S₄, S₂ and the permutation P. Twiddle factors (powers of W) are coloured; all other nonzero entries are 1 or −1. The bar compares the multiplication counts, 64 against 12."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-x-4 gap-y-8 @min-[34rem]:grid-cols-2 @min-[62rem]:grid-cols-3">
          {facs.map((f) => (
            <Panel key={f.id} title={`${f.op ? `${f.op} ` : ''}${f.name}`} footer={<p>{f.label}</p>}>
              <SparsePanel factor={f} />
            </Panel>
          ))}
        </div>
      </div>
      <div className="mt-6" role="img" aria-label={`Multiplication counts to scale: direct 64, FFT ${total}`}>
        <p className="label-mono mb-2 text-ink-muted">complex multiplications, to scale</p>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-3">
            <span className="w-24 shrink-0 text-ink">64 (direct)</span>
            <span className="h-4 rounded-[2px]" style={{ width: '100%', maxWidth: '100%', background: 'var(--lib-c1)', opacity: 0.8 }} />
          </div>
          <div className="flex items-center gap-3">
            <span className="w-24 shrink-0 text-ink">{total} (FFT)</span>
            <span className="h-4 rounded-[2px]" style={{ width: `${(total / 64) * 100}%`, background: 'var(--lib-c2)', opacity: 0.8 }} />
          </div>
        </div>
      </div>
      <Lines>
        <p className="font-mono">F₈ = S₈ S₄ S₂ P (checked to machine precision). Multiplications by twiddle entries: 4 + 2 × 2 + 4 × 1 = {total} = (8/2) log₂ 8; direct multiplication needs 64.</p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">entries 1 and −1, and every entry of F₈</LegendItem>
        <LegendItem series="lib-c2">twiddle factors: powers of W = e^(2πi/8)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i14-1 ───────────────────────── */

type Fields = { y: string[]; x: string[] }
const toFields = (y: C[], x: C[]): Fields => ({ y: y.flatMap((z) => [String(z[0]), String(z[1])]), x: x.flatMap((z) => [String(z[0]), String(z[1])]) })
const PRESET0 = I141_PRESETS[0]

function parseVec(raw: string[], n: number): C[] | null {
  const out: C[] = []
  for (let k = 0; k < n; k++) {
    const re = parseComponent(raw[2 * k])
    const im = parseComponent(raw[2 * k + 1])
    if (re === null || im === null) return null
    out.push([re, im])
  }
  return out
}

function ComponentBars({ v, series, label }: { v: C[]; series: 'lib-c1' | 'lib-c2'; label: string }) {
  const pid = useId().replace(/:/g, '')
  return (
    <Plane x={[0, 3.2]} y={[-5.6, 5.6]} equal={false} aspect={0.5} maxHeight={150} bare label={`${label}: bars for the real parts (solid) and imaginary parts (hatched) of ${v.map((z) => fmtComplex(z)).join(', ')}`}>
      <defs>
        <pattern id={pid} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="6" style={{ stroke: `var(--${series})` }} strokeWidth="2" />
        </pattern>
      </defs>
      <Segment a={[0, 0]} b={[3.2, 0]} className="stroke-ink-muted" width={1.25} />
      {v.map((z, k) => (
        <g key={k}>
          <Bar x0={0.15 + k * 1.05} w={0.4} value={z[0]} fill={`var(--${series})`} fillOpacity={0.6} stroke={`var(--${series})`} />
          <Bar x0={0.15 + k * 1.05 + 0.45} w={0.4} value={z[1]} fill={`url(#${pid})`} fillOpacity={1} stroke={`var(--${series})`} />
          <PlaneText at={[0.15 + k * 1.05 + 0.45, -5.6]} anchor="middle" offset={[0, -3]} className="fill-ink-muted text-[11px]">{`${k + 1}`}</PlaneText>
        </g>
      ))}
      <PlaneText at={[3.15, 5.6]} anchor="end" offset={[0, 12]} className="fill-ink-muted text-[11px]">Re solid, Im hatched</PlaneText>
    </Plane>
  )
}

function Bar({ x0, w, value, fill, fillOpacity, stroke }: { x0: number; w: number; value: number; fill: string; fillOpacity: number; stroke: string }) {
  const { sx, sy } = usePlane()
  const top = Math.max(value, 0)
  const bottom = Math.min(value, 0)
  return <rect x={sx(x0)} y={sy(top)} width={sx(x0 + w) - sx(x0)} height={Math.max(1, sy(bottom) - sy(top))} style={{ fill, fillOpacity, stroke }} strokeWidth={1.25} />
}

function I141() {
  const [n, setN] = useState<2 | 3>(2)
  const [f, setF] = useState<Fields>(() => toFields(PRESET0.y, PRESET0.x))
  const y = parseVec(f.y, n)
  const x = parseVec(f.x, n)
  const r = useMemo(() => (y && x ? analyze141(y, x) : null), [y, x])
  const setField = (who: 'y' | 'x', idx: number, v: string) => setF((p) => ({ ...p, [who]: p[who].map((s, i) => (i === idx ? v : s)) }))
  const reset = () => {
    setN(2)
    setF(toFields(PRESET0.y, PRESET0.x))
  }
  const warn = (t: C | undefined, name: string): string | null => {
    if (!t) return null
    const w = selfTWarning(t)
    return w ? `${name}ᵀ${name} is not a length: it is ${w}` : null
  }
  const warnings = r ? [!r.yZero ? warn(r.yTy, 'y') : null, !r.xZero ? warn(r.xTx, 'x') : null].filter(Boolean) : []
  const field = (who: 'y' | 'x', k: number, part: 0 | 1) => {
    const idx = 2 * k + part
    const raw = f[who][idx]
    const bad = parseComponent(raw) === null
    return (
      <label key={`${who}${idx}`} className="flex items-center gap-2 text-sm text-ink">
        <span className="w-14 shrink-0 font-mono text-ink-muted">{part === 0 ? 'Re' : 'Im'} {who}{k + 1}</span>
        <input
          type="text"
          inputMode="decimal"
          value={raw}
          aria-invalid={bad || undefined}
          aria-label={`${part === 0 ? 'Real' : 'Imaginary'} part of ${who}${k + 1}, between −5 and 5`}
          onChange={(e) => setField(who, idx, e.target.value)}
          className="lib-matrix-cell w-20"
        />
      </label>
    )
  }
  return (
    <Fig
      id="i14-1"
      number="14.1"
      kind="Interactive"
      title="Conjugate or not: lengths and inner products of complex vectors."
      note="Each vector has complex entries (real part and imaginary part). The correct inner product conjugates the first vector; the wrong one does not. Changing the entries shows that only the conjugated version is a length (never negative or zero for a nonzero vector) and that swapping y and x conjugates the answer."
    >
      <div className="flex flex-wrap items-center gap-3">
        <Toggle label="Dimension" value={String(n)} onChange={(v) => setN(v === '3' ? 3 : 2)} options={[{ value: '2', label: 'n = 2' }, { value: '3', label: 'n = 3' }]} />
      </div>
      <div className="@container mt-4">
        <div className="grid grid-cols-1 gap-6 @min-[34rem]:grid-cols-2">
          {(['y', 'x'] as const).map((who, wi) => (
            <div key={who} className="min-w-0">
              <p className="label-mono mb-2 flex items-center gap-2 text-ink-muted">
                <span aria-hidden="true" className="inline-block h-2.5 w-5 rounded-[2px]" style={{ background: wi === 0 ? 'var(--lib-c1)' : 'var(--lib-c2)' }} />
                vector {who}
              </p>
              <div className="grid grid-cols-1 gap-2 @min-[20rem]:grid-cols-2">
                {Array.from({ length: n }, (_, k) => [field(who, k, 0), field(who, k, 1)])}
              </div>
              {(who === 'y' ? y : x) ? <ComponentBars v={(who === 'y' ? y : x)!} series={wi === 0 ? 'lib-c1' : 'lib-c2'} label={`Components of ${who}`} /> : null}
            </div>
          ))}
        </div>
      </div>
      <ButtonRow label="Presets">
        {I141_PRESETS.map((p) => (
          <ActionButton
            key={p.id}
            onClick={() => {
              setN(p.n)
              setF(toFields(p.y, p.x))
            }}
          >
            {p.label}
          </ActionButton>
        ))}
        <ResetButton onClick={reset} />
      </ButtonRow>
      {!r ? (
        <p className="mt-4 text-sm font-semibold text-accent" role="status" aria-live="polite">enter numbers (each field a number between −5 and 5)</p>
      ) : (
        <>
          <div className="@container mt-5">
            <div className="grid grid-cols-1 gap-4 @min-[34rem]:grid-cols-2" aria-live="polite">
              <div className="rounded-sm border px-4 py-3" style={{ borderColor: 'var(--lib-c1)' }}>
                <p className="label-mono mb-2" style={{ color: 'var(--lib-c1)' }}>with the conjugate (correct)</p>
                <dl className="space-y-1 font-mono text-sm text-ink">
                  <Row k="yᴴx" v={fmtComplex(r.yHx)} />
                  <Row k="xᴴy" v={fmtComplex(r.xHy)} />
                  <Row k="‖y‖² = yᴴy" v={fmt(r.yy, 3)} />
                  <Row k="‖x‖² = xᴴx" v={fmt(r.xx, 3)} />
                </dl>
              </div>
              <div className="rounded-sm border px-4 py-3" style={{ borderColor: 'var(--lib-c2)' }}>
                <p className="label-mono mb-2" style={{ color: 'var(--lib-c2)' }}>without the conjugate (wrong)</p>
                <dl className="space-y-1 font-mono text-sm text-ink">
                  <Row k="yᵀx" v={fmtComplex(r.yTx)} />
                  <Row k="yᵀy" v={fmtComplex(r.yTy)} />
                  <Row k="xᵀx" v={fmtComplex(r.xTx)} />
                </dl>
              </div>
            </div>
          </div>
          <Lines>
            {r.yZero || r.xZero ? (
              <p className="font-semibold">zero vector: the length is 0 and every inner product is 0; orthogonality is not meaningful</p>
            ) : (
              <p className="font-semibold">{r.orthogonal ? 'y and x are orthogonal' : 'not orthogonal'} (from yᴴx = {fmtComplex(r.yHx)})</p>
            )}
            {warnings.map((w) => (
              <p key={w} className="font-semibold" style={{ color: 'var(--lib-c2)' }}>{w}</p>
            ))}
            <p className="font-mono">|yᴴx| = {fmt(r.csLeft, 3)} ≤ ‖y‖ ‖x‖ = {fmt(r.csRight, 3)}</p>
          </Lines>
        </>
      )}
    </Fig>
  )
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex flex-wrap justify-between gap-x-4">
      <dt className="text-ink-muted">{k}</dt>
      <dd className="break-words">{v}</dd>
    </div>
  )
}

/* ───────────────────────── i14-2 ───────────────────────── */

const LOG_TICKS_Y = [0, 2, 4, 6, 8, 10, 12]
const X_TICKS = [1, 5, 10, 15, 20]

function CountChart({ p }: { p: number }) {
  const pts = (key: 'direct' | 'fft'): Vec2[] => Array.from({ length: 20 }, (_, i) => [i + 1, Math.log10(count142(i + 1)[key])])
  const c = count142(p)
  const guide = (
    <>
      <Segment a={[p, -0.4]} b={[p, 12.4]} className="stroke-[var(--lib-c4)]" dashed width={1.75} />
      <Dot at={[p, Math.log10(c.direct)]} className="fill-[var(--lib-c1)]" r={6} />
      <Dot at={[p, Math.log10(c.fft)]} className="fill-[var(--lib-c2)]" r={6} />
    </>
  )
  return (
    <Plane x={[0.4, 20.8]} y={[-0.4, 12.4]} equal={false} aspect={0.62} maxHeight={380} bare label={`Log-log chart of complex multiplications against n = 2^p for p from 1 to 20: the direct product (n squared, upper curve) and the FFT ((n/2) log2 n, lower curve). Marker at n = ${groupInt(c.n)}: direct ${groupInt(c.direct)}, FFT ${groupInt(c.fft)}`}>
      {LOG_TICKS_Y.map((t) => (
        <g key={`y${t}`}>
          <Segment a={[0.4, t]} b={[20.8, t]} className="stroke-line" width={1} />
          <PlaneText at={[0.4, t]} anchor="end" offset={[-4, 4]} className="fill-ink-muted text-[11px]">{t === 0 ? '1' : `10${sup(t)}`}</PlaneText>
        </g>
      ))}
      {X_TICKS.map((t) => (
        <g key={`x${t}`}>
          <Segment a={[t, -0.4]} b={[t, 12.4]} className="stroke-line" width={1} />
          <PlaneText at={[t, -0.4]} anchor="middle" offset={[0, -4]} className="fill-ink-muted text-[11px]">{`2${sup(t)}`}</PlaneText>
        </g>
      ))}
      <Segment a={[0.4, -0.4]} b={[20.8, -0.4]} className="stroke-ink-muted" width={1.25} />
      <Segment a={[0.4, -0.4]} b={[0.4, 12.4]} className="stroke-ink-muted" width={1.25} />
      <PolyLine pts={pts('direct')} series="lib-c1" width={2.25} />
      <PolyLine pts={pts('fft')} series="lib-c2" width={2.25} />
      {pts('direct').map((q, i) => <Dot key={`d${i}`} at={q} className="fill-[var(--lib-c1)]" r={2.5} />)}
      {pts('fft').map((q, i) => <Dot key={`f${i}`} at={q} className="fill-[var(--lib-c2)]" r={2.5} />)}
      {guide}
      <PlaneText at={[12.6, 7.6]} series="lib-c1" anchor="start" offset={[8, 4]}>n²</PlaneText>
      <PlaneText at={[13.6, 4.4]} series="lib-c2" anchor="start" offset={[6, 20]}>(n/2) log₂ n</PlaneText>
    </Plane>
  )
}

function I142() {
  const [p, setP] = useState(I142_DEFAULT_P)
  const [recur, setRecur] = useState(true)
  const c = count142(p)
  const reset = () => {
    setP(I142_DEFAULT_P)
    setRecur(true)
  }
  const barsOk = c.p <= 6
  return (
    <Fig
      id="i14-2"
      number="14.4"
      kind="Interactive"
      title="How many multiplications? Direct Fourier matrix against the FFT."
      note="The horizontal axis is the size n = 2^p of the transform and the vertical axis counts complex multiplications, both on logarithmic scales. The upper curve is the direct product by the full Fourier matrix (n²); the lower curve is the FFT ((n/2) log₂ n). Only multiplications are counted, as in Lecture 26."
    >
      <CountChart p={c.p} />
      <div className="mt-5">
        <SliderField label="Size exponent p" value={c.p} min={1} max={20} step={1} onChange={(v) => setP(Math.round(v))} format={(v) => `p = ${v}, n = ${groupInt(2 ** v)}`} unit="n = 2^p" />
      </div>
      <ButtonRow label="Options">
        <ActionButton pressed={recur} onClick={() => setRecur((v) => !v)}>also run the recursion</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[18rem] border-collapse text-sm">
          <tbody aria-live="polite" className="font-mono">
            <TRow k="n" v={groupInt(c.n)} />
            <TRow k="n² (direct)" v={groupInt(c.direct)} colour="lib-c1" />
            <TRow k="C(n) = (n/2) log₂ n (FFT)" v={groupInt(c.fft)} colour="lib-c2" />
            <TRow k="ratio n² / C(n)" v={groupDec1(c.ratio)} />
            <TRow k="levels" v={String(c.levels)} />
            <TRow k="fix-ups per level, n/2" v={groupInt(c.perLevel)} />
          </tbody>
        </table>
      </div>
      <Lines>
        {recur ? (
          c.agrees ? <p>recurrence agrees with formula: yes (C(2m) = 2C(m) + m gives {groupInt(c.recurrence)})</p> : <p className="font-semibold" style={{ color: 'var(--lib-c2)' }}>MISMATCH: the recurrence gives {groupInt(c.recurrence)}, the formula {groupInt(c.fft)}</p>
        ) : (
          <p className="text-ink-muted">recursion not run</p>
        )}
        {c.p === 1 ? <p>for n = 2 the FFT is the single product F₂</p> : null}
      </Lines>
      <div className="mt-4">
        <p className="label-mono mb-2 text-ink-muted">bars (linear scale)</p>
        {barsOk ? (
          <div className="space-y-2 text-sm" role="img" aria-label={`Bars to scale: direct ${c.direct}, FFT ${c.fft}`}>
            <div className="flex items-center gap-3">
              <span className="w-16 shrink-0 text-ink">direct</span>
              <span className="h-4 rounded-[2px]" style={{ width: '100%', background: 'var(--lib-c1)', opacity: 0.8 }} />
            </div>
            <div className="flex items-center gap-3">
              <span className="w-16 shrink-0 text-ink">FFT</span>
              <span className="h-4 rounded-[2px]" style={{ width: `${(c.fft / c.direct) * 100}%`, minWidth: 2, background: 'var(--lib-c2)', opacity: 0.8 }} />
            </div>
          </div>
        ) : (
          <p className="text-sm text-ink-muted">bars not drawn to scale</p>
        )}
      </div>
      <LegendList>
        <LegendItem series="lib-c1">direct: n² multiplications</LegendItem>
        <LegendItem series="lib-c2">FFT: (n/2) log₂ n multiplications</LegendItem>
        <LegendItem series="lib-c4">the chosen n (dashed guide); only complex multiplications are counted</LegendItem>
      </LegendList>
    </Fig>
  )
}

function TRow({ k, v, colour }: { k: string; v: string; colour?: 'lib-c1' | 'lib-c2' }) {
  return (
    <tr className="border-b border-line">
      <th scope="row" className="py-1 pr-3 text-left font-normal text-ink-muted" style={colour ? { color: `var(--${colour})` } : undefined}>{k}</th>
      <td className="py-1 text-right text-ink">{v}</td>
    </tr>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch14Visual({ id }: { id: string }) {
  switch (id) {
    case 'i14-1':
      return <I141 />
    case 'f14-1':
      return <F141 />
    case 'f14-2':
      return <F142 />
    case 'i14-2':
      return <I142 />
    default:
      return null
  }
}
