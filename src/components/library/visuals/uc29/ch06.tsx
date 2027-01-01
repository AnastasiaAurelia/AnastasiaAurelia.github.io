import { useEffect, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { InlineMath } from '@/components/portable-text/math'
import { Plane, PlaneText, Poly, PolyLine, Ring, Segment, StrictSliderField, fmt, fmtTrim } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn } from '@/components/library/plot-kit'
import { Dt, Fig, Frame, Gnd, Key, PDot, Panel, PanelGrid, Reading, Res, T, Table, WARN, Wire, VSrc } from './shared'
import { Dia, Sig, Term } from './schem'
import {
  bias,
  exactPert,
  f62In,
  f62Out,
  gainCs,
  gainDegen,
  gainFollower,
  gainMag,
  linAmp,
  linePert,
  rOutFollower,
  satSwing,
  sweep,
  sweepPoint,
  transfer,
  uMax,
  wave,
  type CsParams,
  type Wave,
} from './math-ch06'

const tr = (p: CsParams) => (v: number) => transfer(p, v) ?? Number.NaN

/* ───────────────────────── f6-1 : transfer curve, band and tangent ───────────────────────── */

const sq = (v: number) => 10 - 2 * (v - 1) ** 2

function F61() {
  return (
    <Fig
      id="f6-1"
      number="6.1"
      title="The common-source amplifier's transfer curve, its saturation band, and the tangent at an operating point."
      note="Input on the horizontal axis, output on the vertical. The blue parabola is valid only in the shaded band; left of it the MOSFET is off, right of the dashed red line it is in triode. Near the green operating point the curve is almost straight, with slope −4."
    >
      <Plane x={[0, 4]} y={[0, 11]} equal={false} aspect={0.95} maxHeight={500} tickStep={[1, 2]} axisLabels={['v_I (V)', 'v_O (V)']} label="Transfer curve of the running amplifier, V_S = 10 V, R_L = 4 kΩ, K = 1 mA/V², V_T = 1 V. The output is 10 V up to v_I = 1 V, then falls along 10 − 2 (v_I − 1)² to 2 V at v_I = 3 V (the saturation band, shaded). Beyond 3 V the parabola's dashed continuation is invalid (triode), and the dashed boundary line v_O = v_I − 1 runs below it. The operating point (2 V, 8 V) has a tangent of slope −4.">
        <Poly pts={[[1, 0], [3, 0], [3, 11], [1, 11]]} series="lib-ink" opacity={0.06} width={0.5} />
        <PolyLine pts={[[0, 10], [1, 10]]} series="lib-c1" width={2.5} />
        <Curve pts={sampleFn(sq, 1, 3, 120)} series="lib-c1" width={2.5} />
        <Curve pts={sampleFn(sq, 3, 4, 40)} series="lib-c4" dashed width={2} />
        <PolyLine pts={[[1, 0], [4, 3]]} series="lib-c4" dashed width={1.75} />
        <VLine x={2} from={0} to={8} />
        <HLine y={8} from={0} to={2} />
        <PolyLine pts={[[1.5, 10], [2.5, 6]]} series="lib-c3" width={2.5} />
        <Ring at={[1, 10]} series="lib-c1" r={4.5} label="V_T" labelOffset={[8, -10]} />
        <Ring at={[3, 2]} series="lib-c1" r={4.5} label="boundary" labelOffset={[-66, -10]} />
        <PDot at={[2, 8]} series="lib-c3" r={6} />
        <PlaneText at={[2, 0]} anchor="middle" offset={[0, -6]}>
          V_I = 2 V
        </PlaneText>
        <PlaneText at={[0, 8]} offset={[6, -6]}>
          V_O = 8 V
        </PlaneText>
        <PlaneText at={[2.5, 6]} offset={[8, 0]} series="lib-c3">
          slope −4 = A
        </PlaneText>
        <PlaneText at={[2.07, 4.9]} className="fill-ink-muted text-[12px]">
          saturation:
        </PlaneText>
        <PlaneText at={[2.07, 4.9]} className="fill-ink-muted text-[12px]" offset={[0, 14]}>
          valid input
        </PlaneText>
        <PlaneText at={[2.07, 4.9]} className="fill-ink-muted text-[12px]" offset={[0, 28]}>
          range
        </PlaneText>
        <PlaneText at={[3.96, 10.4]} anchor="end" series="lib-c4">
          square law
        </PlaneText>
        <PlaneText at={[3.96, 10.4]} anchor="end" series="lib-c4" offset={[0, 14]}>
          not valid
        </PlaneText>
        <PlaneText at={[3.96, 10.4]} anchor="end" series="lib-c4" offset={[0, 28]}>
          (triode)
        </PlaneText>
      </Plane>
      <Key
        items={[
          { role: 'c1', text: 'v_O = 10 − 2 (v_I − 1)² for 1 ≤ v_I ≤ 3 (flat 10 V below V_T)' },
          { role: 'c4', text: 'triode boundary v_O = v_I − V_T and the parabola\'s invalid continuation', dashed: true },
          { role: 'c3', text: 'operating point (2 V, 8 V) and its tangent' },
        ]}
      />
      <Reading items={['(1, 10) is V_T; (3, 2) is the boundary v_O = v_I − V_T.']} />
    </Fig>
  )
}

/* ───────────────────────── f6-2 : total waveforms ───────────────────────── */

function F62() {
  return (
    <Fig
      id="f6-2"
      number="6.2"
      title="Total input and output waveforms of the biased amplifier."
      note="Left: the gate voltage, a 2 V bias plus a 0.1 V sinusoid. Right: the drain voltage, an 8 V bias plus an inverted sinusoid about four times larger. The output peaks (7.58 V and 8.38 V) are not quite symmetric about 8 V, a first sign of the square law."
    >
      <PanelGrid>
        <Panel title="Input v_I(t) = 2 + 0.1 sin(2π·1000 t) V">
          <Plane x={[0, 3]} y={[1.7, 2.3]} equal={false} aspect={0.8} maxHeight={320} tickStep={[1, 0.1]} axisLabels={['t (ms)', 'v_I (V)']} label="Input waveform over 3 milliseconds: a 2 volt level plus a 0.1 volt sinusoid with 1 kHz frequency, peaking at 2.1 volts at 0.25 ms and dipping to 1.9 volts at 0.75 ms. A dashed line marks V_I = 2 V.">
            <HLine y={2} series="lib-c3" />
            <VLine x={0.25} dotted />
            <VLine x={0.75} dotted />
            <Curve pts={sampleFn(f62In, 0, 3, 600)} series="lib-c1" width={2.5} />
            <PlaneText at={[0.25, 2.1]} offset={[6, -6]}>
              2.1 V
            </PlaneText>
            <PlaneText at={[0.75, 1.9]} offset={[6, 16]}>
              1.9 V
            </PlaneText>
            <PlaneText at={[1.25, 2.27]} series="lib-c3">
              v_i: amplitude 0.1 V
            </PlaneText>
            <PlaneText at={[0, 2]} offset={[6, -6]} series="lib-c3">
              V_I
            </PlaneText>
          </Plane>
        </Panel>
        <Panel title="Output v_O(t) = 10 − 2 (1 + 0.1 sin 2π·1000 t)² V">
          <Plane x={[0, 3]} y={[7.4, 8.6]} equal={false} aspect={0.8} maxHeight={320} tickStep={[1, 0.2]} axisLabels={['t (ms)', 'v_O (V)']} label="Output waveform over 3 milliseconds: an 8 volt level with an inverted sinusoid about 0.4 volts in amplitude, at a minimum of 7.58 volts at 0.25 ms (input peak) and a maximum of 8.38 volts at 0.75 ms (input trough). A dashed line marks V_O = 8 V.">
            <HLine y={8} series="lib-c3" />
            <VLine x={0.25} dotted />
            <VLine x={0.75} dotted />
            <Curve pts={sampleFn(f62Out, 0, 3, 600)} series="lib-c1" width={2.5} />
            <PlaneText at={[0.25, f62Out(0.25)]} offset={[6, 16]}>
              7.58 V
            </PlaneText>
            <PlaneText at={[0.75, f62Out(0.75)]} offset={[6, -6]}>
              8.38 V
            </PlaneText>
            <PlaneText at={[1.25, 8.55]} series="lib-c3">
              v_o: about 0.4 V, inverted
            </PlaneText>
            <PlaneText at={[0, 8]} offset={[6, 16]} series="lib-c3">
              V_O
            </PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'total waveform' }, { role: 'c3', text: 'DC level (operating point)' }]} />
      <Reading items={['Dotted verticals at t = 0.25 ms and 0.75 ms sit at the same time in both panels: when the input peaks the output is at its minimum.']} />
    </Fig>
  )
}

/* ───────────────────────── f6-3 : exact versus small-signal line ───────────────────────── */

const ERR_PTS: [number, number][] = [[0.1, 0], [-0.1, 0], [0.5, 0], [-0.5, 0]]

function F63() {
  return (
    <Fig
      id="f6-3"
      number="6.3"
      title="Exact output perturbation versus the small-signal line."
      note="Horizontal: the input perturbation; vertical: the output perturbation, both measured from the operating point (2 V, 8 V). The green line is the small-signal prediction, the blue parabola the exact response. They agree closely within ±0.1 V and diverge quadratically beyond."
    >
      <Plane x={[-1, 1]} y={[-6.5, 3]} equal={false} aspect={0.85} maxHeight={460} tickStep={[0.5, 1]} axisLabels={['v_i (V)', 'v_o (V)']} label="Perturbation plane. Exact v_o = −4 v_i − 2 v_i² (blue parabola) and the small-signal line v_o = −4 v_i (green), with the band |v_i| ≤ 0.1 V shaded. At v_i = 0.1 the exact value is −0.42 and the line gives −0.40; at −0.1, 0.38 against 0.40; at 0.5, −2.5 against −2; at −0.5, 1.5 against 2, so the error is 0.5 V at ±0.5 V.">
        <Poly pts={[[-0.1, -6.5], [0.1, -6.5], [0.1, 3], [-0.1, 3]]} series="lib-ink" opacity={0.1} width={0.5} />
        <FnPlot2 />
        <PolyLine pts={[[0.5, exactPert(0.5)], [0.5, linePert(0.5)]]} series="lib-c4" width={5} />
        <PolyLine pts={[[-0.5, exactPert(-0.5)], [-0.5, linePert(-0.5)]]} series="lib-c4" width={5} />
        {ERR_PTS.map(([x]) => (
          <PDot key={x} at={[x, exactPert(x)]} series="lib-c1" r={3.5} />
        ))}
        <PlaneText at={[0.47, -2.25]} anchor="end" offset={[0, 4]} series="lib-c4">
          0.5 V error
        </PlaneText>
        <PlaneText at={[-0.52, 1.2]} anchor="end" series="lib-c4">
          0.5 V error
        </PlaneText>
        <PlaneText at={[-0.95, -5.2]} className="fill-ink text-[13px]">
          error = 2 v_i² (V)
        </PlaneText>
      </Plane>
      <Key items={[{ role: 'c1', text: 'exact: v_o = −4 v_i − 2 v_i²' }, { role: 'c3', text: 'small-signal line: v_o = −4 v_i' }, { role: 'c4', text: 'error bars at ±0.5 V' }, { role: 'muted', text: 'shaded: |v_i| ≤ 0.1 V (error at most 5%)' }]} />
      <div className="mt-3">
        <Table
          caption="Exact and small-signal outputs at four inputs"
          head={['v_i (V)', 'exact v_o', 'line v_o', 'error']}
          rows={[0.1, -0.1, 0.5, -0.5].map((v) => [fmtTrim(v, 1), fmt(exactPert(v), 2), fmt(linePert(v), 2), fmt(Math.abs(exactPert(v) - linePert(v)), 2)])}
        />
      </div>
    </Fig>
  )
}

function FnPlot2() {
  return (
    <g>
      <Curve pts={sampleFn(linePert, -1, 1, 2)} series="lib-c3" width={2.25} />
      <Curve pts={sampleFn(exactPert, -1, 1, 160)} series="lib-c1" width={2.5} />
    </g>
  )
}

/* ───────────────────────── i6-1 : bias and signal explorer ───────────────────────── */

const T_END = 3
const N_T = 600

function inBand(p: CsParams, v: number): boolean {
  return v >= p.VT && v <= p.VT + uMax(p) + 1e-12
}

/** Group a sampled output into runs coloured by "input inside the saturation band" (runs share boundary points). */
function colourRuns(p: CsParams, samples: { t: number; vIn: number; out: number }[]) {
  const runs: { ok: boolean; pts: [number, number][] }[] = []
  for (const s of samples) {
    const ok = inBand(p, s.vIn)
    const pt: [number, number] = [s.t, s.out]
    const last = runs[runs.length - 1]
    if (last && last.ok === ok) last.pts.push(pt)
    else {
      if (last) last.pts.push(pt)
      runs.push({ ok, pts: [pt] })
    }
  }
  return runs
}

const I61_DEFAULT = { VI: 2, Vm: 0.1, RL: 4, VS: 10, K: 1, VT: 1, wave: 'sine' as Wave }

function I61() {
  const [s, setS] = useState(I61_DEFAULT)
  const p: CsParams = { VS: s.VS, RL: s.RL, K: s.K, VT: s.VT }
  const um = uMax(p)
  const hi = p.VT + um
  const b = bias(p, s.VI, s.Vm)
  const set = (patch: Partial<typeof s>) => setS((q) => ({ ...q, ...patch }))
  const cut = s.VI <= p.VT
  const tri = s.VI >= hi
  const wf: { t: number; vIn: number; out: number; lin: number }[] = []
  const f = tr(p)
  for (let k = 0; k <= N_T; k++) {
    const t = (T_END * k) / N_T
    const vIn = s.VI + s.Vm * wave(s.wave, t)
    wf.push({ t, vIn, out: f(vIn), lin: (f(s.VI) || 0) + b.A * s.Vm * wave(s.wave, t) })
  }
  const runs = colourRuns(p, wf)
  const showPred = !cut && !tri && s.Vm > 0
  const vals = wf.flatMap((w) => [w.out, ...(showPred ? [w.lin] : [])]).filter((x) => Number.isFinite(x))
  const oLo = Math.min(...vals)
  const oHi = Math.max(...vals)
  const oPad = Math.max((oHi - oLo) * 0.1, 0.2)
  const iPad = Math.max(s.Vm, 0.1) * 1.4
  const xMax = Math.max(hi + 1, 4)
  const VO = transfer(p, s.VI)
  const clip = [b.clipLow && s.Vm > 0 ? 'Clipping: input reaches cutoff (output tops flatten at V_S)' : null, b.clipHigh && s.Vm > 0 ? 'Clipping: input reaches triode (output bottoms flatten)' : null].filter(Boolean) as string[]
  const status = cut ? 'Bias in cutoff: gain 0, no amplification' : tri ? 'Bias in triode: the saturation small-signal model does not apply' : null
  const hd2 = cut ? 'not defined: no overdrive' : tri ? '—' : s.wave === 'triangle' ? 'sine only' : s.Vm === 0 ? '0 (no signal)' : `${fmt(b.hd2, 2)}%`
  const label = `Bias and signal explorer. Bias V_I = ${fmt(s.VI, 2)} V, amplitude ${fmt(s.Vm, 2)} V, ${s.wave}. Valid input range ${fmt(p.VT, 3)} to ${fmt(hi, 3)} volts. ${status ?? `Gain ${fmt(b.A, 2)}.`} ${clip.join(' ')}`
  return (
    <Fig
      id="i6-1"
      number="6.4"
      kind="Interactive"
      title="Bias and signal explorer: transfer curve, waveforms, distortion and clipping."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Left, the transfer curve with the operating point and the input range swept by the signal; right, the input and the output against time. The dashed green output is the small-signal prediction; the blue output is exact. Raise the amplitude or move the bias toward either end of the shaded band to see distortion become clipping. The triode branch is drawn only to depict clipping (synthesis)."
    >
      <ControlGrid max={3}>
        <StrictSliderField name="V_I" message="V_I must be between 0.5 and 3.5 V" label="Bias V_I" value={s.VI} min={0.5} max={3.5} step={0.01} onChange={(VI) => set({ VI })} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
        <StrictSliderField name="V_m" message="V_m must be between 0 and 1.5 V" label="Amplitude V_m" value={s.Vm} min={0} max={1.5} step={0.01} onChange={(Vm) => set({ Vm })} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
        <StrictSliderField name="R_L" message="R_L must be between 1 and 10 kΩ" label="Load R_L" value={s.RL} min={1} max={10} step={0.1} onChange={(RL) => set({ RL })} format={(x) => `${fmtTrim(x, 1)} kΩ`} unit="kΩ" />
        <StrictSliderField name="V_S" message="V_S must be between 5 and 15 V" label="Supply V_S" value={s.VS} min={5} max={15} step={0.1} onChange={(VS) => set({ VS })} format={(x) => `${fmtTrim(x, 1)} V`} unit="V" />
        <StrictSliderField name="K" message="K must be between 0.5 and 4 mA/V²" label="Transconductance K" value={s.K} min={0.5} max={4} step={0.1} onChange={(K) => set({ K })} format={(x) => `${fmtTrim(x, 1)} mA/V²`} unit="mA/V²" />
        <StrictSliderField name="V_T" message="V_T must be between 0.5 and 2 V" label="Threshold V_T" value={s.VT} min={0.5} max={2} step={0.05} onChange={(VT) => set({ VT })} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
      </ControlGrid>
      <div className="mt-4">
        <Toggle label="Waveform" value={s.wave} onChange={(w) => set({ wave: w as Wave })} options={[{ value: 'sine', label: 'Sine' }, { value: 'triangle', label: 'Triangle' }]} />
      </div>
      <div className="mt-4">
        <PanelGrid>
          <Panel title="Transfer curve">
            <Plane x={[0, xMax]} y={[0, s.VS + 1]} equal={false} aspect={0.95} maxHeight={420} axisLabels={['v_I (V)', 'v_O (V)']} label={label}>
              <Poly pts={[[p.VT, 0], [hi, 0], [hi, s.VS + 1], [p.VT, s.VS + 1]]} series="lib-ink" opacity={0.06} width={0.5} />
              <Curve pts={sampleFn(tr(p), 0, hi, 240)} series="lib-c1" width={2.5} />
              <Curve pts={sampleFn(tr(p), hi, xMax, 80)} series="lib-c4" dashed width={2} />
              {!tri && !cut && VO !== null ? <PolyLine pts={[[s.VI - 0.5, VO - 0.5 * b.A], [s.VI + 0.5, VO + b.A * 0.5]]} series="lib-c3" width={2} /> : null}
              <PolyLine pts={[[Math.max(0, s.VI - s.Vm), 0.15], [Math.min(xMax, s.VI + s.Vm), 0.15]]} series="lib-c2" width={6} />
              {VO !== null ? <PDot at={[s.VI, VO]} series="lib-c3" r={6} /> : null}
            </Plane>
          </Panel>
          <div className="min-w-0 space-y-6">
            <Panel title="Input v_I(t)">
              <Plane x={[0, T_END]} y={[s.VI - iPad, s.VI + iPad]} equal={false} aspect={0.5} maxHeight={200} tickStep={[1, iPad > 0.6 ? 0.5 : 0.1]} axisLabels={['t (ms)', 'v_I (V)']} label="Input waveform against time over three periods of 1 millisecond.">
                <Curve pts={wf.map((w) => [w.t, w.vIn] as [number, number])} series="lib-c2" width={2.25} />
              </Plane>
            </Panel>
            <Panel title="Output v_O(t)">
              <Plane x={[0, T_END]} y={[oLo - oPad, oHi + oPad]} equal={false} aspect={0.5} maxHeight={200} axisLabels={['t (ms)', 'v_O (V)']} label="Exact output against time (blue, red where the input leaves the saturation band) and, when valid, the dashed green small-signal prediction.">
                {showPred ? <Curve pts={wf.map((w) => [w.t, w.lin] as [number, number])} series="lib-c3" dashed width={2} /> : null}
                {runs.map((r, k) => (
                  <Curve key={k} pts={r.pts} series={r.ok ? 'lib-c1' : 'lib-c4'} width={2.5} />
                ))}
              </Plane>
            </Panel>
          </div>
        </PanelGrid>
      </div>
      <Key items={[{ role: 'c1', text: 'exact output' }, { role: 'c3', text: 'small-signal prediction V_O + A V_m s(t)', dashed: true }, { role: 'c4', text: 'input outside the saturation band' }, { role: 'c2', text: 'input and swept range' }]} />
      <div role="status" aria-live="polite" className="mt-3 space-y-1 text-sm">
        {status ? <p className={WARN}>{status}</p> : null}
        {!status ? clip.map((c) => <p key={c} className={WARN}>{c}</p>) : null}
        {!status && clip.length === 0 ? <p className="text-ink-muted">Bias in saturation, signal inside the band: small-signal model valid.</p> : null}
      </div>
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="Output V_O" value={VO === null ? 'model error' : `${fmt(VO, 3)} V`} />
          <Stat label="Current I_DS" value={`${fmt(b.IDS, 3)} mA`} />
          <Stat label="Transconductance g_m" value={tri ? '—' : `${fmt(b.gm, 3)} mA/V`} />
          <Stat label="Gain A = −g_m R_L" value={tri ? '—' : fmt(b.A, 2)} />
          <Stat label="Valid input range" value={`[${fmt(p.VT, 3)}, ${fmt(hi, 3)}] V`} />
          <Stat label="Largest symmetric swing" value={b.swing >= 0 ? `${fmt(b.swing, 3)} V` : '—'} sub="inside saturation" />
          <Stat label="Linearity V_m/(2(V_I − V_T))" value={cut || tri ? '—' : `${fmt(b.linearity, 1)}%`} />
          <Stat label="HD₂ = V_m/(4(V_I − V_T))" value={hd2} />
          <Stat label="Output peaks below / above V_O" value={b.below === null || b.above === null ? '—' : `${fmt(b.below, 3)} / +${fmt(b.above, 3)} V`} />
        </StatGrid>
      </div>
      <div className="mt-4">
        <ResetButton onClick={() => setS(I61_DEFAULT)} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f6-4 : what each bias point buys ───────────────────────── */

const KR = 8 / 1.1

function F64() {
  const marks = [2, 2.5]
  return (
    <Fig
      id="f6-4"
      number="6.5"
      title="What each bias point buys: gain, clipping-free swing and linear range."
      note="Each vertical line is a possible bias of the running amplifier. The blue line is the gain magnitude (left axis); the orange tent is the largest symmetric input swing before clipping and the green line the largest input for 5% linearity (right axis). Midpoint bias maximises swing; higher bias gives more gain but less room to swing."
    >
      <Plane x={[1, 3.7]} y={[0, 8.4]} equal={false} aspect={0.8} maxHeight={440} tickStep={[0.5, 2]} axisLabels={['V_I (V)', '|A|']} label="Trade-offs over the bias range 1 to 3 volts. Left axis: gain magnitude |A| = 4 (V_I − 1), a rising blue line from 0 to 8. Right axis, in volts: the largest symmetric saturation swing, an orange tent from 0 at both ends to 1 volt at V_I = 2, and the 5 percent linear-range amplitude, a green line from 0 to 0.2 volt. Markers at V_I = 2 (|A| = 4, swing 1 V, linear 0.1 V) and V_I = 2.5 (|A| = 6, swing 0.5 V, linear 0.15 V).">
        <Segment a={[3, 0]} b={[3, 8.4]} />
        {[0, 0.5, 1].map((v) => (
          <g key={v}>
            <Segment a={[3, v * KR]} b={[3.04, v * KR]} />
            <PlaneText at={[3.04, v * KR]} offset={[4, 4]} className="fill-ink-muted text-[12px]">
              {fmtTrim(v, 1)}
            </PlaneText>
          </g>
        ))}
        <PlaneText at={[3.04, 8.4]} offset={[2, 12]} className="fill-ink-muted text-[12px]">
          V
        </PlaneText>
        {marks.map((m) => (
          <VLine key={m} x={m} />
        ))}
        <Curve pts={sampleFn(gainMag, 1, 3, 2)} series="lib-c1" width={2.5} />
        <Curve pts={sampleFn((v) => satSwing(v) * KR, 1, 3, 200)} series="lib-c2" width={2.5} />
        <Curve pts={sampleFn((v) => linAmp(v) * KR, 1, 3, 2)} series="lib-c3" width={2.5} />
        {marks.map((m) => (
          <g key={m}>
            <PDot at={[m, gainMag(m)]} series="lib-c1" r={4} />
            <PDot at={[m, satSwing(m) * KR]} series="lib-c2" r={4} />
            <PDot at={[m, linAmp(m) * KR]} series="lib-c3" r={4} />
          </g>
        ))}
        <PlaneText at={[2, 8.2]} anchor="end" offset={[-4, 0]} className="fill-ink-muted text-[12px]">
          V_I = 2
        </PlaneText>
        <PlaneText at={[2.5, 8.2]} offset={[4, 0]} className="fill-ink-muted text-[12px]">
          2.5
        </PlaneText>
      </Plane>
      <Key items={[{ role: 'c1', text: '|A| = 4 (V_I − 1), left axis' }, { role: 'c2', text: 'largest symmetric saturation swing min(V_I − 1, 3 − V_I), right axis (V)' }, { role: 'c3', text: '5% linear amplitude 0.1 (V_I − 1), right axis (V)' }]} />
      <div className="mt-3">
        <Table
          caption="Values at the two marked bias points"
          head={['V_I', '|A|', 'swing', 'linear']}
          rows={[2, 2.5].map((v) => [`${fmtTrim(v, 1)} V`, fmt(gainMag(v), 0), `${fmtTrim(satSwing(v), 2)} V`, `${fmtTrim(linAmp(v), 2)} V`])}
        />
      </div>
    </Fig>
  )
}

/* ───────────────────────── i6-2 : load-line explorer ───────────────────────── */

const I62_DEFAULT = { VI: 2, Vm: 0.1, RL: 4, VS: 10 }
const GATES = [1.5, 2, 2.5, 3] as const

function reducedMotion(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function I62() {
  const [s, setS] = useState(I62_DEFAULT)
  const [anim, setAnim] = useState(() => !reducedMotion())
  const [phase, setPhase] = useState(0)
  const p: CsParams = { VS: s.VS, RL: s.RL, K: 1, VT: 1 }
  const um = uMax(p)
  const sw = sweep(p, s.VI, s.Vm)
  const set = (patch: Partial<typeof s>) => setS((q) => ({ ...q, ...patch }))
  useEffect(() => {
    if (!anim || s.Vm === 0 || typeof requestAnimationFrame !== 'function') return
    let raf = 0
    let frame = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      frame += 1
      if (frame % 2 === 0) setPhase((2 * Math.PI * (now - t0)) / 2000)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [anim, s.Vm])
  const yMax = (1.1 * s.VS) / s.RL
  const cutoff = s.VI < p.VT
  const triode = s.VI > p.VT + um
  const dot = anim && s.Vm > 0 ? sweepPoint(p, s.VI + s.Vm * Math.sin(phase)) : sw.op
  const hiV = transfer(p, s.VI - s.Vm) ?? Number.NaN
  const loV = transfer(p, s.VI + s.Vm) ?? Number.NaN
  const loIdeal = transfer(p, s.VI + s.Vm)
  const tOver = loIdeal !== null && s.VI + s.Vm > p.VT + um ? ([loIdeal, (s.VS - loIdeal) / s.RL] as [number, number]) : null
  const status = cutoff
    ? 'cutoff: no current, no gain'
    : triode
      ? 'bias beyond saturation (triode): small-signal saturation model invalid'
      : s.Vm === 0
        ? 'DC only'
        : sw.clamped
          ? 'segment reaches cutoff/triode: output clips (distortion)'
          : 'bias and swing inside saturation'
  const bad = cutoff || triode || sw.clamped
  const label = `Load-line explorer: V_I = ${fmt(s.VI, 2)} V, V_m = ${fmt(s.Vm, 2)} V, R_L = ${fmt(s.RL, 1)} kΩ, V_S = ${fmt(s.VS, 1)} V. Operating point (${fmt(sw.op[0], 3)} V, ${fmt(sw.op[1], 3)} mA). ${status}.`
  return (
    <Fig
      id="i6-2"
      number="6.6"
      kind="Interactive"
      title="Load-line explorer: the operating point and the segment a signal sweeps."
      note="The orange load line is fixed by the supply and resistor; the blue lines are MOSFET currents for several gate voltages. The green dot is the operating point; a signal makes it slide along the thick green segment. Raise the bias and the segment moves up the line and lengthens (more gain); push it into the red regions and the output clips."
    >
      <ControlGrid max={2}>
        <StrictSliderField name="V_I" message="V_I must be between 0.5 and 3.5 V" label="Bias V_I" value={s.VI} min={0.5} max={3.5} step={0.01} onChange={(VI) => set({ VI })} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
        <StrictSliderField name="V_m" message="V_m must be between 0 and 1 V" label="Amplitude V_m" value={s.Vm} min={0} max={1} step={0.01} onChange={(Vm) => set({ Vm })} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
        <StrictSliderField name="R_L" message="R_L must be between 1 and 10 kΩ" label="Load R_L" value={s.RL} min={1} max={10} step={0.1} onChange={(RL) => set({ RL })} format={(x) => `${fmtTrim(x, 1)} kΩ`} unit="kΩ" />
        <StrictSliderField name="V_S" message="V_S must be between 5 and 15 V" label="Supply V_S" value={s.VS} min={5} max={15} step={0.1} onChange={(VS) => set({ VS })} format={(x) => `${fmtTrim(x, 1)} V`} unit="V" />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <Toggle label="Animation" value={anim ? 'on' : 'off'} onChange={(v) => setAnim(v === 'on')} options={[{ value: 'on', label: 'Animate' }, { value: 'off', label: 'Still' }]} />
        <ResetButton
          onClick={() => {
            setS(I62_DEFAULT)
            setAnim(!reducedMotion())
          }}
        />
      </div>
      <div className="mt-4">
        <Plane x={[0, s.VS]} y={[0, yMax]} equal={false} aspect={0.7} maxHeight={440} axisLabels={['v_DS (V)', 'i_DS (mA)']} label={label}>
          {GATES.map((g) => {
            const I = (g - 1) ** 2 / 2
            const kx = g - 1
            return kx < s.VS ? (
              <g key={g}>
                <PolyLine pts={[[kx, I], [s.VS, I]]} series="lib-c1" width={1.5} />
                <PlaneText at={[s.VS, I]} anchor="end" offset={[-4, -5]} series="lib-c1">
                  {fmtTrim(g, 1)} V
                </PlaneText>
              </g>
            ) : null
          })}
          <Curve pts={sampleFn((v) => v * v * 0.5, 0, Math.min(s.VS, Math.sqrt(2 * yMax)), 80)} series="lib-c4" dashed width={2} />
          <PlaneText at={[Math.min(s.VS, 1.6), 1.6 * 1.6 * 0.5]} anchor="end" offset={[-8, -4]} series="lib-c4">
            triode boundary
          </PlaneText>
          <PolyLine pts={[[0, s.VS / s.RL], [s.VS, 0]]} series="lib-c2" width={2.5} />
          {tOver ? <PolyLine pts={[sw.corner, tOver]} series="lib-c4" width={5} /> : null}
          {s.VI - s.Vm < p.VT ? <PDot at={[s.VS, 0]} series="lib-c4" r={5} /> : null}
          {s.Vm > 0 ? <PolyLine pts={[sw.a, sw.b]} series="lib-c3" width={6} opacity={0.9} /> : null}
          <PDot at={cutoff ? [s.VS, 0] : triode ? sw.corner : sw.op} series={triode ? 'lib-c4' : 'lib-c3'} r={6} />
          {anim && s.Vm > 0 ? <Ring at={dot} series="lib-c3" r={5} /> : null}
        </Plane>
      </div>
      <Key items={[{ role: 'c1', text: 'saturation lines, labelled by v_GS' }, { role: 'c4', text: 'triode boundary i = (K/2) v_DS²', dashed: true }, { role: 'c2', text: 'load line' }, { role: 'c3', text: 'operating point and swept segment' }, { role: 'c4', text: 'clamped parts (clipping)' }]} />
      <p role="status" aria-live="polite" className={`mt-3 text-sm ${bad ? WARN : 'text-ink-muted'}`}>
        {status}
      </p>
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="Current I_DS" value={`${fmt(cutoff ? 0 : sw.op[1], 3)} mA`} />
          <Stat label="Output V_O" value={`${fmt(cutoff ? s.VS : sw.op[0], 3)} V`} />
          <Stat label="Segment ends in v_O" value={Number.isFinite(hiV) && Number.isFinite(loV) ? `${fmt(loV, 3)} V at V_I + V_m; ${fmt(hiV, 3)} V at V_I − V_m` : '—'} />
          <Stat label="Segment length in v_O" value={Number.isFinite(hiV) && Number.isFinite(loV) ? `${fmt(Math.abs(hiV - loV), 3)} V` : '—'} />
          <Stat label="Small-signal estimate 2 g_m R_L V_m" value={cutoff || triode ? '—' : `${fmt(sw.estimate, 3)} V`} />
          <Stat label="Gain A" value={cutoff || triode ? '—' : fmt(sw.gain, 2)} />
          <Stat label="Triode corner" value={`(${fmt(um, 3)} V, ${fmt(sw.corner[1], 3)} mA)`} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f6-5 : large-signal → small-signal, element by element ───────────────────────── */

function LargeSignal() {
  return (
    <Frame w={280} h={196} label="Large-signal amplifier: R_L from the supply V_S to the drain node, which is the output v_O; a diamond current source (K/2)(v_GS − V_T)² from drain to ground models the MOSFET with its gate open; the gate terminal is driven by the bias source V_I in series with the signal source v_i.">
      <Term at={[170, 14]} />
      <T x={184} y={18} anchor="start" role="c2" bold>
        V_S
      </T>
      <Wire pts={[[170, 14], [170, 20]]} />
      <Res a={[170, 20] as [number, number]} b={[170, 66]} role="c1" />
      <T x={184} y={48} anchor="start">
        R_L
      </T>
      <Wire pts={[[170, 66], [230, 66]]} />
      <Term at={[230, 66]} />
      <T x={238} y={70} anchor="start" bold>
        v_O
      </T>
      <Wire pts={[[170, 66], [170, 86]]} />
      <Dia at={[170, 106]} r={20} role="c1" kind="i" dir={[0, 1]} />
      <T x={196} y={100} anchor="start" lh={14}>
        {['(K/2)', '(v_GS−V_T)²']}
      </T>
      <Wire pts={[[170, 126], [170, 174], [60, 174]]} />
      <Term at={[120, 106]} />
      <T x={96} y={96} anchor="start" role="muted">
        gate open
      </T>
      <Wire pts={[[120, 106], [60, 106], [60, 106]]} />
      <Sig at={[60, 118]} />
      <T x={76} y={122} anchor="start" role="c2" bold>
        v_i
      </T>
      <Wire pts={[[60, 130], [60, 138]]} />
      <VSrc at={[60, 150]} plus="up" role="c2" />
      <T x={76} y={154} anchor="start" role="c2" bold>
        V_I
      </T>
      <Wire pts={[[60, 162], [60, 174]]} />
      <Gnd at={[115, 174]} />
    </Frame>
  )
}

function SmallSignal() {
  return (
    <Frame w={280} h={186} label="Small-signal amplifier: the signal source v_i from the open gate to ground; at the output node, v_o, the load resistor R_L to ground in parallel with the controlled current source g_m v_gs to ground (the supply V_S is shorted to ground).">
      <Term at={[120, 60]} />
      <Wire pts={[[120, 60], [60, 60], [60, 72]]} />
      <Sig at={[60, 84]} />
      <T x={76} y={88} anchor="start" role="c2" bold>
        v_i
      </T>
      <Wire pts={[[60, 96], [60, 160], [236, 160]]} />
      <T x={96} y={50} anchor="start" role="muted">
        gate open
      </T>
      <Term at={[140, 16]} />
      <T x={154} y={20} anchor="start" bold>
        v_o
      </T>
      <Wire pts={[[140, 16], [140, 50], [236, 50]]} />
      <Res a={[140, 50]} b={[140, 130]} role="c1" />
      <Wire pts={[[140, 130], [140, 160]]} />
      <T x={152} y={86} anchor="start">
        R_L
      </T>
      <Wire pts={[[236, 50], [236, 80]]} />
      <Dia at={[236, 100]} r={20} role="c3" kind="i" dir={[0, 1]} />
      <Wire pts={[[236, 120], [236, 160]]} />
      <T x={212} y={96} anchor="end" role="c3" bold>
        g_m v_gs
      </T>
      <Gnd at={[140, 160]} />
    </Frame>
  )
}

function F65() {
  return (
    <Fig
      id="f6-5"
      number="6.7"
      title="From large-signal circuit to small-signal circuit, element by element."
      note="Left, the amplifier with its large-signal models; middle, the rule for replacing each element; right, the resulting linear circuit. One KCL equation at the output gives the gain found earlier by differentiation."
    >
      <Panel title="1 · Large-signal amplifier">
        <LargeSignal />
      </Panel>
      <p className="my-2 text-center text-sm text-ink-muted" aria-hidden="true">
        ↓ replace each element
      </p>
      <Table
        caption="Replacement rule for each element"
        head={['Element', 'Small-signal model']}
        rows={[
          ['MOSFET', <>open gate + diamond <InlineMath key="m" latex="g_m v_{gs},\ g_m=K(V_{GS}-V_T)" /></>],
          ['DC voltage source V_S', 'short (wire)'],
          ['DC current source', 'open circuit'],
          ['Resistor R', 'the same R'],
          ['Input V_I + v_i', 'the signal source v_i alone'],
        ]}
      />
      <p className="my-2 text-center text-sm text-ink-muted" aria-hidden="true">
        ↓ same topology
      </p>
      <Panel title="2 · Small-signal circuit (the MOSFET model is highlighted)">
        <SmallSignal />
      </Panel>
      <div className="mt-3 rounded-sm border border-line-strong p-3 text-center text-ink">
        <InlineMath latex="\dfrac{v_o}{R_L} + g_m v_i = 0 \;\Rightarrow\; v_o = -g_m R_L\, v_i" />
        <p className="mt-1 text-sm text-ink-muted">Running amplifier: g_m = 1 mA/V, R_L = 4 kΩ, so A = −4.</p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f6-6 : three small-signal circuits ───────────────────────── */

const RAIL6 = 150

function InputChain({ y }: { y: number }) {
  return (
    <g>
      <Term at={[96, y]} />
      <Wire pts={[[96, y], [30, y], [30, y + 4]]} />
      <Sig at={[30, y + 16]} />
      <Wire pts={[[30, y + 28], [30, RAIL6]]} />
      <T x={46} y={y + 20} anchor="start" role="c2" bold>
        v_i
      </T>
    </g>
  )
}

function CsPanel() {
  return (
    <Frame w={280} h={176} label="Panel a: common source with load. The signal v_i drives the open gate; at the output node v_o the controlled current source g_m v_gs, the load R_L and the extra resistor R_X are all connected to ground.">
      <InputChain y={60} />
      <Wire pts={[[130, 40], [236, 40]]} />
      <Term at={[130, 14]} />
      <Wire pts={[[130, 14], [130, 40]]} />
      <T x={144} y={18} anchor="start" bold>
        v_o
      </T>
      <Res a={[130, 40]} b={[130, 120]} role="c1" />
      <Wire pts={[[130, 120], [130, RAIL6]]} />
      <T x={140} y={86} anchor="start">
        R_L
      </T>
      <Res a={[180, 40]} b={[180, 120]} role="c1" />
      <Wire pts={[[180, 120], [180, RAIL6]]} />
      <T x={190} y={86} anchor="start">
        R_X
      </T>
      <Wire pts={[[236, 40], [236, 68]]} />
      <Dia at={[236, 88]} r={20} role="c3" kind="i" dir={[0, 1]} />
      <Wire pts={[[236, 108], [236, RAIL6]]} />
      <T x={236} y={128} role="c3" bold>
        g_m v_gs
      </T>
      <Wire pts={[[30, RAIL6], [236, RAIL6]]} />
      <Gnd at={[100, RAIL6]} />
    </Frame>
  )
}

function DegenPanel() {
  return (
    <Frame w={280} h={176} label="Panel b: source degeneration. The signal v_i drives the open gate; the controlled current source g_m v_gs runs from the drain node to the source node; R_D connects the drain node to ground and R_S connects the source node to ground; the output v_o is at the drain.">
      <InputChain y={110} />
      <Term at={[110, 28]} />
      <Wire pts={[[110, 28], [150, 28], [210, 28]]} />
      <T x={102} y={22} anchor="end" bold>
        v_o
      </T>
      <Wire pts={[[150, 28], [150, 42]]} />
      <Dia at={[150, 58]} r={16} role="c3" kind="i" dir={[0, 1]} />
      <T x={132} y={62} anchor="end" role="c3" bold>
        g_m v_gs
      </T>
      <Wire pts={[[150, 74], [150, 86]]} />
      <Dt at={[150, 86]} />
      <T x={160} y={92} anchor="start" role="muted">
        source
      </T>
      <Res a={[150, 86]} b={[150, 140]} role="c1" amp={4} zigs={4} />
      <Wire pts={[[150, 140], [150, RAIL6]]} />
      <T x={124} y={116} anchor="end">
        R_S
      </T>
      <Res a={[210, 28]} b={[210, 130]} role="c1" />
      <Wire pts={[[210, 130], [210, RAIL6]]} />
      <T x={222} y={84} anchor="start">
        R_D
      </T>
      <Wire pts={[[30, RAIL6], [210, RAIL6]]} />
      <Gnd at={[90, RAIL6]} />
    </Frame>
  )
}

function FollowerPanel() {
  return (
    <Frame w={280} h={176} label="Panel c: source follower. The drain is at ground because the supply is shorted. The controlled current source g_m v_gs runs from ground up into the source node, the load R_L connects the source node to ground, and the output v_o is at the source node. The signal v_i drives the open gate.">
      <InputChain y={110} />
      <Term at={[110, 60]} />
      <Wire pts={[[110, 60], [236, 60]]} />
      <T x={102} y={54} anchor="end" bold>
        v_o
      </T>
      <Dt at={[150, 60]} />
      <Wire pts={[[150, 60], [150, 80]]} />
      <Dia at={[150, 100]} r={16} role="c3" kind="i" dir={[0, -1]} />
      <Wire pts={[[150, 116], [150, RAIL6]]} />
      <T x={170} y={104} anchor="start" role="c3" bold>
        g_m v_gs
      </T>
      <Res a={[236, 60]} b={[236, 130]} role="c1" />
      <Wire pts={[[236, 130], [236, RAIL6]]} />
      <T x={206} y={96} anchor="end">
        R_L
      </T>
      <Wire pts={[[30, RAIL6], [236, RAIL6]]} />
      <Gnd at={[90, RAIL6]} />
      <T x={196} y={16} anchor="middle" role="muted">
        drain at ground
      </T>
    </Frame>
  )
}

function F66() {
  return (
    <Fig
      id="f6-6"
      number="6.8"
      title="Small-signal circuits of three MOSFET configurations and their gains."
      note="Each panel is a small-signal circuit: DC supplies are already shorted and the MOSFET is an open gate with a controlled current source. Below each circuit are the equations that give its gain; panels (a) and (b) use the numbers of Section 6.8, and panel (c) uses a follower with V_DD = 10 V, R_L = 4 kΩ biased at V_I = 4 V (so V_O = 2 V, I_D = 0.5 mA, g_m = 1 mA/V)."
    >
      <PanelGrid cols={1}>
        <Panel title="(a) Common source with load">
          <CsPanel />
          <p className="mt-2 text-center text-sm text-ink">
            <InlineMath latex={`A = -g_m (R_L \\parallel R_X) = -1\\times(4\\parallel 4) = ${fmt(gainCs(1, 4, 4), 0)}`} />
          </p>
        </Panel>
        <Panel title="(b) Source degeneration">
          <DegenPanel />
          <p className="mt-2 text-center text-sm text-ink">
            <InlineMath latex="v_s = g_m R_S v_{gs},\quad v_{gs} = \dfrac{v_i}{1+g_m R_S}" />
          </p>
          <p className="text-center text-sm text-ink">
            <InlineMath latex={`A = -\\dfrac{g_m R_D}{1+g_m R_S} = -\\dfrac{4}{2} = ${fmt(gainDegen(1, 4, 1), 0)}`} />
          </p>
        </Panel>
        <Panel title="(c) Source follower">
          <FollowerPanel />
          <p className="mt-2 text-center text-sm text-ink">
            <InlineMath latex="v_{gs} = v_i - v_o,\quad A = \dfrac{g_m R_L}{1+g_m R_L}" />
            <span className="mx-1">=</span>
            <InlineMath latex={`${fmt(gainFollower(1, 4), 1)}`} />
          </p>
          <p className="text-center text-sm text-ink">
            <InlineMath latex={`R_{out} = R_L \\parallel \\dfrac{1}{g_m} = ${fmt(rOutFollower(1, 4), 1)}\\ \\text{k}\\Omega`} />
          </p>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch06Visual({ id }: { id: string }) {
  switch (id) {
    case 'f6-1':
      return <F61 />
    case 'f6-2':
      return <F62 />
    case 'f6-3':
      return <F63 />
    case 'i6-1':
      return <I61 />
    case 'f6-4':
      return <F64 />
    case 'i6-2':
      return <I62 />
    case 'f6-5':
      return <F65 />
    case 'f6-6':
      return <F66 />
    default:
      return null
  }
}




