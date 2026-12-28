import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { DragPoint, Plane } from '@/components/library/viz-kit'
import { Fig, HaloText, Key, LegendList, Lines, Panel, PanelGrid } from './shared'
import { Fx, Lbl, Mk, MiniTable, Pts, Seg, SlopeLine } from './graph'
import { Poly2 } from './analysis'
import { XYPlot, PolyLine } from './seqplot'
import { fixedN } from './math-ch07'
import { DEFAULT102, DEFS102, ROWS105, areaPolys, bn105, def102, f104, g104, lobes105, quotient102, topRange102, type Fn102 } from './math-ch10'

const M = (s: string | number): string => String(s).replace('-', '−')
const PI_LABELS: Record<string, string> = { '-3.1416': '−π', '-1.5708': '−π/2', '0': '0', '1.5708': 'π/2', '3.1416': 'π' }

/* ───────────── f10-4 ───────────── */

export function F104Fig() {
  return (
    <Fig
      id="f10-4"
      number="10.5"
      title="The Fundamental Theorem in one picture: the accumulated signed area G(x) has slope f(x)."
      note="Top: signed area under f(t) = 2 − t from 0 to x = 3 (positive 2, negative 0.5). Bottom: the accumulation function G(x) = 2x − x²/2. The height of f at x is the slope of G at x (FTC part 2); G returns to 0 at x = 4 because the positive and negative areas cancel (FTC part 1: G(4) = F(4) − F(0) for F(x) = 2x − x²/2)."
    >
      <div className="grid gap-6">
        <Panel title="f(t) = 2 − t and the signed area from 0 to 3">
          <Plane x={[-0.1, 4.1]} y={[-2.2, 2.2]} equal={false} aspect={0.5} tickStep={[1, 1]} axisLabels={['t', 'f']} label="Graph of f(t) = 2 − t on 0 to 4. The area between the graph and the t-axis from 0 to 2 is positive, 2; from 2 to 3 it is negative, −0.5. At t = 3 the value is f(3) = −1.">
            <Poly2 pts={[[0, 0], [0, 2], [2, 0]]} fill="lib-c2" fillOpacity={0.3} />
            <Poly2 pts={[[2, 0], [3, -1], [3, 0]]} fill="lib-c4" fillOpacity={0.35} />
            <Fx f={f104} from={0} to={4} n={40} series="lib-c1" width={2.4} />
            <Seg a={[3, 0]} b={[3, -1]} series="muted" dashed width={1.2} />
            <Mk at={[3, -1]} kind="dot" series="lib-c1" r={4.5} />
            <Lbl at={[0.6, 0.55]} size={13} series="lib-c2">+2</Lbl>
            <Lbl at={[2.55, 0.3]} size={13} series="lib-c4">−0.5</Lbl>
            <Lbl at={[3, -1]} size={11} dx={8} dy={4}>f(3) = −1</Lbl>
          </Plane>
        </Panel>
        <Panel title="G(x) = 2x − x²/2">
          <Plane x={[-0.1, 4.1]} y={[-0.3, 2.4]} equal={false} aspect={0.5} tickStep={[1, 0.5]} axisLabels={['x', 'G']} label="Graph of G(x) = 2x − x squared over 2 on 0 to 4: it rises from 0 to a maximum 2 at x = 2, then falls to 0 at x = 4. At x = 3 the value is G(3) = 1.5 and the dashed tangent has slope −1, equal to f(3).">
            <Fx f={g104} from={0} to={4} n={120} series="lib-c3" width={2.6} />
            <SlopeLine x0={3} y0={1.5} slope={-1} from={2.4} to={3.6} series="lib-c1" dashed width={1.8} />
            <Mk at={[3, 1.5]} kind="dot" series="lib-c3" r={4.5} />
            <Mk at={[2, 2]} kind="dot" series="lib-c3" r={4.5} />
            <Lbl at={[3, 1.5]} size={11} dx={8} dy={-8}>G(3) = 1.5</Lbl>
            <Lbl at={[3.2, 0.5]} size={11} anchor="middle" dx={0} dy={0} series="lib-c1">slope −1 = f(3)</Lbl>
            <Lbl at={[2, 2]} size={11} anchor="middle" dx={0} dy={-10}>f(2) = 0: G has its maximum</Lbl>
          </Plane>
        </Panel>
      </div>
      <LegendList>
        <Key c="lib-c2" box>positive area on [0, 2]: +2</Key>
        <Key c="lib-c4" box>negative area on [2, 3]: −0.5</Key>
        <Key c="lib-c3">G(3) = 2 − 0.5 = 1.5</Key>
        <Key c="lib-c1" dashed>tangent to G at x = 3 over [2.4, 3.6]: slope −1 = f(3)</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────── i10-2 ───────────── */

export function I102Fig() {
  const [fn, setFn] = useState<Fn102>(DEFAULT102.fn)
  const [x, setX] = useState(DEFAULT102.x)
  const [h, setH] = useState(DEFAULT102.h)
  const reset = () => {
    setFn(DEFAULT102.fn)
    setX(DEFAULT102.x)
    setH(DEFAULT102.h)
  }
  const d = def102(fn)
  const q = quotient102(fn, x, h)
  const yTop = useMemo(() => topRange102(fn), [fn])
  const gPts = useMemo(() => Array.from({ length: 241 }, (_, i) => d.a + ((d.b - d.a) * i) / 240).map((t) => [t, d.G(t)] as [number, number]), [d])
  const area = useMemo(() => areaPolys(d.f, d.a, x, 200), [d, x])
  const lo = q.backward ? x - h : x
  const hi = q.backward ? x : x + h
  const strip = useMemo(() => (q.tooLarge ? [] : areaPolys(d.f, Math.max(d.a, lo), Math.min(d.b, hi), 60)), [d, lo, hi, q.tooLarge])
  const step: [number, number] = fn === 'P2' ? [Math.PI / 2, 0.5] : fn === 'P1' ? [1, 1] : [0.5, 0.5]
  const otherName = q.backward ? 'G(x − h)' : 'G(x + h)'
  const six = (v: number) => (Number.isFinite(v) ? fixedN(v, 6) : '—')
  return (
    <Fig
      id="i10-2"
      number="10.6"
      kind="Interactive"
      title="Fundamental Theorem explorer: the difference quotient of the area function approaches the height of the graph."
      note="Top: the shaded region has signed area G(x); the dark strip has area G(x + h) − G(x). Bottom: the secant slope over the strip is the difference quotient, the tangent slope is f(x). As h shrinks, the gap stays below ω_f(h) and goes to 0."
    >
      <ControlGrid max={2}>
        <div className="grid content-start gap-2">
          <span className="text-sm text-ink">Function</span>
          <Toggle label="Function" options={DEFS102.map((f) => ({ value: f.id, label: f.id }))} value={fn} onChange={(v) => setFn(v as Fn102)} />
          <span className="text-xs text-ink-muted">{d.label}</span>
        </div>
        <div />
        <SliderField label="Point x" value={x} min={d.a} max={d.b} step={0.001} onChange={setX} format={(v) => fixedN(v, 3)} />
        <SliderField label="Strip width h" value={h} min={0.001} max={1} step={0.001} onChange={setH} format={(v) => fixedN(v, 3)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5 grid gap-6">
        <Plane x={[d.a, d.b]} y={yTop} equal={false} aspect={0.5} tickStep={step} axisLabels={['t', 'f']} label={`Graph of ${d.label}. The signed area from ${fixedN(d.a, 2)} to x = ${fixedN(x, 3)} is shaded, and a darker strip of width ${fixedN(h, 3)} sits ${q.backward ? 'left' : 'right'} of x.`}>
          {area.map((p, i) => (
            <Poly2 key={i} pts={p.pts} fill={p.sign > 0 ? 'lib-c2' : 'lib-c4'} fillOpacity={0.28} />
          ))}
          {strip.map((p, i) => (
            <Poly2 key={`s${i}`} pts={p.pts} fill="lib-c3" fillOpacity={0.6} />
          ))}
          <Fx f={d.f} from={d.a} to={d.b} n={300} series="lib-c1" width={2.2} />
          <Seg a={[x, yTop[0]]} b={[x, yTop[1]]} series="muted" dashed width={1.2} />
          <Mk at={[x, d.f(x)]} kind="dot" series="lib-c1" r={4} />
          <DragPoint at={[x, 0]} onChange={(p) => setX(Math.min(d.b, Math.max(d.a, p[0])))} label="Point x" series="lib-c1" snap={0.001} step={0.001} shiftFactor={10} />
        </Plane>
        <Plane x={[d.a, d.b]} y={d.gRange} equal={false} aspect={0.5} tickStep={[step[0], 0.5]} axisLabels={['x', 'G']} label={`Graph of G with the secant over the strip (slope ${six(q.Q)}) and the tangent at x = ${fixedN(x, 3)} (slope ${six(q.fx)}).`}>
          <Pts pts={gPts} series="lib-c3" width={2.4} />
          {Number.isFinite(q.Q) ? <SlopeLine x0={x} y0={q.Gx} slope={q.Q} series="lib-c2" dashed width={1.8} /> : null}
          <SlopeLine x0={x} y0={q.Gx} slope={q.fx} series="lib-c1" width={1.2} />
          <Mk at={[x, q.Gx]} kind="dot" series="lib-c3" r={4.5} />
          {!q.tooLarge ? <Mk at={[q.other, q.Gother]} kind="dot" series="lib-c3" r={4.5} /> : null}
        </Plane>
      </div>
      <LegendList>
        <Key c="lib-c1">graph of f; tangent line of G at x (slope f(x))</Key>
        <Key c="lib-c2" box>signed area G(x) (positive part)</Key>
        <Key c="lib-c4" box>negative part</Key>
        <Key c="lib-c3" box>strip of width h; graph of G with dots at x and the other end of the strip</Key>
        <Key c="lib-c2" dashed>secant of G over the strip (slope Q)</Key>
      </LegendList>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="G(x)" value={six(q.Gx)} />
          <Stat label={otherName} value={q.tooLarge ? '—' : six(q.Gother)} />
          <Stat label="Q (difference quotient)" value={six(q.Q)} />
          <Stat label="f(x)" value={six(q.fx)} />
          <Stat label="Gap = |Q − f(x)|" value={six(q.gap)} />
          <Stat label="Bound = ω_f(h)" value={q.bound === null ? 'no closed form' : six(q.bound)} sub={q.bound === null ? 'Bound: no closed form' : undefined} />
        </StatGrid>
      </div>
      <Lines>
        {q.backward && !q.tooLarge ? <p>x + h lies beyond b: using the backward quotient (G(x) − G(x − h))/h</p> : null}
        {q.tooLarge ? <p>h too large for this interval</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────── f10-5 ───────────── */

function Panel105({ n }: { n: number }) {
  const lob = useMemo(() => lobes105(n, 3000), [n])
  const curve = useMemo(() => Array.from({ length: 1201 }, (_, i) => -Math.PI + (2 * Math.PI * i) / 1200).map((t) => [t, t * t * Math.cos(n * t)] as [number, number]), [n])
  const env = useMemo(() => Array.from({ length: 201 }, (_, i) => -Math.PI + (2 * Math.PI * i) / 200).map((t) => t * t), [])
  const xs = Array.from({ length: 201 }, (_, i) => -Math.PI + (2 * Math.PI * i) / 200)
  const title = n === 2 ? '(a) n = 2: b₂ = 1' : '(b) n = 12: b₁₂ ≈ 0.0278'
  return (
    <Panel title={title}>
      <XYPlot
        label={`Graph of x squared times cosine of ${n}x on minus π to π with the dashed envelopes plus and minus x squared. Positive lobes and negative lobes are shaded differently; the signed total is π times b ${n}, equal to ${(Math.PI * bn105(n)).toFixed(4)}.`}
        x={[-3.3, 3.3]}
        y={[-10.5, 10.5]}
        xTicks={[-Math.PI, -Math.PI / 2, 0, Math.PI / 2, Math.PI]}
        xFormat={(v) => PI_LABELS[v.toFixed(4).replace(/^-0\.0000$/, '0')] ?? M(v.toFixed(2))}
        yTicks={[-10, -5, 0, 5, 10]}
        left={40}
        height={(w) => Math.min(300, Math.max(220, w * 0.7))}
      >
        {(c) => (
          <g clipPath={c.clip}>
            {lob.map((l, i) => (
              <polygon key={i} points={l.pts.map((p) => `${c.sx(p[0]).toFixed(1)},${c.sy(p[1]).toFixed(1)}`).join(' ')} style={{ fill: l.sign > 0 ? 'var(--lib-c2)' : 'var(--lib-c4)' }} opacity={0.3} />
            ))}
            <PolyLine pts={xs.map((t, i) => [c.sx(t), c.sy(env[i])])} c="muted" dashed width={1.2} />
            <PolyLine pts={xs.map((t, i) => [c.sx(t), c.sy(-env[i])])} c="muted" dashed width={1.2} />
            <PolyLine pts={curve.map((p) => [c.sx(p[0]), c.sy(p[1])])} c="lib-c1" width={1.6} />
            <line x1={c.L} x2={c.R} y1={c.sy(0)} y2={c.sy(0)} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1} />
            <HaloText x={c.R - 4} y={c.T + 14} anchor="end" size={11}>envelopes ±x²</HaloText>
          </g>
        )}
      </XYPlot>
    </Panel>
  )
}

export function F105Fig() {
  return (
    <Fig
      id="f10-5"
      number="10.7"
      title="Riemann–Lebesgue: for large n the positive and negative lobes of x² cos(nx) nearly cancel, so the Fourier coefficient is small."
      note="Shaded: signed area of x² cos(nx), whose total is π bₙ. With n = 12 neighbouring lobes have nearly equal size and opposite sign, so the total is tiny. The Riemann–Lebesgue lemma guarantees |bₙ| ≤ 2π/n for this f; the true decay 4/n² is faster."
    >
      <PanelGrid cols={2}>
        <Panel105 n={2} />
        <Panel105 n={12} />
      </PanelGrid>
      <LegendList>
        <Key c="lib-c1">y = x² cos(nx)</Key>
        <Key c="lib-c2" box>positive lobes</Key>
        <Key c="lib-c4" box>negative lobes</Key>
        <Key c="muted" dashed>envelopes y = ±x²</Key>
      </LegendList>
      <MiniTable
        caption="bₙ = (1/π)∫ x² cos(nx) dx = 4(−1)ⁿ/n² and the lemma’s bound 2π/n"
        head={['n', 'bₙ', '2π/n']}
        rows={ROWS105.map((r) => [r.n, M(Number(r.b.toFixed(6))), fixedN(r.bound, 6)])}
      />
    </Fig>
  )
}
