import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { Plane } from '@/components/library/viz-kit'
import { Fig, HaloText, Key, LegendList, Lines, Panel, PanelGrid } from './shared'
import { Band, Fx, Lbl, Mk, Pts, Seg, columnPath } from './graph'
import { Poly2 } from './analysis'
import { PolyLine, VLine as XVLine, XYPlot } from './seqplot'
import { fixedN, sig } from './math-ch07'
import { DEFAULT111, F111, F112, F113, dense114, dfam113, fam113, mCurve111, powerCurve, read111, s114 } from './math-ch11'
import { I112Fig } from './ch11b'

const SHADE = [0.3, 0.42, 0.55, 0.7, 0.85, 1]

/* ───────────── f11-1 ───────────── */

const LABEL_AT: Record<number, number> = { 1: 0.25, 2: 0.55, 5: 0.3, 10: 0.2 }

export function F111Fig() {
  const curves = useMemo(() => F111.ns.map((n) => powerCurve(n)), [])
  return (
    <Fig
      id="f11-1"
      number="11.1"
      title="The continuous functions xⁿ converge pointwise on [0, 1] to a limit that jumps at x = 1."
      note="The curves are xⁿ for n = 1, 2, 5, 10, 25, 100; the thick line and the dot show the pointwise limit, which is 0 on [0, 1) and 1 at x = 1. At each fixed x < 1 the values drop to 0, but the steep climb near x = 1 never disappears, so a limit of continuous functions has a jump."
    >
      <Plane x={[0, 1.05]} y={[-0.05, 1.1]} equal={false} aspect={0.8} tickStep={[0.1, 0.2]} label="Graphs of x to the power n on 0 to 1 for n = 1, 2, 5, 10, 25 and 100, all passing through (0, 0) and (1, 1). The pointwise limit is the thick line y = 0 on [0, 1) with an open circle at (1, 0) and a solid dot at (1, 1). At x = 0.9 the values are 0.9, 0.81, 0.59049, 0.348678, 0.07179 and 0.0000266.">
        <Seg a={[0.9, -0.05]} b={[0.9, 1.1]} series="muted" dashed width={1.2} />
        {curves.map((c, i) => (
          <Pts key={i} pts={c} series="lib-c1" width={2} opacity={SHADE[i]} />
        ))}
        <Seg a={[0, 0]} b={[1, 0]} series="lib-c2" width={4.5} />
        <Mk at={[1, 0]} kind="open" series="lib-c2" r={5} />
        <Mk at={[1, 1]} kind="dot" series="lib-c2" r={5} />
        {F111.ns.map((n) => (
          <Mk key={`m${n}`} at={[0.9, 0.9 ** n]} kind="dot" series="lib-c1" r={3} />
        ))}
        {[1, 2, 5, 10].map((n) => {
          const y = LABEL_AT[n]
          return <Lbl key={`l${n}`} at={[y ** (1 / n), y]} size={11} dx={6} dy={4}>{`n = ${n}`}</Lbl>
        })}
        <Lbl at={[0.04, 0.8]} size={11}>each fₙ is continuous</Lbl>
        <Lbl at={[0.3, 0.07]} size={11} series="lib-c2">limit: 0 on [0, 1)</Lbl>
        <Lbl at={[1, 1]} size={11} anchor="end" dx={-9} dy={-8} series="lib-c2">limit: 1 at x = 1</Lbl>
      </Plane>
      <LegendList>
        <Key c="lib-c1">xⁿ for n = 1, 2, 5, 10, 25, 100, from the lightest curve (n = 1) to the darkest (n = 100); the curves for n = 25 and 100 are the two steepest, closest to the right edge</Key>
        <Key c="lib-c2">pointwise limit: 0 on [0, 1), 1 at x = 1</Key>
        <Key c="muted" dashed>guide at x = 0.9, values 0.9, 0.81, 0.59049, 0.348678, 0.07179, 0.0000266</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────── i11-1 ───────────── */

export function I111Fig() {
  const [x0, setX0] = useState(DEFAULT111.x0)
  const [eps, setEps] = useState(DEFAULT111.eps)
  const [n, setN] = useState(DEFAULT111.n)
  const reset = () => {
    setX0(DEFAULT111.x0)
    setEps(DEFAULT111.eps)
    setN(DEFAULT111.n)
  }
  const r = read111(x0, eps, n)
  const mc = useMemo(() => mCurve111(eps), [eps])
  const lim = x0 >= 1 ? 1 : 0
  const inCurve = x0 >= 0.01 && x0 <= 0.999
  return (
    <Fig
      id="i11-1"
      number="11.2"
      kind="Interactive"
      title="In pointwise convergence every point has its own index M, and for xⁿ those indices blow up as x approaches 1."
      note="Left: the graph of xⁿ, its pointwise limit, and the ε-window above the chosen point x₀. Right: the smallest index M(x, ε) that puts the point x inside the window for good. Every value is finite, but the curve rises without bound as x approaches 1, so no single index serves all points."
    >
      <ControlGrid max={3}>
        <SliderField label="Point x₀" value={x0} min={0} max={1} step={0.001} onChange={setX0} format={(v) => fixedN(v, 3)} />
        <SliderField label="Tolerance ε" value={eps} min={0.001} max={0.5} step={0.001} onChange={setEps} format={(v) => fixedN(v, 3)} />
        <SliderField label="Index n" value={n} min={1} max={500} step={1} onChange={setN} format={(v) => String(v)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <PanelGrid cols={2}>
        <Panel title="fₙ, the limit and the ε-window at x₀">
          <Plane x={[0, 1.05]} y={[-0.05, 1.1]} equal={false} aspect={0.9} tickStep={[0.2, 0.2]} label={`Graph of x to the power ${n} on 0 to 1, the pointwise limit, and at x₀ = ${fixedN(x0, 3)} a vertical bar of half-height ${fixedN(eps, 3)} around the limit value; the point (x₀, f_n(x₀)) is ${r.inside ? 'inside' : 'outside'} the bar.`}>
            <Fx f={(t) => t ** n} from={0} to={1} n={400} series="lib-c1" width={2.2} />
            <Seg a={[0, 0]} b={[1, 0]} series="lib-c2" width={3.5} />
            <Mk at={[1, 0]} kind="open" series="lib-c2" r={4.5} />
            <Mk at={[1, 1]} kind="dot" series="lib-c2" r={4.5} />
            <Seg a={[x0, lim - eps]} b={[x0, lim + eps]} series="lib-c3" width={9} opacity={0.55} />
            <Mk at={[x0, r.fn]} kind="dot" series="lib-c4" r={5} />
          </Plane>
        </Panel>
        <Panel title="smallest index M(x, ε)">
          <XYPlot
            label={`Smallest index M(x, ε) for ε = ${fixedN(eps, 3)} against x from 0.01 to 0.999 on a logarithmic axis from 1 to 10000. At x₀ = ${fixedN(x0, 3)} it is ${r.M}. The curve rises without bound as x approaches 1.`}
            x={[0, 1.05]}
            y={[1, 10000]}
            yLog
            xTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
            yTicks={[1, 10, 100, 1000, 10000]}
            xLabel="x"
            left={52}
            height={(w) => Math.min(340, Math.max(240, w * 0.8))}
          >
            {(c) => (
              <g clipPath={c.clip}>
                <PolyLine pts={mc.map((p) => [c.sx(p[0]), c.sy(p[1])])} c="lib-c1" width={1.8} step />
                <XVLine c={c} px={c.sx(1)} col="muted" dashed width={1.2} />
                {inCurve ? <circle cx={c.sx(x0)} cy={c.sy(r.M)} r={5.5} style={{ fill: 'var(--lib-c4)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} /> : <circle cx={c.sx(x0)} cy={c.sy(1)} r={5.5} style={{ fill: 'var(--lib-c4)' }} />}
                <HaloText x={c.sx(1) - 6} y={c.T + 16} anchor="end" size={12}>M → ∞ as x → 1</HaloText>
              </g>
            )}
          </XYPlot>
        </Panel>
      </PanelGrid>
      <LegendList>
        <Key c="lib-c1">graph of fₙ (left); smallest index M(x, ε) (right)</Key>
        <Key c="lib-c2">pointwise limit f</Key>
        <Key c="lib-c3" box>ε-window around f(x₀)</Key>
        <Key c="lib-c4">the point (x₀, fₙ(x₀)) and the marker (x₀, M(x₀, ε))</Key>
      </LegendList>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="fₙ(x₀) =" value={sig(r.fn, 6)} />
          <Stat label="gap |fₙ(x₀) − f(x₀)| =" value={sig(r.gap, 6)} />
          <Stat label="smallest M(x₀, ε) =" value={String(r.M)} />
        </StatGrid>
      </div>
      <Lines>
        <p>{r.inside ? 'inside the ε-band at x₀' : 'outside the ε-band at x₀ (need n ≥ M)'}</p>
        {x0 >= 1 ? <p>At x = 1 every fₙ(1) = 1 = f(1)</p> : null}
        {x0 <= 0 ? <p>At x = 0 every fₙ(0) = 0 = f(0)</p> : null}
        {!inCurve && x0 > 0 && x0 < 1 ? <p>x₀ is outside the plotted range 0.01 … 0.999 of the curve; the marker sits on the left edge of the axis at M = {r.M}</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────── f11-2 ───────────── */

export function F112Fig() {
  const { escape } = F112
  const p22 = (t: number) => t ** 22
  return (
    <Fig
      id="f11-2"
      number="11.3"
      title="Uniform convergence means the whole graph of fₙ eventually lies in the ε-tube around f: xⁿ does this on [0, 0.9] but not on [0, 1]."
      note="Shaded: all points within ε = 0.1 of the limit function. On [0, 0.9] the whole graph of x²² stays in the tube (its maximum is 0.9²² ≈ 0.098); on [0, 1] it leaves the tube just after x ≈ 0.9006 and climbs to 1. Larger n moves the escape point right but never removes it."
    >
      <PanelGrid cols={2}>
        <Panel title="(a) on [0, 0.9]: inside the tube">
          <Plane x={[0, 1.02]} y={[-0.15, 1.1]} equal={false} aspect={0.9} tickStep={[0.1, 0.25]} label="Graph of x to the power 22 on 0 to 0.9 inside the tube of half-width 0.1 around the limit 0; the maximum is 0.098477 at x = 0.9, just inside the tube.">
            <Band x={[0, 0.9]} y={[-0.1, 0.1]} series="lib-c3" opacity={0.25} edges="h" />
            <Fx f={p22} from={0} to={0.9} n={300} series="lib-c1" width={2.4} />
            <Seg a={[0, 0]} b={[0.9, 0]} series="lib-c2" width={3} />
            <Mk at={[0.9, 0.9 ** 22]} kind="dot" series="lib-c1" r={4} />
          </Plane>
        </Panel>
        <Panel title="(b) on [0, 1]: escapes the tube">
          <Plane x={[0, 1.02]} y={[-0.15, 1.1]} equal={false} aspect={0.9} tickStep={[0.1, 0.25]} label="Graph of x to the power 22 on 0 to 1. The tube is the band of half-width 0.1 around 0 on [0, 1) together with the vertical segment from 0.9 to 1.1 at x = 1. The graph leaves the band at x = 0.9006 and climbs to the point (1, 1) in the tube's segment only at the endpoint; the escaping part is highlighted.">
            <Band x={[0, 1]} y={[-0.1, 0.1]} series="lib-c3" opacity={0.25} edges="h" />
            <Seg a={[1, 0.9]} b={[1, 1.1]} series="lib-c3" width={7} opacity={0.5} />
            <Fx f={p22} from={0} to={escape} n={300} series="lib-c1" width={2.4} />
            <Fx f={p22} from={escape} to={1} n={200} series="lib-c4" width={2.8} />
            <Seg a={[0, 0]} b={[1, 0]} series="lib-c2" width={3} />
            <Mk at={[1, 0]} kind="open" series="lib-c2" r={4.5} />
            <Mk at={[1, 1]} kind="dot" series="lib-c2" r={4.5} />
            <Seg a={[escape, -0.15]} b={[escape, 0.1]} series="muted" width={1.4} />
            <Lbl at={[escape, -0.08]} size={11} anchor="end" dx={-4} dy={4}>escape at x ≈ 0.9006</Lbl>
            <Lbl at={[0.93, 0.5]} size={11} series="lib-c4" anchor="end" dx={-4}>outside the tube</Lbl>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <Key c="lib-c3" box>ε-tube, ε = 0.1, boundary dashed</Key>
        <Key c="lib-c1">x²² inside the tube</Key>
        <Key c="lib-c4">x²² outside the tube (x from 0.9006 to 1)</Key>
        <Key c="lib-c2">limit f: 0 on [0, 1), 1 at x = 1</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────── f11-3 ───────────── */

export function F113Fig() {
  return (
    <Fig
      id="f11-3"
      number="11.4"
      title="Pointwise convergence does not protect integrals or derivatives: tents of area 1 converge to 0, and x^(n+1)/(n+1) flattens while its derivatives keep the value 1 at x = 1."
      note="Left: four tents, each enclosing area 1, converge pointwise to the zero function, whose integral is 0. Right: x^(n+1)/(n+1) (solid) converges uniformly to 0, but the derivatives xⁿ (dashed) converge only pointwise, to a function that equals 1 at x = 1, while the derivative of the limit is 0."
    >
      <PanelGrid cols={2}>
        <Panel title="(a) ∫ fₙ = 1, but ∫ lim fₙ = 0">
          <Plane x={[0, 1.02]} y={[0, 17]} equal={false} aspect={0.95} tickStep={[0.2, 2]} label="Tents on 0 to 1 for n = 1, 2, 4, 8 with peaks (0.5, 2), (0.25, 4), (0.125, 8) and (0.0625, 16); each encloses area exactly 1. They converge pointwise to the zero function drawn along the x-axis.">
            {F113.tents.map((t, i) => (
              <g key={t.n}>
                <Poly2 pts={[[0, 0], t.peak, [1 / t.n, 0]]} fill="lib-c1" fillOpacity={0.08 + 0.05 * i} line="lib-c1" width={1.6} />
                <Lbl at={t.peak} size={11} dx={6} dy={t.n === 1 ? -6 : 4}>{`n = ${t.n}, area 1`}</Lbl>
              </g>
            ))}
            <Seg a={[0, 0]} b={[1, 0]} series="lib-c2" width={3.5} />
          </Plane>
        </Panel>
        <Panel title="(b) fₙ → 0 uniformly, fₙ′ → g only pointwise">
          <Plane x={[0, 1.02]} y={[-0.05, 1.1]} equal={false} aspect={0.95} tickStep={[0.2, 0.2]} label="Graphs of x to the power n+1 over n+1 (solid) for n = 1, 3, 9, with maxima 0.5, 0.25, 0.1 at x = 1, and of their derivatives x to the power n (dashed), which all equal 1 at x = 1. The limit function is 0 with derivative 0.">
            {F113.powers.map((n, i) => (
              <g key={n}>
                <Fx f={(t) => fam113(n, t)} from={0} to={1} n={200} series="lib-c1" width={2.2} opacity={0.45 + 0.27 * i} />
                <Fx f={(t) => dfam113(n, t)} from={0} to={1} n={200} series="lib-c4" width={2} dashed opacity={0.5 + 0.25 * i} />
              </g>
            ))}
            <Seg a={[0, 0]} b={[1, 0]} series="lib-c2" width={3.5} />
            <Mk at={[1, 1]} kind="dot" series="lib-c4" r={4.5} />
            <Lbl at={[1, 1]} size={11} anchor="end" dx={-8} dy={-6} series="lib-c4">fₙ′(1) = 1 for all n</Lbl>
            <Lbl at={[0.05, 0.05]} size={11} series="lib-c2" dy={-6}>f = 0, f′ = 0</Lbl>
            <Lbl at={[0.05, 0.9]} size={11}>g(1) = 1 ≠ f′(1) = 0</Lbl>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <Key c="lib-c1">tents (left); x^(n+1)/(n+1) for n = 1, 3, 9 (right, solid)</Key>
        <Key c="lib-c4" dashed>derivatives xⁿ for n = 1, 3, 9</Key>
        <Key c="lib-c2">the limit f = 0</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────── f11-4 ───────────── */

const PI_TICKS = [0, Math.PI / 4, Math.PI / 2, (3 * Math.PI) / 4, Math.PI]
const PI_NAMES = ['0', 'π/4', 'π/2', '3π/4', 'π']

export function F114Fig() {
  const s8 = useMemo(() => dense114(8), [])
  const band = useMemo(() => Array.from({ length: 801 }, (_, i) => (Math.PI * i) / 800).map((t) => [t, s114(2, t)] as [number, number]), [])
  return (
    <Fig
      id="f11-4"
      number="11.5"
      title="The M-test bound in action: every later partial sum of Σ cos(3ʲx)/2ʲ, and the sum itself, stays within 2⁻ⁿ of the n-th partial sum."
      note="The thick curve is the partial sum s₂ and the shaded band extends 2⁻² = 1/4 above and below it. The M-test bound says every later partial sum, such as the far more wiggly s₈, and the sum f itself, stay inside the band at every x. At x = 0 the bound is attained exactly."
    >
      <XYPlot
        label="Graph on 0 to π of the partial sum s2(x) = cos(3x)/2 + cos(9x)/4 (thick) with the shaded band s2 plus and minus 0.25, and of the far more oscillatory s8 (thin) which stays inside the band everywhere. A dot at (0, 1) marks f(0) = 1, on the top edge of the band."
        x={[0, Math.PI]}
        y={[-1.1, 1.1]}
        xTicks={PI_TICKS}
        xFormat={(v) => PI_NAMES[PI_TICKS.findIndex((t) => Math.abs(t - v) < 1e-9)] ?? ''}
        yTicks={[-1, -0.5, 0, 0.5, 1]}
        left={44}
        height={(w) => Math.min(380, Math.max(260, w * 0.62))}
      >
        {(c) => {
          const up = band.map((p) => `${c.sx(p[0]).toFixed(1)},${c.sy(p[1] + 0.25).toFixed(1)}`)
          const dn = band.map((p) => `${c.sx(p[0]).toFixed(1)},${c.sy(p[1] - 0.25).toFixed(1)}`).reverse()
          return (
            <g clipPath={c.clip}>
              <polygon points={[...up, ...dn].join(' ')} style={{ fill: 'var(--lib-c3)' }} opacity={0.22} />
              <PolyLine pts={band.map((p) => [c.sx(p[0]), c.sy(p[1] + 0.25)])} c="lib-c3" dashed width={1.2} />
              <PolyLine pts={band.map((p) => [c.sx(p[0]), c.sy(p[1] - 0.25)])} c="lib-c3" dashed width={1.2} />
              <path d={columnPath(s8.xs, s8.ys, c.sx, c.sy)} fill="none" style={{ stroke: 'var(--lib-c4)' }} strokeWidth={0.9} />
              <PolyLine pts={band.map((p) => [c.sx(p[0]), c.sy(p[1])])} c="lib-c1" width={3} />
              <circle cx={c.sx(0)} cy={c.sy(1)} r={5} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
              {c.W >= 360 ? (
                <HaloText x={c.sx(0) + 10} y={c.sy(1) - 8} size={12} series="lib-c2">f(0) = 1, on the edge of the band</HaloText>
              ) : null}
            </g>
          )
        }}
      </XYPlot>
      <LegendList>
        <Key c="lib-c1">s₂</Key>
        <Key c="lib-c4">s₈</Key>
        <Key c="lib-c3" box>band s₂ ± 2⁻²</Key>
        <Key c="lib-c2">dot at (0, 1): f(0) = 1, on the edge of the band</Key>
      </LegendList>
    </Fig>
  )
}

/** Dispatcher for chapter 11. */
export function Ch11Visual({ id }: { id: string }) {
  switch (id) {
    case 'f11-1':
      return <F111Fig />
    case 'i11-1':
      return <I111Fig />
    case 'f11-2':
      return <F112Fig />
    case 'i11-2':
      return <I112Fig />
    case 'f11-3':
      return <F113Fig />
    case 'f11-4':
      return <F114Fig />
    default:
      return null
  }
}
