import { useMemo } from 'react'
import { Plane } from '@/components/library/viz-kit'
import { Fig, HaloText, Key, LegendList, Panel, PanelGrid } from './shared'
import { Lbl, Mk, MiniTable, Pts, Seg } from './graph'
import { Poly2, Rect } from './analysis'
import { XYPlot, PolyLine } from './seqplot'
import { fixedN } from './math-ch07'
import { F121, F122, F123, cn12, dfn122, fM121, fT121, fn122, kernel12, mass12, sgn122 } from './math-ch12'
import { I121Fig, I122Fig } from './ch12b'

const SHADE = [0.35, 0.5, 0.72, 1]

/* ───────────── f12-1 ───────────── */

function Draw121({ zoom }: { zoom: boolean }) {
  const { c, x, third, fc, fMc, fx, fMx } = F121
  const lo = zoom ? 0.45 : 0
  const hi = zoom ? 0.61 : 1
  const ptsOf = (f: (t: number) => number, d = 0) => Array.from({ length: 1001 }, (_, i) => lo + ((hi - lo) * i) / 1000).map((t) => [t, f(t) + d] as [number, number])
  const upper = ptsOf(fT121, third)
  const lower = ptsOf(fT121, -third).reverse()
  const yw: [number, number] = zoom ? [0.12, 0.36] : [-0.15, 1.15]
  return (
    <Plane x={[lo, hi]} y={yw} equal={false} aspect={zoom ? 0.75 : 0.6} tickStep={zoom ? [0.02, 0.04] : [0.1, 0.25]} label={zoom ? 'Magnified view of x from 0.45 to 0.61: f(c) = 0.25 and fM(c) = 0.1733 at c = 0.5, f(x) = 0.3136 and fM(x) = 0.2631 at x = 0.56. Three marked pieces: the gap at x (0.0505), the change of fM from c to x (0.0898) and the gap at c (0.0767), each below ε/3 = 0.1.' : 'Graph of f(x) = x squared on 0 to 1 (thick) inside the band f plus and minus 0.1, with the approximation fM(x) = x squared plus 0.08 sin(10x) lying in the band. Dashed guides at c = 0.5 and x = 0.56.'}>
      <Poly2 pts={[...upper, ...lower]} fill="lib-c1" fillOpacity={0.12} />
      <Pts pts={ptsOf(fT121)} series="lib-c1" width={3.2} />
      <Pts pts={ptsOf(fM121)} series="lib-c2" width={2} />
      <Seg a={[c, yw[0]]} b={[c, yw[1]]} series="muted" dashed width={1.1} />
      <Seg a={[x, yw[0]]} b={[x, yw[1]]} series="muted" dashed width={1.1} />
      <Seg a={[x, fMx]} b={[x, fx]} series="lib-c3" width={zoom ? 4 : 3} />
      <Seg a={[c, fMc]} b={[c, fc]} series="lib-c3" width={zoom ? 4 : 3} />
      <Seg a={[c, fMc]} b={[x, fMc]} series="lib-c3" width={zoom ? 4 : 3} />
      <Seg a={[x, fMc]} b={[x, fMx]} series="lib-c3" width={zoom ? 4 : 3} />
      {[[c, fc], [c, fMc], [x, fx], [x, fMx]].map((p, i) => (
        <Mk key={i} at={p as [number, number]} kind="dot" series="lib-c4" r={zoom ? 4.5 : 3.2} />
      ))}
      {zoom ? (
        <g>
          <Lbl at={[x, (fx + fMx) / 2]} size={11} dx={8} dy={4} series="lib-c3">gap at x &lt; ε/3</Lbl>
          <Lbl at={[c, (fc + fMc) / 2]} size={11} anchor="end" dx={-8} dy={4} series="lib-c3">gap at c &lt; ε/3</Lbl>
          <Lbl at={[(c + x) / 2, fMc]} size={11} anchor="middle" dx={0} dy={18} series="lib-c3">f_M continuous: change &lt; ε/3</Lbl>
          <Seg a={[c, 0.345]} b={[x, 0.345]} series="muted" width={1.2} />
          <Lbl at={[(c + x) / 2, 0.345]} size={11} anchor="middle" dx={0} dy={-6}>|x − c| &lt; δ</Lbl>
        </g>
      ) : (
        <g>
          <Lbl at={[c, 0.25]} size={11} anchor="end" dx={-6} dy={-10}>c</Lbl>
          <Lbl at={[x, 0.3136]} size={11} dx={8} dy={-6}>x</Lbl>
          <Rect x0={0.45} x1={0.61} y0={0.12} y1={0.36} line="muted" width={1} dashed />
        </g>
      )}
    </Plane>
  )
}

export function F121Fig() {
  return (
    <Fig
      id="f12-1"
      number="12.1"
      title="The ε/3 argument: one uniformly close approximation f_M carries the continuity of f_M over to f."
      evidence={['SYNTHESIS']}
      note="The thick curve is f and the shaded band has half-width ε/3 around it; the thin curve is one approximation f_M lying inside the band. The distance from f(x) to f(c) is split into the three marked pieces, each smaller than ε/3, so f inherits the continuity of f_M."
    >
      <PanelGrid cols={2}>
        <Panel title="f = x², f_M = x² + 0.08 sin(10x), ε = 0.3">
          <Draw121 zoom={false} />
        </Panel>
        <Panel title="magnified: x from 0.45 to 0.61 (dashed box at left)">
          <Draw121 zoom />
        </Panel>
      </PanelGrid>
      <LegendList>
        <Key c="lib-c1">f (thick) and the band f ± ε/3 = f ± 0.1</Key>
        <Key c="lib-c2">f_M(x) = x² + 0.08 sin(10x)</Key>
        <Key c="lib-c3">the three pieces: |f(x) − f_M(x)| = 0.0505, |f_M(x) − f_M(c)| = 0.0898, |f_M(c) − f(c)| = 0.0767</Key>
        <Key c="lib-c4">the values f(c) = 0.25, f_M(c) = 0.1733, f(x) = 0.3136, f_M(x) = 0.2631 at c = 0.5, x = 0.56; true |f(x) − f(c)| = 0.0636</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────── f12-2 ───────────── */

export function F122Fig() {
  const xs = useMemo(() => Array.from({ length: 801 }, (_, i) => -1 + (2 * i) / 800), [])
  return (
    <Fig
      id="f12-2"
      number="12.2"
      title="Smooth functions can converge uniformly to a corner while their derivatives converge to a jump."
      note="Left: the smooth curves √(x² + 1/n²) for n = 1, 2, 4, 8 lie at most 1/n above |x|, so they converge uniformly to the corner. Right: their derivatives steepen into a jump at 0; the convergence of the derivatives is only pointwise, so Theorem 12.5 cannot apply, and indeed |x| has no derivative at 0."
    >
      <PanelGrid cols={2}>
        <Panel title="fₙ(x) = √(x² + 1/n²) → |x|">
          <Plane x={[-1, 1]} y={[0, 1.5]} equal={false} aspect={0.8} tickStep={[0.5, 0.25]} label="Graphs of the square root of x squared plus 1 over n squared for n = 1, 2, 4, 8, approaching the corner |x| from above; at x = 0 their values are 1, 0.5, 0.25, 0.125.">
            {F122.ns.map((n, i) => (
              <Pts key={n} pts={xs.map((t) => [t, fn122(n, t)] as [number, number])} series="lib-c1" width={2} opacity={SHADE[i]} />
            ))}
            <Pts pts={[[-1, 1], [0, 0], [1, 1]]} series="lib-c2" width={3.4} />
            {F122.ns.map((n) => (
              <Lbl key={`l${n}`} at={[0, 1 / n]} size={11} dx={-8} dy={4} anchor="end">{`1/${n}`}</Lbl>
            ))}
          </Plane>
        </Panel>
        <Panel title="fₙ′(x) → sgn x, only pointwise">
          <Plane x={[-1, 1]} y={[-1.2, 1.2]} equal={false} aspect={0.8} tickStep={[0.5, 0.5]} label="Derivatives x over the square root of x squared plus 1 over n squared for n = 1, 2, 4, 8, steepening towards the step function sgn x, which is −1 for x < 0, 0 at 0 and 1 for x > 0. A band of half-width 0.2 around the step shows that no derivative stays inside it near 0.">
            <Rect x0={-1} x1={0} y0={-1.2} y1={-0.8} fill="lib-c3" fillOpacity={0.2} />
            <Rect x0={0} x1={1} y0={0.8} y1={1.2} fill="lib-c3" fillOpacity={0.2} />
            {F122.ns.map((n, i) => (
              <Pts key={n} pts={xs.map((t) => [t, dfn122(n, t)] as [number, number])} series="lib-c1" width={2} opacity={SHADE[i]} />
            ))}
            <Seg a={[-1, -1]} b={[0, -1]} series="lib-c2" width={3.4} />
            <Seg a={[0, 1]} b={[1, 1]} series="lib-c2" width={3.4} />
            <Mk at={[0, -1]} kind="open" series="lib-c2" r={4.5} />
            <Mk at={[0, 1]} kind="open" series="lib-c2" r={4.5} />
            <Mk at={[0, sgn122(0)]} kind="dot" series="lib-c2" r={4.5} />
            <Lbl at={[-0.97, 0.45]} size={11}>no fₙ′ stays in this band near 0</Lbl>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <Key c="lib-c1">n = 1, 2, 4, 8, from the lightest curve to the darkest</Key>
        <Key c="lib-c2">limit: |x| (left); sgn x (right, open circles at (0, ±1), dot at (0, 0))</Key>
        <Key c="lib-c3" box>band of half-width 0.2 around the step</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────── f12-3 ───────────── */

export function F123Fig() {
  const curves = useMemo(
    () => F123.ns.map((n) => Array.from({ length: 2001 }, (_, i) => -1 + (2 * i) / 2000).map((t) => [t, kernel12(n, t)] as [number, number])),
    [],
  )
  const rows = useMemo(() => F123.ns.map((n) => ({ n, c: cn12(n), m: mass12(n, F123.delta) })), [])
  return (
    <Fig
      id="f12-3"
      number="12.3"
      title="The kernels Qₙ = cₙ(1 − x²)ⁿ have area 1 and pile up at 0 like a delta function."
      note="The curves are the kernels Q₁, Q₄, Q₁₆, Q₆₄, each with area 1. The shaded strip is |x| ≤ 0.25: the fraction of area inside it rises from 0.37 to 0.996, and outside it the kernels flatten onto the axis, which is property 3 of Theorem 12.14."
    >
      <XYPlot
        label="Graphs of the kernels Q_n(x) = c_n (1 − x squared) to the power n on −1 to 1 for n = 1, 4, 16, 64 with peak values 0.75, 1.230, 2.309, 4.540. The strip |x| ≤ 0.25 is shaded and dashed horizontal lines mark the heights square root of n for n = 4 and 16."
        x={[-1, 1]}
        y={[0, 4.8]}
        xTicks={[-1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1]}
        yTicks={[0, 1, 2, 3, 4]}
        left={40}
        height={(w) => Math.min(380, Math.max(260, w * 0.62))}
      >
        {(c) => (
          <g clipPath={c.clip}>
            <rect x={c.sx(-F123.delta)} y={c.T} width={c.sx(F123.delta) - c.sx(-F123.delta)} height={c.B - c.T} style={{ fill: 'var(--lib-c3)' }} opacity={0.18} />
            {[4, 16].map((n) => (
              <g key={n}>
                <line x1={c.L} x2={c.R} y1={c.sy(Math.sqrt(n))} y2={c.sy(Math.sqrt(n))} style={{ stroke: 'var(--lib-c4)' }} strokeWidth={1.2} strokeDasharray="6 4" />
                <HaloText x={c.R - 4} y={c.sy(Math.sqrt(n)) - 5} anchor="end" size={11} series="lib-c4">{`√n bound (n = ${n})`}</HaloText>
              </g>
            ))}
            {curves.map((pts, i) => (
              <PolyLine key={i} pts={pts.map((p) => [c.sx(p[0]), c.sy(p[1])])} c="lib-c1" width={2} opacity={SHADE[i]} />
            ))}
            {F123.ns.map((n) => (
              <HaloText key={n} x={c.sx(0)} y={c.sy(cn12(n)) - 6} anchor="middle" size={11}>{`n = ${n}`}</HaloText>
            ))}
            <HaloText x={c.sx(F123.delta) + 5} y={c.B - 8} size={11} series="lib-c3">δ = 0.25</HaloText>
          </g>
        )}
      </XYPlot>
      <LegendList>
        <Key c="lib-c1">Qₙ for n = 1, 4, 16, 64 (darkest = 64), labelled at the peak cₙ</Key>
        <Key c="lib-c3" box>strip |x| ≤ δ = 0.25</Key>
        <Key c="lib-c4" dashed>heights √n for n = 4 and 16 (bound cₙ &lt; √n)</Key>
      </LegendList>
      <MiniTable
        caption="peak value and mass inside the strip |x| ≤ 0.25"
        head={['n', 'peak cₙ', 'mass in strip']}
        rows={rows.map((r) => [r.n, fixedN(r.c, 6), fixedN(r.m, 4)])}
      />
    </Fig>
  )
}

/** Dispatcher for chapter 12. */
export function Ch12Visual({ id }: { id: string }) {
  switch (id) {
    case 'f12-1':
      return <F121Fig />
    case 'f12-2':
      return <F122Fig />
    case 'i12-1':
      return <I121Fig />
    case 'f12-3':
      return <F123Fig />
    case 'i12-2':
      return <I122Fig />
    default:
      return null
  }
}
