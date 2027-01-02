import { useId, useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { DragPoint, Plane, PlaneText, Poly, Ring, Segment } from '@/components/library/viz-kit'
import { Curve, HLine, VLine, sampleFn } from '@/components/library/plot-kit'
import { InlineMath } from '@/components/portable-text/math'
import { Dia, Term } from '../uc29/schem'
import { Arr, Axes, Clipped, DiodeSym, Dt, Fig, Frame, Gnd, Key, Marks, NumFld, Panel, PanelGrid, Res, T, Table, VSrc, Wire, WARN, fix, linTicks, type AxisTick, type Pt } from './shared'
import { Bjt, HatchDef, bjtPorts } from './bjt-symbols'
import {
  BETA_F,
  BIAS_DEFAULT,
  FIXED,
  TRACER_DEFAULT,
  VBE_PER_DECADE,
  baseCurrent,
  brokenU,
  fixedBetaSat,
  fixedCurve,
  fixedIb,
  fixedQ,
  loadLine,
  outputIc,
  sensitivity,
  solveBias,
  thevenin,
  tracerIc,
  tracerReadout,
  tracerYMax,
  overLimit,
  vbeForBase,
  type BiasParams,
  type Scheme,
  type TracerParams,
} from './math-ch04'

const SERIES4 = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const
const num = (v: number, d: number) => fix(v, d)

/* ───────────────────────── f4-1 : NPN and PNP structure ───────────────────────── */

function Layers({ kind, id }: { kind: 'npn' | 'pnp'; id: string }) {
  const n = kind === 'npn'
  const [e, b, c] = n ? ['N+', 'P', 'N'] : ['P+', 'N', 'P']
  const x0 = 20
  const u = 30
  const hatch = `url(#${id})`
  return (
    <g>
      <HatchDef id={id} />
      <rect x={x0} y={34} width={3 * u} height={34} style={{ fill: 'var(--lib-c1)', opacity: 0.3 }} />
      <rect x={x0 + 3 * u} y={34} width={u} height={34} style={{ fill: 'var(--lib-c2)', opacity: 0.3 }} />
      <rect x={x0 + 4 * u} y={34} width={4 * u} height={34} style={{ fill: 'var(--lib-c3)', opacity: 0.3 }} />
      <rect x={x0} y={34} width={8 * u} height={34} fill="none" strokeWidth={1.6} style={{ stroke: 'var(--color-ink)' }} />
      {/* depletion strips: base-emitter narrow, base-collector wide (reverse biased) */}
      <rect x={x0 + 3 * u - 4} y={34} width={8} height={34} fill={hatch} strokeWidth={1} style={{ stroke: 'var(--color-ink-muted)' }} />
      <rect x={x0 + 4 * u - 9} y={34} width={18} height={34} fill={hatch} strokeWidth={1} style={{ stroke: 'var(--color-ink-muted)' }} />
      <T x={x0 + 1.5 * u} y={56} bold role="c1">{e}</T>
      <T x={x0 + 3.5 * u} y={56} bold role="c2">{b}</T>
      <T x={x0 + 6 * u} y={56} bold role="c3">{c}</T>
      <T x={x0 + 1.5 * u} y={26} role="c1">emitter</T>
      <T x={x0 + 3.5 * u} y={26} role="c2">base</T>
      <T x={x0 + 6 * u} y={26} role="c3">collector</T>
      <Wire pts={[[x0 + 3 * u, 68], [x0 + 3 * u, 78]]} role="muted" w={1.2} />
      <Wire pts={[[x0 + 4 * u, 68], [x0 + 4 * u, 78]]} role="muted" w={1.2} />
      <T x={x0 + 3 * u + 2} y={91} anchor="end" role="muted" lh={13}>{['base-emitter', 'junction']}</T>
      <T x={x0 + 4 * u - 2} y={91} anchor="start" role="muted" lh={13}>{['base-collector', 'junction']}</T>
    </g>
  )
}

function F41() {
  const uid = useId().replace(/:/g, '')
  const pnp = bjtPorts([130, 190], 50, true)
  return (
    <Fig
      id="f4-1"
      number="4.1"
      evidence={['SYNTHESIS']}
      title="An NPN and a PNP transistor: three layers, two junctions, and the reference directions of the three currents."
      note="The base is drawn thin on purpose: most carriers injected by the emitter cross it and are collected, which is why I_C is nearly equal to I_E. Reference directions are chosen so that all three currents are positive in the forward active region."
    >
      <PanelGrid>
        <Panel title="NPN">
          <Frame w={280} h={320} maxWidth={360} label="NPN transistor: a bar of three layers, N+ emitter three units wide, thin P base one unit wide and N collector four units wide, with a thin depletion strip at each junction and a wider one at the base-collector junction. The circuit symbol has the emitter arrow pointing out. Reference currents: I_B of 12 microamperes into the base, I_C of 1.8 milliamperes into the collector, I_E of 1.812 milliamperes out of the emitter.">
            <Layers kind="npn" id={`${uid}-n`} />
            <Bjt at={[130, 190]} kind="npn" lead={50} />
            <T x={70} y={195} anchor="end">B</T>
            <T x={170} y={150} anchor="start">C</T>
            <T x={170} y={238} anchor="start">E</T>
            <Arr from={[20, 190]} to={[78, 190]} role="c3" />
            <T x={20} y={178} anchor="start" role="c3">IB = 12 μA</T>
            <Arr from={[158, 122]} to={[158, 156]} role="c3" />
            <T x={166} y={132} anchor="start" role="c3">IC = 1.8 mA</T>
            <Wire pts={[[158, 160], [158, 226]]} w={1.6} />
            <Arr from={[158, 222]} to={[158, 248]} role="c3" />
            <T x={166} y={262} anchor="start" role="c3">IE = 1.812 mA</T>
            <T x={14} y={298}>VBE ≈ 0.7 V (B positive)</T>
            <T x={14} y={314}>VCE &gt; 0.2 V in active region</T>
          </Frame>
        </Panel>
        <Panel title="PNP">
          <Frame w={280} h={320} maxWidth={360} label="PNP transistor: a bar of three layers, P+ emitter three units wide, thin N base one unit wide and P collector four units wide, with the same depletion strips. The circuit symbol has the emitter arrow pointing in. Reference currents: I_B out of the base, I_C out of the collector, I_E into the emitter.">
            <Layers kind="pnp" id={`${uid}-p`} />
            <Bjt at={[130, 190]} kind="pnp" flip lead={50} />
            <T x={70} y={195} anchor="end">B</T>
            <T x={170} y={150} anchor="start">E</T>
            <T x={170} y={238} anchor="start">C</T>
            <Arr from={[78, 190]} to={[20, 190]} role="c3" />
            <T x={20} y={178} anchor="start" role="c3">IB (out)</T>
            <Wire pts={[[pnp.e[0], pnp.e[1]], [158, 122]]} w={1.6} />
            <Arr from={[158, 122]} to={[158, 156]} role="c3" />
            <T x={166} y={132} anchor="start" role="c3">IE (in)</T>
            <Wire pts={[[pnp.c[0], pnp.c[1]], [158, 226]]} w={1.6} />
            <Arr from={[158, 222]} to={[158, 248]} role="c3" />
            <T x={166} y={262} anchor="start" role="c3">IC (out)</T>
            <T x={14} y={298}>VEB ≈ 0.7 V (E positive)</T>
            <T x={14} y={314}>VEC &gt; 0.2 V</T>
          </Frame>
        </Panel>
      </PanelGrid>
      <p className="mt-2 text-sm text-ink-muted">NPN example currents are those of Worked example 4.1; note I_E = I_C + I_B (1.8 + 0.012 = 1.812 mA). Hatched strips: depletion regions, the base-collector one wider because that junction is reverse biased.</p>
    </Fig>
  )
}

/* ───────────────────────── f4-2 : characteristics ───────────────────────── */

const IB_LEVELS = [10, 20, 30, 40]

function F42() {
  const vt1 = vbeForBase(1e-6)
  const vt10 = vbeForBase(10e-6)
  const inCurve = useMemo(() => sampleFn((v) => baseCurrent(v) * 1e6, 0.5, 0.75, 300), [])
  const vBreaks: number[] = useMemo(() => {
    const a: number[] = []
    for (let v = 0; v <= 2; v += 0.02) a.push(Number(v.toFixed(2)))
    for (let v = 2.2; v <= 20; v += 0.2) a.push(Number(v.toFixed(2)))
    return a
  }, [])
  const vceTicks: AxisTick[] = [-100, 0, 10, 20].map((v) => ({ v: brokenU(v), label: String(v).replace('-', '−') }))
  const yTicks = [0, 2, 4, 6, 8].map((v) => ({ v, label: String(v) }))
  const u02 = brokenU(0.2)
  return (
    <Fig
      id="f4-2"
      number="4.2"
      title="The input characteristic is a diode curve; the output characteristics are nearly flat lines at beta times the base current, tilted by the Early effect."
      note="Left: base current against base-emitter voltage, the exponential of a diode. Right: collector current against collector-emitter voltage for five fixed base currents; the slight upward tilt is the Early effect, and the dashed extensions meet on the negative axis at minus the Early voltage."
    >
      <PanelGrid>
        <Panel title="Input: I_B against V_BE">
          <Plane bare clip={false} equal={false} x={[0.5, 0.75]} y={[0, 60]} aspect={0.95} maxHeight={340} label={`Base current in microamperes against base-emitter voltage from 0.5 to 0.75 volt, I_B = (I_S / beta_F) exp(V_BE / V_T) with I_S 1e-14 A, beta_F 150, V_T 26 millivolt. Marked points: ${num(vt1, 4)} volt at 1 microampere and ${num(vt10, 4)} volt at 10 microamperes, ${num(VBE_PER_DECADE * 1e3, 1)} millivolt per decade.`}>
            <Axes x={[0.5, 0.75]} y={[0, 60]} xTicks={[0.5, 0.6, 0.7].map((v) => ({ v, label: String(v) }))} yTicks={[0, 20, 40, 60].map((v) => ({ v, label: String(v) }))} xGrid={[0.55, 0.65, 0.75]} xLabel="VBE (V)" yLabel="IB (μA)" />
            <Clipped>
              <Curve pts={inCurve} series="lib-c1" width={2.6} />
            </Clipped>
            <Segment a={[vt1, 1]} b={[vt10, 1]} className="stroke-ink" width={1.6} />
            <Segment a={[vt10, 1]} b={[vt10, 10]} className="stroke-ink" width={1.6} />
            <Marks pts={[[vt1, 1], [vt10, 10]]} series="lib-c2" r={4.5} titles={[`${num(vt1, 4)} V, 1 μA`, `${num(vt10, 4)} V, 10 μA`]} />
            <PlaneText at={[vt1, 1]} anchor="end" offset={[-8, -10]}>1 μA</PlaneText>
            <PlaneText at={[vt10, 10]} anchor="end" offset={[-8, -4]}>10 μA</PlaneText>
            <PlaneText at={[vt1, 1]} anchor="start" offset={[6, 34]}>59.9 mV</PlaneText>
            <PlaneText at={[vt1, 1]} anchor="start" offset={[6, 48]}>per decade</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Output: I_C against V_CE (broken axis)">
          <Plane bare clip={false} equal={false} x={[0, 1]} y={[0, 8]} aspect={0.95} maxHeight={340} label="Collector current in milliamperes against collector-emitter voltage, with the axis broken so that minus 110 to minus 5 volt takes a fifth of the width. Five curves for base currents 0, 10, 20, 30 and 40 microamperes, beta_F 150, Early voltage 100 volt: at 10 volt they sit at 0, 1.65, 3.30, 4.95 and 6.60 milliamperes. Dashed straight extensions of each active line meet at minus 100 volt on the axis. A dotted line marks V_CE(sat) at 0.2 volt and a shaded band marks the approach to the breakdown voltage.">
            <Axes x={[0, 1]} y={[0, 8]} xTicks={vceTicks} yTicks={yTicks} xGrid={[brokenU(5), brokenU(15)]} xLabel="VCE (V)" yLabel="IC (mA)" />
            <Clipped>
              <Poly pts={[[brokenU(18), 0], [1, 0], [1, 8], [brokenU(18), 8]]} series="lib-ink" opacity={0.1} width={0} />
              <Segment a={[0, 0]} b={[1, 0]} className="stroke-ink-muted" width={2} />
              {IB_LEVELS.map((ib, k) => (
                <g key={ib}>
                  <Segment a={[brokenU(-100), 0]} b={[brokenU(-5), (BETA_F * ib * 1e-3 * 0.95)]} className="stroke-ink-muted" width={1.2} dashed />
                  <Segment a={[brokenU(-5), BETA_F * ib * 1e-3 * 0.95]} b={[brokenU(2), BETA_F * ib * 1e-3 * 1.02]} className="stroke-ink-muted" width={1.2} dashed />
                  <Curve pts={vBreaks.map((v) => [brokenU(v), outputIc(ib * 1e-3, v)] as Pt)} series={SERIES4[k]} width={2.4} />
                </g>
              ))}
              <VLine x={u02} series="lib-ink" dotted />
            </Clipped>
            <Segment a={[brokenU(-5) - 0.012, -0.25]} b={[brokenU(-5) + 0.004, 0.25]} className="stroke-ink" width={1.6} />
            <Segment a={[brokenU(-5) - 0.004, -0.25]} b={[brokenU(-5) + 0.012, 0.25]} className="stroke-ink" width={1.6} />
            <Marks pts={[[brokenU(-100), 0]]} series="lib-c2" r={4} />
            <PlaneText at={[brokenU(-100), 0]} anchor="start" offset={[2, -10]}>−VA</PlaneText>
            <PlaneText at={[u02, 8]} anchor="end" offset={[-4, 14]}>saturation</PlaneText>
            <PlaneText at={[u02, 8]} anchor="start" offset={[4, 28]} className="fill-ink-muted text-[12px]">VCE(sat)</PlaneText>
            <PlaneText at={[brokenU(7), 6.9]} anchor="middle" offset={[0, 0]}>forward active</PlaneText>
            <PlaneText at={[brokenU(11), 0]} anchor="middle" offset={[0, -8]}>cutoff</PlaneText>
            <PlaneText at={[1, 8]} anchor="end" offset={[-3, 14]}>BV</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { role: 'c1', text: 'IB = 10 μA (input curve too)' },
          { role: 'c2', text: '20 μA' },
          { role: 'c3', text: '30 μA' },
          { role: 'c4', text: '40 μA' },
          { role: 'muted', text: '0 (along the axis); dashed: extensions to −VA', dashed: true },
        ]}
      />
      <p className="mt-2 text-sm text-ink-muted">Shaded band at the right of the output plot (above 18 V): towards BV_CEO (40 V for a 2N3904, not to scale). Left: the marked points are (0.6092 V, 1 μA) and (0.6691 V, 10 μA), {num(VBE_PER_DECADE * 1e3, 1)} mV per decade. At V_CE = 10 V the curves sit at {IB_LEVELS.map((ib) => num(outputIc(ib * 1e-3, 10), 2)).join(', ')} mA.</p>
    </Fig>
  )
}

/* ───────────────────────── i4-1 : curve tracer ───────────────────────── */

function I41() {
  const [p, setP] = useState<TracerParams>(TRACER_DEFAULT)
  const set = <K extends keyof TracerParams>(k: K) => (v: TracerParams[K]) => setP((o) => ({ ...o, [k]: v }))
  const n = Math.max(1, Math.min(p.steps, p.n))
  const yMax = tracerYMax(p)
  const r = tracerReadout({ ...p, n })
  const vMax = 20
  const grid = Array.from({ length: 11 }, (_, k) => k)
  const yTicks: AxisTick[] = grid.filter((k) => k % 2 === 0).map((k) => ({ v: (k * yMax) / 10, label: String(Number(((k * yMax) / 10).toPrecision(3))) }))
  const yGrid = grid.filter((k) => k % 2 === 1).map((k) => (k * yMax) / 10)
  const xTicks: AxisTick[] = [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20].map((v) => ({ v, label: String(v) }))
  const traces = useMemo(() => {
    const out: { n: number; pts: Pt[]; bad: boolean }[] = []
    for (let k = 0; k <= p.steps; k++) {
      const bad = overLimit(p, k)
      out.push({ n: k, bad, pts: bad ? [] : sampleFn((v) => tracerIc(p, k, v), 0, vMax, 400) })
    }
    return out
  }, [p])
  const icN = tracerIc(p, n, p.v)
  const icPrev = tracerIc(p, n - 1, p.v)
  const anyBad = traces.some((t) => t.bad)
  const fmtB = (v: number | null) => (v === null ? '—' : num(v, 1))
  return (
    <Fig
      id="i4-1"
      number="4.3"
      kind="Interactive"
      title="A curve tracer on your screen: read large-signal and small-signal beta, and see what the Early voltage and a step-zero error do to them."
      note="Each trace is one base-current step; the vertical cursor marks the collector-emitter voltage at which beta is read. Move the step-zero offset away from zero and watch beta_F change while beta_o stays put."
    >
      <ControlGrid>
        <NumFld label="Step size ΔIB" unit="μA" value={p.dIb} min={1} max={10} step={1} onChange={set('dIb')} />
        <NumFld label="Number of steps N" value={p.steps} min={1} max={10} step={1} onChange={(v) => setP((o) => ({ ...o, steps: Math.round(v), n: Math.min(o.n, Math.round(v)) }))} />
        <NumFld label="Selected step n" value={n} min={1} max={Math.max(2, p.steps)} accMax={p.steps} step={1} outsideMessage={`n must be between 1 and N = ${p.steps}`} onChange={(v) => setP((o) => ({ ...o, n: Math.max(1, Math.min(o.steps, Math.round(v))) }))} />
        <NumFld label="a" value={p.a} min={50} max={300} step={5} onChange={set('a')} />
        <NumFld label="b" unit="per mA" value={p.b} min={0} max={5} step={0.1} onChange={set('b')} />
        <NumFld label="Early voltage VA" unit="V" value={p.va} min={20} max={500} step={10} onChange={set('va')} />
        <NumFld label="Step-zero offset δ" unit="μA" value={p.delta} min={-2} max={2} step={0.1} onChange={set('delta')} />
        <NumFld label="Cursor voltage V" unit="V" value={p.v} min={0.5} max={20} step={0.5} onChange={set('v')} />
      </ControlGrid>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Toggle label="Early effect" value={p.noEarly ? 'off' : 'on'} onChange={(v) => set('noEarly')(v === 'off')} options={[{ value: 'on', label: 'Early effect on' }, { value: 'off', label: 'Ignore Early effect' }]} />
        <ResetButton onClick={() => setP(TRACER_DEFAULT)} />
      </div>
      <div className="mt-4">
        <Plane bare clip={false} equal={false} x={[0, 25]} y={[0, yMax]} aspect={0.8} maxHeight={420} label={`Curve-tracer display: collector current in milliamperes against collector-emitter voltage from 0 to 20 volts, on a ten by ten graticule with a vertical scale of ${num(yMax, 2)} milliamperes. ${p.steps + 1} traces for base-current steps 0 to ${p.steps}. The cursor is at ${num(p.v, 1)} volts; step ${n} carries ${num(icN, 3)} milliamperes there.`}>
          <Axes x={[0, 20]} y={[0, yMax]} xTicks={xTicks} yTicks={yTicks} xGrid={[]} yGrid={yGrid} xLabel="VCE (V)" yLabel="IC (mA)" />
          <Clipped>
            {traces.map((t) =>
              t.bad ? (
                <HLine key={t.n} y={yMax} series="lib-ink" dashed width={1.6} to={20} />
              ) : (
                <Curve key={t.n} pts={t.pts} series={t.n === n ? 'lib-c2' : 'lib-c1'} width={t.n === n ? 3.2 : 1.8} />
              ),
            )}
            <VLine x={p.v} series="lib-ink" dashed width={1.6} />
          </Clipped>
          {traces.map((t) =>
            t.bad ? null : (
              <PlaneText key={t.n} at={[20, tracerIc(p, t.n, 20)]} anchor="start" offset={[6, 4]} className="fill-ink-muted text-[12px]">
                {num(t.n * p.dIb, 0)} μA
              </PlaneText>
            ),
          )}
          {Number.isFinite(icN) ? <Marks pts={[[p.v, icN]]} series="lib-c2" r={5} titles={[`step ${n}: ${num(icN, 3)} mA`]} /> : null}
          {n >= 1 && Number.isFinite(icPrev) && Number.isFinite(icN) ? (
            <g>
              <Marks pts={[[p.v, icPrev]]} series="lib-c3" r={4} titles={[`step ${n - 1}: ${num(icPrev, 3)} mA`]} />
              <Segment a={[p.v + 0.5, icPrev]} b={[p.v + 0.5, icN]} className="stroke-[var(--lib-c3)]" width={2.4} />
            </g>
          ) : null}
          <DragPoint at={[p.v, Number.isFinite(icN) ? Math.min(icN, yMax) : 0]} onChange={(q) => set('v')(Math.max(0.5, Math.min(20, q[0])))} label="Cursor voltage" snap={0.5} step={0.5} series="lib-c2" />
        </Plane>
        <Key items={[{ role: 'c1', text: 'base-current steps' }, { role: 'c2', text: `selected step n = ${n}` }, { role: 'c3', text: 'adjacent step (gap = ΔIC)' }, { role: 'ink', text: 'cursor V', dashed: true }]} />
      </div>
      {anyBad ? <p role="alert" className={`mt-2 text-sm ${WARN}`}>Model limit: b × I_B must stay below 1; reduce b or the step size</p> : null}
      <StatGrid cols={3} className="mt-4">
        <Stat label={`I_C at step ${n}`} value={r.modelLimit ? '—' : `${num(r.ic, 3)} mA`} />
        <Stat label="β_F (computed from labels)" value={fmtB(r.betaComputed)} />
        <Stat label="β_F (true)" value={fmtB(r.betaTrue)} />
        <Stat label="β_o = ΔI_C/ΔI_B" value={fmtB(r.betaO)} />
        <Stat label="Error in β_F from step zero" value={r.errorPct === null ? '—' : `${r.errorPct >= 0.05 ? '+' : r.errorPct <= -0.05 ? '−' : '±'}${num(Math.abs(r.errorPct), 1)} %`} />
      </StatGrid>
      <div className="mt-2 space-y-1 text-sm text-ink" aria-live="polite">
        {r.modelLimit ? <p className={WARN}>Model limit: b × I_B must stay below 1; reduce b or the step size</p> : null}
        {!r.modelLimit && r.noBase ? <p className={WARN}>This step carries no base current; beta is not defined</p> : null}
        <p className="text-ink-muted">Labels show the nominal step current n·ΔI_B; the true base current is n·ΔI_B + δ. Example: with δ = 1.0 μA and everything else at default, n = 4 gives I_C = 150 × 0.021 × 1.05 = 3.3075 mA, β_F computed = 165.4, β_F true = 157.5, β_o = 157.5, error +5.0 %.</p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f4-3 : large-signal model ───────────────────────── */

function Model({ kind, label }: { kind: 'active' | 'sat' | 'cutoff'; label: string }) {
  const B: Pt = [16, 70]
  const C: Pt = [224, 36]
  const E: Pt = [224, 200]
  if (kind === 'cutoff') {
    return (
      <Frame w={240} h={230} maxWidth={320} label={label}>
        <Wire pts={[B, [50, 70]]} />
        <Wire pts={[C, [190, 36]]} />
        <Wire pts={[E, [190, 200]]} />
        <Term at={[50, 70]} />
        <Term at={[190, 36]} />
        <Term at={[190, 200]} />
        <T x={16} y={58}>B</T>
        <T x={224} y={24}>C</T>
        <T x={224} y={218}>E</T>
        <T x={120} y={122} role="muted">all three open</T>
      </Frame>
    )
  }
  return (
    <Frame w={240} h={230} maxWidth={320} label={label}>
      <Wire pts={[B, [70, 70]]} />
      <DiodeSym a={[70, 70]} b={[70, 108]} />
      <Wire pts={[[70, 108], [70, 128]]} />
      <VSrc at={[70, 140]} r={12} plus="up" role="c2" />
      <Wire pts={[[70, 152], [70, 200]]} />
      <Wire pts={[[70, 200], E]} />
      <Wire pts={[C, [168, 36]]} />
      {kind === 'active' ? (
        <g>
          <Wire pts={[[168, 36], [168, 100]]} />
          <Dia at={[168, 118]} r={18} role="c1" kind="i" dir={[0, 1]} />
          <Wire pts={[[168, 136], [168, 200]]} />
          <T x={192} y={122} anchor="start" role="c1">βF IB</T>
        </g>
      ) : (
        <g>
          <Wire pts={[[168, 36], [168, 106]]} />
          <VSrc at={[168, 118]} r={12} plus="up" role="c2" />
          <Wire pts={[[168, 130], [168, 200]]} />
          <T x={186} y={122} anchor="start" role="c2">0.2 V</T>
        </g>
      )}
      <Dt at={[70, 200]} r={2.4} />
      <T x={16} y={58}>B</T>
      <T x={224} y={24}>C</T>
      <T x={224} y={218}>E</T>
      <T x={84} y={94} anchor="start">diode</T>
      <T x={86} y={144} anchor="start" role="c2">0.7 V</T>
    </Frame>
  )
}

function F43() {
  const box = (text: string) => <p className="mx-auto mt-1 max-w-[320px] rounded-sm border border-line px-3 py-1.5 text-sm text-ink">{text}</p>
  return (
    <Fig
      id="f4-3"
      number="4.4"
      title="The common-emitter large-signal model: one simple circuit for each region of operation."
      note="Assume a region, replace the transistor by that region's model, solve the linear circuit, and check the condition under the panel; if it fails, try the next region."
    >
      <PanelGrid cols={1}>
        <Panel title="(a) Forward active">
          <Model kind="active" label="Forward-active model: base to emitter through an ideal diode in series with a 0.7 volt source; a dependent current source beta_F times I_B from collector to emitter." />
          {box('valid if IB > 0 and VCE > 0.2 V')}
          <p className="mt-1 text-center text-sm text-ink-muted">Worked example 4.2, V_B = 1.5 V: V_E = 0.8 V, I_E = 0.533 mA, V_C = 6.37 V, V_CE = 5.57 V.</p>
        </Panel>
        <Panel title="(b) Saturation">
          <Model kind="sat" label="Saturation model: base to emitter through an ideal diode in series with a 0.7 volt source; a 0.2 volt source from collector to emitter." />
          {box('valid if IC < βF IB')}
          <p className="mt-1 text-center text-sm text-ink-muted">Worked example 4.2, V_B = 3.0 V: V_E = 2.3 V, V_C = 2.5 V, I_C = 1.103 mA, I_B = 0.430 mA, forced beta 2.56.</p>
        </Panel>
        <Panel title="(c) Cutoff">
          <Model kind="cutoff" label="Cutoff model: the base, collector and emitter terminals are not connected to each other." />
          {box('valid if VBE < about 0.5 V')}
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f4-4 : Q-point slides along the load line ───────────────────────── */

function F44() {
  const qs = [100, 150, 250].map((b) => ({ b, ...fixedQ(b) }))
  const betaSat = fixedBetaSat()
  const icSat = (FIXED.vcc - 0.2) / FIXED.rc
  const swingLo = qs[1].vce - 0.2
  const swingHi = FIXED.vcc - qs[1].vce
  const offA = 0.32
  const yOnLine = (v: number) => (FIXED.vcc - v) / FIXED.rc
  const curves = useMemo(() => [100, 150, 250, 300].map((b) => sampleFn((v) => fixedCurve(b, v), 0, 13, 400)), [])
  return (
    <Fig
      id="f4-4"
      number="4.5"
      title="With fixed base bias, the Q-point slides along the load line as beta changes, and runs into saturation."
      note={`The straight line is everything the external circuit allows; each curve is what one transistor does with ${num(fixedIb() * 1e3, 2)} μA of base current. The Q-point is their intersection, and it depends directly on beta.`}
    >
      <Plane bare clip={false} equal={false} x={[0, 13]} y={[0, 6]} aspect={0.75} maxHeight={400} label={`Output characteristics for I_B of ${num(fixedIb() * 1e3, 2)} microamperes with beta_F 100, 150, 250 and a dotted curve for 300, and the load line from 5.455 milliamperes at 0 volt to 12 volts at 0 milliamperes. Q-points: ${qs.map((q) => `beta ${q.b}: ${num(q.vce, 3)} volt, ${num(q.ic, 3)} milliampere`).join('; ')}. The beta 300 curve meets the load line only in saturation near 0.2 volt and 5.364 milliamperes.`}>
        <Axes x={[0, 13]} y={[0, 6]} xTicks={[0, 2, 4, 6, 8, 10, 12].map((v) => ({ v, label: String(v) }))} yTicks={[0, 1, 2, 3, 4, 5, 6].map((v) => ({ v, label: String(v) }))} xLabel="VCE (V)" yLabel="IC (mA)" />
        <Clipped>
          <VLine x={0.2} series="lib-ink" dotted />
          {curves.map((pts, k) => (
            <Curve key={k} pts={pts} series={SERIES4[k]} width={2.4} dotted={k === 3} />
          ))}
          <Segment a={[0, yOnLine(0)]} b={[12, 0]} className="stroke-ink" width={3.2} />
          <Segment a={[0.2, yOnLine(0.2) + offA]} b={[qs[1].vce, yOnLine(qs[1].vce) + offA]} className="stroke-ink" width={1.6} />
          <Segment a={[qs[1].vce, yOnLine(qs[1].vce) + offA]} b={[12, yOnLine(12) + offA]} className="stroke-ink" width={1.6} />
          <Segment a={[0.2, yOnLine(0.2) + offA - 0.12]} b={[0.2, yOnLine(0.2) + offA + 0.12]} className="stroke-ink" width={1.6} />
          <Segment a={[12, offA - 0.12]} b={[12, offA + 0.12]} className="stroke-ink" width={1.6} />
          <Segment a={[qs[1].vce, yOnLine(qs[1].vce) + offA - 0.12]} b={[qs[1].vce, yOnLine(qs[1].vce) + offA + 0.12]} className="stroke-ink" width={1.6} />
        </Clipped>
        {qs.map((q, k) => (
          <Marks key={`m${q.b}`} pts={[[q.vce, q.ic]]} series={SERIES4[k]} r={5.5} titles={[`beta ${q.b}: ${num(q.vce, 3)} V, ${num(q.ic, 3)} mA`]} />
        ))}
        {qs.map((q, k) => (
          <PlaneText key={q.b} at={[q.vce, q.ic]} anchor={k === 2 ? 'start' : 'end'} offset={[k === 2 ? 9 : -9, k === 2 ? 16 : -9]} series={SERIES4[k]}>{`Q${q.b}`}</PlaneText>
        ))}
        <Ring at={[0.2, icSat]} series="lib-c4" r={6} width={2.2} />
        <PlaneText at={[0.2, icSat]} anchor="start" offset={[12, -9]} series="lib-c4">saturated</PlaneText>
        <PlaneText at={[0.2, 0]} anchor="start" offset={[5, -8]} className="fill-ink-muted text-[12px]">0.2 V</PlaneText>
        <PlaneText at={[(0.2 + qs[1].vce) / 2, yOnLine((0.2 + qs[1].vce) / 2) + offA]} anchor="middle" offset={[0, -8]}>{`swing ${num(swingLo, 3)} V`}</PlaneText>
        <PlaneText at={[(qs[1].vce + 12) / 2, yOnLine((qs[1].vce + 12) / 2) + offA]} anchor="middle" offset={[4, -8]}>{`${num(swingHi, 3)} V`}</PlaneText>
      </Plane>
      <Key items={[{ role: 'ink', text: 'load line (VCC = 12 V, RC = 2.2 kΩ)' }, { role: 'c1', text: 'βF = 100' }, { role: 'c2', text: '150' }, { role: 'c3', text: '250' }, { role: 'c4', text: '300 (dotted)', dashed: true }]} />
      <div className="mt-3">
        <Table
          caption="Q-points of Worked example 4.5"
          head={['Transistor', 'VCE (V)', 'IC (mA)']}
          rows={[...qs.map((q) => [`Q${q.b}: βF = ${q.b}`, num(q.vce, 3), num(q.ic, 3)]), [`βF = 300 (saturated, model value)`, '0.2', num(icSat, 3)]]}
        />
      </div>
      <p className="mt-2 text-sm text-ink-muted">R_B = 620 kΩ gives I_B = {num(fixedIb() * 1e3, 2)} μA; the load line is I_C = (12 − V_CE)/2.2 kΩ. The arrows on the load line show the swing available at β_F = 150: {num(swingLo, 3)} V toward 0.2 V and {num(swingHi, 3)} V toward 12 V. With β_F = 300 the drive is 5.468 mA, above the {num(icSat, 3)} mA the circuit can carry; saturation begins at β_F = {num(betaSat, 1)}. The hollow circle is the saturation-model point (0.2 V, {num(icSat, 3)} mA); the dotted curve, with its soft knee, reaches the load line slightly to the right of it.</p>
    </Fig>
  )
}

/* ───────────────────────── f4-5 : three bias circuits and Thevenin ───────────────────────── */

type Cfg = 'fixed' | 'single' | 'divider' | 'thevenin'

function BiasSchematic({ cfg, label }: { cfg: Cfg; label: string }) {
  const T0: Pt = [140, 130]
  const pr = bjtPorts(T0, 30)
  const hasRe = cfg !== 'fixed'
  return (
    <Frame w={240} h={252} maxWidth={320} label={label}>
      <Wire pts={[[40, 20], [220, 20]]} />
      <T x={40} y={12} anchor="start">+VCC = 15 V</T>
      {/* collector */}
      <Res a={[pr.c[0], 20]} b={[pr.c[0], 88]} role="c2" />
      <Wire pts={[[pr.c[0], 88], pr.c]} />
      <T x={pr.c[0] + 8} y={50} anchor="start">RC</T>
      <T x={pr.c[0] + 8} y={64} anchor="start">6.8 kΩ</T>
      <Bjt at={T0} kind="npn" lead={30} />
      {/* emitter */}
      {hasRe ? (
        <g>
          <Res a={pr.e} b={[pr.e[0], 205]} role="c2" />
          <Gnd at={[pr.e[0], 205]} />
          <T x={pr.e[0] + 8} y={176} anchor="start">RE</T>
          <T x={pr.e[0] + 8} y={190} anchor="start">1.0 kΩ</T>
        </g>
      ) : (
        <g>
          <Wire pts={[pr.e, [pr.e[0], 200]]} />
          <Gnd at={[pr.e[0], 200]} />
        </g>
      )}
      {/* base network */}
      {cfg === 'fixed' || cfg === 'single' ? (
        <g>
          <Wire pts={[[60, 20], [60, 30]]} />
          <Res a={[60, 30]} b={[60, 100]} role="c1" />
          <Wire pts={[[60, 100], [60, 130], pr.b]} />
          <T x={52} y={58} anchor="end">{cfg === 'fixed' ? 'RB' : 'R2'}</T>
          <T x={52} y={72} anchor="end">{cfg === 'fixed' ? '' : '1595 kΩ'}</T>
        </g>
      ) : null}
      {cfg === 'divider' ? (
        <g>
          <Wire pts={[[60, 20], [60, 30]]} />
          <Res a={[60, 30]} b={[60, 100]} role="c1" />
          <Wire pts={[[60, 100], [60, 130], pr.b]} />
          <Dt at={[60, 130]} r={2.6} />
          <Res a={[60, 130]} b={[60, 200]} role="c1" />
          <Gnd at={[60, 200]} />
          <T x={52} y={58} anchor="end">R2</T>
          <T x={52} y={72} anchor="end">82 kΩ</T>
          <T x={52} y={160} anchor="end">R1</T>
          <T x={52} y={174} anchor="end">11 kΩ</T>
        </g>
      ) : null}
      {cfg === 'thevenin' ? (
        <g>
          <Res a={[34, 130]} b={pr.b} role="c3" />
          <Wire pts={[[34, 130], [34, 150]]} />
          <VSrc at={[34, 162]} r={12} plus="up" role="c3" />
          <Wire pts={[[34, 174], [34, 196]]} />
          <Gnd at={[34, 196]} />
          <T x={46} y={116} anchor="start" role="c3">RTH</T>
          <T x={52} y={168} anchor="start" role="c3">VTH</T>
        </g>
      ) : null}
      <T x={pr.b[0] + 6} y={118} anchor="end">B</T>
    </Frame>
  )
}

function F45() {
  const rth = (82 * 11) / 93
  const vth = (15 * 11) / 93
  const sSingle = sensitivity(1595, 1, 150)
  const sDiv = sensitivity(rth, 1, 150)
  return (
    <Fig
      id="f4-5"
      number="4.6"
      title="Three bias circuits, and the Thevenin reduction that turns the voltage divider into the same form as the others."
      note="Seen from the base, the divider and supply are a single source V_TH behind a resistance R_TH. Because V_TH can be made small, R_TH can be made small compared with (β_F + 1) R_E, which is what makes the collector current nearly independent of beta."
    >
      <PanelGrid>
        <Panel title="(a) Fixed bias">
          <BiasSchematic cfg="fixed" label="Fixed bias: resistor R_B from the 15 volt supply to the base, R_C of 6.8 kilohms from the supply to the collector, emitter to ground." />
          <p className="mt-1 text-sm text-ink-muted">V_TH = V_CC, R_TH = R_B, R_E = 0</p>
        </Panel>
        <Panel title="(b) Single resistor + R_E">
          <BiasSchematic cfg="single" label="Single base resistor of 1595 kilohms from the supply to the base with a 1.0 kilohm emitter resistor; collector resistor 6.8 kilohms." />
          <p className="mt-1 text-sm text-ink-muted">V_TH = 15 V, R_TH = 1595 kΩ; S = {num(sSingle, 3)} at β_F = 150</p>
        </Panel>
        <Panel title="(c) Divider + R_E">
          <BiasSchematic cfg="divider" label="Voltage divider: R2 of 82 kilohms from the supply to the base and R1 of 11 kilohms from the base to ground, emitter resistor 1.0 kilohm, collector resistor 6.8 kilohms." />
          <p className="mt-1 text-sm text-ink-muted">S = {num(sDiv, 3)} at β_F = 150</p>
          <p className="mt-1 text-sm text-ink">↓ Thevenin: V_TH = V_CC R_1/(R_1 + R_2), R_TH = R_1 R_2/(R_1 + R_2)</p>
        </Panel>
        <Panel title="(d) Thevenin equivalent of (c)">
          <BiasSchematic cfg="thevenin" label={`Thevenin equivalent of the divider: a source V_TH of ${num(vth, 3)} volts in series with R_TH of ${num(rth, 2)} kilohms driving the base.`} />
          <p className="mt-1 text-sm text-ink-muted">V_TH = 15 × 11/93 = {num(vth, 3)} V in series with R_TH = 82 ∥ 11 = {num(rth, 2)} kΩ</p>
        </Panel>
      </PanelGrid>
      <p className="mt-4 text-sm text-ink">
        All three: <InlineMath latex="I_C = \dfrac{\beta_F (V_{TH} - V_{BE})}{R_{TH} + (\beta_F + 1) R_E}" />. Sensitivity <InlineMath latex="S = \dfrac{R_{TH} + R_E}{R_{TH} + (\beta_F + 1) R_E}" />: S = {num(sSingle, 3)} for (b), S = {num(sDiv, 3)} for (c).
      </p>
    </Fig>
  )
}

/* ───────────────────────── i4-2 : bias-stability explorer ───────────────────────── */

const SCHEME_NAME: Record<Scheme, string> = { fixed: 'fixed bias', single: 'single resistor + RE', divider: 'divider + RE' }
const REGION_TEXT = { active: 'active', saturated: 'saturated', cutoff: 'cut off', edge: 'edge of saturation' } as const

function I42() {
  const [p, setP] = useState<BiasParams>(BIAS_DEFAULT)
  const set = <K extends keyof BiasParams>(k: K) => (v: BiasParams[K]) => setP((o) => ({ ...o, [k]: v }))
  const sol = solveBias(p)
  const ll = loadLine(p)
  const reEff = thevenin(p).re
  const yTop = (1.1 * p.vcc) / (p.rc + reEff)
  const betaPts = useMemo(() => Array.from({ length: 61 }, (_, k) => 50 * 8 ** (k / 60)), [])
  const curves = useMemo(
    () => (['fixed', 'single', 'divider'] as const).map((s) => betaPts.map((b) => [Math.log10(b), solveBias({ ...p, scheme: s, beta: b }).ic] as Pt)),
    [p, betaPts],
  )
  const yTop2 = Math.max(0.5, ...curves.flat().map((q) => q[1])) * 1.1
  const ibCurve = useMemo(() => sampleFn((v) => sol.ib * p.beta * (1 - Math.exp(-v / 0.1)), 0, p.vcc, 200), [sol.ib, p.beta, p.vcc])
  const ic = (v: number) => num(v, 3)
  const status =
    sol.region === 'saturated'
      ? p.scheme === 'fixed'
        ? 'saturated: base drive far exceeds what R_C allows'
        : 'saturated'
      : sol.region === 'cutoff'
        ? 'cut off: V_TH does not exceed V_BE'
        : sol.region === 'edge'
          ? 'edge of saturation'
          : 'active'
  const betaTicks: AxisTick[] = [50, 100, 200, 400].map((b) => ({ v: Math.log10(b), label: String(b) }))
  const colours: Record<Scheme, (typeof SERIES4)[number]> = { fixed: 'lib-c1', single: 'lib-c2', divider: 'lib-c3' }
  return (
    <Fig
      id="i4-2"
      number="4.7"
      kind="Interactive"
      title="Bias-stability explorer: drag beta from 50 to 400 and watch which bias circuit holds its Q-point."
      note="Left: the load line with the Q-point for the chosen circuit and beta. Right: collector current against beta for all three circuits. The divider curve is almost flat because the base voltage, not the base current, is held fixed."
    >
      <div className="flex flex-wrap items-center gap-3">
        <Toggle
          label="Bias scheme"
          value={p.scheme}
          onChange={(v) => set('scheme')(v as Scheme)}
          options={[{ value: 'fixed', label: 'Fixed' }, { value: 'single', label: 'Single R + RE' }, { value: 'divider', label: 'Divider + RE' }]}
        />
        <ResetButton onClick={() => setP(BIAS_DEFAULT)} />
      </div>
      <div className="mt-4">
        <ControlGrid>
          <NumFld label="βF" value={p.beta} min={50} max={400} step={1} onChange={set('beta')} />
          <NumFld label="VCC" unit="V" value={p.vcc} min={5} max={30} step={0.5} onChange={set('vcc')} />
          <NumFld label="RC" unit="kΩ" value={p.rc} min={0.5} max={20} step={0.1} onChange={set('rc')} />
          <NumFld label="RE" unit="kΩ" value={p.scheme === 'fixed' ? 0 : p.re} min={0} max={5} step={0.1} inactive={p.scheme === 'fixed'} onActivate={() => p.scheme === 'fixed' && set('scheme')('single')} onChange={set('re')} />
          {p.scheme === 'divider' ? (
            <>
              <NumFld label="R1" unit="kΩ" value={p.r1} min={1} max={200} step={0.5} onChange={set('r1')} />
              <NumFld label="R2" unit="kΩ" value={p.r2} min={1} max={500} step={1} onChange={set('r2')} />
            </>
          ) : (
            <NumFld label="RB" unit="kΩ" value={p.rb} min={10} max={3000} step={5} onChange={set('rb')} />
          )}
          <NumFld label="VBE" unit="V" value={p.vbe} min={0.5} max={0.8} step={0.01} onChange={set('vbe')} />
        </ControlGrid>
      </div>
      <PanelGrid>
        <Panel title="Load line and Q-point">
          <Plane equal={false} x={[0, p.vcc]} y={[0, yTop]} aspect={0.9} maxHeight={320} axisLabels={['VCE (V)', 'IC (mA)']} label={`Load line V_CE = V_CC − I_C (R_C + R_E (β+1)/β) from ${num(ll.iIntercept, 2)} milliamperes at 0 volt to ${num(p.vcc, 1)} volts at 0 milliamperes, with the Q-point at ${num(sol.vce, 2)} volts and ${num(sol.ic, 3)} milliamperes (${REGION_TEXT[sol.region]}).`}>
            <Poly pts={[[0, 0], [0.2, 0], [0.2, yTop], [0, yTop]]} series="lib-ink" opacity={0.12} width={0} />
            <Curve pts={ibCurve} series="lib-c1" width={2} />
            <Segment a={[0, ll.iIntercept]} b={[p.vcc, 0]} className="stroke-ink" width={2.6} />
            <Marks pts={[[sol.vce, sol.ic]]} series="lib-c2" r={6} titles={[`Q: ${num(sol.vce, 2)} V, ${ic(sol.ic)} mA`]} />
          </Plane>
          <Key items={[{ role: 'ink', text: 'load line' }, { role: 'c1', text: 'output curve for the base current of this Q-point' }, { role: 'c2', text: 'Q-point' }]} />
        </Panel>
        <Panel title="IC against βF (all three circuits)">
          <Plane bare clip={false} equal={false} x={[Math.log10(50), Math.log10(400)]} y={[0, yTop2]} aspect={0.9} maxHeight={320} label={`Collector current in milliamperes against beta on a logarithmic axis from 50 to 400, for fixed bias, single resistor and divider. The selected scheme, ${SCHEME_NAME[p.scheme]}, is drawn solid; its marker is at beta ${p.beta}, ${num(sol.ic, 3)} milliamperes.`}>
            <Axes x={[Math.log10(50), Math.log10(400)]} y={[0, yTop2]} xTicks={betaTicks} yTicks={linTicks(0, yTop2, 4)} xLabel="βF" yLabel="IC (mA)" />
            <Clipped>
              {(['fixed', 'single', 'divider'] as const).map((s, k) => (
                <Curve key={s} pts={curves[k]} series={colours[s]} width={s === p.scheme ? 3 : 1.6} opacity={s === p.scheme ? 1 : 0.35} />
              ))}
            </Clipped>
            <Marks pts={[[Math.log10(p.beta), sol.ic]]} series={colours[p.scheme]} r={6} titles={[`β ${p.beta}: ${ic(sol.ic)} mA`]} />
          </Plane>
          <Key items={[{ role: 'c1', text: 'fixed' }, { role: 'c2', text: 'single R + RE' }, { role: 'c3', text: 'divider + RE' }]} />
        </Panel>
      </PanelGrid>
      <StatGrid cols={3} className="mt-4">
        <Stat label="Thevenin" value={`V_TH = ${num(sol.vth, 3)} V, R_TH = ${num(sol.rth, 2)} kΩ`} />
        <Stat label="I_C" value={`${ic(sol.ic)} mA`} />
        <Stat label="V_CE" value={`${num(sol.vce, 2)} V`} />
        <Stat label="V_CG (collector to ground)" value={`${num(sol.vcg, 2)} V`} />
        <Stat label="Region" value={REGION_TEXT[sol.region]} />
        <Stat label="S" value={sol.s === null ? 'S not defined outside the active region' : num(sol.s, 3)} />
        <Stat label={`I_C(400)/I_C(50), ${SCHEME_NAME[p.scheme]}`} value={num(sol.ratio, 2)} />
      </StatGrid>
      <div className="mt-2 space-y-1 text-sm" aria-live="polite">
        {sol.region !== 'active' ? <p className={WARN}>{status}</p> : null}
        {p.scheme === 'fixed' ? <p className="text-ink-muted">Fixed bias: R_E is forced to 0.</p> : null}
      </div>
    </Fig>
  )
}

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'f4-1':
      return <F41 />
    case 'f4-2':
      return <F42 />
    case 'i4-1':
      return <I41 />
    case 'f4-3':
      return <F43 />
    case 'f4-4':
      return <F44 />
    case 'f4-5':
      return <F45 />
    case 'i4-2':
      return <I42 />
    default:
      return null
  }
}
