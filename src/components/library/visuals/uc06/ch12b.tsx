import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { Plane } from '@/components/library/viz-kit'
import { Fig, Key, LegendList, Lines } from './shared'
import { Pts } from './graph'
import { Poly2, Rect } from './analysis'
import { RejectSlider } from './guard'
import { fixedN, sig } from './math-ch07'
import {
  DEFAULT121,
  DEFAULT122,
  DEFS_SER,
  DEFS_W,
  approx122,
  bound122,
  bounds121,
  checkN122,
  cn12,
  defSer,
  defW,
  errors121,
  exact121,
  kernel12,
  termsNeeded121,
  type Fn122,
  type Ser121,
} from './math-ch12'

type Pt = [number, number]

/** y-window from data, intersected with a clip range, with an 8 % margin. */
function windowOf(vals: number[], clip: [number, number]): [number, number] {
  let lo = Infinity
  let hi = -Infinity
  for (const v of vals) {
    if (!Number.isFinite(v)) continue
    lo = Math.min(lo, v)
    hi = Math.max(hi, v)
  }
  if (!Number.isFinite(lo)) return clip
  lo = Math.max(clip[0], lo)
  hi = Math.min(clip[1], hi)
  const pad = 0.08 * (hi - lo || 1)
  return [Math.max(clip[0], lo - pad), Math.min(clip[1], hi + pad) > lo ? Math.min(clip[1], hi + pad) : lo + 1]
}

const clampTo = (pts: Pt[], w: [number, number]): Pt[] => {
  const span = w[1] - w[0]
  return pts.map(([x, y]) => [x, Math.min(w[1] + span, Math.max(w[0] - span, y))])
}

/* ───────────── i12-1 ───────────── */

export function I121Fig() {
  const [ser, setSer] = useState<Ser121>(DEFAULT121.ser)
  const [r, setR] = useState(DEFAULT121.r)
  const [n, setN] = useState(DEFAULT121.n)
  const d = defSer(ser)
  const reset = () => {
    setSer(DEFAULT121.ser)
    setR(DEFAULT121.r)
    setN(DEFAULT121.n)
  }
  const rr = Math.min(r, d.rMax)
  const ex = useMemo(() => exact121(ser, rr), [ser, rr])
  const er = useMemo(() => errors121(ser, ex, n), [ser, ex, n])
  const b = bounds121(ser, rr, n)
  const terms = useMemo(() => termsNeeded121(ser, rr), [ser, rr])
  const divergent = er.ed === null
  const topPts = useMemo(() => ex.x.map((x, i) => [x, ex.f[i]] as Pt), [ex])
  const topS = useMemo(() => ex.x.map((x, i) => [x, er.s[i]] as Pt), [ex, er])
  const botPts = useMemo(() => ex.x.flatMap((x, i) => (ex.fd[i] === null ? [] : [[x, ex.fd[i] as number] as Pt])), [ex])
  const botS = useMemo(() => ex.x.map((x, i) => [x, er.sd[i]] as Pt), [ex, er])
  const wTop = windowOf([...ex.f, ...er.s], d.yClip)
  const wBot = windowOf([...(ex.fd.filter((v) => v !== null) as number[]), ...er.sd], d.yClip)
  const xw: [number, number] = [-rr * 1.06, rr * 1.06]
  const rho = d.rho
  const showRho = Number.isFinite(rho) && rho <= xw[1]
  const reject = (v: number): string | null => {
    if (!Number.isFinite(v)) return 'r must be a number'
    if (ser === 'A' && v >= 1) return 'r must be less than the radius ρ = 1 — the series does not converge uniformly on (−1, 1)'
    if (v > d.rMax + 1e-9) return `r must be at most ${d.rMax.toFixed(2)}`
    return null
  }
  const tick = rr <= 0.5 ? 0.1 : rr <= 1.2 ? 0.25 : 0.5
  const termsText = terms === null ? '> 20000' : String(terms)
  return (
    <Fig
      id="i12-1"
      number="12.4"
      kind="Interactive"
      title="A power series converges uniformly on every closed interval strictly inside its radius, and so does its derived series."
      note="Top: a power series and its n-th partial sum on [−r, r]; bottom: the same for the derived series. The readouts compare the actual largest error with the M-test tail bound. Move r towards the radius to see uniform convergence degrade at the edge."
    >
      <ControlGrid max={2}>
        <div className="grid content-start gap-2">
          <span className="text-sm text-ink">Series</span>
          <Toggle label="Series" options={DEFS_SER.map((s) => ({ value: s.id, label: s.id }))} value={ser} onChange={(v) => setSer(v as Ser121)} />
          <span className="text-xs text-ink-muted">{d.label}</span>
        </div>
        <div />
        <RejectSlider key={ser} label="Half-width r" value={rr} min={0.05} max={d.rMax} step={0.01} onChange={setR} format={(v) => fixedN(v, 2)} reject={reject} />
        <SliderField label="Degree n" value={n} min={1} max={200} step={1} onChange={setN} format={(v) => String(v)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5 grid gap-6">
        <Plane x={xw} y={wTop} equal={false} aspect={0.5} tickStep={[tick, Math.max(0.5, Math.round((wTop[1] - wTop[0]) / 5))]} axisLabels={['x', 'f']} label={`Top: the sum f of series ${ser} and its partial sum of degree ${n} on [−${fixedN(rr, 2)}, ${fixedN(rr, 2)}]. The largest error is ${sig(er.e, 6)}.`}>
          <Poly2 pts={clampTo([...topPts, ...[...topS].reverse()], wTop)} fill="lib-c3" fillOpacity={0.3} />
          <Pts pts={topPts} series="lib-c1" width={2.4} />
          <Pts pts={topS} series="lib-c2" width={2} />
          {showRho ? <Pts pts={[[rho, wTop[0]], [rho, wTop[1]]]} series="lib-c4" dashed width={1.2} /> : null}
          {showRho ? <Pts pts={[[-rho, wTop[0]], [-rho, wTop[1]]]} series="lib-c4" dashed width={1.2} /> : null}
          <Rect x0={-rr} x1={rr} y0={wTop[0]} y1={wTop[0] + 0.02 * (wTop[1] - wTop[0])} fill="lib-c2" fillOpacity={0.7} />
        </Plane>
        <Plane x={xw} y={wBot} equal={false} aspect={0.5} tickStep={[tick, Math.max(0.5, Math.round((wBot[1] - wBot[0]) / 5))]} axisLabels={['x', "f′"]} label={`Bottom: the derived series and its partial sum ${divergent ? '(the derived series diverges at x = 1, so only the partial sum is drawn)' : `with largest error ${sig(er.ed ?? 0, 6)}`}.`}>
          {!divergent ? <Poly2 pts={clampTo([...botPts, ...[...botS].reverse()], wBot)} fill="lib-c3" fillOpacity={0.3} /> : null}
          {!divergent ? <Pts pts={botPts} series="lib-c1" width={2.4} /> : null}
          {divergent ? <Pts pts={botPts} series="lib-c1" width={2.4} /> : null}
          <Pts pts={botS} series="lib-c2" width={2} />
          {showRho ? <Pts pts={[[rho, wBot[0]], [rho, wBot[1]]]} series="lib-c4" dashed width={1.2} /> : null}
          {showRho ? <Pts pts={[[-rho, wBot[0]], [-rho, wBot[1]]]} series="lib-c4" dashed width={1.2} /> : null}
          <Rect x0={-rr} x1={rr} y0={wBot[0]} y1={wBot[0] + 0.02 * (wBot[1] - wBot[0])} fill="lib-c2" fillOpacity={0.7} />
        </Plane>
      </div>
      <LegendList>
        <Key c="lib-c1">f (top) and f′ (bottom), the sums of the series</Key>
        <Key c="lib-c2">partial sum sₙ and derived partial sum sₙ′; the bar on the x-axis marks [−r, r]</Key>
        <Key c="lib-c3" box>error between them</Key>
        {Number.isFinite(rho) ? <Key c="lib-c4" dashed>x = ±ρ = ±1 (radius of convergence)</Key> : null}
      </LegendList>
      <div className="mt-4">
        <StatGrid cols={2}>
          <Stat label="largest error of sₙ on [−r, r] =" value={sig(er.e, 6)} />
          <Stat label="M-test bound =" value={sig(b.B, 6)} />
          <Stat label="largest error of sₙ′ =" value={divergent ? 'diverges' : sig(er.ed ?? 0, 6)} sub={divergent ? 'diverges (harmonic series at x = 1)' : undefined} />
          <Stat label="M-test bound for derived series =" value={b.Bd === null ? 'diverges' : sig(b.Bd, 6)} sub={b.Bd === null ? 'diverges (harmonic series at x = 1)' : undefined} />
          <Stat label="terms needed for error < 0.01 =" value={termsText} />
        </StatGrid>
      </div>
      <Lines>
        <p>{er.e <= b.B * (1 + 1e-9) + 1e-12 ? '✓ the actual error is below the M-test bound' : 'the actual error is at the M-test bound up to rounding'}</p>
      </Lines>
    </Fig>
  )
}

/* ───────────── i12-2 ───────────── */

export function I122Fig() {
  const [fn, setFn] = useState<Fn122>(DEFAULT122.fn)
  const [n, setN] = useState(DEFAULT122.n)
  const [delta, setDelta] = useState(DEFAULT122.delta)
  const reset = () => {
    setFn(DEFAULT122.fn)
    setN(DEFAULT122.n)
    setDelta(DEFAULT122.delta)
  }
  const d = defW(fn)
  const ap = useMemo(() => approx122(fn, n), [fn, n])
  const bd = useMemo(() => bound122(fn, n, delta), [fn, n, delta])
  const cN = cn12(n)
  const q = useMemo(() => Array.from({ length: 401 }, (_, i) => -1 + (2 * i) / 400).map((t) => [t, kernel12(n, t)] as Pt), [n])
  const fPts = ap.xs.map((x, i) => [x, ap.f[i]] as Pt)
  const pPts = ap.xs.map((x, i) => [x, ap.P[i]] as Pt)
  const inner = q.filter((p) => Math.abs(p[0]) <= delta)
  const left = q.filter((p) => p[0] <= -delta)
  const right = q.filter((p) => p[0] >= delta)
  const farText = bd.useless ? '> 10^6 (bound useless for this n and δ)' : fixedN(bd.far, 6)
  return (
    <Fig
      id="i12-2"
      number="12.5"
      kind="Interactive"
      title="The Weierstrass polynomials Pₙ average f against Qₙ and converge to f uniformly, slowly at corners."
      note="Top: the chosen function and its Weierstrass polynomial Pₙ. Bottom: the kernel Qₙ, with the middle strip |t| ≤ δ used in the proof. The readouts compare the actual error with the two terms of the proof’s bound; the error is largest where f bends most sharply."
    >
      <ControlGrid max={2}>
        <div className="grid content-start gap-2">
          <span className="text-sm text-ink">Function</span>
          <Toggle label="Function" options={DEFS_W.map((f) => ({ value: f.id, label: f.id }))} value={fn} onChange={(v) => setFn(v as Fn122)} />
          <span className="text-xs text-ink-muted">{d.label}</span>
        </div>
        <div />
        <RejectSlider label="Degree n" value={n} min={1} max={2000} step={1} onChange={setN} format={(v) => String(v)} reject={(v) => checkN122(v)} />
        <SliderField label="Strip half-width δ" value={delta} min={0.01} max={0.99} step={0.01} onChange={setDelta} format={(v) => fixedN(v, 2)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5 grid gap-6">
        <Plane x={[0, 1]} y={[-0.1, 1.1]} equal={false} aspect={0.5} tickStep={[0.2, 0.25]} axisLabels={['x', 'y']} label={`Top: the function ${d.label} (extended by 0) and its Weierstrass polynomial P_${n}. The largest error is ${sig(ap.e, 4)} at x = ${fixedN(ap.eAt, 3)}.`}>
          <Poly2 pts={[...fPts, ...[...pPts].reverse()]} fill="lib-c3" fillOpacity={0.3} />
          <Pts pts={fPts} series="lib-c1" width={2.4} />
          <Pts pts={pPts} series="lib-c2" width={2.2} />
        </Plane>
        <Plane x={[-1, 1]} y={[0, cN * 1.08]} equal={false} aspect={0.4} tickStep={[0.25, cN > 3 ? 1 : 0.5]} axisLabels={['t', 'Q']} label={`Bottom: the kernel Q_${n} on −1 to 1 with peak ${fixedN(cN, 4)}; the strip |t| ≤ ${fixedN(delta, 2)} is shaded and holds mass ${fixedN(bd.m, 6)}.`}>
          <Rect x0={-delta} x1={delta} y0={0} y1={cN * 1.08} fill="lib-c3" fillOpacity={0.2} />
          <Pts pts={inner} series="lib-c1" width={2.4} />
          <Pts pts={left} series="lib-c4" width={2.4} />
          <Pts pts={right} series="lib-c4" width={2.4} />
        </Plane>
      </div>
      <LegendList>
        <Key c="lib-c1">f (top); Qₙ inside the strip (bottom)</Key>
        <Key c="lib-c2">Pₙ(x) = ∫ f(x + t) Qₙ(t) dt</Key>
        <Key c="lib-c3" box>difference |Pₙ − f| (top); strip |t| ≤ δ (bottom)</Key>
        <Key c="lib-c4">Qₙ outside the strip</Key>
      </LegendList>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="largest error max|Pₙ − f| =" value={sig(ap.e, 4)} sub={`at x = ${fixedN(ap.eAt, 3)}; Pₙ there = ${fixedN(ap.P[Math.round(ap.eAt * 200)], 5)}`} />
          <Stat label="mass of Qₙ inside [−δ, δ] =" value={fixedN(bd.m, 6)} />
          <Stat label="near term ω(δ) =" value={fixedN(bd.near, 6)} />
          <Stat label="far term 4C√n(1 − δ²)ⁿ =" value={farText} />
          <Stat label="proof’s bound =" value={bd.useless ? '> 10^6' : fixedN(bd.total, 6)} />
        </StatGrid>
      </div>
      <Lines>
        <p>{ap.e <= bd.total + 1e-9 ? '✓ the actual error is below the proof’s bound' : 'the actual error exceeds the bound (rounding)'}</p>
      </Lines>
    </Fig>
  )
}
