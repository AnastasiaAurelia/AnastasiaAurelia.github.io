import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, ButtonRow, LegendItem, Plane, PlaneText, Poly, PolyLine, RightAngle, Ring } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine } from '@/components/library/plot-kit'
import { CLine, Fig, LegendList, Lines, NumField, Panel, PanelGrid, SDot, SegToggle, Segments, ticks } from './shared'
import { HistBars } from './plots'
import { dec, logTicks, type Pt } from './math-shared'
import {
  BANK,
  DRUG_CROSS,
  DRUG_NOMINAL,
  DRUG_PRICE,
  DRUG_ROBUST,
  F172_X,
  HIST_LO,
  HIST_W,
  LP_A,
  LP_B,
  LP_NOMINAL_REGION,
  LP_NOMINAL_VALUE,
  RHO_DEFAULT,
  RHO_MAX,
  SET_POLY,
  fEntriesHi,
  fEntriesLo,
  fOp,
  fRows,
  nominalBelowBankExact,
  nominalProfit,
  priceOfRobustness,
  relLoss,
  robustPortfolio,
  robustRegion,
  robustS,
  robustValue,
  sampleRows,
  simulatePortfolios,
  supportValue,
  worstPoint,
  worstRow1,
  type SetKind,
  type V2,
} from './math-ch17'

const TXT = 'fill-ink text-[12px]'
const TXT_MUTED = 'fill-ink-muted text-[11px]'

/* ───────────────────────── f17-1 ───────────────────────── */

const C_LO = 0.0196
const C_HI = 0.0204
const P_NOM_PTS: V2[] = [[0.0196, nominalProfit(0.0196)], [0.0198, nominalProfit(0.0198)], [0.02, nominalProfit(0.02)]]

function F171() {
  const pct = (v: number) => `${dec(v * 100, 2)}`
  return (
    <Fig
      id="f17-1"
      number="17.1"
      title="A 2% error in one assay costs the nominal drug plan up to 22% of its profit, while the robust plan earns the same profit for every admissible assay."
      note="Horizontal axis: the true percentage of active agent in raw material 2 (nominal 2%). The nominal plan earns 8819.66 when the assay is right or favourable but loses up to 1930.67 (21.89%) when the content is 1.96%; the robust plan earns 8294.57 in every case. Data from the drug-production example in the EE364b notes. The right-hand labels give the relative loss 1 − P/8819.66."
    >
      <Plane x={[C_LO, C_HI]} y={[6800, 9000]} equal={false} bare aspect={0.7} maxHeight={440} label="Realized profit against the true agent content c of raw material 2, from 1.96% to 2.04%. The nominal plan (repaired) falls linearly from 8819.66 at c = 2% to 6888.99 at 1.96% (a loss of 21.89%) and is flat at 8819.66 for c of 2% and more. The robust plan earns 8294.57 for every c. The two cross at c = 0.019891; below that the robust plan earns more.">
        <TickGrid xTicks={ticks(C_LO, C_HI, 0.0001, 4, (v) => pct(v))} yTicks={ticks(6800, 9000, 200, 0)} xLabel="true agent content c (%)" yLabel="realized profit" />
        <Poly pts={[[C_LO, 6800], [DRUG_CROSS, 6800], [DRUG_CROSS, 9000], [C_LO, 9000]]} series="lib-c3" opacity={0.15} width={0} />
        <PlaneText at={[(C_LO + DRUG_CROSS) / 2, 9000]} anchor="middle" offset={[0, 28]} className={TXT}>robust plan better</PlaneText>
        <PolyLine pts={[...P_NOM_PTS, [C_HI, DRUG_NOMINAL]]} series="lib-c1" width={2.25} />
        <PolyLine pts={[[C_LO, DRUG_ROBUST], [C_HI, DRUG_ROBUST]]} series="lib-c3" width={2.25} />
        {P_NOM_PTS.map((p) => (
          <SDot key={p[0]} at={p} series="lib-c1" r={4.5} />
        ))}
        <Segments segs={[[[DRUG_CROSS, DRUG_ROBUST - 90], [DRUG_CROSS, DRUG_ROBUST + 90]]]} muted width={1.5} />
        <PlaneText at={[DRUG_CROSS, DRUG_ROBUST]} anchor="middle" offset={[0, 30]} className={TXT}>{dec(DRUG_CROSS, 6)}</PlaneText>
        <PlaneText at={P_NOM_PTS[0]} anchor="start" offset={[8, 20]} className={TXT}>{`loss ${dec(relLoss(P_NOM_PTS[0][1]) * 100, 2)}%`}</PlaneText>
        <PlaneText at={[C_HI, DRUG_ROBUST]} anchor="end" offset={[-6, 18]} className={TXT}>{`price of robustness ${dec(DRUG_PRICE * 100, 2)}%`}</PlaneText>
        {[0, 5, 10, 15, 20].map((l) => (
          <g key={l}>
            <Segments segs={[[[C_HI - (C_HI - C_LO) * 0.015, DRUG_NOMINAL * (1 - l / 100)], [C_HI, DRUG_NOMINAL * (1 - l / 100)]]]} muted width={1.25} />
            <PlaneText at={[C_HI - (C_HI - C_LO) * 0.02, DRUG_NOMINAL * (1 - l / 100)]} anchor="end" offset={[0, l === 0 ? -6 : 4]} className={TXT_MUTED}>{`${l}% loss`}</PlaneText>
          </g>
        ))}
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">nominal plan (repaired): 8819.66 for c ≥ 2%, then falling by 4 826 678 per unit of c; dots at 1.96%, 1.98%, 2.00%</LegendItem>
        <LegendItem series="lib-c3">robust plan: 8294.57 for every c; shaded: the range where it earns more</LegendItem>
        <li>right-hand labels: the relative loss 1 − P/8819.66 at that height</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f17-2 ───────────────────────── */

const SET_TITLE: Record<SetKind, string> = { box: 'box ‖u‖∞ ≤ 1', disk: 'disk ‖u‖₂ ≤ 1', diamond: 'diamond ‖u‖₁ ≤ 1' }
const SET_LABEL: Record<SetKind, string> = { box: 'uᵀx = 3 = ‖x‖₁', disk: 'uᵀx = 2.236 = ‖x‖₂', diamond: 'uᵀx = 2 = ‖x‖∞' }
const SET_ORDER: SetKind[] = ['box', 'disk', 'diamond']

function SupportPanel({ kind }: { kind: SetKind }) {
  const star = worstPoint(kind, F172_X)
  const s = supportValue(kind, F172_X)
  const nx = F172_X[0] ** 2 + F172_X[1] ** 2
  const foot: V2 = [(s / nx) * F172_X[0], (s / nx) * F172_X[1]]
  return (
    <Panel title={SET_TITLE[kind]}>
      <Plane x={[-1.6, 2.4]} y={[-1.6, 1.6]} tickStep={0.5} maxHeight={300} label={`The ${SET_TITLE[kind]} uncertainty set and the vector x = (2, 1). The worst perturbation is u⋆ = (${dec(star[0], 4)}, ${dec(star[1], 4)}); the support line 2u₁ + u₂ = ${dec(s, 4)} is perpendicular to x and touches the set there: ${SET_LABEL[kind]}.`}>
        {SET_ORDER.filter((k) => k !== kind).map((k) => (
          <PolyLine key={k} pts={[...SET_POLY[k], SET_POLY[k][0]]} series="lib-ink" width={1} opacity={0.35} />
        ))}
        <Poly pts={SET_POLY[kind]} series="lib-c1" opacity={0.2} width={2} />
        <CLine p={foot} d={[-F172_X[1], F172_X[0]]} series="lib-c4" width={1.75} dash="6 5" />
        <Arrow to={F172_X} series="lib-c2" width={2.5} />
        <RightAngle at={foot} a={[-F172_X[0], -F172_X[1]]} b={[-F172_X[1], F172_X[0]]} size={0.14} />
        <SDot at={star} series="lib-c4" r={5} />
        <PlaneText at={[-1.55, -1.3]} anchor="start" className={TXT}>{SET_LABEL[kind]}</PlaneText>
        <PlaneText at={F172_X} anchor="start" offset={[6, -6]} series="lib-c2">x</PlaneText>
      </Plane>
    </Panel>
  )
}

function F172() {
  return (
    <Fig
      id="f17-2"
      number="17.2"
      title="The worst perturbation is the point of the uncertainty set farthest in the direction of x, and its value is the dual norm of x."
      note="Each panel shows one uncertainty set of radius 1 and the fixed vector x = (2, 1). The dashed line, perpendicular to x, touches the set at the worst perturbation without cutting it; the value uᵀx there is the support function. Bigger sets have bigger support functions: 2 ≤ 2.236 ≤ 3."
    >
      <PanelGrid cols={3}>
        {SET_ORDER.map((k) => (
          <SupportPanel key={k} kind={k} />
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">the uncertainty set (the other two sets appear as thin grey outlines: diamond ⊂ disk ⊂ box)</LegendItem>
        <LegendItem series="lib-c2">the vector x = (2, 1)</LegendItem>
        <LegendItem series="lib-c4">filled dot: the worst perturbation u⋆; dashed line: the support line, perpendicular to x</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i17-1 ───────────────────────── */

const KIND_OPTIONS = [
  { value: 'box', label: 'box (ℓ∞)' },
  { value: 'disk', label: 'disk (ℓ₂)' },
  { value: 'diamond', label: 'diamond (ℓ₁)' },
]
const WIN: [number, number] = [0, 4.2]

function I171() {
  const [rho, setRho] = useState(RHO_DEFAULT)
  const [kind, setKind] = useState<SetKind>('box')
  const [sample, setSample] = useState(false)
  const [seed, setSeed] = useState(1)
  const region = useMemo(() => robustRegion(kind, rho, 400), [kind, rho])
  const rows = useMemo(() => (sample ? sampleRows(kind, rho, seed) : null), [sample, kind, rho, seed])
  const s = robustS(kind, rho)
  const worst = worstRow1(kind, rho)
  const f4 = (v: number) => dec(v, 4)
  const reset = () => {
    setRho(RHO_DEFAULT)
    setKind('box')
    setSample(false)
    setSeed(1)
  }
  const line = (a: V2, u: V2): { p: V2; d: V2 } => {
    const c: V2 = [a[0] + u[0], a[1] + u[1]]
    const n2 = c[0] ** 2 + c[1] ** 2
    return { p: [(LP_B * c[0]) / n2, (LP_B * c[1]) / n2], d: [-c[1], c[0]] }
  }
  return (
    <Fig
      id="i17-1"
      number="17.3"
      kind="Interactive"
      title="Shrink the feasible region of a small LP by demanding robustness against perturbed constraint rows."
      note="Grey: the nominal feasible set of maximize x₁ + x₂ subject to x₁ + 2x₂ ≤ 4, 2x₁ + x₂ ≤ 4, x ⪰ 0. Blue: the points that remain feasible for every perturbation of the two constraint rows within the chosen set of radius ρ. The robust optimum moves down the diagonal; the drop in value is the price of robustness."
    >
      <Plane x={WIN} y={WIN} tickStep={1} maxHeight={460} label={`Nominal feasible set (grey polygon with vertices (0, 0), (2, 0), (4/3, 4/3), (0, 2)) and the robust feasible set for the ${kind} uncertainty set of radius ${dec(rho, 2)}. Robust optimum x⋆ = (${f4(s)}, ${f4(s)}), value ${f4(2 * s)}; nominal optimum (1.3333, 1.3333), value 2.6667.${rows ? ' Forty sampled perturbed lines per constraint are drawn faintly.' : ''}`}>
        <Poly pts={LP_NOMINAL_REGION} series="lib-ink" opacity={0.25} width={1.5} />
        <Poly pts={region} series="lib-c1" opacity={0.45} width={2} />
        {rows
          ? rows.flatMap((set, i) =>
              set.map((u, j) => {
                const l = line(LP_A[i], u)
                return <CLine key={`${i}-${j}`} p={l.p} d={l.d} series="lib-c3" width={1} opacity={0.3} dash={i === 1 ? '2 3' : undefined} />
              }),
            )
          : null}
        <CLine p={[s, s]} d={[1, -1]} series="lib-c2" width={1.75} dash="6 5" />
        <Ring at={[4 / 3, 4 / 3]} series="lib-ink" r={5} width={1.75} />
        <SDot at={[s, s]} series="lib-c4" r={5.5} />
        <PlaneText at={[s, s]} anchor="start" offset={[10, -10]} className={TXT}>x⋆</PlaneText>
      </Plane>
      <LegendList>
        <li className="flex items-baseline gap-2"><span className="inline-block h-3 w-4 shrink-0 rounded-sm bg-ink/25" aria-hidden="true" /><span>nominal feasible set (hollow dot: nominal optimum (4/3, 4/3))</span></li>
        <LegendItem series="lib-c1">robust feasible set {'{x : aᵢᵀx + ρ‖x‖⋆ ≤ 4}'}</LegendItem>
        <LegendItem series="lib-c2">objective level line x₁ + x₂ = 2s through the robust optimum (c4 dot)</LegendItem>
        <LegendItem series="lib-c3">perturbed constraints (samples): constraint 1 solid, constraint 2 dotted</LegendItem>
      </LegendList>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <NumField label="Radius ρ" value={rho} min={0} max={RHO_MAX} step={0.01} onChange={setRho} format={(v) => dec(v, 2)} message="radius must be between 0 and 1" invalidMessage="radius must be between 0 and 1" />
        </ControlGrid>
        <SegToggle label="Uncertainty set" value={kind} onChange={(v) => setKind(v as SetKind)} options={KIND_OPTIONS} />
        <ButtonRow label="Sampling">
          <ActionButton pressed={sample} onClick={() => setSample(!sample)}>Sample data: {sample ? 'on' : 'off'}</ActionButton>
          <ActionButton disabled={!sample} onClick={() => setSeed(seed + 1)}>Resample</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        {rho === 0 ? <p>ρ = 0: no uncertainty, robust problem = nominal problem</p> : null}
        <p>{`robust optimum x⋆ = (${f4(s)}, ${f4(s)})`}</p>
        <p>{`robust value = ${f4(robustValue(kind, rho))}`}</p>
        <p>{`nominal value = ${f4(LP_NOMINAL_VALUE)}`}</p>
        <p>{`price of robustness = ${dec(priceOfRobustness(kind, rho), 2)}%`}</p>
        <p>
          {worst.kind === 'vector'
            ? `worst u for row 1 at x⋆ = (${f4(worst.u[0])}, ${f4(worst.u[1])})`
            : `worst u for row 1 at x⋆: tie: any point on the edge from (${f4(worst.rho)}, 0) to (0, ${f4(worst.rho)})`}
        </p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f17-3 ───────────────────────── */

const RET_X: [number, number] = [0.75, 1.95]
const GUARANTEE_LABEL = 'guarantee, prob ≥ 1 − 2·10⁻⁴'

function ReturnPanel({ title, counts, series, top, yTicks, label, xLabel, children }: { title: string; counts: number[]; series: 'lib-c1' | 'lib-c3'; top: number; yTicks: { v: number; label: string }[]; label: string; xLabel?: string; children?: React.ReactNode }) {
  const port = robustPortfolio()
  return (
    <Panel title={title}>
      <Plane x={RET_X} y={[0, top]} equal={false} bare aspect={0.4} maxHeight={260} label={label}>
        <TickGrid xTicks={ticks(0.75, 1.95, 0.15, 2)} yTicks={yTicks} xLabel={xLabel} />
        <HistBars counts={counts} x0={HIST_LO} w={HIST_W} series={series} opacity={0.75} />
        <VLine x={BANK} dotted dashed={false} width={1.25} />
        <Segments segs={[[[BANK, 0], [BANK, top]]]} series="lib-c2" width={4} />
        <VLine x={port.guarantee} series="lib-c4" width={1.75} />
        <PlaneText at={[BANK, top]} anchor="end" offset={[-6, 14]} className={TXT}>bank: 100% at 1.05</PlaneText>
        <PlaneText at={[port.guarantee, top]} anchor="start" offset={[6, 30]} series="lib-c4">{GUARANTEE_LABEL}</PlaneText>
        {children}
      </Plane>
    </Panel>
  )
}

function F173() {
  const sim = useMemo(() => simulatePortfolios(), [])
  const port = useMemo(() => robustPortfolio(), [])
  const below = nominalBelowBankExact(port)
  return (
    <Fig
      id="f17-3"
      number="17.4"
      title="The robust SOCP portfolio gives up some expected return to obtain a narrow distribution with a guaranteed floor, while the nominal portfolio gambles and the bank stays put."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Distribution of the total return of three portfolios over 10⁵ simulated markets with 99 independent risky assets and a bank. The nominal portfolio has the highest mean but falls below the bank 22.75% of the time; the robust SOCP portfolio is guaranteed at least 1.06566 with probability at least 1 − 2 × 10⁻⁴ and in fact concentrates around 1.193."
    >
      <div className="space-y-6">
        <ReturnPanel
          title="nominal portfolio e₁"
          counts={sim.nominal}
          series="lib-c1"
          top={0.012}
          yTicks={ticks(0, 0.012, 0.004, 3)}
          label="Histogram of the return of the nominal portfolio e₁ over 10⁵ simulated markets: approximately flat at 0.0092 per bin on [0.802, 1.892], mean 1.347. The bank return 1.05 (a bar reaching the top of the panel) and the guaranteed level 1.06566 are marked; 22.75% of the mass lies below the bank."
        />
        <ReturnPanel
          title="robust SOCP portfolio x⋆"
          counts={sim.robust}
          series="lib-c3"
          top={0.25}
          yTicks={ticks(0, 0.25, 0.05, 2)}
          xLabel="total return"
          label="Histogram of the return of the robust SOCP portfolio x⋆ over 10⁵ simulated markets: a narrow bell around 1.193 with peak about 0.22 per bin and standard deviation 0.0179, entirely to the right of the guaranteed level 1.06566 and the bank return 1.05."
        />
      </div>
      <p className="mt-3 rounded-sm border border-line px-3 py-2 text-sm leading-relaxed text-ink">{`nominal below bank: ${dec(below * 100, 2)}%; robust mean ${dec(port.mean, 3)}, guarantee ${dec(port.guarantee, 3)}`}</p>
      <LegendList>
        <LegendItem series="lib-c1">nominal e₁: uniform on [0.802, 1.892], mean 1.347</LegendItem>
        <LegendItem series="lib-c3">robust SOCP x⋆ (ε = 2·10⁻⁴, κ = 4.1273): mean 1.193, standard deviation 0.0179</LegendItem>
        <LegendItem series="lib-c2">conservative (bank): all the mass at 1.05</LegendItem>
        <LegendItem series="lib-c4">guaranteed level 1.06566 (solid); grey dotted: the bank rate 1.05</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f17-4 ───────────────────────── */

const ETA_EXP: [number, number] = [-10, -1]
const ETA_PTS = Array.from({ length: 181 }, (_, i) => ETA_EXP[0] + ((ETA_EXP[1] - ETA_EXP[0]) * i) / 180)
const curveOf = (f: (eta: number) => number): Pt[] => ETA_PTS.map((e) => [e, f(Math.pow(10, e))])

function F174() {
  const lo = useMemo(() => curveOf(fEntriesLo), [])
  const hi = useMemo(() => curveOf(fEntriesHi), [])
  const op = useMemo(() => curveOf(fOp), [])
  const rows = useMemo(() => curveOf(fRows), [])
  return (
    <Fig
      id="f17-4"
      number="17.5"
      title="Sets built from entry or row bounds overstate the effect of Gaussian noise many times over, while the operator-norm set stays within a factor of about 2."
      note="Each curve shows how much a robust regression with the given uncertainty set, calibrated to fail with probability at most η, overestimates the typical size σ√m‖x‖₂ of the perturbation Δx (m = 30, n = 5). The operator-norm set overestimates by less than a factor 2.7 even at η = 10⁻¹⁰; the row and entry sets by factors 4 to 17."
    >
      <Plane x={ETA_EXP} y={[0, 18]} equal={false} bare aspect={0.7} maxHeight={420} label="Inflation factor against the failure probability η on a log scale from 10⁻¹⁰ to 10⁻¹, for m = 30 and n = 5. The operator-norm curve rises from 1.80 to 2.65; the row curve from 5.61 to 9.51; the entry-wise band lies between 4.00 and 7.58 (sparse x) and 8.95 and 16.95 (spread x). A grey reference line marks the typical size 1, and a dotted vertical line marks η = 10⁻².">
        <TickGrid xTicks={logTicks(-10, -1, 3).concat([{ v: -2, label: '' }])} yTicks={ticks(0, 18, 3, 0)} xLabel="failure probability η (log scale)" yLabel="inflation factor" />
        <Poly pts={[...lo, ...hi.slice().reverse()]} series="lib-c1" opacity={0.2} width={0} />
        <Curve pts={lo} series="lib-c1" width={1} />
        <Curve pts={hi} series="lib-c1" width={1} />
        <HLine y={1} width={1.25} />
        <VLine x={-2} dotted dashed={false} width={1.5} />
        <Curve pts={rows} series="lib-c2" width={2.25} />
        <Curve pts={op} series="lib-c3" width={2.25} />
        <PlaneText at={[-10, fEntriesLo(1e-10)]} anchor="start" offset={[6, 16]} className={TXT}>sparse x</PlaneText>
        <PlaneText at={[-10, fEntriesHi(1e-10)]} anchor="start" offset={[6, -8]} className={TXT}>spread x</PlaneText>
        <PlaneText at={[-1, 1]} anchor="end" offset={[-4, -6]} className={TXT_MUTED}>typical size of ‖Δx‖₂ = 1</PlaneText>
        <PlaneText at={[-2, 17]} anchor="end" offset={[-6, 0]} className={TXT_MUTED}>η = 10⁻² (Example 17.10)</PlaneText>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c3">operator norm 𝒰_op: from 1.80 (η = 10⁻¹) to 2.65 (η = 10⁻¹⁰)</LegendItem>
        <LegendItem series="lib-c2">rows 𝒰₂: from 5.61 to 9.51</LegendItem>
        <LegendItem series="lib-c1">entries 𝒰∞: the shaded band between sparse x (lower edge) and spread x (upper edge)</LegendItem>
        <li>grey dashed line: the typical size of ‖Δx‖₂ (factor 1)</li>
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
    default:
      return null
  }
}
