import { useMemo, useState, type KeyboardEvent } from 'react'
import { ControlGrid, ResetButton, useContainerWidth } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, Dot, LegendItem, Plane, PlaneText, Poly, PolyLine, StrictSliderField, fmt, fmtTrim, usePlane, type Vec2 } from '@/components/library/viz-kit'
import { PanelGrid, PlaneRect } from '../uc02/shared'
import { CLine, CrossMark, Fig, LegendList, Lines, Panel, SDot } from './shared'
import {
  BOX_N,
  CORNERS,
  F61_LP_CORNER,
  F61_REGION1,
  F61_REGION2,
  F62_BOX,
  FC,
  LOGIC_RULES,
  M_A_STAR,
  M_B_STAR,
  M_DEFAULTS,
  PIECES,
  allowedCorners,
  bigM,
  condA,
  condB,
  f61IntegerPoints,
  fixedChargeRelaxation,
  forbiddenCorners,
  isTrue,
  lostText,
  piecePoints,
  sameM,
  wTests,
} from './math-ch06'

const PIECE_SERIES = ['lib-c1', 'lib-c2', 'lib-c3'] as const

/* ───────────────────────── f6-1 ───────────────────────── */

function Diamond({ at, r = 8 }: { at: Vec2; r?: number }) {
  const { sx, sy } = usePlane()
  const cx = sx(at[0])
  const cy = sy(at[1])
  return <polygon points={`${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}`} style={{ fill: 'var(--color-paper)', stroke: 'var(--lib-c2)' }} strokeWidth={2.25} />
}

function IntegerDots() {
  const pts = useMemo(() => f61IntegerPoints(), [])
  return (
    <>
      {pts.map((p) => (
        <Dot key={p.join()} at={p} className="fill-ink" r={3.5} />
      ))}
    </>
  )
}

function F61() {
  return (
    <Fig
      id="f6-1"
      number="6.1"
      title="The LP optimum is a corner, the integer optimum is a different dot: rounding does not find it."
      note="Dots are the integer points that satisfy the constraints; the shaded region is the LP relaxation. Left: the LP corner (4.8, 0) is not a dot and the best dot is (3, 1). Right: a tighter region with the same dots has its optimal corner at (3, 1), so the LP alone solves the integer program."
    >
      <PanelGrid cols={2}>
        <Panel title="Formulation 1: 5x + 8y ≤ 24" footer="Value 3x + 4y at the marked points: 14.4 at the LP corner, 13 at (3, 1), 12 at (4, 0) and at (0, 3).">
          <Plane x={[0, 5]} y={[0, 4]} tickStep={1} maxHeight={330} axisLabels={['x', 'y']} label="Formulation 1: the triangle with corners (0, 0), (4.8, 0), (0, 3) under 5x + 8y = 24 with the twelve integer points; the LP optimum (4.8, 0) has value 14.4, the rounded point (5, 0) is infeasible, the best integer point is (3, 1) with value 13">
            <Poly pts={F61_REGION1} series="lib-c1" opacity={0.16} width={0} />
            <CLine p={[4.8, 0]} d={[-8, 5]} series="lib-c1" width={2.25} />
            <CLine p={[4, 0]} d={[-4, 3]} opacity={0.55} dash="5 4" width={1.25} label="12" labelAt={0.8} labelOffset={[6, -5]} />
            <CLine p={[13 / 3, 0]} d={[-4, 3]} opacity={0.55} dash="5 4" width={1.25} label="13" labelAt={0.8} labelOffset={[8, -4]} />
            <CLine p={[4.8, 0]} d={[-4, 3]} opacity={0.55} dash="5 4" width={1.25} label="14.4" labelAt={0.8} labelOffset={[10, -4]} />
            <IntegerDots />
            <SDot at={[3, 1]} series="lib-c4" r={8} />
            <PlaneText at={[3, 1]} anchor="end" offset={[-12, -18]} series="lib-c4">integer 13</PlaneText>
            <Diamond at={F61_LP_CORNER} />
            <PlaneText at={F61_LP_CORNER} anchor="end" offset={[4, -66]} series="lib-c2">LP 14.4</PlaneText>
            <CrossMark at={[5, 0]} series="lib-c3" size={6} />
            <PlaneText at={[5, 0]} anchor="end" offset={[-2, -26]} series="lib-c3">rounded: infeasible</PlaneText>
            <PlaneText at={[4, 0]} anchor="middle" offset={[-10, -44]} className="fill-ink text-[12px]">truncated: 12</PlaneText>
            <PlaneText at={[0, 3]} offset={[12, 4]} className="fill-ink text-[12px]">12</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Formulation 2: x + y ≤ 4, 2x + 3y ≤ 9" footer="The same twelve dots, but the region is cut so that its best corner is the best dot.">
          <Plane x={[0, 5]} y={[0, 4]} tickStep={1} maxHeight={330} axisLabels={['x', 'y']} label="Formulation 2: the quadrilateral with corners (0, 0), (4, 0), (3, 1), (0, 3) under x + y = 4 and 2x + 3y = 9 with the same twelve integer points; the profit line 3x + 4y = 13 touches the region at the corner (3, 1), which is both the LP optimum and the integer optimum">
            <Poly pts={F61_REGION2} series="lib-c1" opacity={0.16} width={0} />
            <CLine p={[4, 0]} d={[-1, 1]} series="lib-c1" width={2.25} />
            <CLine p={[4.5, 0]} d={[-3, 2]} series="lib-c1" width={2.25} />
            <CLine p={[13 / 3, 0]} d={[-4, 3]} opacity={0.55} dash="5 4" width={1.25} label="13" labelAt={0.8} labelOffset={[8, -4]} />
            <IntegerDots />
            <SDot at={[3, 1]} series="lib-c4" r={8} />
            <PlaneText at={[3, 1]} anchor="end" offset={[-12, -32]} series="lib-c4">LP optimum =</PlaneText>
            <PlaneText at={[3, 1]} anchor="end" offset={[-12, -18]} series="lib-c4">integer optimum, 13</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">constraint lines (solid) and the LP relaxation (shaded)</LegendItem>
        <LegendItem series="lib-ink">dots: the twelve integer points (0,0), (0,1), (0,2), (0,3), (1,0), (1,1), (1,2), (2,0), (2,1), (3,0), (3,1), (4,0)</LegendItem>
        <li>Dashed grey lines: 3x + 4y = 12, 13 and 14.4 (the last passes through the LP corner (4.8, 0)).</li>
        <LegendItem series="lib-c2">hollow diamond: LP optimum 14.4 (not an integer point)</LegendItem>
        <LegendItem series="lib-c3">cross: the rounded point (5, 0) is infeasible since 25 &gt; 24</LegendItem>
        <LegendItem series="lib-c4">large dot: the integer optimum (3, 1), value 13</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f6-2 ───────────────────────── */

function F62() {
  const sq: Vec2[] = [[0, 0], [1, 0], [1, 1], [0, 1]]
  return (
    <Fig
      id="f6-2"
      number="6.2"
      title="Draw the allowed corners, then find the inequality: four logical rules on two binary variables."
      note="Filled dots are the combinations the rule allows, crosses the combinations it forbids. The inequality under each panel keeps exactly the filled dots among the four binary points; the shaded region also contains non-integer points, which do not matter because the variables are binary."
    >
      <PanelGrid cols={4}>
        {LOGIC_RULES.map((r) => (
          <Panel key={r.id} title={r.title} footer={<span className="font-mono text-ink">{r.text}</span>}>
            <Plane
              x={[F62_BOX.lo, F62_BOX.hi]}
              y={[F62_BOX.lo, F62_BOX.hi]}
              tickStep={1}
              maxHeight={220}
              axisLabels={['xᵢ', 'xⱼ']}
              label={`Rule "${r.title}": ${r.text}. Allowed corners ${allowedCorners(r).map((c) => `(${c[0]}, ${c[1]})`).join(', ')}; forbidden ${forbiddenCorners(r).map((c) => `(${c[0]}, ${c[1]})`).join(', ')}`}
            >
              {r.half ? <Poly pts={r.half} series="lib-c1" opacity={0.18} width={0} /> : null}
              <Poly pts={sq} series="lib-ink" opacity={0} width={1} dashed />
              <CLine p={r.line.p} d={r.line.d} width={r.id === 'exactly-one' ? 4 : 2} />
              {CORNERS.map(([a, b]) =>
                r.holds(a, b) ? <SDot key={`${a}${b}`} at={[a, b]} series="lib-c1" r={6} /> : <CrossMark key={`${a}${b}`} at={[a, b]} series="lib-c3" size={6} />,
              )}
            </Plane>
          </Panel>
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">filled dot: allowed corner; the shaded side is where the inequality holds</LegendItem>
        <LegendItem series="lib-c3">cross: forbidden corner</LegendItem>
        <li>Panel 4 is an equation: the thick line passes exactly through the two allowed corners (1, 0) and (0, 1).</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i6-1 ───────────────────────── */

interface LatticeProps {
  MA: number
  MB: number
  selected: Vec2 | null
  onSelect: (p: Vec2) => void
  lostSet: Set<string>
}

function Lattice({ MA, MB, selected, onSelect, lostSet }: LatticeProps) {
  const { sx, sy } = usePlane()
  const onKey = (e: KeyboardEvent<SVGGElement>) => {
    const d: Record<string, Vec2> = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }
    const m = d[e.key]
    if (!m) return
    e.preventDefault()
    const [x, y] = selected ?? [0, 0]
    onSelect([Math.min(BOX_N, Math.max(0, x + (selected ? m[0] : 0))), Math.min(BOX_N, Math.max(0, y + (selected ? m[1] : 0)))])
  }
  const pts: Vec2[] = []
  for (let x = 0; x <= BOX_N; x++) for (let y = 0; y <= BOX_N; y++) pts.push([x, y])
  return (
    <g tabIndex={0} role="group" aria-label={`Lattice of integer points. Use the arrow keys to select a point. M A = ${MA}, M B = ${MB}.`} onKeyDown={onKey} className="outline-none focus-visible:[&>rect]:stroke-[var(--color-focus)]">
      <rect x={sx(-0.5)} y={sy(BOX_N + 0.5)} width={sx(BOX_N + 0.5) - sx(-0.5)} height={sy(-0.5) - sy(BOX_N + 0.5)} fill="none" stroke="transparent" strokeWidth={3} />
      {pts.map(([x, y]) => {
        const t = isTrue(x, y)
        const lost = lostSet.has(`${x},${y}`)
        const cx = sx(x)
        const cy = sy(y)
        return (
          <g key={`${x},${y}`} onClick={() => onSelect([x, y])} className="cursor-pointer">
            <circle cx={cx} cy={cy} r={11} fill="transparent" />
            {!t ? (
              <circle cx={cx} cy={cy} r={2.5} style={{ fill: 'var(--color-ink-muted)', fillOpacity: 0.55 }} />
            ) : lost ? (
              <g style={{ stroke: 'var(--lib-c3)' }} strokeWidth={2} strokeLinecap="round">
                <circle cx={cx} cy={cy} r={6} style={{ fill: 'var(--color-paper)' }} />
                <line x1={cx - 3.5} y1={cy - 3.5} x2={cx + 3.5} y2={cy + 3.5} />
                <line x1={cx - 3.5} y1={cy + 3.5} x2={cx + 3.5} y2={cy - 3.5} />
              </g>
            ) : (
              <circle cx={cx} cy={cy} r={5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={1} />
            )}
          </g>
        )
      })}
      {selected ? <circle cx={sx(selected[0])} cy={sy(selected[1])} r={10} fill="none" className="stroke-ink" strokeWidth={2} /> : null}
    </g>
  )
}

function I61() {
  const [MA, setMA] = useState(M_DEFAULTS.a)
  const [MB, setMB] = useState(M_DEFAULTS.b)
  const [sel, setSel] = useState<Vec2 | null>(null)
  const res = useMemo(() => bigM(MA, MB), [MA, MB])
  const lostSet = useMemo(() => new Set(res.lost.map((p) => `${p[0]},${p[1]}`)), [res])
  const reset = () => {
    setMA(M_DEFAULTS.a)
    setMB(M_DEFAULTS.b)
    setSel(null)
  }
  const tests = sel ? wTests(sel[0], sel[1], MA, MB) : null
  const yn = (v: boolean) => (v ? 'holds' : 'fails')
  return (
    <Fig
      id="i6-1"
      number="6.3"
      kind="Interactive"
      title="Choose the big-M constants and watch which lattice points the either-or model keeps or loses."
      note="Each dot is an integer point of the box; blue dots satisfy A or B and are kept by the model, red crosses are real solutions the model has lost because a constant M is too small. The constants only need to reach the thresholds 18 and 12; beyond them nothing changes."
    >
      <Plane
        x={[-0.5, BOX_N + 0.5]}
        y={[-0.5, BOX_N + 0.5]}
        tickStep={1}
        maxHeight={520}
        axisLabels={['x', 'y']}
        label={`Integer lattice 0 to 8 in x and y with M A = ${MA} and M B = ${MB}: ${res.kept} of the ${res.total} points that satisfy 2x + y ≤ 6 or x + 2y ≥ 12 are kept, ${res.lost.length} are lost. Dashed lines 2x + y = 6 and x + 2y = 12.`}
      >
        <CLine p={[0, 6]} d={[1, -2]} opacity={0.55} dash="6 5" width={1.25} label="A: 2x + y = 6" labelAt={0.75} labelOffset={[8, 14]} />
        <CLine p={[0, 6]} d={[2, -1]} opacity={0.55} dash="6 5" width={1.25} label="B: x + 2y = 12" labelAt={0.12} labelOffset={[8, -8]} />
        <Lattice MA={MA} MB={MB} selected={sel} onSelect={setSel} lostSet={lostSet} />
      </Plane>
      <div className="mt-6 space-y-6">
        <ControlGrid max={2}>
          <StrictSliderField name="M_A" label="M_A" value={MA} min={0} max={40} step={1} onChange={setMA} format={(v) => String(Math.round(v))} />
          <StrictSliderField name="M_B" label="M_B" value={MB} min={0} max={40} step={1} onChange={setMB} format={(v) => String(Math.round(v))} />
        </ControlGrid>
        <ButtonRow label="Presets">
          <ActionButton onClick={() => { setMA(M_A_STAR); setMB(M_B_STAR) }}>Set both to the smallest valid values</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      <Lines>
        <p>Kept points: <strong>{res.kept}</strong> of {res.total} real solutions</p>
        <p>Lost points: <strong>{res.lost.length}</strong>{res.lost.length ? ` — ${lostText(res.lost)}` : ''}</p>
        <p className="font-semibold" style={res.exact ? undefined : { color: 'var(--lib-c3)' }}>
          {res.exact ? 'exact' : 'too small: real solutions are cut off'}
        </p>
        <p className="text-ink-muted">Thresholds: M_A ≥ {M_A_STAR} (the largest value of 2x + y in the box is 24, so 24 − 6) and M_B ≥ {M_B_STAR} (the smallest value of x + 2y is 0, so 12 − 0).</p>
      </Lines>
      <div className="mt-3 rounded-sm border border-line-strong px-3 py-2 text-sm leading-relaxed" aria-live="polite">
        {sel && tests ? (
          <>
            <p className="font-semibold text-ink">
              Point ({sel[0]}, {sel[1]}): A {yn(condA(sel[0], sel[1]))} (2x + y = {2 * sel[0] + sel[1]}), B {yn(condB(sel[0], sel[1]))} (x + 2y = {sel[0] + 2 * sel[1]})
              {isTrue(sel[0], sel[1]) ? '' : ' — not a real solution, so it can never be kept'}
            </p>
            {tests.map((t) => (
              <p key={t.w} className="text-ink-muted">
                w = {t.w}: 2x + y ≤ {t.firstRhs} {yn(t.first)}; x + 2y ≥ {t.secondRhs} {yn(t.second)} → {t.ok ? 'accepted' : 'rejected'}
              </p>
            ))}
            <p className="text-ink">{tests.some((t) => t.ok) ? 'kept by the model' : isTrue(sel[0], sel[1]) ? 'lost: both values of w reject it' : 'not kept (correctly)'}</p>
          </>
        ) : (
          <p className="text-ink-muted">Click a point, or focus the lattice and use the arrow keys, to see which of the two values of w accepts it.</p>
        )}
      </div>
      <LegendList>
        <LegendItem series="lib-c1">kept: a real solution (A or B) accepted by the model</LegendItem>
        <LegendItem series="lib-c3">hollow circle with a cross: a real solution lost because M is too small</LegendItem>
        <li>Small grey dots: points that satisfy neither A nor B (never kept, whatever M ≥ 0).</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i6-2 ───────────────────────── */

const Y0 = 180
const Y1 = 290

function BoundBars({ bound }: { bound: number }) {
  const [ref, width] = useContainerWidth(320)
  const H = 230
  const pad = { l: 40, r: 8, t: 14, b: 38 }
  const w = Math.max(200, width)
  const innerW = w - pad.l - pad.r
  const innerH = H - pad.t - pad.b
  const y = (v: number) => pad.t + (1 - (v - Y0) / (Y1 - Y0)) * innerH
  const slot = innerW / 2
  const bw = Math.min(70, slot * 0.55)
  const cx = (i: number) => pad.l + slot * (i + 0.5)
  const ticks = [180, 200, 220, 240, 260, 280]
  const gap = bound - FC.integerOptimum
  return (
    <div ref={ref} className="w-full min-w-0">
      <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} role="img" aria-label={`Bar chart: LP relaxation bound ${fmt(bound, 1)} against the integer optimum 202, a gap of ${fmt(gap, 1)}`} className="block max-w-full">
        <g className="stroke-line" strokeWidth={1}>
          {ticks.map((t) => (
            <line key={t} x1={pad.l} x2={pad.l + innerW} y1={y(t)} y2={y(t)} />
          ))}
        </g>
        <g className="fill-ink-muted text-[11px]">
          {ticks.map((t) => (
            <text key={t} data-tick x={pad.l - 5} y={y(t) + 4} textAnchor="end">{t}</text>
          ))}
        </g>
        <rect x={cx(0) - bw / 2} y={y(bound)} width={bw} height={y(Y0) - y(bound)} style={{ fill: 'var(--lib-c1)', fillOpacity: 0.85 }} />
        <rect x={cx(1) - bw / 2} y={y(FC.integerOptimum)} width={bw} height={y(Y0) - y(FC.integerOptimum)} style={{ fill: 'var(--lib-c2)', fillOpacity: 0.85 }} />
        <line x1={pad.l} x2={pad.l + innerW} y1={y(FC.integerOptimum)} y2={y(FC.integerOptimum)} className="stroke-ink" strokeWidth={1.5} strokeDasharray="6 4" />
        <text x={cx(0) - bw / 2 - 4} y={y(bound) - 5} textAnchor="start" className="fill-ink text-[12px] font-semibold" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>{fmt(bound, 1)}</text>
        <text x={cx(1)} y={y(FC.integerOptimum) - 5} textAnchor="middle" className="fill-ink text-[12px] font-semibold" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>202</text>
        {/* gap bracket on the right of the bound bar */}
        <g className="stroke-ink" strokeWidth={1.5} fill="none">
          <path d={`M${cx(0) + bw / 2 + 8},${y(bound)} h5 V${y(FC.integerOptimum)} h-5`} />
        </g>
        <text x={cx(0) + bw / 2 + 18} y={(y(bound) + y(FC.integerOptimum)) / 2 + 4} className="fill-ink text-[12px] font-semibold" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>gap {fmt(gap, 1)}</text>
        <g className="fill-ink text-[11px]" textAnchor="middle">
          <text x={cx(0)} y={H - 20}>LP relaxation</text>
          <text x={cx(0)} y={H - 7}>bound</text>
          <text x={cx(1)} y={H - 20}>integer optimum</text>
          <text x={cx(1)} y={H - 7}>202</text>
        </g>
      </svg>
    </div>
  )
}

function I62() {
  const [M, setM] = useState(1000)
  const [tight, setTight] = useState(false)
  const res = useMemo(() => fixedChargeRelaxation(tight ? FC.tightM : sameM(M)), [M, tight])
  const reset = () => {
    setM(1000)
    setTight(false)
  }
  return (
    <Fig
      id="i6-2"
      number="6.4"
      kind="Interactive"
      title="How a loose big-M weakens the relaxation of a fixed-charge model."
      note="The bar on the left is the best value the relaxation can claim; the bar on the right is the true integer optimum. The relaxation pays a setup of only s_j / M_j per unit, so raising M makes setup costs look free and widens the gap, even though every M at or above the tight values describes the same integer problem."
    >
      {res.kind === 'ok' ? (
        <div className="grid grid-cols-1 gap-6 @min-[34rem]:grid-cols-2">
          <BoundBars bound={res.bound} />
          <div className="min-w-0">
            <table className="w-full table-fixed border-collapse text-sm">
              <caption className="sr-only">Effective profits and the relaxation solution</caption>
              <thead>
                <tr className="border-b border-line-strong text-ink-muted">
                  <th scope="col" className="py-1 text-left font-normal">Product</th>
                  <th scope="col" className="py-1 text-right font-normal">p − s/M</th>
                  <th scope="col" className="py-1 text-right font-normal">x</th>
                  <th scope="col" className="py-1 text-right font-normal">w</th>
                </tr>
              </thead>
              <tbody className="font-mono tabular-nums text-ink">
                {[0, 1, 2].map((j) => (
                  <tr key={j} className="border-b border-line">
                    <th scope="row" className="py-1 text-left font-sans font-normal">{j + 1} (M = {fmtTrim(res.M[j], 0)})</th>
                    <td className="py-1 text-right">{fmt(res.effective[j], 3)}</td>
                    <td className="py-1 text-right">{fmt(res.x[j], 3)}</td>
                    <td className="py-1 text-right">{fmt(res.w[j], 3)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-2 text-xs text-ink-muted">p = 12, 13, 15 and setup s = 40, 30, 50 per product.</p>
          </div>
        </div>
      ) : (
        <p role="status" className="text-sm text-accent">{res.reason}</p>
      )}
      <div className="mt-6 space-y-6">
        <ControlGrid max={1}>
          <StrictSliderField
            name="M"
            label={tight ? 'Common M (not used while tight M is on)' : 'Common M'}
            value={M}
            min={FC.minCommonM}
            max={1000}
            step={1}
            onChange={setM}
            format={(v) => String(Math.round(v))}
            message="M below 20 cuts off feasible plans: the model is no longer correct"
          />
        </ControlGrid>
        <ButtonRow label="Mode and reset">
          <ActionButton pressed={tight} onClick={() => setTight((t) => !t)}>Use tight M (20, 15, 15)</ActionButton>
          <ResetButton onClick={reset} />
        </ButtonRow>
      </div>
      {res.kind === 'ok' ? (
        <Lines>
          <p>LP relaxation bound: <strong>{fmt(res.bound, 1)}</strong></p>
          <p>Integer optimum: <strong>202</strong> (at x = (14, 8, 0))</p>
          <p>Gap = bound − 202: <strong>{fmt(res.gap, 1)}</strong></p>
          <p>Relaxation solution: x = ({res.x.map((v) => fmt(v, 3)).join(', ')}), w = ({res.w.map((v) => fmt(v, 3)).join(', ')}){res.alternatives ? ' (alternative optima exist)' : ''}</p>
        </Lines>
      ) : null}
      <LegendList>
        <LegendItem series="lib-c1">LP relaxation bound</LegendItem>
        <LegendItem series="lib-c2">integer optimum 202 (dashed line)</LegendItem>
        <li>Machine hours 3x₁ + 2x₂ + 4x₃ ≤ 60 and paper x₁ + 2x₂ + x₃ ≤ 30; setup is paid when x_j &gt; 0.</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f6-3 ───────────────────────── */

function F63() {
  const bars: { lo: number; hi: number; text: string; row: number }[] = PIECES.map((p, i) => ({ lo: p.lo, hi: p.hi, text: p.text, row: i }))
  return (
    <Fig
      id="f6-3"
      number="6.5"
      title="A non-convex cost made of three pieces, and the binary variable that selects the active piece."
      note="Each colour is one piece of the cost function and the bar below shows when its binary variable equals 1. The cost rises, then falls, then rises again, so no single linear or convex description exists; the binaries pick which line applies."
    >
      <Plane x={[0, 9.5]} y={[0, 7]} equal={false} tickStep={1} maxHeight={330} axisLabels={['x', 'y']} label="Cost y against integer x from 0 to 9: piece 1 y = 2x for x 0 to 3 reaches 6, piece 2 y = 9 − x for x 4 to 7 starts at 5 and falls to 2, piece 3 y = x − 5 for x 8 to 9 rises from 3 to 4. The pieces are not joined across the gaps. At x = 6, w2 = 1 and y = 3.">
        {PIECES.map((p, i) => (
          <PolyLine key={p.id} pts={piecePoints(p.id)} series={PIECE_SERIES[i]} width={1.75} />
        ))}
        {PIECES.map((p, i) => piecePoints(p.id).map((q) => <SDot key={q.join()} at={q} series={PIECE_SERIES[i]} r={5} />))}
        <PolyLine pts={[[3.5, 0.3], [3.5, 6.6]]} series="lib-ink" width={1} dashed opacity={0.5} />
        <PolyLine pts={[[7.5, 0.3], [7.5, 6.6]]} series="lib-ink" width={1} dashed opacity={0.5} />
        <PlaneText at={[3.5, 6.6]} anchor="middle" offset={[0, -2]} className="fill-ink-muted text-[11px]">no segment</PlaneText>
        <PlaneText at={[7.5, 6.6]} anchor="middle" offset={[0, -2]} className="fill-ink-muted text-[11px]">no segment</PlaneText>
        <PolyLine pts={[[6, 3.15], [6, 5.8]]} series="lib-ink" width={1} />
        <PlaneText at={[6, 5.8]} anchor="middle" offset={[0, -6]} className="fill-ink text-[12px] font-semibold">w2 = 1, x2 = 6, y = 9 − 6 = 3</PlaneText>
      </Plane>
      <Plane x={[0, 9.5]} y={[0, 3]} equal={false} bare maxHeight={120} aspect={0.28} label="Three bars aligned with the x axis: w1 = 1 for x from 0 to 3, w2 = 1 for x from 4 to 7, w3 = 1 for x from 8 to 9">
        {bars.map((b) => (
          <g key={b.row}>
            <PlaneRect x={[b.lo - 0.25, b.hi + 0.25]} y={[2.1 - b.row + 0.05, 2.1 - b.row + 0.75]} series={PIECE_SERIES[b.row]} fillOpacity={0.4} strokeWidth={1.5} />
            <PlaneText at={[b.row === 2 ? b.lo - 0.35 : b.hi + 0.35, 2.1 - b.row + 0.4]} anchor={b.row === 2 ? 'end' : 'start'} offset={[0, 4]} className="fill-ink text-[12px]">
              {b.text}
            </PlaneText>
          </g>
        ))}
      </Plane>
      <LegendList>
        {PIECES.map((p, i) => (
          <LegendItem key={p.id} series={PIECE_SERIES[i]}>piece {p.id}: {p.text}</LegendItem>
        ))}
        <li>Gaps (between x = 3 and 4, and between 7 and 8): no segment: x is an integer, so the drop from 6 to 5 is a jump, not a line.</li>
      </LegendList>
    </Fig>
  )
}

export function Ch06Visual({ id }: { id: string }) {
  switch (id) {
    case 'f6-1':
      return <F61 />
    case 'f6-2':
      return <F62 />
    case 'i6-1':
      return <I61 />
    case 'i6-2':
      return <I62 />
    case 'f6-3':
      return <F63 />
    default:
      return null
  }
}
