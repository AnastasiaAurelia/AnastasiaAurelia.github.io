import { useMemo, useState, type ReactNode } from 'react'
import { ChartFrame, ControlGrid, ResetButton, SliderField, Stat, StatGrid, linear, niceTicks } from '@/components/long-form/chart-kit'
import { FnPlot, Plane, PlaneText, PolyLine, fmt, fmtTrim } from '@/components/library/viz-kit'
import { InlineMath } from '@/components/portable-text/math'
import { Ladder, StdCircuit } from './ladder'
import { Arr, Dt, Fig, Frame, Key, PDot, Panel, PanelGrid, Res, T, Table, VSrc, WARN, Wire, col, type Role } from './shared'
import { BRIDGE2, loadPoint, networkI, pMax, powerF26, solveBridge2, superposition, thevenin } from './math-ch02'

/* ───────────────────────── f2-1 ───────────────────────── */

const FR = ['0', '5/3', '7/6', '1/2', '1', '3/2']

function F21() {
  const s = useMemo(() => solveBridge2(BRIDGE2), [])
  const iExact = ['−8/3', ...FR.slice(1)]
  return (
    <Fig
      id="f2-1"
      number="2.1"
      title="A bridge of five resistors and one source has six elements, four nodes and twelve unknowns."
      note="Every element is labelled with the current entering its + terminal. The twelve unknowns are the six voltages and six currents; the table shows the solution used in the text."
    >
      <Ladder
        mode="labels"
        label="Bridge circuit with nodes A (top left), B (middle left), D (middle right) and C (bottom, ground). Voltage source V0 of 12 volts has its plus terminal at A and minus at C, on the far left, with current i0 entering the plus terminal. R1 of 3 kilo-ohms joins A to B, R2 of 6 kilo-ohms joins B to C, R3 of 2 kilo-ohms joins B to D, R4 of 6 kilo-ohms joins A to D and R5 of 4 kilo-ohms joins D to C. Every element shows its voltage v with plus at the tail of the current arrow and its current i entering the plus terminal."
      />
      <p className="mt-2 text-center text-sm text-ink-muted">
        R₁ = 3, R₂ = 6, R₃ = 2, R₄ = 6, R₅ = 4 kΩ; V₀ = 12 V
      </p>
      <div className="mt-3">
        <Table
          caption="Solved element voltages and currents"
          head={['Element', 'v (V)', 'i (mA)']}
          rows={s.v.map((v, k) => [k === 0 ? 'V₀' : `R${'₁₂₃₄₅'[k - 1]}`, fmt(v, 0), `${iExact[k]} (${fmt(s.i[k], 3)})`])}
        />
      </div>
      <p className="mt-3 rounded-sm border border-line-strong px-3 py-2 text-sm text-ink">
        b = 6, n = 4. Unknowns: 12 = 6 element voltages + 6 element currents. Equations: 12 = 6 element laws + 3 KCL + 3 KVL.
      </p>
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

function F22() {
  const s = useMemo(() => solveBridge2({ ...BRIDGE2, I1: 2 }), [])
  return (
    <Fig
      id="f2-2"
      number="2.2"
      title="The node method needs only two unknowns for the bridge with a current source."
      note="Ground is chosen at C because the source and two resistors touch it. Node A is fixed at 12 V by the source, so only B and D need KCL equations."
    >
      <Ladder
        mode="node"
        label="The same bridge with an extra 2 milliamp current source from ground C into node D. Ground symbol at C. Node A is known to be 12 volts. Nodes B and D, drawn as filled dots, have unknown potentials e1 and e2; small arrows show the three currents leaving B and the three leaving D, plus the source current entering D."
      />
      <p className="mt-2 text-sm text-ink-muted">
        Node A is joined to ground by the source, so it is known: 12 V. Conductances: G₁ = 1/3, G₂ = 1/6, G₃ = 1/2, G₄ = 1/6, G₅ = 1/4 mS.
      </p>
      <ul className="mt-3 space-y-2 text-sm text-ink">
        <li>
          B: <InlineMath latex="G_1(e_1-12)+G_2e_1+G_3(e_1-e_2)=0" />
        </li>
        <li>
          D: <InlineMath latex="G_4(e_2-12)+G_3(e_2-e_1)+G_5e_2-2=0" />
        </li>
        <li>
          <InlineMath latex="\begin{bmatrix}1&-\tfrac12\\-\tfrac12&\tfrac{11}{12}\end{bmatrix}\begin{bmatrix}e_1\\e_2\end{bmatrix}=\begin{bmatrix}4\\4\end{bmatrix}" />
        </li>
        <li>
          Answer: e₁ = {fmt(s.e1, 1)} V, e₂ = {fmt(s.e2, 0)} V
        </li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── f2-3 ───────────────────────── */

function F23() {
  const sp = superposition(9, 3, 1, 2)
  const base = { v: '9 V', r1: 'R₁ = 1 kΩ', r2: 'R₂|2 kΩ', i: '3 mA' }
  return (
    <Fig
      id="f2-3"
      number="2.3"
      title="Superposition splits one circuit with two sources into two circuits with one source each."
      note="In each sub-circuit only one independent source acts. The two partial node voltages, 6 V and 2 V, add to the full 8 V."
    >
      <PanelGrid>
        <Panel title="Full circuit">
          <StdCircuit mode="full" t={{ ...base, e: `e = ${fmt(sp.e, 0)} V` }} label="Full circuit: 9 volt source in series with R1 of 1 kilo-ohm into node e, R2 of 2 kilo-ohms from e to ground, and a 3 milliamp current source into e from ground. The node voltage e is 8 volts." />
        </Panel>
        <Panel title="= V alone: current source open">
          <StdCircuit mode="v" t={{ ...base, e: `e_V = ${fmt(sp.eV, 0)} V` }} label="Circuit with the voltage source alone: the current source is replaced by an open circuit. A voltage divider gives e_V = 9 × 2/(1+2) = 6 volts." />
          <p className="mt-1 text-center text-sm" style={{ color: col('c3') }}>
            e_V = 9 · 2/(1+2) = 6 V
          </p>
        </Panel>
        <Panel title="+ I alone: voltage source short">
          <StdCircuit mode="i" t={{ ...base, e: `e_I = ${fmt(sp.eI, 0)} V` }} label="Circuit with the current source alone: the voltage source is replaced by a wire, so R1 and R2 are both from e to ground. e_I = 3 × (1·2/3) = 2 volts." />
          <p className="mt-1 text-center text-sm" style={{ color: col('c3') }}>
            e_I = 3 · (1·2/3) = 2 V
          </p>
        </Panel>
        <Panel title="Sum">
          <p className="font-serif text-2xl text-ink" style={{ color: col('c3') }}>
            e = {fmt(sp.eV, 0)} + {fmt(sp.eI, 0)} = {fmt(sp.e, 0)} V
          </p>
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c4', text: 'zeroed source: short or open', dashed: true }, { role: 'c3', text: 'results' }]} />
    </Fig>
  )
}

/* ───────────────────────── f2-4 ───────────────────────── */

function Port({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <Dt at={[x, y]} open r={4} />
      <T x={x + 8} y={y + 4} anchor="start">
        {label}
      </T>
    </g>
  )
}

function F24() {
  const th = thevenin(9, 1, 2, 3)!
  return (
    <Fig
      id="f2-4"
      number="2.5"
      title="As seen from two terminals, a linear network is indistinguishable from a source and one resistor."
      note="All three drawings have the same v–i relation at the port, so a load cannot tell them apart. Inside, they are different circuits."
    >
      <PanelGrid>
        <Panel title="Linear network N">
          <Frame w={260} h={170} label="A box labelled linear network N containing the circuit of figure 2.3 with V of 9 volts, R1 of 1 kilo-ohm, R2 of 2 kilo-ohms and I of 3 milliamps. Port terminals e (plus) and ground (minus) with port voltage v and port current i entering the plus terminal.">
            <rect x={14} y={24} width={120} height={116} rx={6} strokeWidth={2} style={{ fill: `color-mix(in srgb, ${col('c1')} 12%, var(--color-paper))`, stroke: col('c1') }} />
            <T x={74} y={50} role="c1" bold>
              linear network N
            </T>
            <T x={74} y={76}>
              V = 9 V, I = 3 mA
            </T>
            <T x={74} y={92}>
              R₁ = 1 kΩ
            </T>
            <T x={74} y={108}>
              R₂ = 2 kΩ
            </T>
            <Wire pts={[[134, 50], [172, 50]]} />
            <Wire pts={[[134, 126], [172, 126]]} />
            <Port x={172} y={50} label="e (+)" />
            <Port x={172} y={126} label="gnd (−)" />
            <Arr from={[148, 40]} to={[168, 40]} role="c2" w={1.8} />
            <T x={154} y={30} role="c2">
              i
            </T>
            <Arr from={[236, 122]} to={[236, 56]} role="c1" w={1.8} />
            <T x={246} y={92} role="c1" anchor="start">
              v
            </T>
          </Frame>
        </Panel>
        <Panel title="Thévenin form">
          <Frame w={260} h={170} label="Thévenin equivalent: a source v_TH of 8 volts in series with R_TH of 2/3 kilo-ohm, ending at port terminals e and ground. The port relation is v = 8 + (2/3) i.">
            <Wire pts={[[40, 50], [40, 89]]} />
            <Wire pts={[[40, 111], [40, 126], [172, 126]]} />
            <VSrc at={[40, 100]} r={11} plus="up" role="c3" />
            <T x={40} y={146} role="c3" bold>
              v_TH = 8 V
            </T>
            <Wire pts={[[40, 50], [62, 50]]} />
            <Res a={[62, 50]} b={[132, 50]} role="c3" />
            <T x={100} y={34} role="c3">
              R_TH = 2/3 kΩ
            </T>
            <Wire pts={[[132, 50], [172, 50]]} />
            <Port x={172} y={50} label="e (+)" />
            <Port x={172} y={126} label="gnd (−)" />
          </Frame>
          <p className="text-center text-sm text-ink" style={{ color: col('c2') }}>
            <InlineMath latex="v = 8 + \tfrac23\, i" />
          </p>
        </Panel>
        <Panel title="Norton form">
          <Frame w={260} h={170} label="Norton equivalent: a current source I_N of 12 milliamps, arrow out of the plus terminal, in parallel with R_N of 2/3 kilo-ohm, across port terminals e and ground. The port relation is i = 3/2 v − 12.">
            <Wire pts={[[50, 50], [50, 89]]} />
            <Wire pts={[[50, 111], [50, 126], [172, 126]]} />
            <ISrc2 />
            <T x={50} y={146} role="c3" bold>
              I_N = 12 mA
            </T>
            <Wire pts={[[50, 50], [172, 50]]} />
            <Res a={[120, 50]} b={[120, 126]} role="c3" />
            <T x={130} y={92} role="c3" anchor="start">
              R_N
            </T>
            <T x={130} y={106} role="c3" anchor="start">
              2/3 kΩ
            </T>
            <Dt at={[120, 50]} />
            <Dt at={[120, 126]} />
            <Port x={172} y={50} label="e (+)" />
            <Port x={172} y={126} label="gnd (−)" />
          </Frame>
          <p className="text-center text-sm" style={{ color: col('c2') }}>
            <InlineMath latex="i = \tfrac32\, v - 12" />
          </p>
        </Panel>
        <Panel title="Recipe">
          <ul className="list-disc space-y-1 pl-5 text-sm text-ink">
            <li>v_TH = open-circuit voltage = {fmt(th.vTh, 0)} V</li>
            <li>R_TH = resistance with sources off = {fmt(th.rTh, 3)} kΩ</li>
            <li>I_N = v_TH / R_TH = short-circuit current magnitude = {fmt(th.iN, 0)} mA</li>
          </ul>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

function ISrc2() {
  return (
    <g>
      <circle cx={50} cy={100} r={11} strokeWidth={1.8} style={{ fill: 'var(--color-paper)', stroke: col('c3') }} />
      <Arr from={[50, 107]} to={[50, 93]} role="c3" w={1.6} head={6} />
    </g>
  )
}

/* ───────────────────────── f2-5 ───────────────────────── */

function F25() {
  const vOp = 48 / 7
  const iOp = -12 / 7
  return (
    <Fig
      id="f2-5"
      number="2.6"
      title="The load line meets the network's characteristic at the operating point."
      note="The current i enters the network, so a network delivering current has i < 0. The load draws −i = 1.714 mA at 6.857 V."
    >
      <Plane x={[0, 10]} y={[-14, 2]} equal={false} aspect={0.75} tickStep={[2, 2]} axisLabels={['v (V)', 'i (mA)']} label="Plane of i against v. The network line i = 1.5 v − 12 passes through (8 V, 0) and (0, −12 mA). The load line i = −v/4 passes through the origin. They cross at the operating point v = 6.857 V, i = −1.714 mA, marked with dashed projections to both axes.">
        <FnPlot f={(v) => 1.5 * v - 12} series="lib-c1" />
        <FnPlot f={(v) => -v / 4} series="lib-c2" />
        <PolyLine pts={[[vOp, iOp], [vOp, 0]]} series="lib-c4" dashed width={1.5} />
        <PolyLine pts={[[vOp, iOp], [0, iOp]]} series="lib-c4" dashed width={1.5} />
        <PDot at={[8, 0]} series="lib-c3" label="v_TH = 8 V" offset={[-8, 20]} anchor="end" />
        <PDot at={[0, -12]} series="lib-c3" label="i_sc = −12 mA" offset={[10, -8]} />
        <PDot at={[vOp, iOp]} series="lib-c4" r={6} label="operating point" offset={[10, 24]} />
        <PlaneText at={[vOp, iOp]} offset={[-8, -10]} anchor="end" series="lib-c4">
          6.857 V, −1.714 mA
        </PlaneText>
      </Plane>
      <Key
        items={[
          { role: 'c1', text: 'network N: i = 1.5 v − 12' },
          { role: 'c2', text: 'load: i = −v/4' },
          { role: 'c4', text: 'operating point', dashed: true },
          { role: 'c3', text: 'intercepts' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f2-6 ───────────────────────── */

const PAD = { l: 46, r: 50, t: 38, b: 40 }

function F26() {
  const xs = (w: number) => linear(0, 6, PAD.l, w - PAD.r)
  return (
    <Fig
      id="f2-6"
      number="2.7"
      title="Power delivered to a load peaks when the load equals the source resistance, and the peak is broad."
      note="The vertical axis on the left is power in the load; on the right, efficiency. Matching the load gives maximum power, but only 50% efficiency."
    >
      <ChartFrame label="Power in the load against R_L from 0 to 6 kilo-ohms for v_TH = 8 V and R_TH = 2/3 kilo-ohm: zero at R_L = 0, a peak of 24 milliwatts at R_L = 2/3, and 11.76 milliwatts at R_L = 4. A second curve shows efficiency R_L/(R_TH + R_L) on the right-hand axis, 50 percent at R_L = 2/3 and 85.7 percent at R_L = 4." height={(w) => Math.max(260, Math.min(380, w * 0.7))}>
        {(w, h) => {
          const X = xs(w)
          const YP = linear(0, 26, h - PAD.b, PAD.t)
          const YE = linear(0, 100, h - PAD.b, PAD.t)
          const pw: string[] = []
          const ef: string[] = []
          for (let k = 0; k <= 240; k++) {
            const r = (6 * k) / 240
            pw.push(`${k ? 'L' : 'M'}${X(r).toFixed(1)},${YP(powerF26(r)).toFixed(1)}`)
            ef.push(`${k ? 'L' : 'M'}${X(r).toFixed(1)},${YE((r / (2 / 3 + r)) * 100).toFixed(1)}`)
          }
          return (
            <g fontSize={12}>
              {[0, 4, 8, 12, 16, 20, 24].map((t) => (
                <g key={`p${t}`}>
                  <line x1={PAD.l} x2={w - PAD.r} y1={YP(t)} y2={YP(t)} className="stroke-line" />
                  <text x={PAD.l - 6} y={YP(t) + 4} textAnchor="end" className="fill-ink-muted">
                    {t}
                  </text>
                </g>
              ))}
              {[0, 25, 50, 75, 100].map((t) => (
                <text key={`e${t}`} x={w - PAD.r + 6} y={YE(t) + 4} className="fill-ink-muted" style={{ fill: col('c2') }}>
                  {t}%
                </text>
              ))}
              {[0, 1, 2, 3, 4, 5, 6].map((t) => (
                <text key={`x${t}`} x={X(t)} y={h - PAD.b + 16} textAnchor="middle" className="fill-ink-muted">
                  {t}
                </text>
              ))}
              <line x1={PAD.l} x2={w - PAD.r} y1={h - PAD.b} y2={h - PAD.b} className="stroke-ink-muted" />
              <line x1={PAD.l} x2={PAD.l} y1={PAD.t} y2={h - PAD.b} className="stroke-ink-muted" />
              <text x={(PAD.l + w - PAD.r) / 2} y={h - 6} textAnchor="middle" className="fill-ink-muted">
                R_L (kΩ)
              </text>
              <text x={PAD.l - 6} y={14} textAnchor="end" className="fill-ink-muted">
                P (mW)
              </text>
              <text x={w - PAD.r + 6} y={14} style={{ fill: col('c2') }}>
                eff.
              </text>
              <path d={ef.join('')} fill="none" strokeWidth={2} style={{ stroke: col('c2') }} />
              <path d={pw.join('')} fill="none" strokeWidth={2.5} style={{ stroke: col('c1') }} />
              <circle cx={X(2 / 3)} cy={YP(24)} r={5} style={{ fill: col('c3'), stroke: 'var(--color-paper)' }} strokeWidth={2} />
              <text x={X(2 / 3) + 10} y={YP(24) - 22} fontWeight={600} style={{ fill: col('c3') }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
                <tspan x={X(2 / 3) + 10}>24 mW at</tspan>
                <tspan x={X(2 / 3) + 10} dy={14}>R_L = R_TH</tspan>
              </text>
              <circle cx={X(4)} cy={YP(powerF26(4))} r={5} style={{ fill: col('c4'), stroke: 'var(--color-paper)' }} strokeWidth={2} />
              <text x={X(4)} y={YP(powerF26(4)) + 24} textAnchor="middle" fontWeight={600} style={{ fill: col('c4') }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
                11.76 mW
              </text>
            </g>
          )
        }}
      </ChartFrame>
      <Key
        items={[
          { role: 'c1', text: 'power P(R_L), left axis' },
          { role: 'c2', text: 'efficiency R_L/(R_TH + R_L), right axis' },
          { role: 'c3', text: 'peak: 50% efficient' },
          { role: 'c4', text: 'R_L = 4 kΩ: 85.7% efficient' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i2-1 ───────────────────────── */

const D21 = { V: 9, R1: 1, R2: 2, I: 3, RL: 4 }

/** Axis range covering `vals` with a margin, never zero-width. */
function padRange(vals: number[], frac = 0.12, minSpan = 1): [number, number] {
  let lo = Math.min(...vals)
  let hi = Math.max(...vals)
  if (hi - lo < minSpan) {
    const m = (lo + hi) / 2
    lo = m - minSpan / 2
    hi = m + minSpan / 2
  }
  const p = (hi - lo) * frac
  return [lo - p, hi + p]
}

function I21() {
  const [c, setC] = useState({ ...D21 })
  const set = (k: keyof typeof c) => (x: number) => setC((p) => ({ ...p, [k]: x }))
  const th = thevenin(c.V, c.R1, c.R2, c.I)
  if (!th) {
    return (
      <Fig id="i2-1" number="2.8" kind="Interactive" title="Explore the Thévenin and Norton equivalent of the standard circuit and watch the load power." note="">
        <p className="text-sm text-ink-muted">invalid</p>
      </Fig>
    )
  }
  const lp = loadPoint(th.vTh, th.rTh, c.RL)
  const pm = pMax(th.vTh, th.rTh)
  const noSource = Math.abs(th.vTh) < 1e-12
  const nearShort = c.RL <= 0.1 + 1e-9
  const xr: [number, number] = noSource ? [-1, 1] : [Math.min(0, 1.25 * th.vTh), Math.max(0, 1.25 * th.vTh)]
  const ys = [networkI(xr[0], th.vTh, th.rTh), networkI(xr[1], th.vTh, th.rTh), 0, -xr[0] / c.RL, -xr[1] / c.RL, lp.i * -1]
  const yr = padRange(ys, 0.1, 0.5)
  const pTop = noSource ? 1 : pm * 1.18
  const reset = () => setC({ ...D21 })
  const ratio = c.RL / th.rTh
  return (
    <Fig
      id="i2-1"
      number="2.8"
      kind="Interactive"
      title="Explore the Thévenin and Norton equivalent of the standard circuit and watch the load power."
      note="The network is replaced by its Thévenin equivalent; changing any source or resistor moves the line, changing R_L moves the load line along it. Power is largest when R_L = R_TH."
    >
      <ControlGrid>
        <SliderField label="V" value={c.V} min={-20} max={20} step={0.5} onChange={set('V')} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
        <SliderField label="R1" value={c.R1} min={0.1} max={10} step={0.1} onChange={set('R1')} format={(x) => `${fmtTrim(x, 2)} kΩ`} unit="kΩ" />
        <SliderField label="R2" value={c.R2} min={0.1} max={10} step={0.1} onChange={set('R2')} format={(x) => `${fmtTrim(x, 2)} kΩ`} unit="kΩ" />
        <SliderField label="I" value={c.I} min={-10} max={10} step={0.5} onChange={set('I')} format={(x) => `${fmtTrim(x, 2)} mA`} unit="mA" />
        <SliderField label="R_L" value={c.RL} min={0.1} max={20} step={0.1} onChange={set('RL')} format={(x) => `${fmtTrim(x, 2)} kΩ`} unit="kΩ" />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <StdCircuit
          mode="full"
          t={{ v: `${fmtTrim(c.V, 2)} V`, r1: `R₁ = ${fmtTrim(c.R1, 2)} kΩ`, r2: `R₂|${fmtTrim(c.R2, 2)} kΩ`, i: `${fmtTrim(c.I, 2)} mA`, e: `v_TH = ${fmt(th.vTh, 3)} V` }}
          label={`Network: V = ${c.V} volts in series with R1 = ${c.R1} kilo-ohms into node e, R2 = ${c.R2} kilo-ohms to ground, current source I = ${c.I} milliamps into e. Equivalent: v_TH = ${fmt(th.vTh, 3)} volts, R_TH = ${fmt(th.rTh, 3)} kilo-ohms.`}
        />
      </div>
      <div className="mt-4">
        <PanelGrid>
          <Panel title="Current against voltage">
            <Plane x={xr} y={yr} equal={false} aspect={0.8} maxHeight={300} axisLabels={['v (V)', 'i (mA)']} label={`i–v plane: network line i = (v − ${fmt(th.vTh, 3)})/${fmt(th.rTh, 3)}, load line i = −v/${c.RL}, operating point v = ${fmt(lp.v, 3)} volts, i = ${fmt(-lp.i, 3)} milliamps.`}>
              <FnPlot f={(v) => networkI(v, th.vTh, th.rTh)} series="lib-c1" />
              <FnPlot f={(v) => -v / c.RL} series="lib-c2" />
              <PDot at={[lp.v, -lp.i]} series="lib-c4" r={6} />
            </Plane>
          </Panel>
          <Panel title="Load power against R_L">
            <Plane x={[0, 20]} y={[0, pTop]} equal={false} aspect={0.8} maxHeight={300} axisLabels={['R_L (kΩ)', 'P (mW)']} label={`Power against load resistance, peaking at ${fmt(pm, 2)} milliwatts at R_L = ${fmt(th.rTh, 3)} kilo-ohms; the marker sits at R_L = ${c.RL}.`}>
              <FnPlot f={(r) => (noSource ? 0 : (th.vTh * th.vTh * r) / ((th.rTh + r) * (th.rTh + r)))} series="lib-c1" />
              {noSource ? null : <PDot at={[th.rTh, pm]} series="lib-c3" r={5} />}
              <PDot at={[c.RL, lp.p]} series="lib-c4" r={6} />
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <Key
        items={[
          { role: 'c1', text: 'network line / P(R_L)' },
          { role: 'c2', text: 'load line i = −v/R_L' },
          { role: 'c4', text: 'operating point' },
          { role: 'c3', text: 'peak R_L = R_TH' },
        ]}
      />
      <p role="status" aria-live="polite" className={`mt-2 text-sm ${noSource || nearShort ? WARN : 'text-ink-muted'}`}>
        {noSource ? 'no source: P = 0' : nearShort ? 'near short circuit' : `R_L / R_TH = ${fmt(ratio, 3)}`}
      </p>
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="R_TH" value={`${fmt(th.rTh, 3)} kΩ`} />
          <Stat label="v_TH" value={`${fmt(th.vTh, 3)} V`} />
          <Stat label="I_N" value={`${fmt(th.iN, 3)} mA`} />
          <Stat label="Load voltage v" value={`${fmt(lp.v, 3)} V`} />
          <Stat label="Load current" value={`${fmt(lp.i, 3)} mA`} />
          <Stat label="Load power" value={`${fmt(lp.p, 2)} mW`} emphasis />
          <Stat label="P_max" value={`${fmt(pm, 2)} mW`} />
          <Stat label="R_L / R_TH" value={fmt(ratio, 3)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i2-2 ───────────────────────── */

interface Seg {
  v: number
  role: Role
  shade?: boolean
  ghost?: boolean
}
interface BarSpec {
  label: string
  segs: Seg[]
  outline?: Role
  value: string
}

/** Vertical bar chart with signed stacked segments (positive upward from 0, negative downward). */
function Bars({ bars, unit, label }: { bars: BarSpec[]; unit: string; label: string }) {
  const stacks = bars.map((b) => {
    let pos = 0
    let neg = 0
    return b.segs.map((s) => {
      const y0 = s.v >= 0 ? pos : neg
      const y1 = y0 + s.v
      if (s.v >= 0) pos = y1
      else neg = y1
      return { ...s, y0, y1 }
    })
  })
  const all = stacks.flat().flatMap((s) => [s.y0, s.y1])
  const lo = Math.min(0, ...all)
  const hi = Math.max(0, ...all, 1e-9)
  const [dlo, dhi] = [lo === 0 ? 0 : lo * 1.18, hi * 1.18 + (hi === 0 ? 1 : 0)]
  return (
    <ChartFrame label={label} height={() => 250}>
      {(w, h) => {
        const l = 48
        const r = 8
        const t = 18
        const b = 34
        const y = linear(dlo, dhi, h - b, t)
        const bw = Math.min(64, ((w - l - r) / bars.length) * 0.62)
        const slot = (w - l - r) / bars.length
        return (
          <g fontSize={12}>
            {niceTicks(dlo, dhi, 5).map((tk) => (
              <g key={tk}>
                <line x1={l} x2={w - r} y1={y(tk)} y2={y(tk)} className="stroke-line" />
                <text x={l - 6} y={y(tk) + 4} textAnchor="end" className="fill-ink-muted">
                  {fmtTrim(tk, 2)}
                </text>
              </g>
            ))}
            <text x={l - 6} y={11} textAnchor="end" className="fill-ink-muted">
              {unit}
            </text>
            <line x1={l} x2={w - r} y1={y(0)} y2={y(0)} className="stroke-ink-muted" />
            {bars.map((bar, i) => {
              const cx = l + slot * (i + 0.5)
              const top = Math.max(0, ...stacks[i].map((s) => Math.max(s.y0, s.y1)))
              const bot = Math.min(0, ...stacks[i].map((s) => Math.min(s.y0, s.y1)))
              return (
                <g key={bar.label}>
                  {stacks[i].map((s, k) => {
                    const ya = y(Math.max(s.y0, s.y1))
                    const hh = Math.abs(y(s.y0) - y(s.y1))
                    return s.ghost ? (
                      <rect key={k} x={cx - bw / 2} y={ya} width={bw} height={hh} strokeWidth={1.5} strokeDasharray="4 3" style={{ fill: 'none', stroke: col(s.role) }} />
                    ) : (
                      <rect key={k} x={cx - bw / 2} y={ya} width={bw} height={hh} strokeWidth={1} style={{ fill: col(s.role), fillOpacity: s.shade ? 0.28 : 0.85, stroke: col(s.role) }} />
                    )
                  })}
                  {bar.outline ? <rect x={cx - bw / 2 - 2} y={y(top) - 2} width={bw + 4} height={y(bot) - y(top) + 4} fill="none" strokeWidth={2.5} style={{ stroke: col(bar.outline) }} /> : null}
                  <text x={cx} y={top > 0 ? y(top) - 6 : y(bot) + 16} textAnchor="middle" fontWeight={600} className="fill-ink" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
                    {bar.value}
                  </text>
                  <text x={cx} y={h - 10} textAnchor="middle" className="fill-ink">
                    {bar.label}
                  </text>
                </g>
              )
            })}
          </g>
        )
      }}
    </ChartFrame>
  )
}

const D22 = { V: 9, I: 3, R1: 1, R2: 2 }

function I22() {
  const [c, setC] = useState({ ...D22 })
  const set = (k: keyof typeof c) => (x: number) => setC((p) => ({ ...p, [k]: x }))
  const s = superposition(c.V, c.I, c.R1, c.R2)
  const oneSource = c.V === 0 || c.I === 0
  const opposite = s.eV * s.eI < 0
  const status: ReactNode = oneSource ? 'one source acting: power adds trivially (X = 0)' : opposite ? 'cross term negative: P < S' : 'Both sources act: the cross term X adds to the sum of the single-source powers.'
  const volts: BarSpec[] = [
    { label: 'e_V', segs: [{ v: s.eV, role: 'c1' }], value: fmt(s.eV, 3) },
    { label: 'e_I', segs: [{ v: s.eI, role: 'c2' }], value: fmt(s.eI, 3) },
    { label: 'e', segs: [{ v: s.eV, role: 'c1' }, { v: s.eI, role: 'c2' }], outline: 'c3', value: fmt(s.e, 3) },
  ]
  const base = opposite ? s.P : s.S
  const powers: BarSpec[] = [
    { label: 'S', segs: [{ v: s.PV, role: 'c1' }, { v: s.PI, role: 'c2' }], value: fmt(s.S, 2) },
    {
      label: 'P',
      segs: [{ v: base, role: 'c4' }, { v: Math.abs(s.X), role: 'c4', shade: !opposite, ghost: opposite }],
      value: fmt(s.P, 2),
    },
  ]
  return (
    <Fig
      id="i2-2"
      number="2.4"
      kind="Interactive"
      title="Superposition for voltages, and why it fails for power."
      note="Voltages add exactly. The power is quadratic in the voltage, so the cross term 2 e_V e_I / R2 appears. Set either source to zero to see the cross term vanish."
    >
      <ControlGrid>
        <SliderField label="V" value={c.V} min={-15} max={15} step={0.5} onChange={set('V')} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
        <SliderField label="I" value={c.I} min={-10} max={10} step={0.5} onChange={set('I')} format={(x) => `${fmtTrim(x, 2)} mA`} unit="mA" />
        <SliderField label="R1" value={c.R1} min={0.1} max={10} step={0.1} onChange={set('R1')} format={(x) => `${fmtTrim(x, 2)} kΩ`} unit="kΩ" />
        <SliderField label="R2" value={c.R2} min={0.1} max={10} step={0.1} onChange={set('R2')} format={(x) => `${fmtTrim(x, 2)} kΩ`} unit="kΩ" />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={() => setC({ ...D22 })} />
      </div>
      <div className="mt-4">
        <PanelGrid>
          <Panel title="Voltages add (V)">
            <Bars unit="V" bars={volts} label={`Bar chart of voltages: e_V = ${fmt(s.eV, 3)}, e_I = ${fmt(s.eI, 3)}, and their stacked sum e = ${fmt(s.e, 3)} volts.`} />
          </Panel>
          <Panel title="Powers do not (mW)">
            <Bars unit="mW" bars={powers} label={`Bar chart of power in R2: S, the sum of the single-source powers, is ${fmt(s.S, 2)} milliwatts; P with both sources is ${fmt(s.P, 2)} milliwatts; the cross term X is ${fmt(s.X, 2)}.`} />
          </Panel>
        </PanelGrid>
      </div>
      <Key
        items={[
          { role: 'c1', text: 'e_V and e_V²/R2' },
          { role: 'c2', text: 'e_I and e_I²/R2' },
          { role: 'c3', text: 'e = e_V + e_I (outlined)' },
          { role: 'c4', text: 'P; cross term shaded (dashed if negative)' },
        ]}
      />
      <p role="status" aria-live="polite" className={`mt-2 text-sm ${oneSource || opposite ? WARN : 'text-ink-muted'}`}>
        {status}
      </p>
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="e_V" value={`${fmt(s.eV, 3)} V`} />
          <Stat label="e_I" value={`${fmt(s.eI, 3)} V`} />
          <Stat label="e" value={`${fmt(s.e, 3)} V`} />
          <Stat label="P = e²/R2" value={`${fmt(s.P, 2)} mW`} emphasis />
          <Stat label="S" value={`${fmt(s.S, 2)} mW`} />
          <Stat label="X = 2 e_V e_I / R2" value={`${fmt(s.X, 2)} mW`} />
        </StatGrid>
      </div>
    </Fig>
  )
}

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'f2-1':
      return <F21 />
    case 'f2-2':
      return <F22 />
    case 'f2-3':
      return <F23 />
    case 'i2-2':
      return <I22 />
    case 'f2-4':
      return <F24 />
    case 'f2-5':
      return <F25 />
    case 'f2-6':
      return <F26 />
    case 'i2-1':
      return <I21 />
    default:
      return null
  }
}
