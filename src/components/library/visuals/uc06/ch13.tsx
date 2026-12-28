import { useMemo } from 'react'
import { Plane } from '@/components/library/viz-kit'
import { Fig, Key, LegendList, Panel, PanelGrid } from './shared'
import { Arr, Band, Fx, Lbl, Mk, Pts, Seg } from './graph'
import { Poly2 } from './analysis'
import { fixedN } from './math-ch07'
import { Gsin134, Gsq134, I133, IMAGE132, dg132, f131c, g132, g133, sample132, xn132, yn132 } from './math-ch13'
import { I131Fig, I132Fig } from './ch13b'

const N20 = Array.from({ length: 20 }, (_, i) => i + 1)

/** Text with a subscript, for SVG labels (same font size, lowered baseline). */
function Sub({ b, s, rest }: { b: string; s: string; rest?: string }) {
  return (
    <>
      {b}
      <tspan dy={3}>{s}</tspan>
      <tspan dy={-3}>{rest ?? ''}</tspan>
    </>
  )
}

/* ───────────── f13-1 ───────────── */

export function F131Fig() {
  const pts = useMemo(() => N20.map((n) => ({ n, x: xn132(n), y: yn132(n) })), [])
  const first = pts.slice(0, 4)
  return (
    <Fig
      id="f13-1"
      number="13.2"
      title="A sequence in [−2, 2] whose images diverge still has a subsequence whose images converge inside f([−2, 2])."
      note="The points xₙ hop between neighbourhoods of −1 and 1, and their images under f(x) = x² + x hop between neighbourhoods of 0 and 2, so the image sequence diverges. The even-indexed subsequence converges in the domain to 1, and continuity sends it to a subsequence of images converging to f(1) = 2, a point of the image [−1/4, 6]."
    >
      <Plane x={[-2.3, 2.3]} y={[-0.6, 6.4]} equal={false} aspect={0.8} tickStep={[0.5, 1]} label="Graph of f(x) = x squared plus x on −2 to 2. The points x_n = (−1)^n (1 + 1/n), n = 1 to 20, are marked on the x-axis (even n filled, odd n hollow) and their images on the y-axis; dashed connectors link n = 1 to 4. Even-indexed points approach 1 with images approaching 2; odd-indexed points approach −1 with images approaching 0. The image interval from −1/4 to 6 is a thick bar on the y-axis.">
        <Seg a={[0, IMAGE132[0]]} b={[0, IMAGE132[1]]} series="lib-c3" width={9} opacity={0.5} />
        <Fx f={f131c} from={-2} to={2} n={400} series="lib-c1" width={2.4} />
        {first.map((p) => (
          <g key={`c${p.n}`}>
            <Seg a={[p.x, 0]} b={[p.x, p.y]} series="muted" dashed width={1} />
            <Seg a={[p.x, p.y]} b={[0, p.y]} series="muted" dashed width={1} />
          </g>
        ))}
        {pts.map((p) => (
          <g key={p.n}>
            <Mk at={[p.x, 0]} kind={p.n % 2 === 0 ? 'dot' : 'open'} series={p.n % 2 === 0 ? 'lib-c4' : 'muted'} r={4} />
            <Mk at={[0, p.y]} kind={p.n % 2 === 0 ? 'dot' : 'open'} series={p.n % 2 === 0 ? 'lib-c4' : 'muted'} r={4} />
          </g>
        ))}
        {first.map((p) => (
          <Lbl key={`l${p.n}`} at={[p.x, 0]} anchor={p.n === 3 ? 'end' : 'middle'} dx={p.n === 3 ? -5 : 0} dy={-9} size={11}>
            <Sub b="x" s={String(p.n)} />
          </Lbl>
        ))}
        <Mk at={[1, 0]} kind="ring" series="lib-c4" r={7} />
        <Mk at={[0, 2]} kind="ring" series="lib-c4" r={7} />
        <Mk at={[-1, 0]} kind="ring" series="muted" r={7} />
        <Mk at={[0, 0]} kind="ring" series="muted" r={7} />
        <Seg a={[1.04, 0.1]} b={[1.6, 1.15]} series="muted" dotted width={1.2} />
        <Lbl at={[1.6, 1.15]} series="lib-c4" size={11} dx={2} dy={-3}>
          <Sub b="x" s="2k" rest=" → 1" />
        </Lbl>
        <Lbl at={[0, 2]} series="lib-c4" size={11} dx={9} dy={-9}>
          <Sub b="y" s="2k" rest=" → f(1) = 2" />
        </Lbl>
        <Seg a={[-0.55, 1.1]} b={[-1, 0.1]} series="muted" dotted width={1.2} />
        <Seg a={[-0.55, 1.1]} b={[-0.05, 0.1]} series="muted" dotted width={1.2} />
        <Lbl at={[-0.55, 1.8]} anchor="middle" dx={0} dy={0} size={11}>odd terms → −1,</Lbl>
        <Lbl at={[-0.55, 1.45]} anchor="middle" dx={0} dy={0} size={11}>images → 0</Lbl>
        <Lbl at={[1.75, 5.9]} anchor="middle" dx={0} dy={0} size={11} series="lib-c3">image [−1/4, 6]</Lbl>
      </Plane>
      <LegendList>
        <Key c="lib-c1">f(x) = x² + x on [−2, 2]</Key>
        <Key c="lib-c4">even n: filled dots (x₂ = 1.5, y₂ = 3.75, x₄ = 1.25, y₄ = 2.8125, …)</Key>
        <Key c="muted">odd n: hollow dots (x₁ = −2, y₁ = 2, x₃ = −4/3, y₃ = 4/9, …); dashed connectors for n = 1 to 4</Key>
        <Key c="lib-c3" box>the image f([−2, 2]) = [−1/4, 6] on the y-axis</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────── f13-2 ───────────── */

export function F132Fig() {
  const left = useMemo(() => sample132((x) => g132(x), -1.5, 0), [])
  const right = useMemo(() => sample132((x) => g132(x), 0, 1.5), [])
  const dleft = useMemo(() => sample132(dg132, -1.5, 0), [])
  const dright = useMemo(() => sample132(dg132, 0, 1.5), [])
  return (
    <Fig
      id="f13-2"
      number="13.3"
      title="The recitation's glued function has a first derivative at 0 but no second derivative: the graph of f′ has a corner there."
      note="Left: the function, smooth-looking at 0, where both formulas have value 1 and slope 0. Right: its derivative, which is continuous but has a corner at 0, with one-sided slopes 2 and 1; those slopes are the one-sided limits of the second difference quotient, so f″(0) does not exist."
    >
      <PanelGrid cols={2}>
        <Panel title="f: x² + 1 for x < 0, √(x² + 1) for x ≥ 0">
          <Plane x={[-1.6, 1.6]} y={[0.8, 3.4]} equal={false} aspect={0.8} tickStep={[0.5, 0.5]} label="Graph of f on −1.5 to 1.5: the piece x squared plus 1 for x below 0 and the piece square root of x squared plus 1 for x at least 0, meeting at the point (0, 1) with the common horizontal tangent y = 1.">
            <Pts pts={left} series="lib-c2" width={2.4} />
            <Pts pts={right} series="lib-c1" width={2.4} />
            <Seg a={[-0.7, 1]} b={[0.7, 1]} series="muted" dashed width={1.2} />
            <Mk at={[0, 1]} kind="dot" series="lib-ink" r={4.5} />
            <Lbl at={[0, 1]} anchor="middle" dx={0} dy={20} size={11}>f′(0) = 0 from both sides</Lbl>
          </Plane>
        </Panel>
        <Panel title="f′: 2x for x < 0, x/√(x² + 1) for x ≥ 0">
          <Plane x={[-1.6, 1.6]} y={[-3.2, 1.2]} equal={false} aspect={0.8} tickStep={[0.5, 1]} label="Graph of the derivative f′ on −1.5 to 1.5: the line 2x for x below 0 and x over the square root of x squared plus 1 for x at least 0, continuous at (0, 0) with a corner there. Dashed reference segments show the left slope 2 and the right slope 1.">
            <Pts pts={dleft} series="lib-c2" width={2.4} />
            <Pts pts={dright} series="lib-c1" width={2.4} />
            <Seg a={[-0.6, -1.2]} b={[0, 0]} series="muted" dashed width={1.4} />
            <Seg a={[0, 0]} b={[0.6, 0.6]} series="muted" dashed width={1.4} />
            <Mk at={[0, 0]} kind="dot" series="lib-ink" r={4.5} />
            <Lbl at={[-0.6, -1.2]} anchor="end" dx={-6} dy={-4} size={11}>left slope 2</Lbl>
            <Lbl at={[0.6, 0.6]} dx={8} dy={24} size={11}>right slope 1</Lbl>
            <Lbl at={[0.1, -1.6]} dx={0} dy={0} size={11} bold>f″(0) does not exist</Lbl>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <Key c="lib-c2">the left piece (x &lt; 0)</Key>
        <Key c="lib-c1">the right piece (x ≥ 0)</Key>
        <Key c="muted" dashed>horizontal tangent (left); reference slopes y = 2x and y = x (right)</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────── f13-3 ───────────── */

export function F133Fig() {
  const a = 0.1
  const shade = useMemo(() => {
    const top = sample132(g133, a, 1, 200)
    return [[a, 0], ...top, [1, 0]] as [number, number][]
  }, [])
  const left = useMemo(() => sample132(g133, 0, 1, 400), [])
  const right = useMemo(() => sample132(I133, 0, 1, 400), [])
  return (
    <Fig
      id="f13-3"
      number="13.5"
      title="The improper integral of x log x over (0, 1] is the limit of ordinary integrals over [a, 1], which level off at −1/4."
      note="Left: the integrand x log x, negative on (0, 1), with the region from a = 0.1 to 1 shaded. Right: the signed area I(a) from a to 1 as a function of a; as a decreases to 0 only a thin sliver is added, and the values approach −1/4, the value of the improper integral."
    >
      <PanelGrid cols={2}>
        <Panel title="g(x) = x log x, with a = 0.1">
          <Plane x={[0, 1.05]} y={[-0.42, 0.05]} equal={false} aspect={0.75} tickStep={[0.1, 0.1]} label="Graph of g(x) = x log x on 0 to 1, tending to 0 at 0 and zero at 1, with minimum −1/e at x = 1/e. The region between the graph and the x-axis from a = 0.1 to 1 is shaded; a dashed vertical line marks a.">
            <Poly2 pts={shade} fill="lib-c3" fillOpacity={0.3} />
            <Pts pts={left} series="lib-c1" width={2.4} />
            <Seg a={[a, -0.42]} b={[a, 0.05]} series="muted" dashed width={1.2} />
            <Lbl at={[a, 0.05]} dx={5} dy={14} size={12}>a</Lbl>
            <Mk at={[1 / Math.E, -1 / Math.E]} kind="dot" series="lib-c4" r={4.5} />
            <Lbl at={[1 / Math.E, -1 / Math.E]} anchor="middle" dx={0} dy={20} size={11}>minimum −1/e</Lbl>
          </Plane>
        </Panel>
        <Panel title="I(a) = −(a²/2) log a − (1 − a²)/4">
          <Plane x={[0, 1.05]} y={[-0.27, 0.02]} equal={false} aspect={0.75} tickStep={[0.1, 0.05]} label="Graph of I(a), the integral of x log x from a to 1, for a from 0 to 1: it rises from −1/4 at a = 0 to 0 at a = 1 and approaches the dashed asymptote y = −1/4 as a tends to 0. The marked point at a = 0.1 has I(0.1) ≈ −0.2360.">
            <Seg a={[0, -0.25]} b={[1.05, -0.25]} series="muted" dashed width={1.3} />
            <Pts pts={right} series="lib-c2" width={2.4} />
            <Lbl at={[1.05, -0.25]} anchor="end" dx={-6} dy={-5} size={11}>−1/4</Lbl>
            <Seg a={[a, I133(a)]} b={[a, -0.27]} series="muted" dashed width={1.2} />
            <Seg a={[a + 0.015, I133(a) - 0.002]} b={[0.29, -0.232]} series="muted" dotted width={1.2} />
            <Mk at={[a, I133(a)]} kind="dot" series="lib-c4" r={4.5} />
            <Lbl at={[0.3, -0.232]} dx={0} dy={0} size={11}>{`I(0.1) ≈ ${fixedN(I133(a), 4)}`}</Lbl>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <Key c="lib-c1">g(x) = x log x</Key>
        <Key c="lib-c3" box>signed area between g and the x-axis for x in [0.1, 1]</Key>
        <Key c="lib-c2">I(a) = ∫ₐ¹ x log x dx</Key>
        <Key c="muted" dashed>a = 0.1 (left) and the limit −1/4 (right)</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────── f13-4 ───────────── */

export function F134Fig() {
  const sinPts = useMemo(() => sample132(Gsin134, -10, 10, 801), [])
  return (
    <Fig
      id="f13-4"
      number="13.6"
      title="Shifting sin by 1/5 changes it by at most 1/5 everywhere, while shifting x² by 1/5 changes it by an amount that grows without bound."
      note="The curves are f(x + 1/5) − f(x) for f = sin (inside the shaded band of half-width 1/5) and for f = x² (a line of slope 2/5). The Lipschitz bound keeps the first gap within 1/n at every x; the second grows linearly, so no single index makes it small everywhere."
    >
      <Plane x={[-10, 10]} y={[-1.5, 1.5]} equal={false} aspect={0.5} tickStep={[2, 0.5]} label="Gap functions for n = 5 on x from −10 to 10. The curve sin(x + 0.2) − sin(x) stays inside the shaded band |y| ≤ 1/5. The line (x + 0.2)² − x² = 0.4x + 0.04 leaves the band at x = 0.4 and x = −0.6 and continues beyond the frame, reaching 4.04 at x = 10 and −3.96 at x = −10.">
        <Band y={[-0.2, 0.2]} series="lib-c3" opacity={0.28} />
        <Lbl at={[-9.8, 0.2]} dx={0} dy={-6} size={11}>L/n = 1/5</Lbl>
        <Pts pts={sinPts} series="lib-c1" width={2.2} />
        <Fx f={Gsq134} from={-10} to={10} n={200} series="lib-c2" width={2.4} />
        <Mk at={[0.4, 0.2]} kind="dot" series="lib-c4" r={4.5} />
        <Mk at={[-0.6, -0.2]} kind="dot" series="lib-c4" r={4.5} />
        <Lbl at={[0.4, 0.2]} dx={8} dy={-8} size={11}>x = 0.4</Lbl>
        <Lbl at={[-0.6, -0.2]} anchor="end" dx={-8} dy={16} size={11}>x = −0.6</Lbl>
        <Arr from={[2.7, 1.16]} to={[3.45, 1.46]} series="lib-c2" />
        <Lbl at={[3.45, 1.2]} dx={10} dy={0} size={11}>continues to 4.04 at x = 10</Lbl>
        <Arr from={[-2.7, -1.16]} to={[-3.45, -1.46]} series="lib-c2" />
        <Lbl at={[-3.45, -1.2]} anchor="end" dx={-10} dy={0} size={11}>continues to −3.96 at x = −10</Lbl>
      </Plane>
      <LegendList>
        <Key c="lib-c1">sin(x + 1/5) − sin x, never beyond 2 sin(0.1) ≈ 0.1997</Key>
        <Key c="lib-c2">(x + 1/5)² − x² = 0.4x + 0.04, clipped at the frame</Key>
        <Key c="lib-c3" box>band |y| ≤ L/n = 1/5</Key>
      </LegendList>
    </Fig>
  )
}

/** Dispatcher for chapter 13. */
export function Ch13Visual({ id }: { id: string }) {
  switch (id) {
    case 'i13-1':
      return <I131Fig />
    case 'f13-1':
      return <F131Fig />
    case 'f13-2':
      return <F132Fig />
    case 'i13-2':
      return <I132Fig />
    case 'f13-3':
      return <F133Fig />
    case 'f13-4':
      return <F134Fig />
    default:
      return null
  }
}
