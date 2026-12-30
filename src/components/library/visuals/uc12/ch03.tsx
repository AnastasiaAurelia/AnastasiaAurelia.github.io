import { useId, useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { Curve } from '@/components/library/plot-kit'
import { ActionButton, ButtonRow, DragPoint, LegendItem, Plane, PlaneText, Segment, SeriesLine, StrictSliderField, fmt, usePlane } from '@/components/library/viz-kit'
import { Arr, Area, ChartMarker, ClipBox, EqualWrap, Fig, HRule, HatchDef, Lbl, Lines, OnOff, Panel, PanelGrid, PlaneMarker, Region, Trace, VRule, equalHeight, equalMaxWidth, signed } from './shared'
import {
  BOX,
  F31,
  F34,
  FISHER_DEFAULTS,
  K_A_E,
  K_A_Q,
  K_B_E,
  K_B_Q,
  U_ENDOWMENT,
  U_EQUILIBRIUM,
  U_MAX_SUM,
  aCurve,
  aRange,
  bCurve,
  bRange,
  boxCosts,
  boxDemands,
  boxStatus,
  clampBoxPoint,
  contractY,
  dominatingRegion,
  f34Curve,
  fisher,
  frontierCurve,
  inBox,
  lensPolygon,
  markets,
  muA,
  muB,
  realRateCurve,
  sumUtility,
  utilitiesAt,
  type FisherParams,
} from './math-ch03'

type Pt = [number, number]
const sample = (f: (x: number) => number, a: number, b: number, n = 200): Pt[] => Array.from({ length: n + 1 }, (_, i) => [a + ((b - a) * i) / n, f(a + ((b - a) * i) / n)] as Pt)
const f4 = (v: number | null) => (v === null ? '—' : fmt(v, 4))
const f3 = (v: number | null) => (v === null ? '—' : fmt(v, 3))
const f2 = (v: number) => fmt(v, 2)

/* ───────────────────────── f3-1 ───────────────────────── */

const XA_TICKS = [0, 10, 20, 30, 40, 50, 60, 70, 80]

function X77({ c }: { c: { sx: (v: number) => number; box: { b: number } } }) {
  return (
    <g>
      <line x1={c.sx(77)} x2={c.sx(77)} y1={c.box.b} y2={c.box.b + 6} className="stroke-ink" strokeWidth={1.5} />
      <HaloText x={c.sx(77)} y={c.box.b + 29} anchor="middle" size={11} bold>77</HaloText>
    </g>
  )
}

function F31Fig() {
  const a = useMemo(() => [[0, muA(0)], [84, muA(84)]] as Pt[], [])
  const b = useMemo(() => [[44, muB(44)], [84, muB(84)]] as Pt[], [])
  const s = useMemo(() => sample(sumUtility, 0, 84, 168), [])
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="In the quasi-linear economy the market price is where marginal utilities meet, and that is the top of the sum-of-utilities curve."
      note="Horizontal axis: units of X given to A, the rest going to B. Left: marginal utilities of X for A (falling) and B (rising, because B holds less as x^A grows); they cross at the market price 23. The line for B is clipped below −10. Right: the sum of utilities, whose slope is the gap between the two marginal utilities, peaks at the same point."
    >
      <PanelGrid>
        <Panel title="Marginal utility of X">
          <ChartPlot
            x={[0, 84]}
            y={[-10, 100]}
            xTicks={XA_TICKS}
            yTicks={[0, 20, 40, 60, 80, 100]}
            xLabel="x^A (B holds 84 − x^A)"
            yLabel="marginal utility of X"
            label="Marginal utility of X for A, 100 minus x^A, falling from 100 to 16, and for B, x^A minus 54, rising from minus 10 at x^A = 44 to 30 at 84. They cross at x^A = 77 at the price 23, shown by a dashed horizontal line."
            height={(w) => Math.min(300, Math.max(250, w * 0.8))}
          >
            {(c) => (
              <g>
                <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                <Trace pts={a} c={c} series="lib-c1" width={2.5} />
                <Trace pts={b} c={c} series="lib-c2" width={2.5} />
                <HRule c={c} y={F31.price} series="muted" />
                <VRule c={c} x={F31.eqXA} series="muted" />
                <ChartMarker c={c} at={[77, 23]} series="lib-c4" size={5.5} />
                <Lbl c={c} at={[4, 23]} dy={-6} size={11}>price p = 23</Lbl>
                <Lbl c={c} at={[77, 23]} anchor="middle" dy={-30} bold size={11}>(77, 23)</Lbl>
                <Lbl c={c} at={[6, 93]} dx={4} dy={0} series="lib-c1" size={11}>MU of A</Lbl>
                <Lbl c={c} at={[84, 30]} anchor="end" dx={-4} dy={-8} series="lib-c2" size={11}>MU of B</Lbl>
                <X77 c={c} />
              </g>
            )}
          </ChartPlot>
          <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
            <LegendItem series="lib-c1">MU of A = 100 − x^A</LegendItem>
            <LegendItem series="lib-c2">MU of B = 30 − x^B = x^A − 54</LegendItem>
          </ul>
        </Panel>
        <Panel title="Sum of utilities">
          <ChartPlot
            x={[0, 84]}
            y={[4900, 11100]}
            xTicks={XA_TICKS}
            yTicks={[5000, 6000, 7000, 8000, 9000, 10000, 11000]}
            xLabel="x^A (B holds 84 − x^A)"
            yLabel="sum of utilities S"
            label="The sum of utilities S equals 4992 plus 154 x^A minus x^A squared, a concave curve rising from 4992 at x^A = 0 to its maximum 10921 at x^A = 77 and falling to 10872 at 84."
            height={(w) => Math.min(300, Math.max(250, w * 0.8))}
          >
            {(c) => (
              <g>
                <Trace pts={s} c={c} series="lib-c3" width={2.75} />
                <VRule c={c} x={77} series="muted" />
                <ChartMarker c={c} at={[77, sumUtility(77)]} series="lib-c4" size={5.5} />
                <Lbl c={c} at={[77, 8700]} anchor="end" dx={-8} size={11} bold>max at x^A = 77</Lbl>
                <Lbl c={c} at={[77, 8700]} anchor="end" dx={-8} dy={14} size={11}>(equilibrium)</Lbl>
                <Lbl c={c} at={[77, 8700]} anchor="end" dx={-8} dy={28} size={11}>S = 10,921</Lbl>
                <X77 c={c} />
              </g>
            )}
          </ChartPlot>
          <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
            <LegendItem series="lib-c3">S(x^A) = 4992 + 154 x^A − (x^A)²</LegendItem>
            <LegendItem series="lib-c4">Equilibrium, x^A = 77</LegendItem>
          </ul>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

function F32Fig() {
  const frontier = useMemo(() => frontierCurve(300), [])
  const region = useMemo(() => dominatingRegion(), [])
  const sumQ = U_EQUILIBRIUM[0] + U_EQUILIBRIUM[1]
  const sumM = U_MAX_SUM[0] + U_MAX_SUM[1]
  const line = (s: number): Pt[] => [[-0.6, s + 0.6], [1, s - 1]]
  const ticks = [-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8, 1]
  const tick2 = [0.5, 0.52, 0.54, 0.56]
  const tick2y = [0.22, 0.24, 0.26]
  return (
    <Fig
      id="f3-2"
      number="3.2"
      title="The utility possibility frontier of the Cobb–Douglas economy: equilibrium is on the frontier, but not at the largest sum of utilities."
      note="Each point is the pair of utilities produced by an allocation; the solid curve is the frontier of Pareto efficient allocations (truncated at both ends, where one agent's utility falls without bound). The dashed line of slope −1 marks allocations with the same sum of utilities as the equilibrium Q; the frontier rises above it towards M, where the sum is largest but A is worse off."
    >
      <EqualWrap maxWidth={equalMaxWidth(1.6, 1.6, 440)}>
        <ChartPlot
          x={[-0.6, 1]}
          y={[-0.6, 1]}
          xTicks={ticks}
          yTicks={ticks}
          xLabel="W^A (utility of A)"
          yLabel="W^B (utility of B)"
          label="Utility possibility frontier of the Cobb–Douglas economy in the plane of A's utility and B's utility: a decreasing concave curve through the equilibrium Q (0.5422, 0.2567), above the endowment E (0.5199, 0.2310) and passing the sum-maximizing point M (0.4098, 0.4096). A dashed line of slope minus one through Q has the sum 0.7989; a dotted parallel through M has the sum 0.8194."
          height={equalHeight(1.6, 1.6, 108, 60)}
        >
          {(c) => (
            <g>
              <Area pts={region} c={c} series="lib-c3" opacity={0.2} />
              <ClipBox c={c}>
                <Trace pts={line(sumQ)} c={c} series="muted" dashed width={1.5} />
                <Trace pts={line(sumM)} c={c} series="muted" dotted width={1.75} />
                <Trace pts={frontier} c={c} series="lib-c1" width={3} />
              </ClipBox>
              <ChartMarker c={c} at={U_ENDOWMENT} series="lib-c2" shape="square" size={4} title="endowment E" />
              <ChartMarker c={c} at={U_EQUILIBRIUM} series="lib-c3" size={4.5} title="equilibrium Q" />
              <ChartMarker c={c} at={U_MAX_SUM} series="lib-c4" shape="diamond" size={4.5} title="max-sum point M" />
              <Lbl c={c} at={U_ENDOWMENT} anchor="end" dx={-9} dy={16} series="lib-c2" bold>endowment E</Lbl>
              <Lbl c={c} at={U_EQUILIBRIUM} dx={10} dy={-8} series="lib-c3" bold>equilibrium Q</Lbl>
              <Lbl c={c} at={U_MAX_SUM} dx={11} dy={-9} series="lib-c4" bold>max sum M</Lbl>
            </g>
          )}
        </ChartPlot>
      </EqualWrap>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Frontier (Pareto efficient allocations)</LegendItem>
        <LegendItem series="lib-c2">Endowment E = (0.5199, 0.2310)</LegendItem>
        <LegendItem series="lib-c3">Equilibrium Q = (0.5422, 0.2567); shaded: allocations dominating E</LegendItem>
        <LegendItem series="lib-c4">Max sum M = (0.4098, 0.4096), A gets (27/17, 9/7)</LegendItem>
        <li className="flex items-baseline gap-2">
          <span aria-hidden="true">- - -</span>
          <span>Same sum as Q, W^A + W^B = {fmt(sumQ, 4)} (dotted: same sum as M, {fmt(sumM, 4)})</span>
        </li>
      </ul>
      <p className="label-mono mb-2 mt-6 text-ink-muted">Zoom near E and Q</p>
      <EqualWrap maxWidth={equalMaxWidth(0.06, 0.05, 240)}>
        <ChartPlot
          x={[0.5, 0.56]}
          y={[0.22, 0.27]}
          xTicks={tick2}
          yTicks={tick2y}
          xFormat={(v) => fmt(v, 2)}
          yFormat={(v) => fmt(v, 2)}
          label="Zoom on A's utility from 0.50 to 0.56 and B's utility from 0.22 to 0.27: the endowment E at (0.5199, 0.2310), the equilibrium Q at (0.5422, 0.2567) and the short frontier arc between them, Q lying on the frontier and E below it."
          height={equalHeight(0.06, 0.05, 108, 60)}
        >
          {(c) => (
            <g>
              <ClipBox c={c}>
                <Area pts={region} c={c} series="lib-c3" opacity={0.2} />
                <Trace pts={frontier} c={c} series="lib-c1" width={3} />
              </ClipBox>
              <ChartMarker c={c} at={U_ENDOWMENT} series="lib-c2" shape="square" size={5} />
              <ChartMarker c={c} at={U_EQUILIBRIUM} series="lib-c3" size={5.5} />
              <Lbl c={c} at={U_ENDOWMENT} dx={9} dy={14} series="lib-c2" bold size={11}>E</Lbl>
              <Lbl c={c} at={U_EQUILIBRIUM} dx={-9} dy={-8} anchor="end" series="lib-c3" bold size={11}>Q</Lbl>
            </g>
          )}
        </ChartPlot>
      </EqualWrap>
    </Fig>
  )
}

/* ───────────────────────── Edgeworth box (f3-3, i3-1) ───────────────────────── */

/** Curve pieces restricted to the box (exact endpoints on its edges). */
const aPts = (k: number, n = 160): Pt[] => {
  const [lo, hi] = aRange(k)
  return lo < hi ? sample(aCurve(k), lo, hi, n) : []
}
const bPts = (k: number, n = 160): Pt[] => {
  const [lo, hi] = bRange(k)
  return lo < hi ? sample(bCurve(k), lo, hi, n) : []
}

/** Box outline, B's tick labels along the top and right edges and the origin labels, inside a <Plane>. */
function BoxFrame() {
  const t = [0, 0.5, 1, 1.5, 2, 2.5, 3]
  return (
    <g>
      <Segment a={[0, 0]} b={[3, 0]} className="stroke-ink" width={1.75} />
      <Segment a={[3, 0]} b={[3, 3]} className="stroke-ink" width={1.75} />
      <Segment a={[3, 3]} b={[0, 3]} className="stroke-ink" width={1.75} />
      <Segment a={[0, 3]} b={[0, 0]} className="stroke-ink" width={1.75} />
      {t.map((v) => (
        <PlaneText key={`bt${v}`} at={[v, 3]} anchor="middle" offset={[0, -6]} className="fill-ink-muted text-[11px]">{fmt(3 - v, v % 1 ? 1 : 0)}</PlaneText>
      ))}
      {t.slice(0, 6).map((v) => (
        <PlaneText key={`br${v}`} at={[3, v]} anchor="start" offset={[6, 4]} className="fill-ink-muted text-[11px]">{fmt(3 - v, v % 1 ? 1 : 0)}</PlaneText>
      ))}
      <PlaneText at={[0, 0]} offset={[5, -8]} className="fill-ink text-[12px] font-semibold">A&apos;s origin</PlaneText>
      <PlaneText at={[3, 3]} anchor="end" offset={[-5, 16]} className="fill-ink text-[12px] font-semibold">B&apos;s origin</PlaneText>
    </g>
  )
}

const BOX_AXES: [string, string] = ["A's X (B's X from the right)", "A's Y"]
const BOX_LABEL_BASE = 'Edgeworth box of width 3 and height 3, A reading from the bottom-left corner and B from the top-right, with the endowment E at (2, 1) and the equilibrium Q at (1.8, 1.5).'

/** Names inside the Edgeworth box: spelled out when the plane is wide, bare letters (named in the legend) when narrow. */
function BoxNames() {
  const { width } = usePlane()
  const wide = width >= 420
  return (
    <>
      <PlaneText at={BOX.eA} offset={wide ? [9, 16] : [8, 15]}>{wide ? 'E (endowment)' : 'E'}</PlaneText>
      <PlaneText at={BOX.Q} offset={wide ? [10, -10] : [9, -9]}>{wide ? 'Q (equilibrium)' : 'Q'}</PlaneText>
      {wide ? (
        <>
          <PlaneText at={[1.2, 3]} offset={[8, 22]} className="fill-ink text-[12px]">budget line, slope −5/2</PlaneText>
          <PlaneText at={[0.55, contractY(0.55)]} offset={[8, 18]} className="fill-ink text-[12px]">contract curve</PlaneText>
        </>
      ) : null}
    </>
  )
}

function F33Fig() {
  const lens = useMemo(() => lensPolygon(), [])
  const aE = useMemo(() => aPts(K_A_E), [])
  const aQ = useMemo(() => aPts(K_A_Q), [])
  const bE = useMemo(() => bPts(K_B_E), [])
  const bQ = useMemo(() => bPts(K_B_Q), [])
  const contract = useMemo(() => sample(contractY, 0, 3, 120), [])
  return (
    <Fig
      id="f3-3"
      number="3.3"
      title="Edgeworth's box: the shared budget line, the lens of mutually beneficial trades, and the equilibrium where both indifference curves touch the line."
      note="A point of the box is an allocation: read A's bundle from the bottom-left corner and B's from the top-right. Dashed curves are indifference curves through the endowment E; the shaded lens holds the trades both agents prefer to E. Solid curves are the indifference curves through the equilibrium Q, which touch the common budget line and each other there and lie on opposite sides of it."
    >
      <Plane x={[-0.5, 3.6]} y={[-0.4, 3.5]} tickStep={0.5} axisLabels={BOX_AXES} maxHeight={560} label={`${BOX_LABEL_BASE} Dashed curves are indifference curves through E, solid curves through Q; the shaded lens between the dashed curves holds trades both prefer to E; the budget line of slope minus 5 over 2 passes through E and Q; the dotted contract curve runs from corner to corner.`}>
        <Region pts={lens} series="lib-ink" opacity={0.18} />
        <Curve pts={contract} series="lib-c4" width={2} dotted />
        <Curve pts={aE} series="lib-c1" width={1.75} dashed />
        <Curve pts={bE} series="lib-c2" width={1.75} dashed />
        <Curve pts={aQ} series="lib-c1" width={3} />
        <Curve pts={bQ} series="lib-c2" width={3} />
        <Segment a={[1.2, 3]} b={[2.4, 0]} className="stroke-[var(--lib-c3)]" width={2.5} />
        <BoxFrame />
        <PlaneMarker at={BOX.eA} series="lib-ink" shape="square" size={4.5} title="endowment E" />
        <PlaneMarker at={BOX.Q} series="lib-c3" shape="circle" size={5.5} title="equilibrium Q" />
        <PlaneMarker at={[1.5, 2]} series="lib-ink" shape="triangle" size={3.5} title="C₁" />
        <PlaneMarker at={[1.9, 1.3]} series="lib-ink" shape="triangle" size={3.5} title="C₂" />
        <BoxNames />
        <PlaneText at={[1.5, 2]} offset={[-9, -4]} anchor="end" className="fill-ink-muted text-[11px]">C₁</PlaneText>
        <PlaneText at={[1.9, 1.3]} offset={[10, 4]} className="fill-ink-muted text-[11px]">C₂</PlaneText>
      </Plane>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">A&apos;s indifference curves: through E (dashed), through Q (thick)</LegendItem>
        <LegendItem series="lib-c2">B&apos;s indifference curves: through E (dashed), through Q (thick)</LegendItem>
        <LegendItem series="lib-c3">Common budget line y = 6 − 2.5x</LegendItem>
        <LegendItem series="lib-c4">Contract curve y = 6x/(9 − x) (dotted)</LegendItem>
        <li className="text-ink-muted">Shaded lens: trades both agents prefer to E. B&apos;s ticks run along the top and right edges. E = endowment, Q = equilibrium. C₁ = (1.5, 2) and C₂ = (1.9, 1.3) are the trades of Worked example 3.3.</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i3-1 ───────────────────────── */

const P_DEFAULT = 2.5
const POINT_DEFAULT: Pt = [1.5, 2]

function I31Fig() {
  const [p, setP] = useState(P_DEFAULT)
  const [pt, setPt] = useState<Pt>(POINT_DEFAULT)
  const [lens, setLens] = useState(true)
  const [contract, setContract] = useState(true)
  const [note, setNote] = useState<string | null>(null)
  const d = useMemo(() => boxDemands(p), [p])
  const lensPts = useMemo(() => lensPolygon(), [])
  const contractPts = useMemo(() => sample(contractY, 0, 3, 120), [])
  const aDemand: Pt = [d.xA, d.yA]
  const bDemand = d.bBox
  const meet = Math.hypot(aDemand[0] - bDemand[0], aDemand[1] - bDemand[1]) < 0.001
  const aIn = inBox(aDemand)
  const bIn = inBox(bDemand)
  const aK = d.xA ** 3 * d.yA
  const bK = d.xB ** 2 * d.yB
  const aDemandCurve = useMemo(() => aPts(aK), [aK])
  const bDemandCurve = useMemo(() => bPts(bK), [bK])
  const [x, y] = pt
  const dragAK = x ** 3 * y
  const dragBK = (3 - x) ** 2 * (3 - y)
  const aDrag = useMemo(() => aPts(dragAK, 120), [dragAK])
  const bDrag = useMemo(() => bPts(dragBK, 120), [dragBK])
  const [wa, wb] = utilitiesAt(x, y)
  const [qa, qb] = U_EQUILIBRIUM
  const [ea, eb] = U_ENDOWMENT
  const cost = boxCosts(p, x, y)
  const status = boxStatus(x, y)
  const clearWord = markets(d.zx)
  const reset = () => {
    setP(P_DEFAULT)
    setPt(POINT_DEFAULT)
    setLens(true)
    setContract(true)
    setNote(null)
  }
  const onDrag = (raw: Pt) => {
    const { point, clamped } = clampBoxPoint(raw)
    setPt(point)
    setNote(clamped ? 'Zero consumption of a good gives utility −∞; the point stays inside the box.' : null)
  }
  return (
    <Fig
      id="i3-1"
      number="3.4"
      kind="Interactive"
      title="Explore the Edgeworth box: find the market-clearing price, then try to beat the equilibrium."
      note="The horizontal axis is A's consumption of X (read from the bottom-left), the vertical axis A's consumption of Y; B reads the same point from the top-right. Moving the price tilts the common budget line through E; only at 2.5 do the two chosen points meet. Drag the point to look for an allocation that both agents prefer to the equilibrium: there is none."
    >
      <Plane x={[-0.5, 3.6]} y={[-0.5, 3.6]} tickStep={0.5} axisLabels={BOX_AXES} maxHeight={560} label={`Edgeworth box with the common budget line at price ratio ${fmt(p, 2)}. A demands (${fmt(d.xA, 3)}, ${fmt(d.yA, 3)}); B demands (${fmt(d.bBox[0], 3)}, ${fmt(d.bBox[1], 3)}) in box coordinates${meet ? '; the two points coincide, so markets clear' : ''}. The draggable allocation is at (${fmt(x, 2)}, ${fmt(y, 2)}): ${status}.`}>
        {lens ? <Region pts={lensPts} series="lib-ink" opacity={0.16} /> : null}
        {contract ? <Curve pts={contractPts} series="lib-c4" width={2} dotted /> : null}
        <Curve pts={aDemandCurve} series="lib-c1" width={1.25} opacity={0.75} />
        <Curve pts={bDemandCurve} series="lib-c2" width={1.25} opacity={0.75} />
        <Curve pts={aDrag} series="lib-c4" width={1.25} opacity={0.9} dashed />
        <Curve pts={bDrag} series="lib-c4" width={1.25} opacity={0.9} dotted />
        <SeriesLine p={BOX.eA} d={[1, -p]} series="lib-c3" width={2.5} />
        <BoxFrame />
        <PlaneMarker at={BOX.eA} series="lib-ink" shape="square" size={4.5} title="endowment E" />
        <PlaneText at={BOX.eA} offset={[9, 16]}>E</PlaneText>
        {meet ? (
          <g>
            <PlaneMarker at={aDemand} series="lib-c1" shape="circle" size={6} />
            <PlaneMarker at={aDemand} series="lib-c3" shape="ring" size={11} />
            <PlaneText at={aDemand} offset={[14, -12]} className="fill-ink text-[13px] font-semibold">equilibrium</PlaneText>
          </g>
        ) : (
          <g>
            <PlaneMarker at={aDemand} series="lib-c1" shape={aIn ? 'circle' : 'ring'} size={6} title="A's demand" />
            <PlaneMarker at={bDemand} series="lib-c2" shape={bIn ? 'square' : 'ring'} size={5.5} title="B's demand (box coordinates)" />
            <PlaneText at={aDemand} offset={[9, -9]} series="lib-c1">A</PlaneText>
            <PlaneText at={bDemand} offset={[9, 16]} series="lib-c2">B</PlaneText>
          </g>
        )}
        <DragPoint at={pt} onChange={onDrag} label="Allocation point (A's bundle; B holds the rest)" series="lib-c4" snap={0.01} step={0.05} shiftFactor={4} />
      </Plane>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c3">Budget line through E at the chosen price</LegendItem>
        <LegendItem series="lib-c1">A&apos;s demand (circle) and her indifference curve</LegendItem>
        <LegendItem series="lib-c2">B&apos;s demand (square) and her indifference curve</LegendItem>
        <LegendItem series="lib-c4">Draggable allocation: A&apos;s curve dashed, B&apos;s dotted</LegendItem>
      </ul>
      {!aIn || !bIn ? <p className="mt-2 text-sm text-ink" role="status">Outside the box (hollow marker): the agents&apos; plans are incompatible at this price.</p> : null}
      <div className="mt-5">
        <ControlGrid max={2}>
          <StrictSliderField name="Price ratio" label="Price ratio p_x / p_y" value={p} min={0.5} max={6} step={0.05} onChange={setP} format={(v) => fmt(v, 2)} />
          <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
            <OnOff label="Show lens" value={lens} onChange={setLens} />
            <OnOff label="Show contract curve" value={contract} onChange={setContract} />
          </div>
        </ControlGrid>
        <ButtonRow label="Allocation actions">
          <ActionButton
            onClick={() => {
              setPt([1.8, 1.5])
              setNote(null)
            }}
          >
            Snap point to equilibrium
          </ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
        <p role="status" aria-live="polite" className={note ? 'mt-3 text-sm text-ink' : 'sr-only'}>{note ?? ''}</p>
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="A demands (x^A, y^A)" value={`(${f3(d.xA)}, ${f3(d.yA)})`} />
          <Stat label="B demands (x_B, y_B)" value={`(${f3(d.xB)}, ${f3(d.yB)})`} />
          <Stat label="Excess demand for X" value={f3(d.zx)} sub={clearWord} emphasis />
        </StatGrid>
      </div>
      <Lines>
        <p>Dragged point: A holds ({fmt(x, 2)}, {fmt(y, 2)}), B holds ({fmt(3 - x, 2)}, {fmt(3 - y, 2)}).</p>
        <p>W<sup>A</sup> = {fmt(wa, 4)} (vs equilibrium {signed(wa - qa, 4)}, vs endowment {signed(wa - ea, 4)}); W<sup>B</sup> = {fmt(wb, 4)} (vs equilibrium {signed(wb - qb, 4)}, vs endowment {signed(wb - eb, 4)}).</p>
        <p>A: bundle costs {f3(cost.costA)} against wealth {f3(cost.wealthA)}. B: bundle costs {f3(cost.costB)} against wealth {f3(cost.wealthB)}.</p>
        <p><strong>{status}</strong></p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f3-4 ───────────────────────── */

function F34Fig() {
  const chosen = useMemo(() => sample(f34Curve(F34.Kchosen), 0.75, 2.5, 160), [])
  const noTrade = useMemo(() => sample(f34Curve(F34.Kno), 0.7, 2.5, 160), [])
  const budget: Pt[] = [[0, 6], [2, 0]]
  return (
    <Fig
      id="f3-4"
      number="3.5"
      title="Fisher's reduction for agent A: tree dividends move the endowment up, and A borrows along a budget line of slope minus (1 + r)."
      note="Horizontal axis: apples today; vertical axis: apples next year, for agent A of Fisher's economy. The dividends of the trees A owns turn his endowment (1, 1) into (1, 3); at present value prices P₁ = 1, P₂ = 1/3 he can trade along the line of slope −3 and chooses (4/3, 2), reaching a higher indifference curve than by not trading."
    >
      <ChartPlot
        x={[0, 2.5]}
        y={[0, 6.5]}
        xTicks={[0, 0.5, 1, 1.5, 2, 2.5]}
        yTicks={[0, 1, 2, 3, 4, 5, 6]}
        xFormat={(v) => fmt(v, v % 1 ? 1 : 0)}
        xLabel="apples today x₁"
        yLabel="apples next year x₂"
        label="Agent A in Fisher's economy: apples today on the horizontal axis and next year on the vertical axis. The original endowment (1, 1) rises by the dividends to (1, 3); the budget line x2 = 6 − 3 x1 of slope minus 3 passes through (1, 3); A chooses (4/3, 2) on the indifference curve x1 squared times x2 equal to 32/9, above the dashed no-trade indifference curve x1 squared times x2 equal to 3 through (1, 3)."
        height={(w) => Math.min(430, Math.max(310, w * 0.75))}
      >
        {(c) => (
          <g>
            <ClipBox c={c}>
              <Trace pts={noTrade} c={c} series="lib-c1" width={2} dashed />
              <Trace pts={budget} c={c} series="lib-c3" width={2.75} />
              <Trace pts={chosen} c={c} series="lib-c1" width={2.75} />
            </ClipBox>
            <Arr c={c} from={F34.e} to={F34.ehat} series="muted" />
            <Arr c={c} from={F34.ehat} to={F34.choice} series="muted" />
            <ChartMarker c={c} at={F34.e} series="lib-c2" shape="ring" size={5.5} title="original endowment" />
            <ChartMarker c={c} at={F34.ehat} series="lib-c2" size={5.5} title="augmented endowment" />
            <ChartMarker c={c} at={F34.choice} series="lib-c4" shape="diamond" size={5.5} title="chosen plan" />
            <Lbl c={c} at={F34.e} dx={10} dy={5} series="lib-c2" bold>e^A = (1, 1)</Lbl>
            <Lbl c={c} at={F34.ehat} dx={10} dy={-9} series="lib-c2" bold>ê^A = (1, 3)</Lbl>
            <Lbl c={c} at={F34.choice} dx={12} dy={-8} series="lib-c4" bold>(4/3, 2)</Lbl>
            <Lbl c={c} at={[1, 2]} anchor="end" dx={-9} dy={-4} size={11}>+1 apple (tree α)</Lbl>
            <Lbl c={c} at={[1, 2]} anchor="end" dx={-9} dy={10} size={11}>+1 apple (half of tree β)</Lbl>
            <Lbl c={c} at={[7 / 6, 2.5]} dx={12} dy={4} size={11}>borrow</Lbl>
            <Lbl c={c} at={[1.5, 3.4]} dx={0} dy={0} series="lib-c3" size={11} bold>slope −P₁/P₂ = −(1 + r) = −3</Lbl>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c3">Budget line x₂ = 6 − 3x₁ through (1, 3)</LegendItem>
        <LegendItem series="lib-c1">Indifference curve x₁²x₂ = 32/9 ≈ 3.556 through the choice (solid); x₁²x₂ = 3 through (1, 3) (dashed, no trade)</LegendItem>
        <LegendItem series="lib-c2">Endowment e^A = (1, 1) (hollow) and augmented endowment ê^A = (1, 3)</LegendItem>
        <LegendItem series="lib-c4">Chosen plan (4/3, 2)</LegendItem>
      </ul>
      <ul className="mt-2 space-y-1 text-sm leading-snug text-ink-muted">
        <li>Vertical arrow from (1, 1) to (1, 3): +1 apple (tree α) + 1 apple (half of tree β).</li>
        <li>Arrow along the budget line from (1, 3) to (4/3, 2): borrow: −1 apple next year, +⅓ apple today.</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

function HBar({ c, x, w, to, series, hatched, id, title }: { c: { sx: (v: number) => number; sy: (v: number) => number }; x: number; w: number; to: number; series: 'lib-c1' | 'lib-c2'; hatched?: boolean; id: string; title: string }) {
  const l = c.sx(x - w / 2)
  const r = c.sx(x + w / 2)
  const y0 = c.sy(0)
  const y1 = c.sy(to)
  return (
    <rect x={l} y={Math.min(y0, y1)} width={Math.max(1, r - l)} height={Math.abs(y1 - y0)} fill={hatched ? `url(#${id})` : `var(--${series})`} fillOpacity={hatched ? 1 : 0.85} style={{ stroke: `var(--${series})` }} strokeWidth={1.25}>
      <title>{title}</title>
    </rect>
  )
}

function messageFor(r: ReturnType<typeof fisher>): string | null {
  switch (r.problem) {
    case 'no-future':
      return 'No equilibrium: nobody has any apples next year, so with logarithmic utility a future apple would be infinitely valuable.'
    case 'no-today':
      return 'No equilibrium: nobody has any apples today.'
    case 'nothing':
      return `Agent ${r.agent} owns nothing; logarithmic utility is undefined at zero consumption. Give this agent an endowment or a share of a tree.`
    case 'no-asset':
      return 'No asset pays anything: nobody can move apples between dates, so each agent consumes her own endowment and there is no market price of a future apple.'
    default:
      return null
  }
}

const SERIES_KEYS: [keyof FisherParams, string, number, number, number, string][] = [
  ['deltaA', 'Patience of A, δ_A', 0.1, 2, 0.05, ''],
  ['deltaB', 'Patience of B, δ_B', 0.1, 2, 0.05, ''],
  ['eA1', 'A’s apples today, e^A₁', 0, 3, 0.1, 'apples'],
  ['eA2', 'A’s apples next year, e^A₂', 0, 3, 0.1, 'apples'],
  ['eB1', 'B’s apples today, e^B₁', 0, 3, 0.1, 'apples'],
  ['eB2', 'B’s apples next year, e^B₂', 0, 3, 0.1, 'apples'],
  ['Dalpha', 'Dividend of tree α, D^α', 0, 4, 0.1, 'apples'],
  ['Dbeta', 'Dividend of tree β, D^β', 0, 4, 0.1, 'apples'],
  ['sAlpha', 'A’s share of tree α, s_α', 0, 1, 0.05, ''],
  ['sBeta', 'A’s share of tree β, s_β', 0, 1, 0.05, ''],
  ['q', 'Inflation factor q₂/q₁ = 1 + φ', 0.5, 3, 0.05, ''],
]

function I32Fig() {
  const [prm, setPrm] = useState<FisherParams>(FISHER_DEFAULTS)
  const hid = useId().replace(/:/g, '')
  const r = useMemo(() => fisher(prm), [prm])
  const curve = useMemo(() => realRateCurve(prm).map(([dd, v]) => [dd, v * 100] as Pt), [prm])
  const finite = curve.filter((c) => Number.isFinite(c[1]))
  const msg = messageFor(r)
  const set = (k: keyof FisherParams) => (v: number) => setPrm((s) => ({ ...s, [k]: v }))
  const cons = r.cons
  const ehat = [r.ehatA, r.ehatB]
  const yMax = Math.max(1, ...ehat.flat(), ...(cons ?? []).map((v) => v)) * 1.12
  const groups: { name: string; x: number }[] = [
    { name: 'today', x: 1 },
    { name: 'next year', x: 3 },
  ]
  const word = (v: 'borrows' | 'lends' | 'no trade' | null) => (v === null ? '—' : v)
  const rMin = finite.length ? Math.min(0, ...finite.map((c) => c[1])) : 0
  const rMax = finite.length ? Math.max(...finite.map((c) => c[1])) * 1.1 + 1 : 100
  const dash = r.P2 === null
  return (
    <Fig
      id="i3-2"
      number="3.6"
      kind="Interactive"
      title="Fisher's economy calculator: the real interest rate is a relative price set by patience and endowments."
      note="Two agents, apples today and next year, and two trees. Adjust patience, endowments, dividends and tree ownership: the calculator adds dividends to endowments, finds the present value price of a future apple, and from it the real interest rate and both stock prices. The inflation slider changes only nominal quantities."
    >
      {msg ? <p className="mb-4 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink" role="status">{msg}</p> : null}
      <PanelGrid>
        <Panel title="Apples by date: endowment (hatched) and consumption (solid)">
          <ChartPlot
            x={[0, 4]}
            y={[0, yMax]}
            xTicks={[1, 3]}
            yTicks={niceTicks(0, yMax, 5)}
            xFormat={(v) => (v === 1 ? 'today' : 'next year')}
            yFormat={(v) => fmt(v, v % 1 ? 1 : 0)}
            yLabel="apples"
            label={`Bars of apples today and next year. Agent A's augmented endowment is (${f2(r.ehatA[0])}, ${f2(r.ehatA[1])}) and agent B's is (${f2(r.ehatB[0])}, ${f2(r.ehatB[1])})${cons ? `; consumption is A (${fmt(cons[0], 3)}, ${fmt(cons[1], 3)}) and B (${fmt(cons[2], 3)}, ${fmt(cons[3], 3)})` : '; no equilibrium consumption'}.`}
            height={(w) => Math.min(340, Math.max(250, w * 0.7))}
          >
            {(c) => (
              <g>
                <HatchDef id={`${hid}a`} series="lib-c1" />
                <HatchDef id={`${hid}b`} series="lib-c2" />
                {groups.map((g, gi) => {
                  const bars: { dx: number; v: number; series: 'lib-c1' | 'lib-c2'; hatched: boolean; title: string }[] = [
                    { dx: -0.78, v: ehat[0][gi], series: 'lib-c1', hatched: true, title: `A endowment ${g.name}: ${f2(ehat[0][gi])}` },
                    { dx: -0.26, v: cons ? cons[gi] : Number.NaN, series: 'lib-c1', hatched: false, title: cons ? `A consumption ${g.name}: ${fmt(cons[gi], 3)}` : '' },
                    { dx: 0.26, v: ehat[1][gi], series: 'lib-c2', hatched: true, title: `B endowment ${g.name}: ${f2(ehat[1][gi])}` },
                    { dx: 0.78, v: cons ? cons[2 + gi] : Number.NaN, series: 'lib-c2', hatched: false, title: cons ? `B consumption ${g.name}: ${fmt(cons[2 + gi], 3)}` : '' },
                  ]
                  return bars.map((b, k) =>
                    Number.isFinite(b.v) ? (
                      <g key={`${gi}${k}`}>
                        <HBar c={c} x={g.x + b.dx} w={0.46} to={b.v} series={b.series} hatched={b.hatched} id={`${hid}${b.series === 'lib-c1' ? 'a' : 'b'}`} title={b.title} />
                        <Lbl c={c} at={[g.x + b.dx, b.v]} anchor="middle" dy={-5} size={11}>{fmt(b.v, 2)}</Lbl>
                      </g>
                    ) : null,
                  )
                })}
              </g>
            )}
          </ChartPlot>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm leading-snug text-ink-muted">
            <LegendItem series="lib-c1">Agent A (hatched: augmented endowment, solid: consumption)</LegendItem>
            <LegendItem series="lib-c2">Agent B</LegendItem>
          </ul>
        </Panel>
        <Panel title="Real interest rate r against δ_A">
          {finite.length ? (
            <ChartPlot
              x={[0.1, 2]}
              y={[rMin, rMax]}
              xTicks={[0.1, 0.5, 1, 1.5, 2]}
              yTicks={niceTicks(rMin, rMax, 5)}
              xFormat={(v) => fmt(v, v === 0.1 || v % 1 ? 1 : 0)}
              yFormat={(v) => `${fmt(v, 0)}%`}
              xLabel="patience of A, δ_A"
              yLabel="real rate r (%)"
              label={`Real interest rate r in percent as a function of A's patience δ_A from 0.1 to 2 with everything else fixed; at δ_A = ${fmt(prm.deltaA, 2)} it is ${r.r === null ? 'not defined' : `${fmt(r.r * 100, 1)} percent`}.`}
              height={(w) => Math.min(340, Math.max(250, w * 0.7))}
            >
              {(c) => (
                <g>
                  <ClipBox c={c}>
                    <HRule c={c} y={0} series="muted" dashed={false} width={1} />
                    <Trace pts={curve} c={c} series="lib-c3" width={2.5} />
                  </ClipBox>
                  {r.r !== null ? (
                    <g>
                      <ChartMarker c={c} at={[prm.deltaA, r.r * 100]} series="lib-c4" size={5.5} />
                      <Lbl c={c} at={[prm.deltaA, r.r * 100]} anchor={prm.deltaA > 1.2 ? 'end' : 'start'} dx={prm.deltaA > 1.2 ? -10 : 10} dy={-9} bold>{`r = ${fmt(r.r * 100, 1)}%`}</Lbl>
                    </g>
                  ) : null}
                </g>
              )}
            </ChartPlot>
          ) : (
            <p className="text-sm text-ink-muted">The real rate is not defined for these inputs, so there is no curve to draw.</p>
          )}
        </Panel>
      </PanelGrid>
      <div className="mt-5">
        <ControlGrid max={3}>
          {SERIES_KEYS.map(([key, label, min, max, step, unit]) => (
            <StrictSliderField key={key} name={label} label={label} value={prm[key]} min={min} max={max} step={step} unit={unit || undefined} onChange={set(key)} format={(v) => fmt(v, step < 0.1 ? 2 : 1)} />
          ))}
        </ControlGrid>
        <div className="mt-4">
          <ResetButton onClick={() => setPrm(FISHER_DEFAULTS)} />
        </div>
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="Augmented endowment ê^A" value={`(${f2(r.ehatA[0])}, ${f2(r.ehatA[1])})`} />
          <Stat label="Augmented endowment ê^B" value={`(${f2(r.ehatB[0])}, ${f2(r.ehatB[1])})`} />
          <Stat label="Price of a future apple P₂" value={f4(r.P2)} emphasis />
          <Stat label="1 + r" value={f4(r.oneR)} />
          <Stat label="Real rate r" value={r.r === null ? '—' : `${fmt(r.r * 100, 1)}%`} emphasis />
          <Stat label="Stock price π_α" value={f4(r.piAlpha)} sub={!dash && prm.Dalpha === 0 ? 'this tree pays nothing' : undefined} />
          <Stat label="Stock price π_β" value={f4(r.piBeta)} sub={!dash && prm.Dbeta === 0 ? 'this tree pays nothing' : undefined} />
          <Stat label="Bond price π_γ" value={f4(r.bond)} />
          <Stat label="Nominal rate i" value={r.nominal === null ? '—' : `${fmt(r.nominal * 100, 1)}%`} sub={r.oneR === null ? undefined : `(1 + i)/(1 + φ) = ${f4((1 + r.nominal!) / prm.q)} = 1 + r`} />
        </StatGrid>
      </div>
      <Lines>
        <p>Agent A consumes ({cons ? fmt(cons[0], 3) : '—'}, {cons ? fmt(cons[1], 3) : '—'}): {word(r.borrowA)}. Agent B consumes ({cons ? fmt(cons[2], 3) : '—'}, {cons ? fmt(cons[3], 3) : '—'}): {word(r.borrowB)}.</p>
        {r.clearing ? (
          <p>
            Market-clearing check: apples today {fmt(r.clearing.date1[0], 3)} consumed = {fmt(r.clearing.date1[1], 3)} available; apples next year {fmt(r.clearing.date2[0], 3)} = {fmt(r.clearing.date2[1], 3)}.
          </p>
        ) : null}
      </Lines>
    </Fig>
  )
}

export function Ch03Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f3-1':
      return <F31Fig />
    case 'f3-2':
      return <F32Fig />
    case 'f3-3':
      return <F33Fig />
    case 'i3-1':
      return <I31Fig />
    case 'f3-4':
      return <F34Fig />
    case 'i3-2':
      return <I32Fig />
    default:
      return null
  }
}
