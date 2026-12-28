import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { ActionButton, Arrow, LegendItem, Plane, PlaneText, Segment, fmt } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn, type Pt } from '@/components/library/plot-kit'
import { ClampField, Diamond, Fig, LegendList, Lines, MutedItem, Panel, PanelGrid, SeriesDot, ToolRow, WideOnly, ticks, usePlayer } from './shared'
import { niceCeil, sigText } from './math-ch08'
import {
  DRIVE_MODES,
  F101_BACK_T,
  F101_BEAT_MAX,
  F101_BEAT_MAX_T,
  F101_T_END,
  F102_B,
  F103_B,
  I101_DEFAULT,
  I101_T_END,
  I101_W_MAX,
  I102_DEFAULT,
  I102_W_MAX,
  currentAmp,
  driveGain,
  drivePhase,
  f101Beat,
  f101Env,
  f101Res,
  f102Gain,
  f102Locus,
  f102Peak,
  f103Dash,
  f103Spring,
  i101Info,
  i102Info,
  rlcInstant,
  rlcPhasors,
  sig4,
  type DriveMode,
  type I101State,
  type I102State,
} from './math-ch10'

const SER = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const
const PHASE_TICKS = [
  { v: -Math.PI / 2, label: '−π/2' },
  { v: 0, label: '0' },
  { v: Math.PI / 2, label: 'π/2' },
  { v: Math.PI, label: 'π' },
]
const note = (text: string) => (
  <p role="status" className="mt-4 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
    {text}
  </p>
)

/* ───────────────────────── f10-1 ───────────────────────── */

function F101Fig() {
  const beat = useMemo(() => sampleFn(f101Beat, 0, F101_T_END, 1600), [])
  const res = useMemo(() => sampleFn(f101Res, 0, F101_T_END, 1600), [])
  const envUp = useMemo(() => sampleFn(f101Env, 0, F101_T_END, 400), [])
  const envDn = useMemo(() => envUp.map(([t, v]) => [t, -v] as Pt), [envUp])
  const lineUp: Pt[] = [[0, 0], [F101_T_END, F101_T_END / 4]]
  const lineDn: Pt[] = [[0, 0], [F101_T_END, -F101_T_END / 4]]
  return (
    <Fig
      id="f10-1"
      number="10.1"
      title="Pushed from rest at ω = 1.8, an undamped oscillator with natural frequency 2 follows the resonant envelope t/4 at first and then falls back in beats."
      note="Rest-start responses of x″ + 4x = cos(ωt). Mass and spring are fixed; only the driving frequency differs (1.8 against exactly 2). The straight dashed lines are the envelope of exact resonance."
    >
      <Plane x={[0, F101_T_END]} y={[-8.5, 8.5]} equal={false} aspect={0.55} maxHeight={420} tickStep={[4, 2]} axisLabels={['t', 'x']} label="Responses of x″ + 4x = cos(ωt) from rest for t from 0 to 32, vertical range −8.5 to 8.5. At ω = 1.8 the response (cos 1.8t − cos 2t)/0.76 beats inside the dashed envelope ±2.6316 sin(0.1t): it first grows like the resonant response, reaches a maximum 2.63 at t = 15.708 and is back at rest at t = 10π = 31.416. At ω = 2 the response (t/4) sin 2t grows inside the straight dashed lines ±t/4, reaching 8 at t = 32. At t = 15.708 the resonant envelope is 3.93.">
        <HLine y={0} dashed={false} />
        <Curve pts={lineUp} series="lib-c2" dashed width={1.5} opacity={0.6} />
        <Curve pts={lineDn} series="lib-c2" dashed width={1.5} opacity={0.6} />
        <Curve pts={envUp} muted dashed width={1.5} />
        <Curve pts={envDn} muted dashed width={1.5} />
        <Curve pts={res} series="lib-c2" width={1.5} />
        <Curve pts={beat} series="lib-c1" width={2.75} />
        <SeriesDot at={[F101_BEAT_MAX_T, F101_BEAT_MAX]} series="lib-c1" r={5.5} />
        <SeriesDot at={[F101_BACK_T, 0]} series="lib-c1" r={5.5} />
        <SeriesDot at={[F101_BEAT_MAX_T, F101_BEAT_MAX_T / 4]} series="lib-c2" r={5.5} />
        <WideOnly min={480}>
          <PlaneText at={[F101_BEAT_MAX_T, F101_BEAT_MAX]} anchor="end" offset={[-8, 18]} className="fill-ink text-[12px]">beat maximum 2.63</PlaneText>
          <PlaneText at={[F101_BACK_T, 0]} anchor="end" offset={[-8, 20]} className="fill-ink text-[12px]">t = 10π: back at rest</PlaneText>
          <PlaneText at={[F101_BEAT_MAX_T, F101_BEAT_MAX_T / 4]} anchor="end" offset={[-8, -8]} className="fill-ink text-[12px]">resonant envelope 3.93</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        <LegendItem series="lib-c1">ω = 1.8: beats, x = (cos 1.8t − cos 2t)/0.76 = (2/0.76) sin(0.1t) sin(1.9t); maximum 2.63 at t = 15.708 (5π), back at rest at t = 10π = 31.416</LegendItem>
        <LegendItem series="lib-c2">ω = 2: pure resonance, x = (t/4) sin 2t, envelope ±t/4 (3.93 at t = 15.708)</LegendItem>
        <MutedItem dashed>dashed grey: envelope ±2.6316 sin(0.1t) of the beat response</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f10-2 ───────────────────────── */

function F102Fig() {
  const curves = useMemo(() => F102_B.map((b) => sampleFn((w) => f102Gain(b, w), 0, 4, 500)), [])
  const locus = useMemo(() => f102Locus(), [])
  const names = ['b = 0.5', 'b = 1', 'b = 2', 'b = √8', 'b = 4']
  const colours = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4', null] as const
  const peaks = F102_B.map((b) => f102Peak(b))
  return (
    <Fig
      id="f10-2"
      number="10.2"
      title="With m = 1 and k = 4, the gain peak moves left and shrinks as the damping b grows, reaches ω = 0 at b = √8 and is absent for larger b."
      note="Gain of m x″ + b x′ + k x = B cos(ωt), divided by B, for m = 1 and k = 4 with five dampings. Only b changes. Dots mark practical resonance (the peak); the dashed curve joins the peaks."
    >
      <Plane x={[0, 4]} y={[0, 1.2]} equal={false} aspect={0.6} maxHeight={420} tickStep={[0.5, 0.2]} axisLabels={['ω', 'g']} label="Gain g(ω) = 1/√((4 − ω²)² + b²ω²) for ω from 0 to 4 and five dampings. Every curve starts at 0.25. Peak dots (ω_r, g_max): b = 0.5 at (1.9685, 1.0079); b = 1 at (1.8708, 0.5164); b = 2 at (1.4142, 0.2887); b = √8 at (0, 0.25) on the vertical axis; b = 4 has no peak. A dashed curve, the peak locus, joins the dots and ends at (0, 0.25). A dotted vertical line marks ω₀ = 2.">
        <VLine x={2} dotted series="lib-ink" />
        <Curve pts={locus} muted dashed width={1.75} />
        {curves.map((c, i) => (
          <Curve key={F102_B[i]} pts={c} {...(colours[i] ? { series: colours[i] } : { muted: true })} width={2.5} />
        ))}
        {peaks.map((p, i) => (p && colours[i] ? <SeriesDot key={F102_B[i]} at={p} series={colours[i]} r={5.5} /> : null))}
        <WideOnly min={480}>
          {[0, 1, 2].map((i) => {
            const p = peaks[i]
            return p ? (
              <PlaneText key={i} at={p} anchor="end" offset={[-9, i === 0 ? 4 : -9]} className="fill-ink text-[12px]">{`ω_r = ${fmt(p[0], 3)}`}</PlaneText>
            ) : null
          })}
          <PlaneText at={[0, 0.25]} anchor="start" offset={[10, -10]} className="fill-ink text-[12px]">ω_r = 0</PlaneText>
          <PlaneText at={[1.0, 0.82]} anchor="middle" className="fill-ink-muted text-[12px]">peak locus</PlaneText>
        </WideOnly>
        <PlaneText at={[2, 1.2]} anchor="start" offset={[6, 16]} className="fill-ink text-[12px]">ω₀ = 2</PlaneText>
      </Plane>
      <LegendList>
        {names.map((n, i) => (
          <li key={n} className="flex items-baseline gap-2">
            <span aria-hidden="true" className="inline-block h-0 w-5 align-middle" style={{ borderTop: `3px solid ${colours[i] ? `var(--${colours[i]})` : 'var(--color-ink-muted)'}` }} />
            <span>
              {n}
              {peaks[i] ? `: peak at ω_r = ${fmt(peaks[i]![0], 4)}, height ${fmt(peaks[i]![1], 4)}` : ': no peak (b² > 2mk), the gain only decreases'}
            </span>
          </li>
        ))}
        <MutedItem dashed>dashed grey: peak locus (ω_r(b), g_max(b)) for b from 0.5 to √8, ending at (0, 0.25); dotted vertical line: ω₀ = 2</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i10-1 ───────────────────────── */

const MODE_SHORT: Record<DriveMode, string> = { force: 'Force', spring: 'Spring', dashpot: 'Dashpot' }
const MODE_TEXT: Record<DriveMode, string> = {
  force: 'force on the mass: m x″ + b x′ + k x = cos(ωt), gain g = 1/|p(iω)|',
  spring: 'driven through the spring: the free end of the spring moves as cos(ωt), gain g = k/|p(iω)|',
  dashpot: 'driven through the dashpot: the free end of the dashpot moves as cos(ωt), gain g = bω/|p(iω)|',
}

function I101Fig() {
  const [s, setS] = useState<I101State>(I101_DEFAULT)
  const set = (k: 'm' | 'b' | 'k' | 'w') => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const info = useMemo(() => i101Info(s), [s])
  const gainCurve = useMemo(() => sampleFn((w) => driveGain(s.mode, s.m, s.b, s.k, w), 0, I101_W_MAX, 600), [s.mode, s.m, s.b, s.k])
  const phaseCurve = useMemo(() => sampleFn((w) => drivePhase(s.mode, s.m, s.b, s.k, w), 0, I101_W_MAX, 600), [s.mode, s.m, s.b, s.k])
  const top = useMemo(() => {
    let mx = 1
    for (const [, g] of gainCurve) if (Number.isFinite(g)) mx = Math.max(mx, g)
    if (info.peakGain !== null) mx = Math.max(mx, info.peakGain)
    return mx * 1.1
  }, [gainCurve, info.peakGain])
  const wave = useMemo(
    () => ({
      inp: sampleFn((t) => Math.cos(s.w * t), 0, I101_T_END, 800),
      out: sampleFn((t) => info.gain * Math.cos(s.w * t - info.phi), 0, I101_T_END, 800),
    }),
    [s.w, info.gain, info.phi],
  )
  const half = Math.max(1.1, Math.ceil(Math.max(1, info.gain) * 1.1 * 10) / 10)
  const reset = () => setS(I101_DEFAULT)
  const pText = `${sigText(info.re)} ${info.im < 0 ? '−' : '+'} ${sigText(Math.abs(info.im))} i`
  const noPeak = s.mode !== 'dashpot' && !info.hasPeak
  return (
    <Fig
      id="i10-1"
      number="10.3"
      kind="Interactive"
      title="Change how the system is driven and watch the gain, the phase lag and the practical resonance frequency."
      note="The same machine driven three ways. Gain is output amplitude divided by input amplitude; the diamond is the practical resonance. In the spring and force modes the peak slides left and vanishes as b grows; in the dashpot mode it stays at the natural frequency."
    >
      <ToolRow>
        <span className="flex items-center gap-2 text-sm text-ink-muted">
          Driven by
          <Toggle label="Driving mode" options={DRIVE_MODES.map((m) => ({ value: m.value, label: MODE_SHORT[m.value] }))} value={s.mode} onChange={(v) => setS((o) => ({ ...o, mode: v as DriveMode }))} />
        </span>
      </ToolRow>
      <p className="mt-2 text-sm text-ink-muted">{MODE_TEXT[s.mode]}</p>
      <ControlGrid>
        <ClampField label="Mass m" unit="kg" value={s.m} min={0.2} max={5} step={0.1} onChange={set('m')} format={(v) => fmt(v, 1)} />
        <ClampField label="Damping b" unit="kg/s" value={s.b} min={0.05} max={8} step={0.05} onChange={set('b')} format={(v) => fmt(v, 2)} />
        <ClampField label="Spring constant k" unit="N/m" value={s.k} min={0.5} max={20} step={0.5} onChange={set('k')} format={(v) => fmt(v, 1)} />
        <ClampField label="Driving frequency ω" unit="rad/s" value={s.w} min={0.1} max={6} step={0.05} onChange={set('w')} format={(v) => fmt(v, 2)} />
      </ControlGrid>
      <ToolRow>
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-5 space-y-6">
        <Panel title="gain g(ω)">
          <Plane x={[0, I101_W_MAX]} y={[0, top]} equal={false} aspect={0.42} maxHeight={260} axisLabels={['ω', 'g']} tickStep={[1, niceCeil(top / 5)]} label={`Gain against driving frequency ω from 0 to 6 for the current settings; the current ω = ${fmt(s.w, 2)} is marked with a dot at gain ${sig4(info.gain)}. ${info.hasPeak && info.omegaR !== null && info.peakGain !== null ? `The peak (diamond) is at ω_r = ${fmt(info.omegaR, 4)} with gain ${sig4(info.peakGain)}.` : 'There is no peak.'} Natural frequency ω₀ = ${fmt(info.omega0, 3)}.`}>
            {info.omega0 <= I101_W_MAX ? <VLine x={info.omega0} dotted series="lib-ink" /> : null}
            <Curve pts={gainCurve} series="lib-c1" width={2.75} />
            {info.hasPeak && info.omegaR !== null && info.peakGain !== null ? <Diamond at={[info.omegaR, info.peakGain]} series="lib-c1" /> : null}
            <SeriesDot at={[s.w, info.gain]} series="lib-ink" r={5.5} />
          </Plane>
        </Panel>
        <Panel title="phase lag φ(ω)">
          <Plane x={[0, I101_W_MAX]} y={[-Math.PI / 2, Math.PI]} equal={false} bare aspect={0.42} maxHeight={260} label={`Phase lag against driving frequency ω from 0 to 6, on the range −π/2 to π, with the current point ω = ${fmt(s.w, 2)}, φ = ${fmt(info.phi, 4)} radians.`}>
            <TickGrid xTicks={ticks(0, 6, 1)} yTicks={PHASE_TICKS} xLabel="ω" yLabel="φ" />
            {info.omega0 <= I101_W_MAX ? <VLine x={info.omega0} dotted series="lib-ink" /> : null}
            <Curve pts={phaseCurve} series="lib-c2" width={2.75} />
            <SeriesDot at={[s.w, info.phi]} series="lib-ink" r={5.5} />
          </Plane>
        </Panel>
        <Panel title="input cos(ωt) and steady-state response g cos(ωt − φ)">
          <Plane x={[0, I101_T_END]} y={[-half, half]} equal={false} aspect={0.34} maxHeight={220} axisLabels={['t', '']} tickStep={[1, half > 3 ? niceCeil(half / 3) : 1]} label={`Input cos(${fmt(s.w, 2)}t) and the steady-state response ${sig4(info.gain)} cos(${fmt(s.w, 2)}t − ${fmt(info.phi, 4)}) for t from 0 to 12.`}>
            <HLine y={0} dashed={false} />
            <Curve pts={wave.inp} series="lib-c3" width={2} />
            <Curve pts={wave.out} series="lib-c4" width={2.5} />
          </Plane>
        </Panel>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">gain curve; the diamond marks the practical resonance, the black dot the current ω</LegendItem>
        <LegendItem series="lib-c2">phase lag φ(ω) = atan2(bω, k − mω²) (the dashpot mode shows φ − π/2)</LegendItem>
        <LegendItem series="lib-c3">input cos(ωt)</LegendItem>
        <LegendItem series="lib-c4">steady-state response g cos(ωt − φ)</LegendItem>
        <MutedItem dashed>dotted vertical line (top two panels): the natural frequency ω₀ = √(k/m)</MutedItem>
      </LegendList>
      {noPeak ? note('No practical resonance: b² ≥ 2mk, the gain decreases from its value at ω = 0') : null}
      <StatGrid cols={3}>
        <Stat label="p(iω) = (k − mω²) + i bω" value={pText} />
        <Stat label="|p|" value={sig4(info.mag)} />
        <Stat label={`gain g (${MODE_SHORT[s.mode].toLowerCase()})`} value={sig4(info.gain)} emphasis />
        <Stat label="phase lag φ" value={`${fmt(info.phi, 4)} rad (${fmt(info.deg, 1)} degrees)`} />
        <Stat label="time lag φ/ω" value={fmt(info.timeLag, 4)} />
        <Stat label="natural frequency ω₀ = √(k/m)" value={fmt(info.omega0, 3)} />
        <Stat label="threshold √(2mk)" value={fmt(info.threshold, 3)} />
        <Stat
          label="practical resonance"
          value={
            s.mode === 'dashpot'
              ? `yes, ω_r = ω₀ = ${fmt(info.omega0, 4)}, peak gain 1.000`
              : info.hasPeak && info.omegaR !== null && info.peakGain !== null
                ? `yes, ω_r = ${fmt(info.omegaR, 4)}, peak gain ${sig4(info.peakGain)}`
                : 'no'
          }
        />
      </StatGrid>
      <Lines>
        <p className="text-ink-muted">Formulas: p = (k − mω²) + ibω; force g = 1/|p|, spring g = k/|p|, dashpot g = bω/|p|; φ = atan2(bω, k − mω²) (dashpot: minus π/2); ω_r = √(k/m − b²/(2m²)) when b² &lt; 2mk, peak = (1 or k)/(b√(k/m − b²/(4m²))).</p>
      </Lines>
    </Fig>
  )
}

/* ───────────────────────── f10-3 ───────────────────────── */

function F103Fig() {
  const curves = useMemo(() => F103_B.map((b) => ({ b, s: sampleFn((w) => f103Spring(b, w), 0, 4, 500), d: sampleFn((w) => f103Dash(b, w), 0, 4, 500) })), [])
  const xT = ticks(0, 4, 0.5, 1)
  const yT = ticks(0, 4.5, 0.5, 1)
  return (
    <Fig
      id="f10-3"
      number="10.4"
      title="Driven through the spring, the gain has a tall peak near the natural frequency that disappears for heavy damping; driven through the dashpot, the gain peaks at exactly ω₀ with height 1 for every damping."
      note="Gain (output amplitude divided by input amplitude) against driving frequency for the same mass and spring, driven through the spring or through the dashpot, for light damping b = 0.5 (left) and heavy damping b = 3 (right)."
    >
      <PanelGrid>
        {curves.map((c, i) => (
          <Panel key={c.b} title={`b = ${c.b}: ${i === 0 ? 'light damping' : 'heavy damping'}`}>
            <Plane x={[0, 4]} y={[0, 4.5]} equal={false} bare aspect={0.8} maxHeight={340} label={`Gain against driving frequency for m = 1, k = 4, b = ${c.b}, ω from 0 to 4, vertical range 0 to 4.5. Spring-driven gain: starts at 1, ${i === 0 ? 'peaks at 4.03 at ω = 1.9685 and equals 4 at ω = 2' : 'has no peak and decreases, equal to 0.6667 at ω = 2'}. Dashpot-driven gain: starts at 0, peaks at exactly 1 at ω = 2. Dotted lines at gain 1 and at ω₀ = 2.`}>
              <TickGrid xTicks={xT} yTicks={yT} xLabel="ω" yLabel="g" />
              <HLine y={1} dotted series="lib-ink" />
              <VLine x={2} dotted series="lib-ink" />
              <Curve pts={c.s} series="lib-c1" width={2.75} />
              <Curve pts={c.d} series="lib-c2" width={2.75} />
              {i === 0 ? <Diamond at={[1.9685, 4.0316]} series="lib-c1" /> : null}
              <Diamond at={[2, 1]} series="lib-c2" />
              <PlaneText at={[2, 4.5]} anchor="start" offset={[6, 28]} className="fill-ink text-[12px]">ω₀ = 2</PlaneText>
              {i === 0 ? (
                <PlaneText at={[1.9685, 4.0316]} anchor="end" offset={[-10, 4]} className="fill-ink text-[12px]">4.03</PlaneText>
              ) : (
                <PlaneText at={[0.2, 1]} anchor="start" offset={[0, -6]} className="fill-ink-muted text-[12px]">gain 1</PlaneText>
              )}
              <PlaneText at={[2, 1]} anchor="start" offset={[10, 18]} className="fill-ink text-[12px]">1</PlaneText>
            </Plane>
          </Panel>
        ))}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">driven through the spring, g = 4/√((4 − ω²)² + b²ω²): for b = 0.5 peak 4.03 at ω = 1.9685; for b = 3 no peak (g(0) = 1, g(2) = 0.6667, decreasing)</LegendItem>
        <LegendItem series="lib-c2">driven through the dashpot, g = bω/√((4 − ω²)² + b²ω²): peak exactly 1 at ω = 2 for both dampings</LegendItem>
        <MutedItem dashed>dotted lines: gain 1 and ω₀ = 2; diamonds mark the peaks</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i10-2 ───────────────────────── */

function I102Fig() {
  const [s, setS] = useState<I102State>(I102_DEFAULT)
  const [theta, setTheta] = useState(0.5)
  const player = usePlayer(theta, 1e9, 1.5, setTheta)
  const set = (k: keyof I102State) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const info = useMemo(() => i102Info(s), [s])
  const X = useMemo(() => niceCeil(1.15 * Math.max(s.V0, info.VL, info.VC)), [s.V0, info.VL, info.VC])
  const T2 = (4 * Math.PI) / s.w
  const curves = useMemo(() => {
    const mk = (pick: 'vin' | 'vr' | 'vl' | 'vc' | 'i', scale = 1) => sampleFn((t) => rlcInstant(info, s.V0, s.w * t)[pick] * scale, 0, T2, 500)
    return { vin: mk('vin'), vr: mk('vr'), vl: mk('vl'), vc: mk('vc'), i: mk('i', 100) }
  }, [info, s.V0, s.w, T2])
  const resp = useMemo(() => sampleFn((w) => currentAmp(s.R, s.L, info.C, s.V0, w), 0.25, I102_W_MAX, 700), [s.R, s.L, s.V0, info.C])
  const ph = useMemo(() => rlcPhasors(info, s.V0, theta), [info, s.V0, theta])
  const cursorT = (theta % (4 * Math.PI)) / s.w
  const reset = () => {
    player.stop()
    setS(I102_DEFAULT)
    setTheta(0.5)
  }
  const yI = (s.V0 / s.R) * 1.1
  const cur = (v: number) => sig4(v)
  return (
    <Fig
      id="i10-2"
      number="10.5"
      kind="Interactive"
      title="A series RLC circuit: watch the phasors, the voltages and the current as you change the driving frequency and the resistance."
      note="Phasor diagram (top left), voltage and current curves (right) and current amplitude against frequency (bottom left) for a series RLC circuit. V_R is in step with the current, V_L is a quarter cycle ahead and V_C a quarter cycle behind, so V_L and V_C point in opposite directions."
    >
      <ControlGrid>
        <ClampField label="Resistance R" unit="ohm" value={s.R} min={5} max={500} step={5} onChange={set('R')} format={(v) => fmt(v, 0)} />
        <ClampField label="Inductance L" unit="H" value={s.L} min={0.1} max={2} step={0.1} onChange={set('L')} format={(v) => fmt(v, 1)} />
        <ClampField label="Capacitance C" unit="µF" value={s.Cuf} min={20} max={500} step={10} onChange={set('Cuf')} format={(v) => fmt(v, 0)} />
        <ClampField label="Source amplitude V0" unit="V" value={s.V0} min={10} max={1000} step={10} onChange={set('V0')} format={(v) => fmt(v, 0)} />
        <ClampField label="Driving frequency ω" unit="rad/s" value={s.w} min={10} max={300} step={1} onChange={set('w')} format={(v) => fmt(v, 0)} />
      </ControlGrid>
      <ToolRow>
        <ActionButton onClick={player.toggle} pressed={player.playing}>
          {player.playing ? 'Animate: on (pause)' : 'Animate'}
        </ActionButton>
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="@container mt-5">
        <div className="grid grid-cols-1 gap-6 @min-[40rem]:grid-cols-2">
          <div className="min-w-0 space-y-6">
            <Panel title="phasors (rotating at ωt)">
              <Plane x={[-X, X]} y={[-X, X]} axisLabels={['Re', 'Im']} maxHeight={340} label={`Phasor diagram in the complex plane, scaled to ±${X}. Source V_in ${cur(s.V0)} V, resistor ${cur(info.VR)} V (in step with the current), inductor ${cur(info.VL)} V (a quarter cycle ahead), capacitor ${cur(info.VC)} V (a quarter cycle behind, opposite to the inductor), and the current ${cur(info.I0)} A times 100. A faint right triangle has legs |I|R and |I||S| and hypotenuse V0.`}>
                <Segment a={[0, 0]} b={ph.vr} className="stroke-ink-muted" dashed width={1.25} />
                <Segment a={ph.vr} b={ph.vin} className="stroke-ink-muted" dashed width={1.25} />
                <Arrow from={[0, 0]} to={ph.vin} series="lib-ink" width={2.5} />
                <Arrow from={[0, 0]} to={ph.vr} series="lib-c1" width={2.5} />
                <Arrow from={[0, 0]} to={ph.vl} series="lib-c2" width={2.5} />
                <Arrow from={[0, 0]} to={ph.vc} series="lib-c3" width={2.5} />
                <Arrow from={[0, 0]} to={ph.i} series="lib-c4" width={1.5} />
                <WideOnly min={380}>
                  <PlaneText at={ph.vin} anchor="start" offset={[6, -6]} className="fill-ink text-[12px]">V_in</PlaneText>
                  <PlaneText at={ph.vr} anchor="start" offset={[6, 12]} series="lib-c1">V_R</PlaneText>
                  <PlaneText at={ph.vl} anchor="start" offset={[6, -6]} series="lib-c2">V_L</PlaneText>
                  <PlaneText at={ph.vc} anchor="start" offset={[6, 14]} series="lib-c3">V_C</PlaneText>
                  <PlaneText at={ph.i} anchor="end" offset={[-6, -6]} series="lib-c4">I × 100 A</PlaneText>
                </WideOnly>
              </Plane>
            </Panel>
            <Panel title="current amplitude I0(ω)">
              <Plane x={[0, I102_W_MAX]} y={[0, yI]} equal={false} aspect={0.6} maxHeight={260} axisLabels={['ω', 'I0']} tickStep={[50, niceCeil(yI / 5)]} label={`Current amplitude in amperes against driving frequency ω from 0 to 300 rad/s, peaking at V0/R = ${cur(s.V0 / s.R)} A at ω₀ = ${cur(info.omega0)} rad/s (dotted line); the current ω = ${s.w} is marked with a dot at ${cur(info.I0)} A.`}>
                <VLine x={info.omega0} dotted series="lib-ink" />
                <Curve pts={resp} series="lib-c4" width={2.5} />
                <SeriesDot at={[s.w, info.I0]} series="lib-ink" r={5.5} />
              </Plane>
            </Panel>
          </div>
          <Panel title="voltages and current against time (I scaled × 100)">
            <Plane x={[0, T2]} y={[-X, X]} equal={false} aspect={1.05} maxHeight={560} axisLabels={['t', '']} label={`Source, resistor, inductor and capacitor voltages and the current times 100 against time over two periods, vertical range ±${X}. The current amplitude is ${cur(info.I0)} A.`}>
              <HLine y={0} dashed={false} />
              <Curve pts={curves.vin} series="lib-ink" width={2.25} />
              <Curve pts={curves.vr} series="lib-c1" width={2.25} />
              <Curve pts={curves.vl} series="lib-c2" width={2.25} />
              <Curve pts={curves.vc} series="lib-c3" width={2.25} />
              <Curve pts={curves.i} series="lib-c4" width={1.5} />
              <VLine x={cursorT} dotted series="lib-ink" />
            </Plane>
          </Panel>
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-ink">source V_in = V0 sin(ωt); the dotted line is the instant shown by the phasors</LegendItem>
        <LegendItem series="lib-c1">V_R, in step with the current</LegendItem>
        <LegendItem series="lib-c2">V_L, a quarter cycle ahead of the current</LegendItem>
        <LegendItem series="lib-c3">V_C, a quarter cycle behind the current</LegendItem>
        <LegendItem series="lib-c4">current I (shown × 100, label “I × 100 A”)</LegendItem>
        <MutedItem dashed>faint dashed right triangle: horizontal part |I|R, vertical part |I||S|, hypotenuse V0</MutedItem>
      </LegendList>
      {info.atResonance ? note('resonance: Z = R, phi = 0, V_L and V_C cancel') : null}
      {info.vcBig || info.vlBig ? note('voltage across this element is larger than the source') : null}
      <StatGrid cols={3}>
        <Stat label="S = Lω − 1/(Cω)" value={`${cur(info.S)} ohm`} />
        <Stat label="|Z| = √(R² + S²)" value={`${cur(info.Z)} ohm`} />
        <Stat label="phase angle φ = atan(S/R)" value={`${fmt(info.phi, 4)} rad (${fmt(info.deg, 1)} degrees), ${info.phase === 'in phase' ? 'current in phase with the source' : `current ${info.phase}`}`} />
        <Stat label="current amplitude I0" value={`${cur(info.I0)} A`} emphasis />
        <Stat label="|V_R| = R I0" value={`${cur(info.VR)} V`} />
        <Stat label="|V_L| = Lω I0" value={`${cur(info.VL)} V`} />
        <Stat label="|V_C| = I0/(Cω)" value={`${cur(info.VC)} V`} />
        <Stat label="ω₀ = 1/√(LC)" value={`${cur(info.omega0)} rad/s`} />
        <Stat label="Q = Lω₀/R" value={cur(info.Q)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f10-4 ───────────────────────── */

const R104 = [25, 100, 400] as const

function F104Fig() {
  const R = R104
  const peaks = ['20', '5', '1.25']
  const curves = useMemo(() => R104.map((r) => sampleFn((w) => currentAmp(r, 1, 1e-4, 500, w), 0, 300, 900)), [])
  return (
    <Fig
      id="f10-4"
      number="10.6"
      title="The current amplitude of a series RLC circuit always peaks at ω₀ = 100 rad/s; only the height V0/R and the width of the peak depend on R."
      note="Current amplitude against driving frequency for the series circuit with L = 1 H and C = 100 microfarad driven at 500 V amplitude. Only the resistance R changes between the curves."
    >
      <Plane x={[0, 300]} y={[0, 22]} equal={false} aspect={0.6} maxHeight={420} tickStep={[50, 2]} axisLabels={['ω', 'I0']} label="Current amplitude I0(ω) = V0/√(R² + (Lω − 1/(Cω))²) in amperes against ω from 0 to 300 rad/s for L = 1 H, C = 100 microfarad, V0 = 500 V. R = 25 ohm peaks at 20 A, R = 100 ohm at 5 A and R = 400 ohm at 1.25 A, all at ω₀ = 100 rad/s (dotted line). At ω = 50 and at ω = 200 the three curves equal 3.288, 2.774 and 1.170 A.">
        <VLine x={100} dotted series="lib-ink" />
        {curves.map((c, i) => (
          <Curve key={R[i]} pts={c} series={SER[i]} width={2.75} />
        ))}
        {[20, 5, 1.25].map((h, i) => (
          <SeriesDot key={h} at={[100, h]} series={SER[i]} r={5.5} />
        ))}
        <WideOnly min={420}>
          {[20, 5, 1.25].map((h, i) => (
            <PlaneText key={h} at={[100, h]} anchor="start" offset={[10, i === 0 ? 5 : -7]} className="fill-ink text-[12px]">{`${peaks[i]} A`}</PlaneText>
          ))}
        </WideOnly>
        <PlaneText at={[100, 22]} anchor="start" offset={[8, 28]} className="fill-ink text-[12px]">ω₀ = 1/√(LC) = 100</PlaneText>
      </Plane>
      <LegendList>
        {R.map((r, i) => (
          <LegendItem key={r} series={SER[i]}>
            R = {r} ohm: peak V0/R = {peaks[i]} A at ω = 100
          </LegendItem>
        ))}
        <MutedItem dashed>dotted line: ω₀ = 1/√(LC) = 100 rad/s; at ω = 50 and ω = 200 the curves equal 3.288, 2.774 and 1.170 A</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch10Visual({ id }: { id: string }) {
  switch (id) {
    case 'f10-1':
      return <F101Fig />
    case 'f10-2':
      return <F102Fig />
    case 'i10-1':
      return <I101Fig />
    case 'f10-3':
      return <F103Fig />
    case 'i10-2':
      return <I102Fig />
    case 'f10-4':
      return <F104Fig />
    default:
      return null
  }
}
