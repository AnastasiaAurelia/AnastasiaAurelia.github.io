import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { NoteBox, VBracket } from '../uc11/draw'
import { Area, ChartMarker, ClipBox, Fig, HRule, KeyList, Lbl, Lines, Panel, PanelGrid, Seg, Trace, VRule, num } from './shared'
import { MarkList, StackedBars, isWide, useHatch } from './draw'
import {
  APV_DEFAULT,
  F91,
  F92,
  I91_COMPS,
  I91_PROJECT,
  INDUSTRIES,
  apv,
  leverage,
  levered,
  perpetuityNpv,
  sml,
  type ApvInput,
  type CompIn,
  type LevMode,
  type Project9,
} from './math-ch09'

const halo = { paintOrder: 'stroke', stroke: 'var(--color-paper)' } as const
const pct1 = (x: number): string => `${Number((x * 100).toFixed(1))}%`
const pct3 = (x: number): string => (Number.isFinite(x) ? `${num(x * 100, 3)}%` : '—')

/* ───────────────────────── f9-1 ───────────────────────── */

function F91Fig() {
  const s = F91.s
  const u = F91.u
  const npvS = perpetuityNpv(s.irr, sml(s.beta))
  const npvU = perpetuityNpv(u.irr, sml(u.beta))
  const firm = F91.firm * 100
  const line = (b: number) => sml(b) * 100
  return (
    <Fig
      id="f9-1"
      number="9.1"
      title="A single firm-wide hurdle rate accepts risky projects that should be rejected and rejects safe projects that should be accepted."
      note="The sloping line is the return each project must earn given its own risk (risk-free rate 5%, market risk premium 6%); the dashed line is the firm's average cost of capital. Projects above the sloping line create value. Between the two lines the firm-wide rate gives the wrong answer: it favours risky projects and penalises safe ones."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <ChartPlot
        x={[0, 2]}
        y={[4, 18]}
        xTicks={(w) => (w < 400 ? [0, 0.5, 1, 1.5, 2] : [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2])}
        yTicks={[4, 6, 8, 10, 12, 14, 16, 18]}
        yFormat={(v) => `${v}%`}
        xLabel="Project asset beta"
        yLabel="Expected return (IRR)"
        label="Expected return against project asset beta from 0 to 2. The security market line rises from 5 percent at beta 0 to 17 percent at beta 2. The firm-wide rate is a horizontal dashed line at 10.7 percent and meets the line at beta 0.95. Project S has beta 1.4 and IRR 12 percent but needs 13.4 percent: NPV minus 10.45. Project U has beta 0.5 and IRR 9.5 percent but needs 8 percent: NPV plus 18.75. Above beta 0.95 between the lines is wrongly accepted; below 0.95 it is wrongly rejected."
        height={(w) => Math.min(440, Math.max(330, w * 0.85))}
      >
        {(c: ChartCtx) => {
          const wide = isWide(c)
          return (
            <g>
              <Area pts={[[F91.firmBeta, firm], [2, firm], [2, line(2)]]} c={c} series="lib-c4" opacity={0.2} />
              <Area pts={[[0, line(0)], [F91.firmBeta, firm], [0, firm]]} c={c} series="lib-c3" opacity={0.2} />
              <ClipBox c={c}>
                <HRule c={c} y={firm} series="lib-c2" dashed width={2.25} />
                <Trace pts={[[0, line(0)], [2, line(2)]]} c={c} series="lib-c1" width={3} />
              </ClipBox>
              <Seg c={c} a={[s.beta, s.irr * 100]} b={[s.beta, line(s.beta)]} series="lib-c4" width={1.25} />
              <Seg c={c} a={[u.beta, u.irr * 100]} b={[u.beta, line(u.beta)]} series="lib-c3" width={1.25} />
              <ChartMarker c={c} at={[F91.firmBeta, firm]} series="lib-ink" shape="ring" size={5} />
              <ChartMarker c={c} at={[s.beta, line(s.beta)]} series="lib-c1" shape="ring" size={3.5} />
              <ChartMarker c={c} at={[u.beta, line(u.beta)]} series="lib-c1" shape="ring" size={3.5} />
              <ChartMarker c={c} at={[s.beta, s.irr * 100]} series="lib-c4" size={6} />
              <ChartMarker c={c} at={[u.beta, u.irr * 100]} series="lib-c3" size={6} />
              <Lbl c={c} at={[s.beta, s.irr * 100]} dx={9} dy={16} bold>
                S
              </Lbl>
              <Lbl c={c} at={[u.beta, u.irr * 100]} dx={-9} dy={-10} anchor="end" bold>
                U
              </Lbl>
              {wide ? (
                <g>
                  <Lbl c={c} at={[F91.firmBeta, firm]} dx={-8} dy={-9} anchor="end" bold>
                    firm’s own beta
                  </Lbl>
                  <Lbl c={c} at={[1.45, firm]} dy={-8} bold>
                    firm-wide WACC 10.7%
                  </Lbl>
                  <Lbl c={c} at={[0.02, 5.8]} dy={0} bold>
                    required return k_A
                  </Lbl>
                </g>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'k_A = r_f + β_A × MRP (required return)' },
          { series: 'lib-c2', text: 'Firm-wide WACC 10.7% (dashed)' },
          { series: 'lib-c4', opacity: 0.4, text: 'Accepted by firm rate, destroys value' },
          { series: 'lib-c3', opacity: 0.4, text: 'Rejected by firm rate, creates value' },
        ]}
      />
      <MarkList
        items={[
          `Project S (β = 1.4): IRR 12%, needs ${num(sml(s.beta) * 100, 1)}%, NPV −${num(-npvS, 2)} per 100 invested.`,
          `Project U (β = 0.5): IRR 9.5%, needs ${num(sml(u.beta) * 100, 0)}%, NPV +${num(npvU, 2)} per 100 invested.`,
          'The firm-wide rate and the sloping line cross at β = 0.95 (5% + 6% × 0.95 = 10.7%).',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f9-2 ───────────────────────── */

const DE = Array.from({ length: 71 }, (_, i) => (1.4 * i) / 70)

function F92Fig() {
  const pts = useMemo(() => DE.map((de) => ({ de, ...leverage(de) })), [])
  const line = (f: (p: (typeof pts)[number]) => number): [number, number][] => pts.map((p) => [p.de, f(p)])
  const end = (c: ChartCtx, at: [number, number], text: string, series: ChartColour, dy = 4) => (
    <text x={c.box.r + 5} y={c.sy(at[1]) + dy} fontSize={11} fontWeight={600} style={{ fill: seriesColour(series) }}>
      {text}
    </text>
  )
  const l1 = leverage(1)
  return (
    <Fig
      id="f9-2"
      number="9.2"
      title="Leverage raises the equity beta and the cost of equity, leaves the asset beta and the no-tax WACC unchanged, and lowers the after-tax WACC only by the tax shield."
      note="The asset beta 1.0 and the debt beta 0.25 are held fixed while leverage rises along the horizontal axis. The equity beta and cost of equity rise in a straight line in D/E, exactly offsetting the shift to cheaper debt so that the no-tax WACC stays at k_A = 11% (MM). With a 30% tax rate and a constant debt ratio, the WACC falls by t·k_D·D/V, the value of the tax shield expressed as a rate."
    >
      <PanelGrid>
        <Panel title="Leverage and beta">
          <ChartPlot
            x={[0, 1.4]}
            y={[0, 2.5]}
            xTicks={(w) => (w < 300 ? [0, 0.4, 0.8, 1.2] : [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.4])}
            yTicks={[0, 0.5, 1, 1.5, 2, 2.5]}
            xLabel="Debt-to-equity ratio D/E"
            padRight={44}
            label="Betas against debt-to-equity from 0 to 1.4. The equity beta rises in a straight line from 1.0 to 1.375 at 0.5, 1.75 at 1.0 and 2.05 at 1.4. The asset beta stays at 1.0 and the debt beta at 0.25."
            height={(w) => Math.min(340, Math.max(260, w * 0.9))}
          >
            {(c: ChartCtx) => (
              <g>
                <Trace pts={line((p) => p.bE)} c={c} series="lib-c1" width={3} />
                <Trace pts={[[0, F92.bA], [1.4, F92.bA]]} c={c} series="lib-c2" width={3} />
                <Trace pts={[[0, F92.bD], [1.4, F92.bD]]} c={c} series="lib-c3" width={3} />
                {end(c, [1.4, 2.05], 'β_E', 'lib-c1')}
                {end(c, [1.4, 1], 'β_A', 'lib-c2')}
                {end(c, [1.4, 0.25], 'β_D', 'lib-c3')}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Leverage and required returns">
          <ChartPlot
            x={[0, 1.4]}
            y={[5, 18]}
            xTicks={(w) => (w < 300 ? [0, 0.4, 0.8, 1.2] : [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2, 1.4])}
            yTicks={[6, 8, 10, 12, 14, 16, 18]}
            yFormat={(v) => `${v}%`}
            xLabel="Debt-to-equity ratio D/E"
            padRight={44}
            label="Required returns against debt-to-equity from 0 to 1.4. The cost of equity rises from 11 percent to 13.25 at 0.5, 15.5 at 1.0 and 17.3 at 1.4. The asset cost of capital stays at 11 percent, which is the WACC without taxes. The cost of debt stays at 6.5 percent. The after-tax WACC falls gently from 11 to 10.35 at 0.5, 10.025 at 1.0 and 9.8625 at 1.4. At D/E 1.0 the gap between 11 and 10.025 is the tax shield, 0.975 percentage points."
            height={(w) => Math.min(340, Math.max(260, w * 0.9))}
          >
            {(c: ChartCtx) => (
              <g>
                <Trace pts={line((p) => p.kE * 100)} c={c} series="lib-c1" width={3} />
                <Trace pts={[[0, 11], [1.4, 11]]} c={c} series="lib-c2" width={3} />
                <Trace pts={[[0, 6.5], [1.4, 6.5]]} c={c} series="lib-c3" width={3} />
                <Trace pts={line((p) => p.wacc * 100)} c={c} series="lib-c4" width={3} dashed />
                <VBracket x={c.sx(1) + 6} y1={c.sy(11)} y2={c.sy(l1.wacc * 100)} dir={1} series="lib-ink" />
                {end(c, [1.4, 17.3], 'k_E', 'lib-c1')}
                {end(c, [1.4, 11], 'k_A', 'lib-c2', -2)}
                {end(c, [1.4, 9.86], 'WACC', 'lib-c4', 12)}
                {end(c, [1.4, 6.5], 'k_D', 'lib-c3')}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'β_E = 1 + 0.75 D/E and k_E = 11% + 4.5% × D/E' },
          { series: 'lib-c2', text: 'β_A = 1.0 and k_A = 11% = WACC without taxes' },
          { series: 'lib-c3', text: 'β_D = 0.25 and k_D = 6.5%' },
          { series: 'lib-c4', text: 'After-tax WACC = 11% − 0.30 × 6.5% × D/V (dashed)' },
        ]}
      />
      <MarkList items={[`Bracket in the right panel at D/E = 1.0, between k_A and the after-tax WACC: tax shield t·k_D·D/V = ${num(l1.shield * 100, 3)} pp.`]} />
    </Fig>
  )
}

/* ───────────────────────── i9-1 ───────────────────────── */

const COMP_NAMES = ['A', 'B', 'C']

function I91Fig() {
  const [comps, setComps] = useState<CompIn[]>(I91_COMPS)
  const [p, setP] = useState<Project9>(I91_PROJECT)
  const [mode, setMode] = useState<LevMode>('dv')
  const o = useMemo(() => levered(comps, p, mode), [comps, p, mode])
  const setComp = (i: number, patch: Partial<CompIn>) => setComps((s) => s.map((c, k) => (k === i ? { ...c, ...patch } : c)))
  const setProj = (k: keyof Project9) => (v: number) => setP((s) => ({ ...s, [k]: v }))
  const reset = () => {
    setComps(I91_COMPS)
    setP(I91_PROJECT)
    setMode('dv')
  }
  const curve = useMemo(() => {
    const ls = Array.from({ length: 91 }, (_, i) => i / 100)
    const pts = ls.map((l) => ({ l, ...levered(comps, { ...p, l }, mode) }))
    return pts
  }, [comps, p, mode])
  const yHi = Math.max(...curve.map((q) => Math.max(q.kE, q.kA, q.wacc))) * 100
  const yLo = Math.min(...curve.map((q) => Math.min(q.kE, q.kA, q.wacc))) * 100
  const yTicks = niceTicks(Math.floor(yLo) - 1, Math.ceil(yHi) + 1, 6)
  const notes: string[] = []
  comps.forEach((c, i) => {
    if (c.bd > c.be) notes.push(`Comp ${COMP_NAMES[i]}: Debt beta above equity beta: check the inputs`)
  })
  if (o.bE < 0) notes.push('Asset beta below debt beta: leverage lowers the cost of equity')
  if (p.t === 0) notes.push('No taxes: both formulas agree')
  if (p.l === 0) notes.push('All-equity: WACC = k_A')
  const betaMax = Math.max(3, ...comps.map((c) => c.be))
  const avgText = num(o.bA, 3)
  const curveLine = (f: (q: (typeof curve)[number]) => number): [number, number][] => curve.map((q) => [q.l, f(q) * 100])
  return (
    <Fig
      id="i9-1"
      number="9.3"
      kind="Interactive"
      title="Unlever three comparables, average their asset betas, and relever at the project's target debt ratio."
      note="Each comp's equity beta mixes business risk and financial risk; unlevering strips out the financial risk using that comp's own debt ratio. The average asset beta is relevered once, at the project's target debt ratio. Watch how the cost of equity climbs with project leverage while the WACC falls only by the tax shield."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <ChartPlot
        x={[0, betaMax]}
        y={[-0.5, 2.5]}
        xTicks={(w) => (w < 400 ? [0, 1, 2, betaMax <= 3 ? 3 : Math.ceil(betaMax)] : Array.from({ length: Math.floor(betaMax / 0.5) + 1 }, (_, i) => i * 0.5))}
        yTicks={[0, 1, 2]}
        yFormat={(v) => `Comp ${COMP_NAMES[2 - Math.round(v)]}`}
        xLabel="Beta"
        label={`Horizontal bars of asset beta and equity beta for each comparable: ${comps.map((c, i) => `comp ${COMP_NAMES[i]} asset ${num(o.betas[i], 3)}, equity ${num(c.be, 2)}`).join('; ')}. A vertical line marks the average asset beta ${avgText}.`}
        height={() => 260}
        padBottom={0}
      >
        {(c: ChartCtx) => (
          <g>
            {comps.map((cp, i) => {
              const y = 2 - i
              return (
                <g key={i}>
                  {[
                    { v: o.betas[i], series: 'lib-c2' as const, dy: -0.12, h: 0.22 },
                    { v: cp.be, series: 'lib-c1' as const, dy: 0.2, h: 0.12 },
                  ].map((b) => (
                    <g key={b.series}>
                      <rect x={c.sx(0)} y={c.sy(y + b.dy + b.h)} width={Math.max(1, c.sx(Math.max(b.v, 0)) - c.sx(0))} height={c.sy(y + b.dy - b.h) - c.sy(y + b.dy + b.h)} style={{ fill: seriesColour(b.series), fillOpacity: 0.85, stroke: seriesColour(b.series) }} strokeWidth={1} />
                    </g>
                  ))}
                  <text x={c.sx(Math.max(o.betas[i], 0)) + 5} y={c.sy(y - 0.12) + 4} fontSize={11} fontWeight={600} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                    {num(o.betas[i], 3)}
                  </text>
                </g>
              )
            })}
            <VRule c={c} x={o.bA} series="lib-c4" dashed={false} width={2} />
          </g>
        )}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c2', text: 'Asset beta of each comp (thick bar)' },
          { series: 'lib-c1', text: 'Equity beta of each comp (thin bar)' },
          { series: 'lib-c4', text: `Average asset beta ${avgText} (vertical line)` },
        ]}
      />
      <div className="mt-4">
        <ChartPlot
          x={[0, 0.9]}
          y={[yTicks[0], yTicks[yTicks.length - 1]]}
          xTicks={(w) => (w < 400 ? [0, 0.3, 0.6, 0.9] : [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9])}
          yTicks={yTicks}
          yFormat={(v) => `${v}%`}
          xLabel="Project debt ratio D/V"
          label={`Cost of equity, asset cost of capital and WACC against the project debt ratio from 0 to 0.9. At the current ratio ${num(p.l, 2)}: k_E ${pct3(o.kE)}, k_A ${pct3(o.kA)}, WACC ${pct3(o.wacc)}.`}
          height={(w) => Math.min(340, Math.max(260, w * 0.7))}
        >
          {(c: ChartCtx) => (
            <g>
              <ClipBox c={c}>
                <Trace pts={curveLine((q) => q.kE)} c={c} series="lib-c1" width={3} />
                <Trace pts={curveLine((q) => q.kA)} c={c} series="lib-c2" width={2.5} dashed />
                <Trace pts={curveLine((q) => q.wacc)} c={c} series="lib-c4" width={3} />
              </ClipBox>
              <VRule c={c} x={p.l} series="muted" dotted />
              <ChartMarker c={c} at={[p.l, o.kE * 100]} series="lib-c1" size={5} />
              <ChartMarker c={c} at={[p.l, o.wacc * 100]} series="lib-c4" size={5} />
            </g>
          )}
        </ChartPlot>
        <KeyList
          items={[
            { series: 'lib-c1', text: 'k_E' },
            { series: 'lib-c2', text: 'k_A (dashed)' },
            { series: 'lib-c4', text: 'WACC' },
          ]}
        />
      </div>
      <div className="mt-5 space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <Toggle
            label="Unlevering formula"
            value={mode}
            options={[
              { value: 'dv', label: 'constant D/V' },
              { value: 'd', label: 'constant D' },
            ]}
            onChange={(v) => setMode(v as LevMode)}
          />
          <ResetButton onClick={reset} />
        </div>
        <PanelGrid cols={3}>
          {comps.map((c, i) => (
            <Panel key={i} title={`Comp ${COMP_NAMES[i]}`} footer={<span className="text-sm text-ink">Asset beta {num(o.betas[i], 3)}</span>}>
              <ControlGrid max={1}>
                <StrictSliderField name={`Comp ${COMP_NAMES[i]} equity beta`} label={`Comp ${COMP_NAMES[i]} equity beta`} value={c.be} min={0} max={3} step={0.01} format={(x) => num(x, 2)} onChange={(v) => setComp(i, { be: v })} />
                <StrictSliderField name={`Comp ${COMP_NAMES[i]} D/V`} label={`Comp ${COMP_NAMES[i]} D/V`} value={c.l} min={0} max={0.9} step={0.01} format={(x) => num(x, 2)} onChange={(v) => setComp(i, { l: v })} />
                <StrictSliderField name={`Comp ${COMP_NAMES[i]} debt beta`} label={`Comp ${COMP_NAMES[i]} debt beta`} value={c.bd} min={0} max={1} step={0.01} format={(x) => num(x, 2)} onChange={(v) => setComp(i, { bd: v })} />
              </ControlGrid>
            </Panel>
          ))}
        </PanelGrid>
        <ControlGrid max={2}>
          <StrictSliderField name="Project target D/V" label="Project target D/V" value={p.l} min={0} max={0.9} step={0.01} format={(x) => num(x, 2)} onChange={setProj('l')} />
          <StrictSliderField name="Project debt beta" label="Project debt beta" value={p.bd} min={0} max={1} step={0.01} format={(x) => num(x, 2)} onChange={setProj('bd')} />
          <StrictSliderField name="Risk-free rate" label="Risk-free rate r_f" value={p.rf} min={0} max={0.1} step={0.001} inputScale={100} unit="%" format={pct1} onChange={setProj('rf')} />
          <StrictSliderField name="Market risk premium" label="Market risk premium MRP" value={p.mrp} min={0.02} max={0.1} step={0.001} inputScale={100} unit="%" format={pct1} onChange={setProj('mrp')} />
          <StrictSliderField name="Tax rate" label="Tax rate t" value={p.t} min={0} max={0.5} step={0.01} inputScale={100} unit="%" format={pct1} onChange={setProj('t')} />
        </ControlGrid>
      </div>
      <Lines>
        {notes.map((n) => (
          <p key={n}>{n}</p>
        ))}
      </Lines>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="Average asset beta" value={num(o.bA, 3)} emphasis />
          <Stat label="Relevered equity beta" value={num(o.bE, 4)} />
          <Stat label="k_E" value={pct3(o.kE)} />
          <Stat label="k_D" value={pct3(o.kD)} />
          <Stat label="k_A" value={pct3(o.kA)} />
          <Stat label="WACC" value={pct3(o.wacc)} emphasis />
          <Stat
            label={mode === 'dv' ? 'Shortcut k_A − t·k_D·L' : 'Shortcut k_A(1 − t·L)'}
            value={pct3(o.shortcut)}
            sub={mode === 'dv' ? 'Equals the WACC.' : 'Equals the WACC only when the project’s debt is fixed and riskless.'}
          />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f9-3 ───────────────────────── */

function F93Fig() {
  const hatch = useHatch('lib-c1')
  const hatch2 = useHatch('lib-c2')
  const n = INDUSTRIES.length
  const units = n + 0.5
  return (
    <Fig
      id="f9-3"
      number="9.4"
      title="Industry equity betas and asset betas: low-risk industries borrow more, which compresses the differences in their equity betas."
      note="Data from the 15.402 cost-of-capital lecture. The difference between the two bars in each group is financial risk, which is largest for utilities (43% debt) and almost zero for software (3.5% debt). Chemicals and software have nearly equal equity betas but different asset betas; WACCs follow asset betas."
      evidence="SYNTHESIS"
    >
      <ChartPlot
        x={[0, 1.5]}
        y={[0, units]}
        xTicks={(w) => (w < 400 ? [0, 0.5, 1, 1.5] : [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5])}
        yTicks={[]}
        xLabel="Beta"
        label={`Equity beta and asset beta for eight categories. ${INDUSTRIES.map((i) => `${i.name}: debt ratio ${i.dv} percent, equity beta ${i.be}, asset beta ${i.ba}, WACC ${i.wacc} percent`).join('; ')}.`}
        height={() => Math.round(units * 72 + 60)}
      >
        {(c: ChartCtx) => {
          return (
            <g>
              <defs>{hatch.defs}{hatch2.defs}</defs>
              {INDUSTRIES.map((ind, i) => {
                const top = c.sy(units - i - (ind.average ? 0.5 : 0)) + 4
                const bars = [
                  { v: ind.be, series: 'lib-c1' as ChartColour, fill: hatch.id },
                  { v: ind.ba, series: 'lib-c2' as ChartColour, fill: hatch2.id },
                ]
                return (
                  <g key={ind.name}>
                    <text x={c.box.l + 2} y={top + 12} fontSize={12} fontWeight={600} style={{ fill: 'var(--color-ink)' }}>
                      {ind.name}
                    </text>
                    <text x={c.box.l + 2} y={top + 26} fontSize={11} style={{ fill: 'var(--color-ink-muted)' }}>
                      D/V {ind.dv}% · WACC {ind.wacc}%
                    </text>
                    {bars.map((b, k) => {
                      const y = top + 32 + k * 15
                      return (
                        <g key={k}>
                          <rect x={c.sx(0)} y={y} width={Math.max(1, c.sx(b.v) - c.sx(0))} height={13} style={{ fill: ind.average ? `url(#${b.fill})` : seriesColour(b.series), fillOpacity: ind.average ? 1 : 0.85, stroke: seriesColour(b.series) }} strokeWidth={1.25} />
                          <text x={c.sx(b.v) + 5} y={y + 11} fontSize={11} fontWeight={600} {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
                            {num(b.v, 2)}
                          </text>
                        </g>
                      )
                    })}
                  </g>
                )
              })}
            </g>
          )
        }}
      </ChartPlot>
      <KeyList
        items={[
          { series: 'lib-c1', text: 'Equity beta' },
          { series: 'lib-c2', text: 'Asset beta' },
          { series: 'lib-c1', hatch: true, text: 'Hatched: the average of the seven categories' },
        ]}
      />
      <MarkList items={['Assumptions: r_f 6%, MRP 8%, k_D 7.5%, t 35%. Each group is labelled with its debt ratio D/V and its WACC; asset beta ≈ (1 − D/V) × equity beta.']} />
    </Fig>
  )
}

/* ───────────────────────── f9-4 and i9-2 ───────────────────────── */

type ApvRes = ReturnType<typeof apv>

function ApvChart({ o, yMax, label, showText }: { o: ApvRes; yMax: number; label: string; showText: boolean }) {
  const ticks = niceTicks(0, yMax, 8)
  const top = ticks[ticks.length - 1]
  return (
    <StackedBars
      y={[0, top]}
      yTicks={ticks}
      yLabel="Value (currency units)"
      xLabel="Time (start of year)"
      label={label}
      padBottom={0}
      bars={o.rows.map((r) => ({
        label: String(r.s),
        segs: [
          { value: r.vu, series: 'lib-c2', text: num(r.vu, 3) },
          { value: r.vts, series: 'lib-c4', text: num(r.vts, 3) },
        ],
      }))}
      overlay={(c: ChartCtx) => (
        <g>
          {o.rows.slice(1).map((r, i) => (
            <Seg key={r.s} c={c} a={[i, o.rows[i].d]} b={[r.s, r.d]} series="lib-c3" width={1.5} />
          ))}
          {o.rows.map((r) => (
            <ChartMarker key={r.s} c={c} at={[r.s, r.d]} series="lib-c3" size={5} />
          ))}
          {o.rows.map((r) => (
            <text key={r.s} x={c.sx(r.s)} y={c.sy(r.v) - 6} fontSize={11} fontWeight={600} textAnchor="middle" {...halo} strokeWidth={3.5} style={{ fill: 'var(--color-ink)' }}>
              {showText && r.defined ? `WACC ${pct3(r.wacc)}` : num(r.v, 1)}
            </text>
          ))}
        </g>
      )}
    />
  )
}

const APV_LEGEND = [
  { series: 'lib-c2' as const, text: 'V_U: all-equity value' },
  { series: 'lib-c4' as const, text: 'VTS: value of the tax shields still to come' },
  { series: 'lib-c3' as const, text: 'Dot and line: debt D_s outstanding during the year' },
]

function F94Fig() {
  const o = useMemo(() => apv(APV_DEFAULT), [])
  return (
    <Fig
      id="f9-4"
      number="9.5"
      title="As a scheduled loan is repaid, the tax-shield component shrinks and the WACC that reproduces APV rises towards the asset cost of capital."
      note="Each bar splits the levered value at the start of a year into the all-equity value and the value of the tax shields still to come. The loan is repaid by 30 a year, so the shield component falls faster than the project; the project becomes less levered and its WACC climbs towards k_A = 12%."
    >
      <ApvChart
        o={o}
        yMax={160}
        showText={false}
        label="Three stacked bars of levered value at the start of years 1, 2 and 3 (times 0, 1, 2). Time 0: all-equity value 142.299 plus tax shields 3.806 equals 146.105, debt 90, WACC 10.417 percent, cost of equity 18.145 percent. Time 1: 109.375 plus 1.951 equals 111.326, debt 60, WACC 10.636, cost of equity 16.524. Time 2: 62.5 plus 0.667 equals 63.167, debt 30, WACC 10.818, cost of equity 15.538. The asset cost of capital is 12 percent."
      />
      <KeyList items={APV_LEGEND} />
      <div className="mt-3 overflow-x-auto">
        <table className="w-full min-w-[17rem] border-collapse text-sm tabular-nums" aria-label="Value, debt and rates at each time">
          <thead>
            <tr className="border-b border-line-strong text-left">
              <th className="py-1 pr-3 font-medium">Time</th>
              <th className="py-1 pr-3 text-right font-medium">V_U</th>
              <th className="py-1 pr-3 text-right font-medium">VTS</th>
              <th className="py-1 pr-3 text-right font-medium">Total</th>
              <th className="py-1 pr-3 text-right font-medium">D</th>
              <th className="py-1 pr-3 text-right font-medium">WACC</th>
              <th className="py-1 text-right font-medium">k_E</th>
            </tr>
          </thead>
          <tbody>
            {o.rows.map((r) => (
              <tr key={r.s} className="border-b border-line">
                <th scope="row" className="py-1 pr-3 text-left font-medium">
                  {r.s}
                </th>
                <td className="py-1 pr-3 text-right">{num(r.vu, 3)}</td>
                <td className="py-1 pr-3 text-right">{num(r.vts, 3)}</td>
                <td className="py-1 pr-3 text-right">{num(r.v, 3)}</td>
                <td className="py-1 pr-3 text-right">{num(r.d, 0)}</td>
                <td className="py-1 pr-3 text-right">{pct3(r.wacc)}</td>
                <td className="py-1 text-right">{pct3(r.kE)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-sm text-ink-muted">k_A = 12% for reference.</p>
      <NoteBox>APV value 146.105 = year-by-year WACC value; constant 10.417% WACC gives 146.493.</NoteBox>
    </Fig>
  )
}

function I92Fig() {
  const [p, setP] = useState<ApvInput>(APV_DEFAULT)
  const set = (k: keyof ApvInput) => (v: number) => setP((s) => ({ ...s, [k]: v }))
  const o = useMemo(() => apv(p), [p])
  const yMax = Math.max(...o.rows.map((r) => Math.max(r.v, r.d)), 10) * 1.12
  const notes: ReactNode[] = []
  if (p.kD >= p.kA) notes.push('Cost of debt at or above the asset cost of capital: unusual inputs')
  if (p.t === 0 || p.d0 === 0) notes.push('No tax shield: WACC = k_A every year')
  const nd = 'not defined'
  const m = (v: number, ok = true) => (ok && Number.isFinite(v) ? num(v, 3) : nd)
  return (
    <Fig
      id="i9-2"
      number="9.6"
      kind="Interactive"
      title="APV versus WACC for a project whose loan is repaid in three equal instalments."
      note="The loan starts at D_0 and is repaid in equal instalments over three years, with tax shields discounted at the cost of debt. APV adds the shields to the all-equity value; the WACC method recomputes the cost of equity and the weights every year and gets the same answer, while a single WACC fixed at the start drifts away as leverage falls."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-sm tabular-nums" aria-label="Value schedule by time">
          <thead>
            <tr className="border-b border-line-strong text-left">
              {['Time', 'V_U', 'VTS', 'V', 'D', 'E', 'k_E', 'WACC'].map((h, i) => (
                <th key={h} className={`py-1 pr-3 font-medium ${i ? 'text-right' : ''}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {o.rows.map((r) => (
              <tr key={r.s} className="border-b border-line">
                <th scope="row" className="py-1 pr-3 text-left font-medium">
                  {r.s}
                </th>
                <td className="py-1 pr-3 text-right">{num(r.vu, 3)}</td>
                <td className="py-1 pr-3 text-right">{num(r.vts, 3)}</td>
                <td className="py-1 pr-3 text-right">{num(r.v, 3)}</td>
                <td className="py-1 pr-3 text-right">{num(r.d, 3)}</td>
                <td className="py-1 pr-3 text-right">{num(r.e, 3)}</td>
                {r.defined ? (
                  <>
                    <td className="py-1 pr-3 text-right">{pct3(r.kE)}</td>
                    <td className="py-1 text-right">{pct3(r.wacc)}</td>
                  </>
                ) : (
                  <td colSpan={2} className="py-1 text-left">
                    Debt exceeds project value: equity worthless, WACC undefined
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="APV" value={num(o.apvValue, 3)} sub={`NPV ${num(o.npv, 3)}`} emphasis />
          <Stat label="Year-by-year WACC" value={m(o.waccValue)} />
          <Stat label="Constant WACC" value={m(o.constantValue)} sub={o.allDefined ? <span style={{ color: 'var(--lib-c4)' }}>error {o.error > 0 ? '+' : ''}{num(o.error, 3)}</span> : undefined} />
        </StatGrid>
      </div>
      <div className="mt-4">
        <ApvChart
          o={o}
          yMax={yMax}
          showText={false}
          label={`Stacked bars at times 0, 1 and 2: all-equity value ${o.rows.map((r) => num(r.vu, 3)).join(', ')} and tax shields ${o.rows.map((r) => num(r.vts, 3)).join(', ')}. Debt ${o.rows.map((r) => num(r.d, 1)).join(', ')}.`}
        />
        <KeyList items={APV_LEGEND} />
      </div>
      <div className="mt-5 space-y-4">
        <ResetButton onClick={() => setP(APV_DEFAULT)} />
        <ControlGrid max={2}>
          <StrictSliderField name="Initial debt" label="Initial debt D_0" value={p.d0} min={0} max={120} step={5} format={(x) => num(x, 0)} onChange={set('d0')} />
          <StrictSliderField name="Asset cost of capital" label="Asset cost of capital k_A" value={p.kA} min={0.08} max={0.2} step={0.005} inputScale={100} unit="%" format={pct1} onChange={set('kA')} />
          <StrictSliderField name="Cost of debt" label="Cost of debt k_D" value={p.kD} min={0.03} max={0.12} step={0.005} inputScale={100} unit="%" format={pct1} onChange={set('kD')} />
          <StrictSliderField name="Tax rate" label="Tax rate t" value={p.t} min={0} max={0.4} step={0.01} inputScale={100} unit="%" format={pct1} onChange={set('t')} />
        </ControlGrid>
      </div>
      <Lines>
        {notes.map((n, i) => (
          <p key={i}>{n}</p>
        ))}
        {!o.allDefined ? <p>WACC-method and constant-WACC values are not defined; APV is still shown.</p> : null}
      </Lines>
    </Fig>
  )
}

export function Ch09Visual({ id }: { id: string }) {
  switch (id) {
    case 'f9-1':
      return <F91Fig />
    case 'f9-2':
      return <F92Fig />
    case 'i9-1':
      return <I91Fig />
    case 'f9-3':
      return <F93Fig />
    case 'f9-4':
      return <F94Fig />
    case 'i9-2':
      return <I92Fig />
    default:
      return null
  }
}
