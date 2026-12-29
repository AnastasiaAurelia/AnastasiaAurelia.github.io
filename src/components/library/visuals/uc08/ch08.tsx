import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { Arrow, LegendItem, Plane, PlaneText, Poly, PolyLine, usePlane, type Series } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn } from '@/components/library/plot-kit'
import { Fig, LegendList, Lines, NumField, Panel, PanelGrid, SDot, SegToggle, StarMark, ticks } from './shared'
import { dec, sci } from './math-shared'
import type { Pt } from './math-shared'
import { clipPoly } from './math-ch06'
import {
  F82_NUSTAR,
  F82_PSTAR,
  F82_YSTAR,
  TRI_NU,
  TRI_PSTAR,
  TRI_R,
  TRI_X,
  defaultStep,
  delayConj,
  delayCost,
  delayFlow,
  g1,
  g2,
  gSum,
  lamStar,
  pStar,
  phi1,
  phi2,
  rateOptimum,
  runPlants,
  runRate,
  slackLinks,
  stableLimit,
  triRun,
  xStar,
  type Method81,
  type V2,
} from './math-ch08'

type V = [number, number]
const col = (s: Series) => `var(--${s})`

/** Four-decimal number; very large values switch to scientific notation so nothing overflows the readout. */
const n4 = (v: number): string => (Math.abs(v) >= 1e6 ? sci(v, 3) : dec(v, 4))

/* ───────────────────────── f8-1: schematics (HTML, container-aware) ───────────────────────── */

function Box({ children, strong }: { children: ReactNode; strong?: boolean }) {
  return (
    <div className={`rounded-sm border px-3 py-2 text-center text-sm leading-snug text-ink ${strong ? 'border-ink bg-paper' : 'border-line-strong bg-paper'}`}>{children}</div>
  )
}

/** One pair of arrows between the master and the subproblems: a downward (master → sub, c1) and an upward (sub → master, c2) label. */
function Exchange({ down, up }: { down: ReactNode; up: ReactNode }) {
  return (
    <div className="min-w-0 space-y-1 text-center text-sm">
      <p className="font-semibold" style={{ color: col('lib-c1') }}>
        <span aria-hidden="true">↓ </span>
        {down}
      </p>
      <p className="font-semibold" style={{ color: col('lib-c2') }}>
        <span aria-hidden="true">↑ </span>
        {up}
      </p>
    </div>
  )
}

function F81() {
  return (
    <Fig
      id="f8-1"
      number="8.1"
      evidence={['SYNTHESIS']}
      title="Primal decomposition sends one shared value down; dual decomposition gives each subsystem a private copy and prices the disagreement."
      note="Arrows show what is exchanged each iteration. In the left panel the master chooses the shared variable and every subproblem sees the same value; in the right panel each subproblem owns a copy of it and the master chooses prices. Subproblems never communicate directly in either scheme."
    >
      <PanelGrid cols={2}>
        <Panel title="Primal" footer="every iterate feasible">
          <div className="space-y-3" role="img" aria-label="Primal decomposition: the master minimizes phi1(y) plus phi2(y). It sends the same value y down to both subproblems; they return their optimal values phi1(y), phi2(y) and subgradients g1, g2. The master updates y := y − α(g1 + g2).">
            <Box strong>Master: minimize φ₁(y) + φ₂(y)</Box>
            <p className="text-center text-sm text-ink">update y := y − α (g₁ + g₂)</p>
            <div className="grid grid-cols-2 gap-3">
              <Exchange down="y" up="φ₁(y), g₁" />
              <Exchange down="y" up="φ₂(y), g₂" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Box>Subproblem 1: min over x₁ of f₁(x₁, y)</Box>
              <Box>Subproblem 2: min over x₂ of f₂(x₂, y)</Box>
            </div>
          </div>
        </Panel>
        <Panel title="Dual" footer="g(ν) is a lower bound; iterates infeasible">
          <div className="space-y-3" role="img" aria-label="Dual decomposition: the master maximizes g(nu) = g1(nu) + g2(nu). It sends the price +nu to subproblem 1 and −nu to subproblem 2; they return their private copies y1 and y2. The master updates nu := nu − α(y2 − y1). A dashed line between the subproblems marks the consensus y1 = y2, enforced only in the limit.">
            <Box strong>Master: maximize g(ν) = g₁(ν) + g₂(ν)</Box>
            <p className="text-center text-sm text-ink">update ν := ν − α (y₂ − y₁)</p>
            <div className="grid grid-cols-2 gap-3">
              <Exchange down="+ν" up="y₁" />
              <Exchange down="−ν" up="y₂" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Box>Subproblem 1: min f₁(x₁, y₁) + νᵀy₁</Box>
              <Box>Subproblem 2: min f₂(x₂, y₂) − νᵀy₂</Box>
            </div>
            <p className="border-t border-dashed border-ink-muted pt-2 text-center text-sm text-ink-muted">
              <span aria-hidden="true">⟷ </span>consensus y₁ = y₂ (enforced only in the limit)
            </p>
          </div>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">↓ sent by the master</LegendItem>
        <LegendItem series="lib-c2">↑ returned to the master</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f8-2 ───────────────────────── */

function F82() {
  const pts = (f: (v: number) => number, a: number, b: number): Pt[] => sampleFn(f, a, b, 160)
  return (
    <Fig
      id="f8-2"
      number="8.2"
      title="The primal master objective is the sum of two parabolas; the dual function is the sum of two concave parabolas, and their extreme values coincide."
      note="Left: the master problem of primal decomposition minimizes the thick curve, the sum of the two subsystems' optimal values as functions of the shared variable y. Right: the dual function is also a sum of two pieces, one per subsystem, as a function of the price ν. Both thick curves reach the same height, the optimal value p⋆ = 32/7."
    >
      <PanelGrid cols={2}>
        <Panel title="primal: φ₁(y) + φ₂(y)">
          <Plane x={[0, 8]} y={[0, 12]} equal={false} bare aspect={0.85} maxHeight={380} label="Primal master objective: φ1(y) = (y−2)²/2, φ2(y) = 2(y−6)²/3 and their sum for y from 0 to 8. The sum has its minimum 32/7 = 4.5714 at y = 30/7 = 4.2857, where φ1 = 2.6122 and φ2 = 1.9592; a dashed horizontal line marks p⋆ = 32/7.">
            <TickGrid xTicks={ticks(0, 8, 2, 0)} yTicks={ticks(0, 12, 4, 0)} xLabel="y" yLabel="value" />
            <HLine y={F82_PSTAR} dashed width={1.5} />
            <PlaneText at={[8, F82_PSTAR]} anchor="end" offset={[-4, 16]} className="fill-ink-muted text-[11px]">p⋆ = 32/7</PlaneText>
            <Curve pts={pts(phi1, 0, 8)} series="lib-c1" width={2} />
            <Curve pts={pts(phi2, 0, 8)} series="lib-c2" width={2} />
            <Curve pts={pts((y) => phi1(y) + phi2(y), 0, 8)} series="lib-c3" width={3.5} />
            <SDot at={[F82_YSTAR, F82_PSTAR]} series="lib-c3" r={5.5} />
            <PlaneText at={[F82_YSTAR, F82_PSTAR]} anchor="middle" offset={[0, -14]}>min = 32/7 at y⋆ = 30/7</PlaneText>
          </Plane>
        </Panel>
        <Panel title="dual: g₁(ν) + g₂(ν)">
          <Plane x={[-5, 1]} y={[-14, 14]} equal={false} bare aspect={0.85} maxHeight={380} label="Dual function: g1(ν) = 2ν − ν²/2, g2(ν) = −6ν − 3ν²/8 and their sum g(ν) = −4ν − 7ν²/8 for ν from −5 to 1. The sum has its maximum 32/7 = 4.5714 at ν = −16/7 = −2.2857, where g1 = −7.1837 and g2 = 11.7551; a dashed horizontal line marks p⋆ = 32/7.">
            <TickGrid xTicks={ticks(-5, 1, 1, 0)} yTicks={ticks(-14, 14, 7, 0)} xLabel="ν" yLabel="value" />
            <HLine y={F82_PSTAR} dashed width={1.5} />
            <PlaneText at={[1, F82_PSTAR]} anchor="end" offset={[-4, 16]} className="fill-ink-muted text-[11px]">p⋆ = 32/7</PlaneText>
            <Curve pts={pts(g1, -5, 1)} series="lib-c1" width={2} />
            <Curve pts={pts(g2, -5, 1)} series="lib-c2" width={2} />
            <Curve pts={pts(gSum, -5, 1)} series="lib-c3" width={3.5} />
            <SDot at={[F82_NUSTAR, F82_PSTAR]} series="lib-c3" r={5.5} />
            <PlaneText at={[F82_NUSTAR, F82_PSTAR]} anchor="middle" offset={[0, -16]}>max = 32/7 at ν⋆ = −16/7</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">subsystem 1: φ₁(y) (left), g₁(ν) (right)</LegendItem>
        <LegendItem series="lib-c2">subsystem 2: φ₂(y), g₂(ν)</LegendItem>
        <LegendItem series="lib-c3">sum (thick); dashed grey line: p⋆ = 32/7; the vertical axes need not share a range</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i8-1 ───────────────────────── */

const D81 = { method: 'dual' as Method81, D: 10, K: 5 }
const WIN81: [number, number] = [0, 12]
const BOX81: V[] = [[0, 0], [12, 0], [12, 12], [0, 12]]

function I81() {
  const [method, setMethod] = useState<Method81>(D81.method)
  const [D, setD] = useState(D81.D)
  const [alpha, setAlpha] = useState(defaultStep(D81.method))
  const [K, setK] = useState(D81.K)
  const run = useMemo(() => runPlants(method, D, alpha, K), [method, D, alpha, K])
  const st = run.states[run.states.length - 1]
  const pick = (m: string) => {
    setMethod(m as Method81)
    setAlpha(defaultStep(m as Method81))
  }
  const reset = () => {
    setMethod(D81.method)
    setD(D81.D)
    setAlpha(defaultStep(D81.method))
    setK(D81.K)
  }
  const dual = method === 'dual'
  const ps = pStar(D)
  const opt = xStar(D)
  const gap = dual ? st.cost - (st.bound as number) : st.cost - ps
  const anyClipped = dual && run.states.some((s) => s.clipped)
  const anyNegative = !dual && run.states.some((s) => s.negative)
  const top = Math.max(1e-9, 1.2 * run.states[0].cost)
  const xs = run.states.map((s) => s.k)
  const costPts: Pt[] = run.states.map((s) => [s.k, s.cost])
  const boundPts: Pt[] = run.states.map((s) => [s.k, s.bound as number])
  const bestPts: Pt[] = []
  if (dual) {
    let best = -Infinity
    run.states.forEach((s) => {
      best = Math.max(best, s.bound as number)
      bestPts.push([s.k, best])
    })
  }
  const kMax = Math.max(2, xs[xs.length - 1])
  const mag = 10 ** Math.floor(Math.log10(top / 4))
  const yStep81 = Math.max(1, Math.ceil(top / 4 / mag) * mag)
  const half = clipPoly(BOX81, [-1, -1], -D)
  return (
    <Fig
      id="i8-1"
      number="8.3"
      kind="Interactive"
      title="Two plants, one demand: allocate the burden (primal) or set a price (dual)."
      note="Left: the two plants' outputs. The primal method (every iterate on or above the demand line) and the dual method (iterates below it, approaching it) approach the optimum star. Right: the feasible cost falls from above; for the dual method the lower bound g rises from below. The demand D is fixed while you vary the step."
    >
      <PanelGrid cols={2}>
        <Panel title="plant outputs (x₁, x₂)">
          <Plane x={WIN81} y={WIN81} tickStep={2} axisLabels={['x1', 'x2']} maxHeight={420} label={`Plane of the two plant outputs with the demand line x1 + x2 = ${D} and the feasible half-plane above it shaded. The optimum (${dec(opt[0], 4)}, ${dec(opt[1], 4)}) is a star. ${dual ? 'Dual iterates (below the line) and their feasible companion points (hollow, on the line)' : 'Primal iterates (on or above the line)'} are joined in order; the last is (${dec(st.x1, 4)}, ${dec(st.x2, 4)}).`}>
            {half.length > 2 ? <Poly pts={half} series="lib-c1" opacity={0.12} width={0} /> : null}
            <PolyLine pts={[[0, D], [D, 0]]} series="lib-ink" width={1.5} opacity={0.7} />
            <PolyLine pts={run.states.map((s): V => [s.x1, s.x2])} series="lib-c2" width={1.5} />
            {dual ? run.states.map((s) => <SDot key={`a${s.k}`} at={[s.a1, s.a2]} series="lib-c4" r={4} ring />) : null}
            {run.states.map((s) => <SDot key={s.k} at={[s.x1, s.x2]} series="lib-c2" r={s.k === st.k ? 5.5 : 3.5} />)}
            <StarMark at={opt} series="lib-c3" r={9} />
          </Plane>
        </Panel>
        <Panel title="cost and bound versus k">
          <Plane x={[0.5, kMax + 0.5]} y={[0, top]} equal={false} bare aspect={0.85} maxHeight={420} label={`Feasible cost a1² + 2 a2² against the evaluation k from 1 to ${xs[xs.length - 1]}${dual ? ', and the dual lower bound g(λ) rising from below' : ''}, with the optimal value ${dec(ps, 4)} dashed. Last feasible cost ${n4(st.cost)}.`}>
            <TickGrid xTicks={ticks(1, kMax, Math.max(1, Math.ceil((kMax - 1) / 6)), 0)} yTicks={ticks(0, Math.floor(top / yStep81) * yStep81, yStep81, 0)} xLabel="k" yLabel="cost" />
            <HLine y={ps} dashed width={1.5} />
            {dual ? <Curve pts={bestPts.flatMap((p, i): Pt[] => (i === 0 ? [p] : [[p[0], bestPts[i - 1][1]], p]))} series="lib-c1" width={1.25} dashed /> : null}
            {dual ? <Curve pts={boundPts} series="lib-c1" width={2} /> : null}
            <Curve pts={costPts} series="lib-c2" width={2} />
            {dual ? boundPts.map((p, i) => <SDot key={`b${i}`} at={p} series="lib-c1" r={3} />) : null}
            {costPts.map((p, i) => <SDot key={`c${i}`} at={p} series="lib-c2" r={3} />)}
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">demand line and shaded feasible half-plane; right panel: lower bound g(λ⁽ᵏ⁾) (dual only) with the best bound so far as a dashed step</LegendItem>
        <LegendItem series="lib-c2">iterates (x₁, x₂) of the chosen method; right panel: feasible cost a₁² + 2a₂²</LegendItem>
        <LegendItem series="lib-c3">star: the optimum (2D/3, D/3); dashed grey line: p⋆ = 2D²/3</LegendItem>
        <LegendItem series="lib-c4">hollow dots (dual only): feasible companion allocations on the demand line</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <SegToggle label="Method" value={method} onChange={pick} options={[{ value: 'dual', label: 'dual price' }, { value: 'primal', label: 'primal allocation' }]} />
        <ControlGrid max={3}>
          <NumField label="Demand D" value={D} min={2} max={20} step={0.5} unit="units" onChange={setD} format={(v) => dec(v, 1)} />
          <NumField label="Step size α" value={alpha} min={0.01} max={3} step={0.01} onChange={(v) => setAlpha(Math.round(v * 100) / 100)} format={(v) => dec(v, 2)} />
          <NumField label="Evaluations K" value={K} min={1} max={40} step={1} onChange={(v) => setK(Math.round(v))} format={(v) => String(Math.round(v))} />
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      <Lines>
        {run.divergedAt !== null ? <p className="font-semibold">diverged at k = {run.divergedAt}</p> : null}
        <p>{dual ? `λ(${st.k}) = ${n4(st.v)}` : `t(${st.k}) = ${n4(st.v)}`}</p>
        {dual ? <p>x₁ + x₂ = {n4(st.x1 + st.x2)}; unmet demand D − x₁ − x₂ = {n4(st.unmet as number)}</p> : null}
        {dual ? <p>lower bound g(λ({st.k})) = {n4(st.bound as number)}</p> : null}
        <p>feasible cost a₁² + 2a₂² = {n4(st.cost)}; p⋆ = 2D²/3 = {n4(ps)}</p>
        <p>gap ({dual ? 'feasible cost − lower bound' : 'feasible cost − p⋆'}) = {n4(gap)}</p>
        <p className="text-ink-muted">stable for 0 &lt; α &lt; {dec(stableLimit(method), 4)}; λ⋆ = {dec(lamStar(D), 4)}, optimum ({dec(opt[0], 4)}, {dec(opt[1], 4)})</p>
        {run.tooLarge ? <p className="font-semibold">step too large: the iteration diverges or oscillates</p> : null}
        {anyClipped ? <p className="font-semibold">price clipped at zero (demand already met)</p> : null}
        {anyNegative ? <p className="font-semibold">negative output required: allocation outside the useful range (plant output clamped at 0)</p> : null}
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f8-3: hypergraph (HTML) ───────────────────────── */

function VarChip({ name, series }: { name: string; series: Series }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-ink">
      <span aria-hidden="true" className="inline-block h-3.5 w-3.5 rounded-full border border-paper" style={{ background: col(series) }} />
      {name}
    </span>
  )
}

function Net({ n, series, a, b }: { n: number; series: Series; a: string; b: string }) {
  return (
    <div className="mx-auto flex max-w-xs flex-col items-center py-1 text-center">
      <span aria-hidden="true" className="h-4 w-0.5" style={{ background: col(series) }} />
      <span className="rounded-full border-2 px-3 py-0.5 text-sm font-semibold text-ink" style={{ borderColor: col(series) }}>
        net {n}: z{n === 1 ? '₁' : '₂'} ({a} = {b})
      </span>
      <span aria-hidden="true" className="h-4 w-0.5" style={{ background: col(series) }} />
      <span className="mt-1 text-xs text-ink-muted">prices ν on this net sum to zero</span>
    </div>
  )
}

function SubBox({ title, vars }: { title: string; vars: { name: string; series: Series }[] }) {
  return (
    <div className="mx-auto w-full max-w-xs rounded-md border border-line-strong bg-paper px-4 py-3 text-center">
      <p className="text-sm font-semibold text-ink">{title}</p>
      <p className="mt-1 flex flex-wrap justify-center gap-x-4 gap-y-1">
        {vars.map((v) => (
          <VarChip key={v.name} name={v.name} series={v.series} />
        ))}
      </p>
    </div>
  )
}

const E_ROWS: { name: string; net: 0 | 1; series: Series }[] = [
  { name: 'y₁', net: 0, series: 'lib-c1' },
  { name: 'y₂', net: 0, series: 'lib-c1' },
  { name: 'y₃', net: 1, series: 'lib-c2' },
  { name: 'y₄', net: 1, series: 'lib-c2' },
]

function F83() {
  return (
    <Fig
      id="f8-3"
      number="8.4"
      evidence={['SYNTHESIS']}
      title="A hypergraph of three subsystems and two nets, and its netlist matrix."
      note="Each circle is a public variable; each coloured connector is a net that forces its two circles to take the same value. The matrix E lists, row by row, which net each public variable belongs to."
    >
      <div role="img" aria-label="Three subsystems in a chain: subsystem 1 with f1(y1), subsystem 2 with f2(y2, y3) and subsystem 3 with f3(y4). Net 1 joins y1 and y2; net 2 joins y3 and y4. The netlist matrix E has rows y1, y2, y3, y4 and columns net 1, net 2 with a single 1 in each row: rows 1 and 2 in column 1, rows 3 and 4 in column 2. E transpose E equals diag(2, 2), and y = E z." className="space-y-1">
        <SubBox title="1: f₁(y₁)" vars={[{ name: 'y₁', series: 'lib-c1' }]} />
        <Net n={1} series="lib-c1" a="y₁" b="y₂" />
        <SubBox title="2: f₂(y₂, y₃)" vars={[{ name: 'y₂', series: 'lib-c1' }, { name: 'y₃', series: 'lib-c2' }]} />
        <Net n={2} series="lib-c2" a="y₃" b="y₄" />
        <SubBox title="3: f₃(y₄)" vars={[{ name: 'y₄', series: 'lib-c2' }]} />
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-ink">
        <div>
          <p className="label-mono mb-1 text-center text-ink-muted">y = E z</p>
          <div className="flex items-center gap-2 font-mono text-sm">
            <span>E =</span>
            <table className="border-collapse" aria-label="Netlist matrix E, four rows by two columns">
              <caption className="sr-only">Rows y1 to y4, columns net 1 and net 2</caption>
              <tbody>
                {E_ROWS.map((r) => (
                  <tr key={r.name}>
                    <th scope="row" className="pr-3 text-right font-normal" style={{ color: col(r.series) }}>{r.name}</th>
                    {[0, 1].map((c) => (
                      <td key={c} className="px-2 text-center font-semibold" style={{ color: c === r.net ? col(r.series) : undefined, borderLeft: c === 0 ? '1px solid var(--color-ink-muted)' : undefined, borderRight: c === 1 ? '1px solid var(--color-ink-muted)' : undefined }}>
                        {c === r.net ? 1 : 0}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="font-mono text-sm">
          EᵀE = diag(2, 2) = <span style={{ whiteSpace: 'nowrap' }}>[2 0; 0 2]</span>
        </p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f8-4 ───────────────────────── */

const RUN84 = runRate(0.5, 30)

function F84() {
  const { U } = useMemo(() => rateOptimum([1, 2]), [])
  const upper = useMemo<Pt[]>(() => RUN84.states.map((s) => [s.k, s.upper as number]), [])
  const lower = useMemo<Pt[]>(() => RUN84.states.map((s) => [s.k, s.lower as number]), [])
  const band = useMemo<V[]>(() => [...upper.map((p): V => [p[0], p[1]]), ...[...lower].reverse().map((p): V => [p[0], p[1]])], [upper, lower])
  const gap0 = (upper[0][1] - lower[0][1])
  const gap10 = (upper[10][1] - lower[10][1])
  return (
    <Fig
      id="f8-4"
      number="8.5"
      title="Dual decomposition for rate control squeezes the optimal utility between two bounds."
      note="Every iterate gives a certified interval for the unknown optimal utility. The band between the curves narrows as the link prices settle; you never need to know the optimum to know how close you are."
    >
      <Plane x={[0, 30]} y={[-1.3, -0.6]} equal={false} bare aspect={0.62} maxHeight={420} label={`Upper bound −g(λ) and utility of the rescaled feasible flows against the iteration k from 0 to 30 for Example 8.7 with step 0.5. The upper bound falls from ${dec(upper[0][1], 4)} to ${dec(upper[20][1], 4)} at k = 20, the feasible utility rises from ${dec(lower[0][1], 4)} to ${dec(lower[20][1], 4)}, and the optimum U⋆ = ${dec(U, 4)} is dashed between them. The shaded gap is ${dec(gap0, 4)} at k = 0 and ${dec(gap10, 4)} at k = 10.`}>
        <TickGrid xTicks={ticks(0, 30, 5, 0)} yTicks={ticks(-1.2, -0.6, 0.2, 1)} xLabel="iteration k" yLabel="utility" />
        <Poly pts={band} series="lib-c3" opacity={0.15} width={0} />
        <HLine y={U} dashed width={1.5} />
        <Curve pts={upper} series="lib-c1" width={2} />
        <Curve pts={lower} series="lib-c2" width={2} />
        {upper.map((p, i) => <SDot key={`u${i}`} at={p} series="lib-c1" r={2.75} />)}
        {lower.map((p, i) => <SDot key={`l${i}`} at={p} series="lib-c2" r={2.75} />)}
        <PlaneText at={[30, -1.2]} anchor="end" offset={[-6, 0]} className="fill-ink text-[11px]">{`gap at k = 0: ${dec(gap0, 4)}; at k = 10: ${dec(gap10, 4)}`}</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">upper bound −g(λ)</LegendItem>
        <LegendItem series="lib-c2">feasible utility U(f_feas)</LegendItem>
        <LegendItem series="lib-c3">shaded band: the gap; dashed grey line: optimum U⋆ = {dec(U, 4)}</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i8-2 ───────────────────────── */

const D82 = { alpha: 0.5, c1: 1, c2: 2, l1: 1, l2: 1, K: 10 }

function I82() {
  const [alpha, setAlpha] = useState(D82.alpha)
  const [c1, setC1] = useState(D82.c1)
  const [c2, setC2] = useState(D82.c2)
  const [l1, setL1] = useState(D82.l1)
  const [l2, setL2] = useState(D82.l2)
  const [K, setK] = useState(D82.K)
  const cap: V2 = [c1, c2]
  const run = useMemo(() => runRate(alpha, K, [l1, l2], cap), [alpha, K, l1, l2, c1, c2]) // eslint-disable-line react-hooks/exhaustive-deps
  const opt = useMemo(() => rateOptimum(cap), [c1, c2]) // eslint-disable-line react-hooks/exhaustive-deps
  const reset = () => {
    setAlpha(D82.alpha)
    setC1(D82.c1)
    setC2(D82.c2)
    setL1(D82.l1)
    setL2(D82.l2)
    setK(D82.K)
  }
  const last = run.states[run.states.length - 1]
  const stopped = run.stoppedAt !== null
  const cur = [...run.states].reverse().find((s) => !s.zero) ?? run.states[0]
  const valid = run.states.filter((s) => !s.zero)
  const slack = slackLinks(opt.lam)
  const optLam: V2 = slack[0] || slack[1] ? [slack[0] ? 0 : opt.lam[0], slack[1] ? 0 : opt.lam[1]] : opt.lam
  const upper: Pt[] = valid.map((s) => [s.k, s.upper as number])
  const lower: Pt[] = valid.map((s) => [s.k, s.lower as number])
  const best: Pt[] = valid.flatMap((s, i): Pt[] => (i === 0 ? [[s.k, s.best as number]] : [[s.k, valid[i - 1].best as number], [s.k, s.best as number]]))
  const kHi = Math.max(1, run.states[run.states.length - 1].k)
  const vals = [...upper, ...lower].map((p) => p[1]).filter(Number.isFinite).concat(opt.U)
  const lo0 = Math.max(opt.U - 3, Math.min(...vals))
  const hi0 = Math.min(opt.U + 3, Math.max(...vals))
  const pad = Math.max(0.05, 0.08 * (hi0 - lo0))
  const yLo = lo0 - pad
  const yHi = hi0 + pad
  const yStep = (() => {
    const raw = (yHi - yLo) / 5
    const p = 10 ** Math.floor(Math.log10(raw))
    return [1, 2, 5, 10].map((m) => m * p).find((s) => s >= raw) ?? raw
  })()
  const yTicks = ticks(Math.ceil(yLo / yStep) * yStep, Math.floor(yHi / yStep) * yStep, yStep, yStep < 0.1 ? 2 : 1)
  const bandPts: V[] = [...upper.map((p): V => [p[0], Math.min(yHi, Math.max(yLo, p[1]))]), ...[...lower].reverse().map((p): V => [p[0], Math.min(yHi, Math.max(yLo, p[1]))])]
  const lamMax = Math.max(1, ...run.states.map((s) => Math.max(s.lam[0], s.lam[1])), optLam[0], optLam[1])
  const pHi = Math.min(lamMax * 1.1, 1e6)
  const pStep = (() => {
    const raw = pHi / 4
    const p = 10 ** Math.floor(Math.log10(raw))
    return [1, 2, 5, 10].map((m) => m * p).find((s) => s >= raw) ?? raw
  })()
  const l1Pts: Pt[] = run.states.map((s) => [s.k, s.lam[0]])
  const l2Pts: Pt[] = run.states.map((s) => [s.k, s.lam[1]])
  const gapNow = cur.upper !== null && cur.lower !== null ? cur.upper - cur.lower : null
  const kk = cur.k
  return (
    <Fig
      id="i8-2"
      number="8.6"
      kind="Interactive"
      title="Rate control by link prices: choose the step size and the capacities and watch the bounds."
      note="The two curves bracket the unknown optimal utility; their gap shrinks as link prices settle. Large steps make the prices oscillate and the upper bound jump, though every value stays a valid bound."
    >
      <PanelGrid cols={2}>
        <Panel title="bounds on the optimal utility">
          <Plane x={[0, Math.max(1, kHi)]} y={[yLo, yHi]} equal={false} bare aspect={0.85} maxHeight={400} label={`Upper bound −g(λ) and feasible utility against the iteration k from 0 to ${kHi}, with the optimum U⋆ = ${dec(opt.U, 4)} dashed and the gap shaded. At k = ${kk}: upper bound ${cur.upper === null ? 'none' : dec(cur.upper, 4)}, feasible utility ${cur.lower === null ? 'none' : dec(cur.lower, 4)}.`}>
            <TickGrid xTicks={ticks(0, kHi, Math.max(1, Math.ceil(kHi / 6)), 0)} yTicks={yTicks} xLabel="k" yLabel="utility" />
            {bandPts.length > 2 ? <Poly pts={bandPts} series="lib-c3" opacity={0.15} width={0} /> : null}
            <HLine y={opt.U} dashed width={1.5} />
            {best.length > 1 ? <Curve pts={best} series="lib-c1" width={1} dashed /> : null}
            <Curve pts={upper} series="lib-c1" width={2} />
            <Curve pts={lower} series="lib-c2" width={2} />
            {upper.map((p, i) => <SDot key={`u${i}`} at={p} series="lib-c1" r={2.75} />)}
            {lower.map((p, i) => <SDot key={`l${i}`} at={p} series="lib-c2" r={2.75} />)}
          </Plane>
        </Panel>
        <Panel title="link prices">
          <Plane x={[0, Math.max(1, kHi)]} y={[0, pHi]} equal={false} bare aspect={0.85} maxHeight={400} label={`Link prices λ1 and λ2 against the iteration k from 0 to ${kHi}; optimal prices ${dec(optLam[0], 4)} and ${dec(optLam[1], 4)} are dashed. At k = ${last.k}: λ = (${dec(last.lam[0], 4)}, ${dec(last.lam[1], 4)}).`}>
            <TickGrid xTicks={ticks(0, kHi, Math.max(1, Math.ceil(kHi / 6)), 0)} yTicks={ticks(0, Math.floor(pHi / pStep) * pStep, pStep, pStep < 1 ? 1 : 0)} xLabel="k" yLabel="price" />
            <HLine y={optLam[0]} series="lib-c3" dashed width={1.25} />
            <HLine y={optLam[1]} series="lib-c4" dashed width={1.25} />
            <Curve pts={l1Pts} series="lib-c3" width={2} />
            <Curve pts={l2Pts} series="lib-c4" width={2} />
            {run.states.map((s) => <SDot key={`p${s.k}`} at={[s.k, s.lam[0]]} series="lib-c3" r={3} ring={s.lam[0] === 0} />)}
            {run.states.map((s) => <SDot key={`q${s.k}`} at={[s.k, s.lam[1]]} series="lib-c4" r={3} ring={s.lam[1] === 0} />)}
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">upper bound −g(λ⁽ᵏ⁾); thin dashed step line: best upper bound so far</LegendItem>
        <LegendItem series="lib-c2">utility U(f_feas) of the rescaled feasible flows; dashed grey line: U⋆; shaded: the gap</LegendItem>
        <LegendItem series="lib-c3">price λ₁ of link 1 (dashed: its optimal price); hollow marker: price exactly 0</LegendItem>
        <LegendItem series="lib-c4">price λ₂ of link 2 (dashed: its optimal price)</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <ControlGrid max={3}>
          <NumField label="Step size α" value={alpha} min={0.05} max={3} step={0.05} onChange={(v) => setAlpha(Math.round(v * 100) / 100)} format={(v) => dec(v, 2)} />
          <NumField label="Capacity c₁" value={c1} min={0.3} max={3} step={0.05} onChange={(v) => setC1(Math.round(v * 100) / 100)} format={(v) => dec(v, 2)} />
          <NumField label="Capacity c₂" value={c2} min={0.3} max={3} step={0.05} onChange={(v) => setC2(Math.round(v * 100) / 100)} format={(v) => dec(v, 2)} />
          <NumField label="Initial price λ₁⁽⁰⁾" value={l1} min={0.1} max={5} step={0.1} onChange={(v) => setL1(Math.round(v * 10) / 10)} format={(v) => dec(v, 1)} />
          <NumField label="Initial price λ₂⁽⁰⁾" value={l2} min={0.1} max={5} step={0.1} onChange={(v) => setL2(Math.round(v * 10) / 10)} format={(v) => dec(v, 1)} />
          <NumField label="Iterations K" value={K} min={1} max={100} step={1} onChange={(v) => setK(Math.round(v))} format={(v) => String(Math.round(v))} />
        </ControlGrid>
        <ResetButton onClick={reset} />
      </div>
      <Lines>
        {stopped ? <p className="font-semibold">price reached 0: the log-utility flow is unbounded, so the iteration cannot continue (try a smaller step). Stopped at k = {run.stoppedAt}; the values below are those of k = {kk}.</p> : null}
        <p>λ({kk}) = ({dec(cur.lam[0], 4)}, {dec(cur.lam[1], 4)})</p>
        {cur.f ? <p>f({kk}) = ({dec(cur.f[0], 4)}, {dec(cur.f[1], 4)}, {dec(cur.f[2], 4)})</p> : null}
        {cur.upper !== null ? <p>−g(λ({kk})) = {dec(cur.upper, 4)}; best upper bound so far {dec(cur.best as number, 4)}</p> : null}
        {cur.lower !== null ? <p>U(f_feas) = {dec(cur.lower, 4)}; U⋆ = {dec(opt.U, 4)}</p> : null}
        {gapNow !== null ? <p>gap (upper − lower) = {dec(gapNow, 4)}; max (Rf − c)ᵢ = {dec(cur.viol as number, 4)}</p> : null}
        {slack[0] || slack[1] ? <p className="font-semibold">link {slack[0] ? 1 : 2} is slack at the optimum: its price goes to 0 in the limit</p> : null}
      </Lines>
      {cur.f && cur.Rf ? (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-0 border-collapse text-left text-sm text-ink">
            <caption className="sr-only">Current flows f, link loads Rf and capacities c</caption>
            <thead>
              <tr className="text-ink-muted">
                <th scope="col" className="py-1 pr-3 font-normal">flows</th>
                <th scope="col" className="py-1 pr-3 font-normal">f₁</th>
                <th scope="col" className="py-1 pr-3 font-normal">f₂</th>
                <th scope="col" className="py-1 pr-3 font-normal">f₃</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="py-1 pr-3 font-normal text-ink-muted">f</th>
                {cur.f.map((v, j) => (
                  <td key={j} className="py-1 pr-3 font-mono">{dec(v, 4)}</td>
                ))}
              </tr>
            </tbody>
            <thead>
              <tr className="text-ink-muted">
                <th scope="col" className="py-1 pr-3 pt-3 font-normal">links</th>
                <th scope="col" className="py-1 pr-3 pt-3 font-normal">Rf</th>
                <th scope="col" className="py-1 pr-3 pt-3 font-normal">c</th>
                <th scope="col" className="py-1 pr-3 pt-3 font-normal">status</th>
              </tr>
            </thead>
            <tbody>
              {[0, 1].map((i) => {
                const over = (cur.Rf as V2)[i] > cap[i] + 1e-12
                return (
                  <tr key={i}>
                    <th scope="row" className="py-1 pr-3 font-normal text-ink-muted">link {i + 1}</th>
                    <td className="py-1 pr-3 font-mono">{dec((cur.Rf as V2)[i], 4)}</td>
                    <td className="py-1 pr-3 font-mono">{dec(cap[i], 2)}</td>
                    <td className={`py-1 pr-3 ${over ? 'font-semibold' : 'text-ink-muted'}`}>{over ? '▲ over capacity' : 'within capacity'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      ) : null}
    </Fig>
  )
}

/* ───────────────────────── f8-5: resistive triangle ───────────────────────── */

const NODES: V[] = [[1, 0.6], [2.6, 2.6], [4.2, 0.6]]
const NODE_R = 0.24
const ARCS: { from: 0 | 1 | 2; to: 0 | 1 | 2; i: 0 | 1 | 2 }[] = [
  { from: 0, to: 1, i: 0 },
  { from: 1, to: 2, i: 1 },
  { from: 0, to: 2, i: 2 },
]
const trim = (a: V, b: V, r: number): [V, V] => {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const n = Math.hypot(dx, dy)
  return [[a[0] + (dx / n) * r, a[1] + (dy / n) * r], [b[0] - (dx / n) * r, b[1] - (dy / n) * r]]
}

function NodeMark({ at, label }: { at: V; label: string }) {
  return <PlaneText at={at} anchor="middle" offset={[0, 5]} className="fill-ink text-[14px] font-semibold">{label}</PlaneText>
}

function F85() {
  const g = useMemo(() => triRun(0.5, 8), [])
  const gp: Pt[] = g.map((v, k) => [k, v])
  const labelArc: Record<number, { at: V; anchor: 'start' | 'middle' | 'end'; off: V; text: string }> = {
    0: { at: [1.8, 1.6], anchor: 'end', off: [-10, 0], text: `x = ${TRI_X[0]} (r = ${TRI_R[0]})` },
    1: { at: [3.4, 1.6], anchor: 'start', off: [10, 0], text: `x = ${TRI_X[1]} (r = ${TRI_R[1]})` },
    2: { at: [2.6, 0.6], anchor: 'middle', off: [0, 26], text: `x = ${TRI_X[2]} (r = ${TRI_R[2]})` },
  }
  return (
    <Fig
      id="f8-5"
      number="8.7"
      title="The resistive triangle: optimal flows, node potentials and the dual iterates."
      note="Arrow widths show the current in each branch; the numbers at the nodes are the potentials. The curve shows the dual function value at each iterate of the decentralized algorithm; it never exceeds the optimal cost."
    >
      <PanelGrid cols={2}>
        <Panel title="optimal flows and potentials">
          <Plane x={[0, 5.2]} y={[-0.6, 3.4]} bare maxHeight={420} label="A triangle of three nodes. Arc 1 from node 1 to node 2 with resistance 1 carries flow 0.5; arc 2 from node 2 to node 3 with resistance 2 carries flow 0.5; arc 3 from node 1 to node 3 with resistance 1 carries flow 1.5. A source of 2 enters at node 1 and a sink of 2 leaves at node 3. The potentials are 1.5, 1 and 0 at nodes 1, 2 and 3.">
            {ARCS.map((a) => {
              const [p, q] = trim(NODES[a.from], NODES[a.to], NODE_R + 0.04)
              return <Arrow key={a.i} from={p} to={q} series="lib-c1" width={2 + 3 * TRI_X[a.i]} />
            })}
            {ARCS.map((a) => (
              <PlaneText key={`l${a.i}`} at={labelArc[a.i].at} anchor={labelArc[a.i].anchor} offset={labelArc[a.i].off} className="fill-ink text-[12px]">{labelArc[a.i].text}</PlaneText>
            ))}
            <Arrow from={[1, -0.55]} to={[1, 0.6 - NODE_R - 0.04]} series="lib-c2" width={3} />
            <PlaneText at={[1, -0.3]} anchor="start" offset={[10, 0]} series="lib-c2">+2</PlaneText>
            <Arrow from={[4.2, 0.6 - NODE_R - 0.04]} to={[4.2, -0.55]} series="lib-c2" width={3} />
            <PlaneText at={[4.2, -0.3]} anchor="start" offset={[10, 0]} series="lib-c2">−2</PlaneText>
            {NODES.map((n, i) => (
              <g key={i}>
                <NodeCircle at={n} />
                <NodeMark at={n} label={String(i + 1)} />
              </g>
            ))}
            <PlaneText at={NODES[0]} anchor="end" offset={[-18, -14]} className="fill-ink text-[12px]">{`ν = ${TRI_NU[0].toFixed(1)}`}</PlaneText>
            <PlaneText at={NODES[1]} anchor="middle" offset={[0, -24]} className="fill-ink text-[12px]">{`ν = ${TRI_NU[1].toFixed(1)}`}</PlaneText>
            <PlaneText at={NODES[2]} anchor="start" offset={[18, -14]} className="fill-ink text-[12px]">{`ν = ${TRI_NU[2]}`}</PlaneText>
          </Plane>
        </Panel>
        <Panel title="dual iterates, α = 0.5">
          <Plane x={[0, 8]} y={[0, 1.6]} equal={false} bare aspect={0.85} maxHeight={420} label={`The dual function value g(ν) at iterations k = 0 to 8 with step 0.5: ${g.map((v) => dec(v, 4)).join(', ')}, rising toward the dashed line p⋆ = 1.5.`}>
            <TickGrid xTicks={ticks(0, 8, 2, 0)} yTicks={ticks(0, 1.6, 0.4, 1)} xLabel="k" yLabel="g(ν⁽ᵏ⁾)" />
            <HLine y={TRI_PSTAR} dashed width={1.5} />
            <Curve pts={gp} series="lib-c3" width={2} />
            {gp.map((p, i) => <SDot key={i} at={p} series="lib-c3" r={3.5} />)}
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">arcs, with width proportional to the flow x; nodes show the potentials ν</LegendItem>
        <LegendItem series="lib-c2">source +2 at node 1 and sink −2 at node 3</LegendItem>
        <LegendItem series="lib-c3">g(ν⁽ᵏ⁾), a lower bound; dashed grey line: p⋆ = 1.5</LegendItem>
      </LegendList>
    </Fig>
  )
}

function NodeCircle({ at }: { at: V }) {
  const { sx, sy, unit } = usePlane()
  return <circle cx={sx(at[0])} cy={sy(at[1])} r={NODE_R * unit} className="fill-paper stroke-ink-muted" strokeWidth={2} />
}

/* ───────────────────────── f8-6 ───────────────────────── */

function F86() {
  const A = useMemo(() => sampleFn((x) => delayCost(x), 0, 0.9, 200), [])
  const B = useMemo(() => sampleFn((y) => delayConj(y), -1, 9, 300), [])
  const C = useMemo(() => sampleFn((y) => delayFlow(y), -1, 9, 300), [])
  return (
    <Fig
      id="f8-6"
      number="8.8"
      title="The queueing cost, its differentiable conjugate, and the resulting flow-versus-potential curve."
      note="Left: delay explodes as flow approaches capacity. Middle: the conjugate is zero up to y = 1/c and grows afterwards with no kink at 1/c. Right: its derivative is the link's current-voltage characteristic: no flow until the drop exceeds 1/c, then flow approaches but never reaches c."
    >
      <PanelGrid cols={3}>
        <Panel title="cost φ(x)">
          <Plane x={[0, 1.1]} y={[0, 10]} equal={false} bare aspect={1} maxHeight={320} label="Delay cost φ(x) = x/(1 − x) for x from 0 to 0.9, rising from 0 to 9 and growing without bound toward the dashed vertical asymptote x = 1 (the capacity c).">
            <TickGrid xTicks={ticks(0, 1, 0.25, 2)} yTicks={ticks(0, 10, 5, 0)} xLabel="x" yLabel="φ" />
            <VLine x={1} dashed width={1.5} />
            <Curve pts={A} series="lib-c1" width={2.5} />
          </Plane>
        </Panel>
        <Panel title="conjugate φ*(y)">
          <Plane x={[-1, 9]} y={[0, 4]} equal={false} bare aspect={1} maxHeight={320} label="Conjugate φ*(y) = (√y − 1)² for y above 1 and 0 for y at most 1, on y from −1 to 9. The flat part is drawn bold; a dashed vertical line marks y = 1/c = 1; the marked point (4, 1) lies on the curve.">
            <TickGrid xTicks={ticks(-1, 9, 2, 0)} yTicks={ticks(0, 4, 1, 0)} xLabel="y" yLabel="φ*" />
            <VLine x={1} dashed width={1.5} />
            <Curve pts={B} series="lib-c2" width={2.25} />
            <Curve pts={[[-1, 0], [1, 0]]} series="lib-c2" width={5} />
            <SDot at={[4, 1]} series="lib-c2" r={5} />
            <PlaneText at={[4, 1]} anchor="start" offset={[8, 16]} className="fill-ink text-[12px]">(4, 1)</PlaneText>
          </Plane>
        </Panel>
        <Panel title="flow x*(y) = (φ*)′(y)">
          <Plane x={[-1, 9]} y={[0, 1]} equal={false} bare aspect={1} maxHeight={320} label="Flow x*(y) = 1 − 1/√y for y above 1 and 0 otherwise, with y = −Δν on the horizontal axis from −1 to 9. The curve is flat at 0 up to y = 1, then rises toward the dashed horizontal line x = c = 1 without reaching it. The point (4, 0.5) is marked; an arrow at the right edge notes that y = 25 gives x* = 0.8, off the axis.">
            <TickGrid xTicks={ticks(-1, 9, 2, 0)} yTicks={ticks(0, 1, 0.25, 2)} xLabel="−Δν = y" yLabel="x*" />
            <HLine y={1} dashed width={1.5} />
            <Curve pts={C} series="lib-c3" width={2.5} />
            <SDot at={[4, 0.5]} series="lib-c3" r={5} />
            <PlaneText at={[4, 0.5]} anchor="start" offset={[8, 18]} className="fill-ink text-[12px]">(4, 0.5)</PlaneText>
            <Arrow from={[7.4, 0.8]} to={[8.9, 0.8]} series="lib-c3" width={1.75} />
            <PlaneText at={[8.9, 0.8]} anchor="end" offset={[0, -8]} className="fill-ink text-[11px]">y = 25: 0.8</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">cost φ(x) = x/(c − x), c = 1; dashed: the asymptote x = c</LegendItem>
        <LegendItem series="lib-c2">conjugate φ*(y) = (√(cy) − 1)²; bold: the flat part y ≤ 1/c; dashed: y = 1/c</LegendItem>
        <LegendItem series="lib-c3">flow x*(y) = c − √(c/y); dashed: the capacity x = c</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch08Visual({ id }: { id: string }) {
  switch (id) {
    case 'f8-1':
      return <F81 />
    case 'f8-2':
      return <F82 />
    case 'i8-1':
      return <I81 />
    case 'f8-3':
      return <F83 />
    case 'f8-4':
      return <F84 />
    case 'i8-2':
      return <I82 />
    case 'f8-5':
      return <F85 />
    case 'f8-6':
      return <F86 />
    default:
      return null
  }
}
