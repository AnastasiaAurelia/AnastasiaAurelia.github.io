import { useId, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, niceTicks } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { LegendItem, StrictSliderField, fmt } from '@/components/library/viz-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { BarChart, type Bar } from '@/components/library/raster-kit'
import { Pt, Seg } from '../uc03/shared'
import { Fig, Lines, Panel, PanelGrid, money } from './shared'
import { ClipBox, Trace, VRule, sample } from './chart'
import { HBracket, HatchDef, NoteBox, VArrow } from './draw'
import {
  F71,
  F72,
  PAR_DEFAULT,
  annuity,
  bondExpansion,
  bondPrice,
  bootstrap,
  f71Replication,
  logLinearZ,
  pv01,
  swapValue,
  type Curve,
} from './math-ch07'

const minus = (s: string) => s.replace('-', '−')
const pct = (v: number, d = 4) => `${fmt(v, d)}%`

/* ───────────── f7-1 ───────────── */

function F71Fig() {
  const r = useMemo(() => f71Replication(), [])
  return (
    <Fig
      id="f7-1"
      number="7.1"
      title="A forward rate is replicated by two zero-coupon bonds, so it is fixed by two discount factors."
      note={<>Arrows show cash flows for a notional of 1; their labels give the present value. The forward rate is not an extra unknown: it is the number that makes the two future flows worth the same today.</>}
    >
      <ChartPlot
        x={[0, 1]}
        y={[-1.35, 1.75]}
        xTicks={[0, 0.5, 1]}
        yTicks={[]}
        xFormat={(v) => v.toFixed(1)}
        xLabel="time t (years)"
        label={`Timeline from 0 to 1 year: at t = 0 a downward arrow of length ${fmt(F71.z1, 4)} (buy the zero maturing at 0.5), at t = 0.5 a downward arrow of 1 (lend 1, present value ${minus(fmt(F71.z1, 4))}), at t = 1.0 an upward arrow of ${fmt(r.receive, 4)} (receive 1 + fΔ, present value +${fmt(r.pvReceive, 4)}); a bracket over [0.5, 1.0] marks the forward period Δ = 0.5 with rate f = ${fmt(r.f * 100, 4)} percent`}
        height={(w) => Math.min(380, Math.max(300, w * 0.6))}
      >
        {(c) => (
          <g>
            <line x1={c.box.l} x2={c.box.r} y1={c.sy(0)} y2={c.sy(0)} className="stroke-ink-muted" strokeWidth={1.5} />
            {[0, 0.5, 1].map((t) => (
              <line key={t} x1={c.sx(t)} x2={c.sx(t)} y1={c.sy(0) - 4} y2={c.sy(0) + 4} className="stroke-ink-muted" strokeWidth={1.5} />
            ))}
            <VArrow c={c} x={0} y0={0} y1={-F71.z1} series="lib-c1" width={3} />
            <VArrow c={c} x={0.5} y0={0} y1={-1} series="lib-c1" width={3} />
            <VArrow c={c} x={1} y0={0} y1={r.receive} series="lib-c2" width={3} />
            <HaloText x={c.sx(0) + 8} y={c.sy(-0.45)} size={11} series="lib-c1" bold>pay Z(0.5)</HaloText>
            <HaloText x={c.sx(0) + 8} y={c.sy(-0.45) + 13} size={11} series="lib-c1" bold>= {fmt(F71.z1, 4)}</HaloText>
            <HaloText x={c.sx(0.5) + 8} y={c.sy(-0.7)} size={11} series="lib-c1" bold>lend 1: −1</HaloText>
            <HaloText x={c.sx(0.5) + 8} y={c.sy(-0.7) + 13} size={11} series="lib-c1" bold>PV {minus(fmt(F71.z1, 4))}</HaloText>
            <HaloText x={c.sx(1) - 8} y={c.sy(0.75)} anchor="end" size={11} series="lib-c2" bold>receive {fmt(r.receive, 4)}</HaloText>
            <HaloText x={c.sx(1) - 8} y={c.sy(0.75) + 13} anchor="end" size={11} series="lib-c2" bold>PV +{fmt(r.pvReceive, 4)}</HaloText>
            <HBracket x1={c.sx(0.5)} x2={c.sx(1)} y={c.sy(1.4)} dir={1} series="lib-c3" width={2} />
            <HaloText x={(c.sx(0.5) + c.sx(1)) / 2} y={c.sy(1.4) - 20} anchor="middle" size={11} series="lib-c3" bold>forward period Δ = 0.5</HaloText>
            <HaloText x={(c.sx(0.5) + c.sx(1)) / 2} y={c.sy(1.4) - 7} anchor="middle" size={11} series="lib-c3" bold>f = {pct(r.f * 100)}</HaloText>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">t = 0: buy the zero maturing at 0.5 and pay Z(0.5) = {fmt(F71.z1, 4)}; at t₁ = 0.5 lend 1 (funded by the bond's maturity): −1, PV {minus(fmt(F71.z1, 4))}</LegendItem>
        <LegendItem series="lib-c2">t₂ = 1.0: receive 1 + fΔ = {fmt(r.receive, 4)}, PV +{fmt(r.pvReceive, 4)} (discounted with Z(1.0) = {fmt(F71.z2, 4)})</LegendItem>
        <li>PV = present value at time 0.</li>
      </ul>
      <div className="mt-3 rounded-sm border border-line px-3 py-2 text-sm text-ink" role="note">
        <InlineMath latex="-Z(t_1) + (1+f\Delta)\,Z(t_2) = 0" />
        <br />
        <InlineMath latex={`${minus(fmt(F71.z1, 4))} + 1.0230125 \\times ${fmt(F71.z2, 4)} = 0`} /> <span className="text-ink-muted">(to 4 decimals: {fmt(r.sum, 4)})</span>
      </div>
    </Fig>
  )
}

/* ───────────── f7-2 ───────────── */

function F72Fig() {
  const hatch = `uc11f72${useId().replace(/:/g, '')}`
  const curve = useMemo(() => bootstrap(PAR_DEFAULT), [])
  const a3 = annuity(curve.z, 3)
  const fixedPv = (F72.c / 100) * a3
  const floatPv = 1 - curve.z[2]
  const ts = [1, 2, 3]
  return (
    <Fig
      id="f7-2"
      number="7.2"
      title="A 3-year annual swap: known fixed payments above the line, floating payments set by the curve below."
      note={<>The fixed row is known on trade date; the floating row is projected from the curve. Heights are rates in percent for a notional of 100; both legs are discounted with the same Z(t<sub>j</sub>).</>}
    >
      <ChartPlot
        x={[0, 3]}
        y={[-6.2, 6.2]}
        xTicks={[0, 1, 2, 3]}
        yTicks={[]}
        xLabel="time t (years)"
        padBottom={20}
        label="Timeline from 0 to 3 years with annual payments. Above the line, three equal upward arrows of 3.5 percent are the fixed leg. Below the line, three hatched downward arrows of 4.0000, 4.4088 and 4.5136 percent are the floating leg set by the curve. Discount factors Z(1) = 0.9615, Z(2) = 0.9209, Z(3) = 0.8812 are printed under the axis."
        height={(w) => Math.min(420, Math.max(340, w * 0.68))}
      >
        {(c) => (
          <g>
            <HatchDef id={hatch} series="lib-c2" />
            <line x1={c.box.l} x2={c.box.r} y1={c.sy(0)} y2={c.sy(0)} className="stroke-ink-muted" strokeWidth={1.5} />
            {[0, 1, 2, 3].map((t) => (
              <line key={t} x1={c.sx(t)} x2={c.sx(t)} y1={c.sy(0) - 4} y2={c.sy(0) + 4} className="stroke-ink-muted" strokeWidth={1.5} />
            ))}
            {ts.map((t, i) => (
              <g key={t}>
                <VArrow c={c} x={t} y0={0} y1={F72.c} series="lib-c1" bar={14} />
                <VArrow c={c} x={t} y0={0} y1={-F72.f[i]} series="lib-c2" bar={14} fill={`url(#${hatch})`} />
                <HaloText x={c.sx(t) - (t === 3 ? 12 : 0)} y={c.sy(F72.c) - 7} anchor={t === 3 ? 'end' : 'middle'} size={11} series="lib-c1" bold>CΔ = 3.5%</HaloText>
                <HaloText x={c.sx(t) - (t === 3 ? 12 : 0)} y={c.sy(-F72.f[i]) + 17} anchor={t === 3 ? 'end' : 'middle'} size={11} series="lib-c2" bold>{`f${['₁', '₂', '₃'][i]}Δ = ${fmt(F72.f[i], 2)}%`}</HaloText>
                <HaloText x={(c.sx(t - 1) + c.sx(t)) / 2} y={c.sy(0) - 8} anchor="middle" size={11} series="muted">period {t}</HaloText>
                <line x1={c.sx(t - 1) + 4} x2={c.sx(t) - 4} y1={c.sy(0) + 8} y2={c.sy(0) + 8} className="stroke-ink-muted" strokeWidth={1} />
                <text x={c.sx(t)} y={c.box.b + 32} textAnchor={t === 3 ? 'end' : 'middle'} className="fill-ink text-[11px]">{`Z(${t}) = ${fmt(F72.z[i], 4)}`}</text>
              </g>
            ))}
            <text x={c.sx(0)} y={c.box.b + 32} className="fill-ink text-[11px]">Z(0) = 1</text>
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Fixed leg: known amounts CΔ = 3.5% at t = 1, 2, 3</LegendItem>
        <LegendItem series="lib-c2">Floating leg (hatched: set in the future): fⱼΔⱼ with f₁ = 4.0000%, f₂ = 4.4088%, f₃ = 4.5136% from the curve</LegendItem>
      </ul>
      <div className="mt-4" role="img" aria-label={`Present values per unit notional: fixed leg ${fmt(fixedPv, 6)}, floating leg ${fmt(floatPv, 6)}, payer value ${fmt(floatPv - fixedPv, 6)}`}>
        <p className="label-mono mb-2 text-ink-muted">Present values per unit notional</p>
        {[
          { name: 'Fixed leg', v: fixedPv, colour: 'var(--lib-c1)', sub: `0.035 × ${fmt(a3, 6)}` },
          { name: 'Floating leg', v: floatPv, colour: 'var(--lib-c2)', sub: `Z(0) − Z(3) = 1 − ${fmt(curve.z[2], 6)}` },
          { name: 'Payer value', v: floatPv - fixedPv, colour: 'var(--lib-c3)', sub: 'floating − fixed' },
        ].map((b) => (
          <div key={b.name} className="mb-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-ink-muted">
            <span className="w-24 shrink-0">{b.name}</span>
            <span className="h-3 rounded-[2px]" style={{ width: `${Math.max(1, (b.v / floatPv) * 45)}%`, background: b.colour }} />
            <span className="text-ink">{fmt(b.v, 6)}</span>
            <span>({b.sub})</span>
          </div>
        ))}
      </div>
      <NoteBox>
        Floating leg = Z(0) − Z(3) (telescoping). Payer value 0.022109 per unit, that is {money((floatPv - fixedPv) * 1e8, 0)} dollars on 100 million.
      </NoteBox>
    </Fig>
  )
}

/* ───────────── rate panel (f7-3 right panel, i7-1 plot) ───────────── */

function RatePanel({ curve, par, yDomain, label }: { curve: Curve; par?: readonly number[]; yDomain?: [number, number]; label: string }) {
  const all = [...curve.zero, ...curve.fwd, ...(par ?? [])]
  const dom: [number, number] = yDomain ?? [Math.floor((Math.min(...all) - 0.15) * 10) / 10, Math.ceil((Math.max(...all) + 0.15) * 10) / 10]
  const ticks = yDomain ? [3.8, 4.0, 4.2, 4.4, 4.6, 4.8] : niceTicks(dom[0], dom[1], 4)
  return (
    <ChartPlot x={[0, 5]} y={dom} xTicks={[0, 1, 2, 3, 4, 5]} yTicks={ticks} yFormat={(v) => fmt(v, 1)} xLabel="maturity (years)" yLabel="rate (%)" label={label} height={(w) => Math.min(340, Math.max(260, w * 0.62))}>
      {(c) => (
        <g>
          <ClipBox c={c}>
            {curve.fwd.map((f, j) => (
              <Seg key={`f${j}`} c={c} a={[j, f]} b={[j + 1, f]} series="lib-c2" width={3.5} />
            ))}
            <Trace pts={curve.zero.map((z, k) => [k + 1, z])} c={c} series="lib-c1" width={2.25} />
          </ClipBox>
          {curve.zero.map((z, k) => (
            <Pt key={`z${k}`} c={c} x={k + 1} y={z} series="lib-c1" />
          ))}
          {(par ?? []).map((s, k) => (
            <Pt key={`p${k}`} c={c} x={k + 1} y={s} series="lib-c3" r={4} open />
          ))}
        </g>
      )}
    </ChartPlot>
  )
}

/* ───────────── f7-3 ───────────── */

function F73Fig() {
  const curve = useMemo(() => bootstrap(PAR_DEFAULT), [])
  const zPts = useMemo(() => sample((t) => logLinearZ(curve.z, t), 0, 5, 200), [curve])
  return (
    <Fig
      id="f7-3"
      number="7.3"
      title="The 5-year curve built from par swap rates: discount factors, zero rates and forward rates."
      note="Dots are market-implied values at the five knots; lines between are interpolation. The staircase is what constant-forward interpolation implies: the forward rate jumps at each knot."
    >
      <PanelGrid>
        <Panel title="Discount factors Z(t)">
          <ChartPlot x={[0, 5]} y={[0.78, 1]} xTicks={[0, 1, 2, 3, 4, 5]} yTicks={[0.8, 0.85, 0.9, 0.95, 1]} yFormat={(v) => fmt(v, 2)} xLabel="maturity (years)" yLabel="discount factor" label={`Log-linear (constant-forward) interpolation of the discount factor from 1 at t = 0 down to ${fmt(curve.z[4], 6)} at 5 years, with the five knot values as dots`} height={(w) => Math.min(340, Math.max(260, w * 0.62))}>
            {(c) => (
              <g>
                <Trace pts={zPts} c={c} series="lib-c4" width={2.25} />
                {curve.z.map((z, k) => (
                  <Pt key={k} c={c} x={k + 1} y={z} series="lib-c4" />
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Zero, par and forward rates">
          <RatePanel curve={curve} par={PAR_DEFAULT} yDomain={[3.8, 4.8]} label="Zero rates (dots joined by lines) rising from 4.0000 to 4.4118 percent, par swap rates (open dots) 4.00 to 4.40 percent, and annual forward rates as a staircase of horizontal segments 4.0000, 4.4088, 4.5136, 4.5139, 4.6238 percent over years 1 to 5" />
        </Panel>
      </PanelGrid>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">zero rate (annual compounding): 4.0000, 4.2042, 4.3072, 4.3589, 4.4118 %</LegendItem>
        <LegendItem series="lib-c3">par rate (open dots): 4.00, 4.20, 4.30, 4.35, 4.40 %</LegendItem>
        <LegendItem series="lib-c2">forward (constant per year): 4.0000, 4.4088, 4.5136, 4.5139, 4.6238 %</LegendItem>
        <LegendItem series="lib-c4">discount factor: 0.961538, 0.920936, 0.881164, 0.843107, 0.805846</LegendItem>
      </ul>
    </Fig>
  )
}

/* ───────────── i7-1 ───────────── */

const I71 = { par: [...PAR_DEFAULT], n: 3, fixed: 3.5, notional: 100, bump: 1 }
const range = (a: number, b: number) => `Allowed range: ${a} to ${b}`

function I71Fig() {
  const [par, setPar] = useState<number[]>(I71.par)
  const [lastGood, setLastGood] = useState<number[]>(I71.par)
  const [n, setN] = useState(I71.n)
  const [fixed, setFixed] = useState(I71.fixed)
  const [notional, setNotional] = useState(I71.notional)
  const [bump, setBump] = useState(I71.bump)
  const curve = useMemo(() => bootstrap(par), [par])
  const parShown = curve.ok ? par : lastGood
  const swap = useMemo(() => swapValue(parShown, n, fixed, notional), [parShown, n, fixed, notional])
  const sens = useMemo(() => pv01({ par: parShown, n, fixed, notional }, bump), [parShown, n, fixed, notional, bump])
  const setS = (k: number, v: number) => {
    const next = par.map((s, i) => (i === k ? v : s))
    setPar(next)
    if (bootstrap(next).ok) setLastGood(next)
  }
  const reset = () => {
    setPar([...I71.par])
    setLastGood([...I71.par])
    setN(I71.n)
    setFixed(I71.fixed)
    setNotional(I71.notional)
    setBump(I71.bump)
  }
  const grey = curve.ok ? '' : 'opacity-50'
  const ladder = sens.ladder.map((v) => v ?? 0)
  const lo = Math.min(0, ...ladder)
  const hi = Math.max(0, ...ladder)
  const span = Math.max(hi - lo, 1e-9)
  const ticks = niceTicks(lo, hi, 3)
  const dom: [number, number] = [Math.min(lo, ticks[0] ?? lo) - span * 0.05, Math.max(hi, ticks[ticks.length - 1] ?? hi) + span * 0.05]
  const bars: Bar[] = ladder.map((v, k) => ({ value: v, series: 'lib-c4', title: `${k + 1}y: ${money(v, 2)}` }))
  return (
    <Fig
      id="i7-1"
      number="7.4"
      kind="Interactive"
      title="Build a curve from par swap rates and value a swap on it."
      note="Sliders set the five par rates; the discount factors, zero rates and forwards follow from bootstrapping. The swap values and PV01 use the same curve. Move S₃ and see that Z₁ and Z₂ do not change."
    >
      <ControlGrid max={2}>
        {par.map((s, k) => (
          <StrictSliderField key={k} name={`Par rate S${k + 1}`} message={range(0, 10)} label={`Par rate S${k + 1} (${k + 1}-year)`} value={s} min={0} max={10} step={0.01} unit="%" format={(v) => fmt(v, 2)} onChange={(v) => setS(k, v)} />
        ))}
      </ControlGrid>

      {curve.ok ? (
        <>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[19rem] border-collapse text-sm tabular-nums">
              <caption className="sr-only">Bootstrapped discount factors, zero rates and forward rates</caption>
              <thead>
                <tr className="border-b border-line text-left text-ink-muted">
                  <th className="py-1 pr-3 font-normal">Maturity</th>
                  <th className="py-1 pr-3 font-normal">Z</th>
                  <th className="py-1 pr-3 font-normal" style={{ color: 'var(--lib-c1)' }}>Zero rate</th>
                  <th className="py-1 font-normal" style={{ color: 'var(--lib-c2)' }}>Forward</th>
                </tr>
              </thead>
              <tbody>
                {curve.z.map((z, k) => (
                  <tr key={k} className="border-b border-line/60">
                    <td className="py-1 pr-3">{k + 1}y</td>
                    <td className="py-1 pr-3">{fmt(z, 6)}</td>
                    <td className="py-1 pr-3">{pct(curve.zero[k])}</td>
                    <td className="py-1">{pct(curve.fwd[k])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {curve.negativeForward ? (
            <p role="status" className="mt-3 rounded-sm border border-accent/60 bg-accent-soft px-3 py-2 text-sm text-ink">
              Negative forward rate: curve implies money grows slower than zero interest
            </p>
          ) : null}
          <div className="mt-4">
            <RatePanel curve={curve} label={`Zero rates (dots joined by lines) and annual forward rates (staircase) of the bootstrapped curve: zero ${curve.zero.map((v) => fmt(v, 4)).join(', ')} percent; forwards ${curve.fwd.map((v) => fmt(v, 4)).join(', ')} percent`} />
            <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
              <LegendItem series="lib-c1">zero rate</LegendItem>
              <LegendItem series="lib-c2">forward (constant per year)</LegendItem>
            </ul>
          </div>
        </>
      ) : (
        <p role="alert" className="mt-5 rounded-sm border border-accent/60 bg-accent-soft px-3 py-3 text-sm font-semibold text-ink">
          Curve not valid: discount factor is not positive (knot {curve.badAt}). The last valid readouts below are greyed.
        </p>
      )}

      <p className="label-mono mb-1 mt-6 text-ink-muted">Payer swap on this curve{curve.ok ? '' : ' (last valid curve)'}</p>
      <ControlGrid max={2}>
        <StrictSliderField name="Swap maturity" message={range(1, 5)} label="Swap maturity n" value={n} min={1} max={5} step={1} unit="years" format={(v) => String(v)} onChange={setN} />
        <StrictSliderField name="Fixed rate" message={range(0, 10)} label="Fixed rate C" value={fixed} min={0} max={10} step={0.01} unit="%" format={(v) => fmt(v, 2)} onChange={setFixed} />
        <StrictSliderField name="Notional" message={range(1, 1000)} label="Notional N" value={notional} min={1} max={1000} step={1} unit="million $" format={(v) => String(v)} onChange={setNotional} />
        <StrictSliderField name="Bump size" message={range(0.1, 50)} label="Bump size b" value={bump} min={0.1} max={50} step={0.1} unit="bp" format={(v) => fmt(v, 1)} onChange={setBump} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className={`mt-4 ${grey}`}>
        <StatGrid cols={3}>
          <Stat label={`Annuity A${n}`} value={swap.ok ? fmt(swap.annuity, 6) : '—'} />
          <Stat label="Swap par rate" value={swap.ok ? pct(swap.parRate) : '—'} sub="(1 − Zₙ)/Aₙ" />
          <Stat label="Fixed leg" value={swap.ok ? `$${money(swap.fixedLeg, 0)}` : '—'} sub="N·C·Aₙ" />
          <Stat label="Floating leg" value={swap.ok ? `$${money(swap.floatLeg, 0)}` : '—'} sub="N(1 − Zₙ)" />
          <Stat label="Payer value" value={swap.ok ? `$${money(swap.payer, 0)}` : '—'} sub="floating − fixed" emphasis />
          <Stat label="PV01 (parallel)" value={sens.parallel === null ? '—' : `$${money(sens.parallel, 2)}`} sub="dollars per bp, central difference" emphasis />
        </StatGrid>
      </div>
      <Lines>
        {swap.ok && sens.parallel === null ? <p role="status">PV01 is not available: a bumped curve is not valid.</p> : null}
      </Lines>
      <div className={`mt-4 ${grey}`}>
        <p className="label-mono mb-1 text-ink-muted">Delta ladder (dollars per bp, bumping one par rate at a time)</p>
        <BarChart bars={bars} yDomain={dom} yTicks={ticks} xLabels={['1y', '2y', '3y', '4y', '5y']} height={190} label={`Delta ladder, dollars per basis point for the 1 to 5 year par rates: ${sens.ladder.map((v) => (v === null ? 'n/a' : money(v, 2))).join(', ')}`} />
        <p className="mt-1 text-sm text-ink-muted">{sens.ladder.map((v, k) => `${k + 1}y ${v === null ? '—' : money(v, 2)}`).join(' · ')}</p>
      </div>
    </Fig>
  )
}

/* ───────────── i7-2 ───────────── */

const I72 = { y: 4.4, y0: 4.4, c: 4 }

function I72Fig() {
  const [y, setY] = useState(I72.y)
  const [y0, setY0] = useState(I72.y0)
  const [c, setC] = useState(I72.c)
  const e = useMemo(() => bondExpansion(c, y0, y), [c, y0, y])
  const ref = useMemo(() => bondExpansion(c, y0, y0), [c, y0])
  const exactPts = useMemo(() => sample((v) => bondPrice(c, v), 0, 10, 200), [c])
  const linPts = useMemo(() => sample((v) => ref.p0 + ref.d1 * ((v - y0) / 100), 0, 10, 2), [ref, y0])
  const quadPts = useMemo(() => sample((v) => ref.p0 + ref.d1 * ((v - y0) / 100) + 0.5 * ref.d2 * ((v - y0) / 100) ** 2, 0, 10, 100), [ref, y0])
  const reset = () => {
    setY(I72.y)
    setY0(I72.y0)
    setC(I72.c)
  }
  return (
    <Fig
      id="i7-2"
      number="7.5"
      kind="Interactive"
      title="Price, duration and convexity of a 5-year bond as the yield changes."
      note="The curve is the exact price; the line is the duration estimate at the reference yield; the dashed curve adds convexity. The gap between curve and line is always above zero and grows like the square of the move."
    >
      <ChartPlot
        x={[0, 10]}
        y={[60, 140]}
        xTicks={[0, 2, 4, 6, 8, 10]}
        yTicks={[60, 80, 100, 120, 140]}
        xLabel="yield y (%)"
        yLabel="price per 100 par"
        label={`Price of a 5-year annual ${fmt(c, 2)} percent bond against yield from 0 to 10 percent (curve), its tangent line at the reference yield ${fmt(y0, 2)} percent and the quadratic duration-plus-convexity estimate (dashed). At yield ${fmt(y, 2)} percent the exact price is ${fmt(e.exact, 4)}, the linear estimate ${fmt(e.linear, 4)} and the quadratic estimate ${fmt(e.quadratic, 4)}.`}
        height={(w) => Math.min(400, Math.max(280, w * 0.62))}
      >
        {(p) => (
          <g>
            <ClipBox c={p}>
              <Trace pts={linPts} c={p} series="lib-c2" width={2} />
              <Trace pts={quadPts} c={p} series="lib-c3" width={2.25} dashed />
              <Trace pts={exactPts} c={p} series="lib-c1" width={2.75} />
              <VRule c={p} x={y} y0={e.exact} y1={e.linear} series="lib-c2" dashed={false} dotted width={2} />
              <VRule c={p} x={y} y0={e.exact} y1={e.quadratic} series="lib-c3" dashed={false} dotted width={2} />
            </ClipBox>
            <Pt c={p} x={y0} y={ref.p0} series="lib-ink" r={4.5} open />
            <Pt c={p} x={y} y={Math.min(140, Math.max(60, e.exact))} series="lib-c1" r={6} />
          </g>
        )}
      </ChartPlot>
      <ul className="mt-3 space-y-1 text-sm leading-snug text-ink-muted">
        <LegendItem series="lib-c1">Exact price P(y); the large dot is the chosen yield</LegendItem>
        <LegendItem series="lib-c2">Linear (duration) estimate L(y), tangent at the reference yield</LegendItem>
        <LegendItem series="lib-c3">Quadratic (duration + convexity) estimate Q(y), dashed</LegendItem>
        <li>Open dot: reference point (y₀, P(y₀)). Dotted verticals join the exact price to L and Q.</li>
      </ul>
      <div className="mt-5">
        <ControlGrid max={3}>
          <StrictSliderField name="Yield" message={range(0, 10)} label="Yield y" value={y} min={0} max={10} step={0.05} unit="%" format={(v) => fmt(v, 2)} onChange={setY} />
          <StrictSliderField name="Reference yield" message={range(1, 8)} label="Reference yield y₀" value={y0} min={1} max={8} step={0.05} unit="%" format={(v) => fmt(v, 2)} onChange={setY0} />
          <StrictSliderField name="Coupon rate" message={range(0, 10)} label="Coupon rate c" value={c} min={0} max={10} step={0.25} unit="%" format={(v) => fmt(v, 2)} onChange={setC} />
        </ControlGrid>
        <div className="mt-4">
          <ResetButton onClick={reset} />
        </div>
      </div>
      <Lines>
        {y === 0 ? <p role="status">Yield zero: no discounting — the price {fmt(e.exact, 4)} is the sum of the cash flows.</p> : null}
        {c === 0 ? <p>Coupon zero: the bond is a zero-coupon bond; the same formulas apply.</p> : null}
      </Lines>
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="Exact price P(y)" value={fmt(e.exact, 4)} emphasis />
          <Stat label="Linear estimate L(y)" value={fmt(e.linear, 4)} sub={`error ${minus(fmt(e.linearError, 4))}`} />
          <Stat label="Quadratic estimate Q(y)" value={fmt(e.quadratic, 4)} sub={`error ${minus(fmt(e.quadraticError, 4))}`} />
          <Stat label="Modified duration" value={fmt(e.modDur, 4)} sub="−P′/P at y₀" />
          <Stat label="Macaulay duration" value={`${fmt(e.macDur, 4)} years`} sub="D_mod (1 + y₀)" />
          <Stat label="DV01" value={fmt(e.dv01, 5)} sub="per 100 par, −P′ × 10⁻⁴" />
          <Stat label="Convexity P″/P" value={fmt(e.convexity, 2)} sub={`P(y₀) = ${fmt(ref.p0, 4)}`} />
        </StatGrid>
      </div>
      <p className="mt-2 text-xs text-ink-muted">Errors are exact minus estimate; the linear error is never negative for a plain bond.</p>
    </Fig>
  )
}

export function Ch07Visual({ id }: { id: string }) {
  switch (id) {
    case 'f7-1':
      return <F71Fig />
    case 'f7-2':
      return <F72Fig />
    case 'f7-3':
      return <F73Fig />
    case 'i7-1':
      return <I71Fig />
    case 'i7-2':
      return <I72Fig />
    default:
      return null
  }
}
