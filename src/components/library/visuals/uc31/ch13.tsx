import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, PlaneText, Plane } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn } from '@/components/library/plot-kit'
import { Axes, Clipped, Fig, Key, Marks, NumFld, Panel, PanelGrid, Table, fix, linTicks, pow10Label, type AxisTick, type Pt } from './shared'
import { LogPlot, Shade } from './bode'
import { CouplingCircuit, FrontEndDiagram, GroundTopology, SharedWire } from './ch13-schematics'
import {
  BUDGET,
  CAP_A,
  CAP_B,
  F131,
  STAR_FRACTION,
  bandwidthLimit,
  bypassResult,
  capacitiveAsymptote,
  couplingApprox,
  couplingCeiling,
  couplingCorner,
  couplingCorner6,
  couplingFraction,
  groundResult,
  groundWave,
  hzText,
  inductiveAsymptote,
  mixerNoiseGain,
  noiseGain,
  pathGain,
  ratioText,
  selfResonance,
  toDb,
  zMag,
  zParallelMag,
  zText,
  type BypassState,
  type GroundState,
} from './math-ch13'

/** UC31 chapter 13 — practical design, layout and projects (f13-1 … f13-4, i13-1, i13-2). Maths in ./math-ch13. */

const L = Math.log10
const ohmsTicks = (lo: number, hi: number): AxisTick[] => {
  const out: AxisTick[] = []
  for (let n = lo; n <= hi; n++) out.push({ v: n, label: n >= 0 ? String(10 ** n) : String(Number((10 ** n).toFixed(-n))) })
  return out
}

/* ───────────────────────── f13-1 ───────────────────────── */

function F131Fig() {
  const ceil = couplingCeiling()
  const curves = useMemo(() => F131.rs.map((r) => sampleFn((x) => L(couplingFraction(10 ** x, r)), 4, 8, 240)), [])
  const guide = useMemo(() => sampleFn((x) => L(couplingApprox(10 ** x, F131.rs[0])), 4, 8, 60), [])
  const corners = F131.rs.map((r) => {
    const fc = couplingCorner(r)
    return { fc, at: [L(fc), L(couplingFraction(fc, r))] as Pt }
  })
  const roles = ['lib-c1', 'lib-c2', 'lib-c3'] as const
  const names = ['1 kΩ', '10 kΩ', '100 kΩ']
  const yt: AxisTick[] = [-5, -4, -3, -2, -1, 0].map((n) => ({ v: n, label: n === 0 ? '1' : pow10Label(n) }))
  return (
    <Fig
      id="f13-1"
      number="13.1"
      title="A stray picofarad couples a fraction of an aggressor into a victim node that rises with frequency and victim resistance, then levels at a capacitive-divider ceiling."
      note="Each curve is the fraction of the aggressor voltage that appears at the victim node. Moving to a lower resistance shifts the curve to the right, so a low-impedance node tolerates the same stray capacitance up to a higher frequency. At high frequency all the curves reach the same divider ratio, 0.1."
    >
      <PanelGrid cols={1}>
        <Panel title="Coupling model">
          <CouplingCircuit />
        </Panel>
        <Panel title="Coupled fraction against frequency">
          <LogPlot
            x={[4, 8]}
            y={[-5, 0]}
            yTicks={yt}
            yLabel="|v_v / v_a|"
            aspect={0.85}
            maxHeight={340}
            label={`Log-log plot of the coupled fraction v v over v a against frequency from 10 kilohertz to 100 megahertz, with C s 1 picofarad and C p 9 picofarads. Three curves rise at 20 decibels per decade and level off at the divider ceiling 0.1, drawn dashed. R 1 kilohm: 6.28 times 10 to the minus 5 at 10 kilohertz, 0.00627 at 1 megahertz, corner 15.9 megahertz. R 10 kilohms: 6.28 times 10 to the minus 4 at 10 kilohertz, 0.0532 at 1 megahertz, corner 1.59 megahertz. R 100 kilohms: 6.28 times 10 to the minus 3 at 10 kilohertz, 0.0988 at 1 megahertz, corner 159 kilohertz. A dotted line of slope plus one shows the approximation omega R C s for R 1 kilohm.`}
          >
            <Clipped>
              <Curve pts={guide} series="lib-ink" dotted width={1.6} />
              <HLine y={L(ceil)} series="lib-ink" dashed width={1.6} />
              {curves.map((c, k) => (
                <Curve key={k} pts={c} series={roles[k]} width={2.6} />
              ))}
            </Clipped>
            {corners.map((c, k) => (
              <Marks key={k} pts={[c.at]} series={roles[k]} r={5} titles={[`R = ${names[k]}: f_c = ${hzText(c.fc)}`]} />
            ))}
            <PlaneText at={[4, L(ceil)]} anchor="start" offset={[6, -7]}>C_s/(C_s + C_p) = 0.1</PlaneText>
            <PlaneText at={[7.7, L(couplingApprox(10 ** 7.7, F131.rs[0]))]} anchor="end" offset={[-8, -8]}>≈ ωRC_s</PlaneText>
          </LogPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          ...names.map((n, k) => ({ role: (['c1', 'c2', 'c3'] as const)[k], text: `R = ${n}: f_c = ${hzText(corners[k].fc)} (dot)` })),
          { role: 'ink', text: 'dashed: ceiling C_s/(C_s + C_p) = 0.1', dashed: true },
          { role: 'ink', text: 'dotted: slope +1, approx. ωRC_s (R = 1 kΩ)', dashed: true },
        ]}
      />
      <p className="mt-2 text-sm text-ink-muted">C_s = 1 pF, C_p = 9 pF. At 1 MHz the fractions are {fix(couplingFraction(1e6, 1e3), 5)}, {fix(couplingFraction(1e6, 1e4), 4)} and {fix(couplingFraction(1e6, 1e5), 4)}.</p>
    </Fig>
  )
}

/* ───────────────────────── i13-1 ───────────────────────── */

interface BypassUi {
  cA: number // µF
  esrA: number // Ω
  eslA: number // nH
  cB: number // nF
  esrB: number
  eslB: number
  bOn: boolean
  fMHz: number // cursor, MHz
}
const BYPASS_UI: BypassUi = { cA: 100, esrA: 0.1, eslA: 20, cB: 100, esrB: 0.05, eslB: 15, bOn: true, fMHz: 1 }

function toState(u: BypassUi): BypassState {
  return {
    a: { c: u.cA * 1e-6, esr: u.esrA, esl: u.eslA * 1e-9 },
    b: { c: u.cB * 1e-9, esr: u.esrB, esl: u.eslB * 1e-9 },
    bOn: u.bOn,
    fCursor: u.fMHz * 1e6,
  }
}

const Z_TICKS = ohmsTicks(-2, 2)

function I131() {
  const [u, setU] = useState<BypassUi>(BYPASS_UI)
  const set = <K extends keyof BypassUi>(k: K) => (v: BypassUi[K]) => setU((o) => ({ ...o, [k]: v }))
  const s = toState(u)
  const r = bypassResult(s)
  const ca = useMemo(() => sampleFn((x) => L(zMag(10 ** x, s.a)), 3, 9, 360), [u.cA, u.esrA, u.eslA]) // eslint-disable-line react-hooks/exhaustive-deps
  const cb = useMemo(() => (u.bOn ? sampleFn((x) => L(zMag(10 ** x, s.b)), 3, 9, 360) : []), [u.cB, u.esrB, u.eslB, u.bOn]) // eslint-disable-line react-hooks/exhaustive-deps
  const cp = useMemo(() => (u.bOn ? sampleFn((x) => L(zParallelMag(10 ** x, s.a, s.b)), 3, 9, 480) : []), [u.cA, u.esrA, u.eslA, u.cB, u.esrB, u.eslB, u.bOn]) // eslint-disable-line react-hooks/exhaustive-deps
  const dotA: Pt = [L(r.f0a), L(zMag(r.f0a, s.a))]
  const dotB: Pt = [L(r.f0b), L(zMag(r.f0b, s.b))]
  const peak = r.peak
  const lc = L(s.fCursor)
  const peakText =
    peak.kind === 'off' ? 'no parallel peak' : peak.kind === 'coincide' ? 'resonances nearly coincide; no distinct peak' : peak.kind === 'none' ? 'no distinct peak' : `${zText(peak.z)} at ${hzText(peak.f)}`
  const pk = peak.kind === 'peak' ? peak : null
  const zaT = zText(r.za)
  const zbT = zText(r.zb)
  const zT = zText(r.zTotal)
  return (
    <Fig
      id="i13-1"
      number="13.2"
      kind="Interactive"
      title="Two bypass capacitors in parallel: impedance against frequency, with self-resonances and the parallel peak between them."
      note="Each capacitor is modelled as ESR, ESL and C in series. Raising ESL moves the self-resonance down and the inductive rise up. The parallel curve shows the peak of impedance where the big capacitor's inductance resonates with the small capacitor."
    >
      <ControlGrid>
        <NumFld label="C_A" unit="µF" value={u.cA} min={1} max={1000} log logStep={0.00432} onChange={set('cA')} />
        <NumFld label="ESR_A" unit="Ω" value={u.esrA} min={0.01} max={1} log logStep={0.00432} onChange={set('esrA')} />
        <NumFld label="ESL_A" unit="nH" value={u.eslA} min={1} max={100} log logStep={0.00432} onChange={set('eslA')} />
        <NumFld label="C_B" unit="nF" value={u.cB} min={1} max={10000} log logStep={0.00432} onChange={set('cB')} />
        <NumFld label="ESR_B" unit="Ω" value={u.esrB} min={0.01} max={1} log logStep={0.00432} onChange={set('esrB')} />
        <NumFld label="ESL_B" unit="nH" value={u.eslB} min={1} max={50} log logStep={0.00432} onChange={set('eslB')} />
        <NumFld label="Cursor frequency" unit="MHz" value={u.fMHz} min={0.001} max={1000} log logStep={0.01} onChange={set('fMHz')} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-ink">
          <input type="checkbox" checked={u.bOn} onChange={(e) => set('bOn')(e.target.checked)} className="h-4 w-4 accent-[var(--color-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus" />
          <span>capacitor B in parallel</span>
        </label>
        <ResetButton onClick={() => setU(BYPASS_UI)} />
      </div>
      <div className="mt-3">
        <LogPlot
          x={[3, 9]}
          y={[-2, 2]}
          yTicks={Z_TICKS}
          yLabel="|Z| (Ω)"
          aspect={0.8}
          maxHeight={380}
          label={`Log-log plot of impedance magnitude in ohms against frequency from 1 kilohertz to 1 gigahertz. Capacitor A self-resonates at ${hzText(r.f0a, 4)}. ${u.bOn ? `Capacitor B self-resonates at ${hzText(r.f0b, 4)}. The parallel combination is drawn thick; ${peakText}.` : 'Capacitor B is switched off, so only capacitor A is drawn.'} At the cursor ${hzText(s.fCursor)}: |Z A| ${zaT}${u.bOn ? `, |Z B| ${zbT}, parallel ${zT}` : ''}.`}
        >
          {pk ? <Shade x={[L(pk.f) - 0.12, L(pk.f) + 0.12]} y={[-2, 2]} color="var(--lib-c3)" opacity={0.18} /> : null}
          <Clipped>
            <Curve pts={ca} series="lib-c1" width={2.2} />
            {u.bOn ? <Curve pts={cb} series="lib-c2" width={2.2} /> : null}
            {u.bOn ? <Curve pts={cp} series="lib-c3" width={3.6} /> : null}
            <VLine x={lc} series="lib-ink" dotted width={1.6} />
          </Clipped>
          <Marks pts={[dotA]} series="lib-c1" r={5} titles={[`f_0A = ${hzText(r.f0a, 4)}`]} />
          {u.bOn ? <Marks pts={[dotB]} series="lib-c2" r={5} titles={[`f_0B = ${hzText(r.f0b, 4)}`]} /> : null}
          {pk ? <PlaneText at={[L(pk.f), 2]} anchor="middle" offset={[0, 16]}>parallel resonance</PlaneText> : null}
        </LogPlot>
      </div>
      <Key
        items={[
          { role: 'c1', text: 'A alone (dot: self-resonance)' },
          ...(u.bOn ? [{ role: 'c2' as const, text: 'B alone (dot: self-resonance)' }, { role: 'c3' as const, text: 'A ∥ B (thick; shaded band: peak)' }] : []),
          { role: 'ink', text: 'dotted: cursor', dashed: true },
        ]}
      />
      <div className="mt-3">
        <Table
          head={[`At ${hzText(s.fCursor)}`, '|Z|']}
          rows={[['A alone', zaT], ...(u.bOn ? [['B alone', zbT], ['A ∥ B', zT]] : [])]}
          caption="Impedance magnitude of each curve at the cursor frequency"
        />
      </div>
      <StatGrid cols={3} className="mt-4">
        <Stat label="Self-resonance f_0A" value={hzText(r.f0a, 4)} />
        <Stat label="Self-resonance f_0B" value={u.bOn ? hzText(r.f0b, 4) : '—'} />
        <Stat label="Parallel peak |Z|max" value={peakText} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f13-2 ───────────────────────── */

function F132Fig() {
  const a = CAP_A
  const b = CAP_B
  const fa = selfResonance(a)
  const fb = selfResonance(b)
  const za = useMemo(() => sampleFn((x) => L(zMag(10 ** x, a)), 3, 9, 360), [a])
  const zb = useMemo(() => sampleFn((x) => L(zMag(10 ** x, b)), 3, 9, 360), [b])
  const asym = (fn: (f: number, p: typeof a) => number, p: typeof a) => sampleFn((x) => L(fn(10 ** x, p)), 3, 9, 40)
  const yt = ohmsTicks(-2, 3)
  return (
    <Fig
      id="f13-2"
      number="13.3"
      title="Impedance of a 100 µF electrolytic and a 100 nF ceramic: each is a capacitor, then a resistor at self-resonance, then an inductor."
      note="Each curve falls with frequency while the capacitance dominates, reaches its ESR at the self-resonant frequency, and then rises because of the series inductance. The smaller capacitor has the higher resonance and is the better part above a few megahertz."
    >
      <LogPlot
        x={[3, 9]}
        y={[-2, 3]}
        yTicks={yt}
        yLabel="|Z| (Ω)"
        aspect={0.85}
        maxHeight={400}
        label={`Log-log plot of impedance magnitude against frequency from 1 kilohertz to 1 gigahertz. Capacitor A, 100 microfarads, ESR 0.1 ohm, ESL 20 nanohenries: 1.595 ohms at 1 kilohertz, minimum 0.1 ohm at its self-resonance ${hzText(fa, 4)}, 12.57 ohms at 100 megahertz. Capacitor B, 100 nanofarads, ESR 0.05 ohm, ESL 15 nanohenries: minimum 0.05 ohm at ${hzText(fb, 4)}, 9.41 ohms at 100 megahertz. Dashed asymptotes fall at 20 decibels per decade on the capacitive side and rise at 20 decibels per decade on the inductive side.`}
      >
        <Clipped>
          <VLine x={L(fa)} series="lib-ink" dotted width={1.4} />
          <VLine x={L(fb)} series="lib-ink" dotted width={1.4} />
          <Curve pts={asym(capacitiveAsymptote, a)} series="lib-c1" dashed width={1.2} />
          <Curve pts={asym(inductiveAsymptote, a)} series="lib-c1" dashed width={1.2} />
          <Curve pts={asym(capacitiveAsymptote, b)} series="lib-c2" dashed width={1.2} />
          <Curve pts={asym(inductiveAsymptote, b)} series="lib-c2" dashed width={1.2} />
          <Curve pts={za} series="lib-c1" width={2.8} />
          <Curve pts={zb} series="lib-c2" width={2.8} />
        </Clipped>
        <Marks pts={[[L(fa), L(a.esr)]]} series="lib-c1" r={5.5} titles={[`A: f_0 = ${hzText(fa, 4)}, |Z| = 0.1 Ω`]} />
        <Marks pts={[[L(fb), L(b.esr)]]} series="lib-c2" r={5.5} titles={[`B: f_0 = ${hzText(fb, 4)}, |Z| = 0.05 Ω`]} />
        <PlaneText at={[4.2, 3]} anchor="start" offset={[0, 16]}>capacitive</PlaneText>
        <PlaneText at={[9, 3]} anchor="end" offset={[-4, 16]}>inductive</PlaneText>
      </LogPlot>
      <Key
        items={[
          { role: 'c1', text: `A: 100 µF, ESR 0.1 Ω, ESL 20 nH; f₀ = ${hzText(fa, 4)}, |Z| = 0.1 Ω (dot)` },
          { role: 'c2', text: `B: 100 nF, ESR 0.05 Ω, ESL 15 nH; f₀ = ${hzText(fb, 4)}, |Z| = 0.05 Ω (dot)` },
          { role: 'ink', text: 'dashed: 1/(2πfC) falling and 2πf·ESL rising; dotted: resonances', dashed: true },
        ]}
      />
      <p className="mt-2 text-sm text-ink-muted">
        |Z_A| = {fix(zMag(1e3, a), 3)} Ω at 1 kHz and {fix(zMag(1e8, a), 2)} Ω at 100 MHz; |Z_B| = {fix(zMag(1e8, b), 2)} Ω at 100 MHz.
      </p>
    </Fig>
  )
}

/* ───────────────────────── f13-3 ───────────────────────── */

function F133Fig() {
  return (
    <Fig
      id="f13-3"
      number="13.4"
      title="The same three circuits wired as a daisy chain and as a star: in the star the power stage's return current never flows through the microphone stage's ground connection."
      evidence={['SYNTHESIS']}
      note="The resistance of each segment is 0.1 Ω. In the daisy chain the microphone stage's ground is 0.3 V above the supply common point at the peak of the power current, thirty times its own signal; in the star it is not moved at all."
    >
      <PanelGrid>
        <Panel title="Daisy chain">
          <GroundTopology kind="daisy" />
        </Panel>
        <Panel title="Star">
          <GroundTopology kind="star" />
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i13-2 ───────────────────────── */

interface GroundUi {
  rMilli: number
  i: number
  vMilli: number
  sPct: number
}
const GROUND_UI: GroundUi = { rMilli: 100, i: 1, vMilli: 10, sPct: 100 }

function I132() {
  const [u, setU] = useState<GroundUi>(GROUND_UI)
  const set = <K extends keyof GroundUi>(k: K) => (v: GroundUi[K]) => setU((o) => ({ ...o, [k]: v }))
  const g: GroundState = { r: u.rMilli / 1e3, i: u.i, vsig: u.vMilli / 1e3, s: u.sPct / 100 }
  const r = groundResult(g)
  const eMv = r.e * 1e3
  const peak = u.vMilli + eMv
  const yMax = Math.max(1.2 * peak, 1e-6)
  const sum = useMemo(() => sampleFn((ms) => groundWave(g, ms * 1e-3).sum * 1e3, 0, 2, 400), [u]) // eslint-disable-line react-hooks/exhaustive-deps
  const sig = useMemo(() => sampleFn((ms) => groundWave(g, ms * 1e-3).sig * 1e3, 0, 2, 400), [u]) // eslint-disable-line react-hooks/exhaustive-deps
  const err = useMemo(() => sampleFn((ms) => groundWave(g, ms * 1e-3).err * 1e3, 0, 2, 400), [u]) // eslint-disable-line react-hooks/exhaustive-deps
  const xt: AxisTick[] = [0, 0.5, 1, 1.5, 2].map((v) => ({ v, label: String(v) }))
  const eText = `${fix(eMv, 1)} mV`
  const exceeds = r.ratio >= 1
  const verdict = r.e === 0 ? 'no shared resistance: error 0' : exceeds ? 'error exceeds signal' : 'error below signal'
  return (
    <Fig
      id="i13-2"
      number="13.5"
      kind="Interactive"
      title="Shared ground resistance turns a load current into an error voltage in series with the signal."
      note="The sine waves show the wanted signal, the error injected by the shared ground segment, and what the amplifier sees. Reducing R_shared helps in proportion, but reducing the shared fraction can reduce the error by factors of hundreds."
    >
      <ControlGrid>
        <NumFld label="R_shared" unit="mΩ" value={u.rMilli} min={0} max={200} step={1} onChange={set('rMilli')} />
        <NumFld label="I_load" unit="A" value={u.i} min={0} max={2} step={0.05} onChange={set('i')} />
        <NumFld label="v_sig (peak)" unit="mV" value={u.vMilli} min={1} max={100} step={1} onChange={set('vMilli')} />
        <NumFld label="Shared fraction s" unit="%" value={u.sPct} min={0} max={100} step={0.1} onChange={set('sPct')} />
      </ControlGrid>
      <ButtonRow label="Presets">
        <ActionButton onClick={() => set('sPct')(STAR_FRACTION * 100)} pressed={Math.abs(u.sPct - STAR_FRACTION * 100) < 1e-9}>
          star ground
        </ActionButton>
        <ResetButton onClick={() => setU(GROUND_UI)} />
      </ButtonRow>
      <PanelGrid>
        <Panel title="Shared ground wire">
          <SharedWire e={eText} />
        </Panel>
        <Panel title="Waveforms (mV)">
          <Plane
            bare
            clip={false}
            equal={false}
            x={[0, 2]}
            y={[-yMax, yMax]}
            aspect={0.8}
            maxHeight={300}
            label={`Voltage in millivolts against time from 0 to 2 milliseconds, two cycles of 1 kilohertz. The signal has peak ${fix(u.vMilli, 0)} millivolts, the error ${eText}, and their sum ${fix(peak, 1)} millivolts. The vertical range is plus and minus ${fix(yMax, 1)} millivolts.`}
          >
            <Axes x={[0, 2]} y={[-yMax, yMax]} xTicks={xt} yTicks={linTicks(-yMax, yMax, 5)} xLabel="t (ms)" yLabel="mV" />
            <Clipped>
              <HLine y={0} series="lib-ink" dashed={false} width={1} />
              <Curve pts={sum} series="lib-c2" width={3} />
              <Curve pts={sig} series="lib-c1" width={2} />
              <Curve pts={err} series="lib-c3" width={2} />
            </Clipped>
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'signal v_sig' }, { role: 'c3', text: 'error e' }, { role: 'c2', text: 'sum seen by the amplifier' }]} />
      <StatGrid cols={3} className="mt-4">
        <Stat label="Error e (peak)" value={eText} />
        <Stat label="Error ratio r = e / v_sig" value={r.e === 0 ? '0' : ratioText(r.ratio)} />
        {r.db !== null ? <Stat label="Error relative to signal" value={`${r.db >= 0 ? '+' : '−'}${fix(Math.abs(r.db), 1)} dB`} /> : null}
      </StatGrid>
      <p className={r.e === 0 || !exceeds ? 'mt-2 text-sm text-ink' : 'mt-2 text-sm text-accent'} role="status" aria-live="polite">
        {verdict}
      </p>
    </Fig>
  )
}

/* ───────────────────────── f13-4 ───────────────────────── */

function F134Fig() {
  const line = pathGain(BUDGET.lineRin, BUDGET.lineRf)
  const mic = pathGain(BUDGET.micRin, BUDGET.micRf)
  const ngMic = noiseGain(BUDGET.micRin, BUDGET.micRf)
  const ngMix = mixerNoiseGain()
  const target = 50e3
  const cell = (gbw: number, ng: number) => {
    const f = bandwidthLimit(gbw, ng)
    const ok = f >= target
    return (
      <span className={ok ? undefined : 'text-accent'}>
        {hzText(f)} {ok ? '✓ meets 50 kHz' : '✗ below 50 kHz'}
      </span>
    )
  }
  const sign = (v: number) => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}`
  return (
    <Fig
      id="f13-4"
      number="13.6"
      title="Block diagram of the Laboratory No. 6 front end with the gain budget of each path and the bandwidth limit of each stage."
      evidence={['SYNTHESIS']}
      note="At full settings the microphone path has 40 times the gain of a line path. Splitting it as -39 then -10 keeps each stage's noise gain near 40 or below, which an LF356-class op-amp handles and a 741 does not."
    >
      <FrontEndDiagram />
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink-muted">
        <li>
          Gain at full settings: CD {sign(line)} ({fix(toDb(line), 1)} dB), sound card {sign(line)} ({fix(toDb(line), 1)} dB), microphone {sign(mic)} ({fix(toDb(mic), 1)} dB).
        </li>
        <li>
          Noise gains: microphone stage {ngMic}, mixer {ngMix}.
        </li>
        <li>
          Low-frequency corners with a 1 kΩ source: line {fix(couplingCorner6(3.3e-6, BUDGET.lineRin, 1e3), 2)} Hz, microphone {fix(couplingCorner6(22e-6, BUDGET.micRin, 1e3), 2)} Hz.
        </li>
      </ul>
      <div className="mt-3">
        <Table
          head={['Op-amp GBW', `Microphone stage (noise gain ${ngMic})`, `Mixer (noise gain ${ngMix})`]}
          rows={[
            ['1 MHz', cell(1e6, ngMic), cell(1e6, ngMix)],
            ['5 MHz', cell(5e6, ngMic), cell(5e6, ngMix)],
          ]}
          caption="Bandwidth ceiling GBW divided by noise gain, against the 50 kilohertz target"
        />
      </div>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch13Visual({ id }: { id: string }) {
  switch (id) {
    case 'f13-1':
      return <F131Fig />
    case 'i13-1':
      return <I131 />
    case 'f13-2':
      return <F132Fig />
    case 'f13-3':
      return <F133Fig />
    case 'i13-2':
      return <I132 />
    case 'f13-4':
      return <F134Fig />
    default:
      return null
  }
}
