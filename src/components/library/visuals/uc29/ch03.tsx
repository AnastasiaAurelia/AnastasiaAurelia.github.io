import { useMemo, useState, type ReactNode } from 'react'
import { ChartFrame, ControlGrid, ResetButton, SliderField, Stat, StatGrid, Toggle, linear } from '@/components/long-form/chart-kit'
import { ActionButton, Plane, PlaneText, Poly, PolyLine, Ring, fmt, fmtTrim } from '@/components/library/viz-kit'
import { Arr, Dt, Fig, Frame, Gnd, Key, Mos, PDot, Panel, PanelGrid, Res, T, Table, WARN, Wire, col, mosPorts, type Role } from './shared'
import { THRESH_DEFAULT, analyseGate, divider, inputsOf, margins, runBits, validOrder, type GateKind, type Quality, type Thresholds, BITS } from './math-ch03'

/* ───────────────────────── voltage-axis panel (f3-1, f3-2) ───────────────────────── */

const PW = 270
const PH = 316
const AX = 40
const YV = (v: number) => 300 - 52 * v
const S_X = [96, 144] as const
const R_X = [176, 224] as const

function VAxis() {
  return (
    <g>
      <line x1={AX} x2={AX} y1={YV(5)} y2={YV(0)} strokeWidth={1.5} style={{ stroke: col('muted') }} />
      {Array.from({ length: 11 }, (_, k) => k * 0.5).map((v) => (
        <g key={v}>
          <line x1={AX - 4} x2={AX} y1={YV(v)} y2={YV(v)} style={{ stroke: col('muted') }} />
          <text x={AX - 6} y={YV(v) + 4} textAnchor="end" fontSize={12} style={{ fill: col('muted') }}>
            {v.toFixed(1)}
          </text>
        </g>
      ))}
      <T x={6} y={22} anchor="start" role="muted" italic>
        v (V)
      </T>
    </g>
  )
}

function Band({ x, lo, hi, role, text, tint = 0.2 }: { x: readonly [number, number]; lo: number; hi: number; role: Role; text?: string; tint?: number }) {
  return (
    <g>
      <rect x={x[0]} y={YV(hi)} width={x[1] - x[0]} height={YV(lo) - YV(hi)} strokeWidth={1.5} style={{ fill: col(role), fillOpacity: tint, stroke: col(role) }} />
      {text ? (
        <T x={(x[0] + x[1]) / 2} y={(YV(lo) + YV(hi)) / 2 + 4} role={role === 'c4' ? 'c4' : 'ink'} bold>
          {text}
        </T>
      ) : null}
    </g>
  )
}

function Heads() {
  return (
    <g>
      <T x={(S_X[0] + S_X[1]) / 2} y={22} role="c1" bold>
        sender
      </T>
      <T x={(R_X[0] + R_X[1]) / 2} y={22} role="c2" bold>
        receiver
      </T>
    </g>
  )
}

function F31Panel({ kind }: { kind: 'A' | 'B' | 'C' }) {
  const label =
    kind === 'A'
      ? 'Panel A, one threshold at 2.5 volts. The sender may send 1 above 2.5 V and 0 below it; the receiver reads above 2.5 as 1 and below as 0. Both noise margins are zero, and a red marker at exactly 2.5 V reads cannot decide.'
      : kind === 'B'
        ? 'Panel B, forbidden region with the same ranges. The receiver reads 0 below 2 V and 1 above 3 V, with a red forbidden band from 2 to 3 V. The sender may send 0 up to 2 V and 1 from 3 V. Both noise margins are zero: from 3.0 V any noise gives an error.'
        : 'Panel C, stricter sender. Receiver ranges as in panel B. The sender sends 0 only in 0 to 1 V and 1 only in 4 to 5 V. Green double arrows mark noise margins of 1 V from 1 to 2 V and from 3 to 4 V, with V_OL = 1, V_IL = 2, V_IH = 3 and V_OH = 4.'
  return (
    <Frame w={PW} h={PH} label={label} maxWidth={420}>
      <VAxis />
      <Heads />
      {kind === 'A' ? (
        <g>
          <Band x={S_X} lo={0} hi={2.5} role="c1" text="0" />
          <Band x={S_X} lo={2.5} hi={5} role="c1" text="1" />
          <Band x={R_X} lo={0} hi={2.5} role="c2" text="0" />
          <Band x={R_X} lo={2.5} hi={5} role="c2" text="1" />
          <Wire pts={[[S_X[0] - 8, YV(2.5)], [R_X[1] + 8, YV(2.5)]]} role="muted" w={1.2} dashed />
          <Dt at={[160, YV(2.5)]} role="c4" r={5.5} />
          <T x={232} y={YV(2.5) - 2} anchor="start" role="c4" bold lh={14}>
            {['cannot', 'decide']}
          </T>
        </g>
      ) : (
        <g>
          {kind === 'B' ? (
            <g>
              <Band x={S_X} lo={0} hi={2} role="c1" text="0" />
              <Band x={S_X} lo={3} hi={5} role="c1" text="1" />
            </g>
          ) : (
            <g>
              <Band x={S_X} lo={0} hi={1} role="c1" text="0" />
              <Band x={S_X} lo={4} hi={5} role="c1" text="1" />
            </g>
          )}
          <Band x={R_X} lo={0} hi={2} role="c2" text="0" />
          <Band x={R_X} lo={3} hi={5} role="c2" text="1" />
          <Band x={[S_X[0], R_X[1]]} lo={2} hi={3} role="c4" tint={0.16} />
          <T x={160} y={YV(2.5) + 4} role="c4" bold>
            forbidden
          </T>
        </g>
      )}
      {kind === 'B' ? (
        <g>
          <Arr from={[160, YV(3) - 4]} to={[160, YV(3) + 16]} role="c4" w={2} />
          <T x={90} y={YV(2.5) - 12} anchor="end" role="c4" lh={14}>
            {['any', 'noise =', 'error']}
          </T>
        </g>
      ) : null}
      {kind === 'C' ? (
        <g>
          {[
            [1, 'V_OL = 1'],
            [2, 'V_IL = 2'],
            [3, 'V_IH = 3'],
            [4, 'V_OH = 4'],
          ].map(([v, t]) => (
            <g key={t as string}>
              <Wire pts={[[S_X[0] - 6, YV(v as number)], [R_X[1] + 6, YV(v as number)]]} role="muted" w={1} dashed />
              <T x={S_X[0] - 6} y={YV(v as number) - 3} anchor="end" role="muted">
                {t as string}
              </T>
            </g>
          ))}
          <Arr from={[160, YV(1) - 2]} to={[160, YV(2) + 2]} role="c3" w={2} />
          <Arr from={[160, YV(2) + 2]} to={[160, YV(1) - 2]} role="c3" w={2} />
          <Arr from={[160, YV(3) - 2]} to={[160, YV(4) + 2]} role="c3" w={2} />
          <Arr from={[160, YV(4) + 2]} to={[160, YV(3) - 2]} role="c3" w={2} />
          <T x={230} y={YV(1.5) - 6} anchor="start" role="c3" bold lh={14}>
            {['noise', 'margin', '1 V']}
          </T>
          <T x={230} y={YV(3.5) - 6} anchor="start" role="c3" bold lh={14}>
            {['noise', 'margin', '1 V']}
          </T>
        </g>
      ) : null}
    </Frame>
  )
}

function F31() {
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="Three attempts at a discipline: only the third, with a stricter sender than receiver, leaves any noise margin."
      note="The vertical axis is voltage. In A and B the sender may send values that touch the receiver's decision boundary, so no noise is tolerated. In C the sender's bands sit strictly inside the receiver's, and the gaps are the noise margins."
    >
      <PanelGrid>
        <Panel title="A. One threshold">
          <F31Panel kind="A" />
          <p className="mt-1 text-sm text-ink-muted">Noise margins 0 and 0.</p>
        </Panel>
        <Panel title="B. Forbidden region, same ranges">
          <F31Panel kind="B" />
          <p className="mt-1 text-sm text-ink-muted">3.000 V is read as 1, 2.999 V is not: noise margins 0 and 0.</p>
        </Panel>
        <Panel title="C. Stricter sender">
          <F31Panel kind="C" />
          <p className="mt-1 text-sm text-ink-muted">Noise margins 1 V and 1 V.</p>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

function F32() {
  const t = THRESH_DEFAULT
  const m = margins(t)
  const L = (v: number) => YV(v)
  return (
    <Fig
      id="f3-2"
      number="3.2"
      title="The four thresholds of a static discipline, and an inverter that obeys them."
      note="Left: the four thresholds and the two noise margins. Right: the inverter's transfer curve passes through the allowed corners, so with V_T = 1 V (between V_IL = 0.9 V and V_IH = 4.1 V) the inverter obeys the discipline."
    >
      <PanelGrid>
        <Panel title="Thresholds and margins">
          <Frame w={PW} h={PH} maxWidth={420} label="Voltage axis from 0 to 5 volts with thresholds V_OL = 0.5, V_IL = 0.9, V_IH = 4.1 and V_OH = 4.5. The output column allows a 0 up to 0.5 V and a 1 from 4.5 V; the input column reads 0 below 0.9 V and 1 above 4.1 V. Green brackets mark noise margins NM_L = 0.4 V and NM_H = 0.4 V. A red band between 0.9 and 4.1 V is the forbidden region, 3.2 V wide.">
            <VAxis />
            <T x={(S_X[0] + S_X[1]) / 2} y={22} role="c1" bold>
              output
            </T>
            <T x={(R_X[0] + R_X[1]) / 2} y={22} role="c2" bold>
              input
            </T>
            <Band x={S_X} lo={0} hi={t.vol} role="c1" text="0" />
            <Band x={S_X} lo={t.voh} hi={5} role="c1" text="1" />
            <Band x={R_X} lo={0} hi={t.vil} role="c2" text="0" />
            <Band x={R_X} lo={t.vih} hi={5} role="c2" text="1" />
            <Band x={[S_X[0], R_X[1]]} lo={t.vil} hi={t.vih} role="c4" tint={0.14} />
            <T x={160} y={L(2.5) - 2} role="c4" bold>
              forbidden region
            </T>
            <T x={160} y={L(2.5) + 14} role="c4">
              (width 3.2 V)
            </T>
            {[
              [t.vol, 'V_OL = 0.5', 'c1'],
              [t.vil, 'V_IL = 0.9', 'c2'],
              [t.vih, 'V_IH = 4.1', 'c2'],
              [t.voh, 'V_OH = 4.5', 'c1'],
            ].map(([v, txt, r]) => (
              <g key={txt as string}>
                <Wire pts={[[S_X[0] - 4, L(v as number)], [R_X[1] + 4, L(v as number)]]} role={r as Role} w={1.2} dashed />
                <T x={S_X[0] - 4} y={L(v as number) - 3} anchor="end" role={r as Role}>
                  {txt as string}
                </T>
              </g>
            ))}
            <Arr from={[160, L(t.vol) - 1]} to={[160, L(t.vil) + 1]} role="c3" w={2} head={5} />
            <Arr from={[160, L(t.vil) + 1]} to={[160, L(t.vol) - 1]} role="c3" w={2} head={5} />
            <Arr from={[160, L(t.vih) - 1]} to={[160, L(t.voh) + 1]} role="c3" w={2} head={5} />
            <Arr from={[160, L(t.voh) + 1]} to={[160, L(t.vih) - 1]} role="c3" w={2} head={5} />
            <T x={230} y={L(0.7) - 2} anchor="start" role="c3" bold lh={14}>
              {['NM_L =', `${fmt(m.nml, 1)} V`]}
            </T>
            <T x={230} y={L(4.3) - 2} anchor="start" role="c3" bold lh={14}>
              {['NM_H =', `${fmt(m.nmh, 1)} V`]}
            </T>
          </Frame>
        </Panel>
        <Panel title="Inverter transfer curve (S model, V_S = 5 V, V_T = 1 V)">
          <Plane x={[0, 5]} y={[0, 5]} tickStep={1} axisLabels={['v_IN (V)', 'v_OUT (V)']} maxHeight={330} label="Transfer curve v_OUT against v_IN, both from 0 to 5 volts. The output is 5 V for v_IN below 1 V and 0 for v_IN of 1 V and above, with a dashed vertical segment at 1 V. Dotted lines mark v_IN = 0.9 and 4.1 and v_OUT = 0.5 and 4.5. Green rectangles mark the valid input and output regions, and the curve passes through both.">
            <Poly pts={[[0, t.voh], [t.vil, t.voh], [t.vil, 5], [0, 5]]} series="lib-c3" opacity={0.3} width={1} />
            <Poly pts={[[t.vih, 0], [5, 0], [5, t.vol], [t.vih, t.vol]]} series="lib-c3" opacity={0.3} width={1} />
            <PolyLine pts={[[t.vil, 0], [t.vil, 5]]} series="lib-c2" dashed width={1.25} />
            <PolyLine pts={[[t.vih, 0], [t.vih, 5]]} series="lib-c2" dashed width={1.25} />
            <PolyLine pts={[[0, t.vol], [5, t.vol]]} series="lib-c1" dashed width={1.25} />
            <PolyLine pts={[[0, t.voh], [5, t.voh]]} series="lib-c1" dashed width={1.25} />
            <PolyLine pts={[[0, 5], [1, 5]]} series="lib-c1" width={3} />
            <PolyLine pts={[[1, 5], [1, 0]]} series="lib-c1" width={2} dashed />
            <PolyLine pts={[[1, 0], [5, 0]]} series="lib-c1" width={3} />
            <Ring at={[1, 5]} series="lib-c1" r={5} />
            <PDot at={[1, 0]} series="lib-c1" r={5} />
            <PlaneText at={[2.2, 4.62]} series="lib-c1">
              V_OH = 4.5
            </PlaneText>
            <PlaneText at={[2.2, 0.62]} series="lib-c1">
              V_OL = 0.5
            </PlaneText>
            <PlaneText at={[0.95, 2.6]} anchor="end" series="lib-c2">
              V_IL = 0.9
            </PlaneText>
            <PlaneText at={[4.05, 2.6]} anchor="end" series="lib-c2">
              V_IH = 4.1
            </PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { role: 'c1', text: 'output thresholds and curve' },
          { role: 'c2', text: 'input thresholds' },
          { role: 'c3', text: 'valid regions and margins' },
          { role: 'c4', text: 'forbidden region' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f3-3 ───────────────────────── */

function SwitchIcon({ x, open, r }: { x: number; open: boolean; r?: boolean }) {
  const y = 30
  const x1 = x
  const x2 = x + (r ? 90 : 60)
  return (
    <g>
      <Dt at={[x1, y]} open r={3.5} />
      {r ? (
        <g>
          <Wire pts={[[x1 + 28, y], [x1 + 36, y]]} />
          <Res a={[x1 + 36, y]} b={[x2, y]} role="c2" amp={4} zigs={4} />
          <Dt at={[x2, y]} open r={3.5} />
        </g>
      ) : (
        <Dt at={[x2, y]} open r={3.5} />
      )}
      <Wire pts={open ? [[x1, y], [x1 + 24, y - 16]] : [[x1, y], [r ? x1 + 28 : x2, y]]} role={open ? 'c1' : 'c2'} w={2} />
    </g>
  )
}

function F33() {
  const p = mosPorts(130, 100)
  return (
    <Fig
      id="f3-3"
      number="3.3"
      title="The S model and the SR model of a MOSFET on the v_DS–i_DS plane."
      note="The curves are drawn for a fixed v_GS above or below V_T. The S model has an infinitely steep on-curve, the SR model a finite slope 1/R_ON."
    >
      <PanelGrid>
        <Panel title="MOSFET">
          <Frame w={260} h={200} label="n-channel MOSFET symbol with gate G, drain D and source S. The gate current i_G is zero. The voltage v_GS is drawn from source to gate, v_DS from source to drain, and the current i_DS flows into the drain.">
            <Mos at={[130, 100]} role="ink" />
            <Wire pts={[[60, 100], p.g]} />
            <Wire pts={[p.d, [142, 44]]} />
            <Wire pts={[p.s, [142, 156]]} />
            <T x={54} y={104} anchor="end" bold>
              G
            </T>
            <T x={152} y={46} anchor="start" bold>
              D
            </T>
            <T x={152} y={160} anchor="start" bold>
              S
            </T>
            <Wire pts={[[142, 156], [84, 156]]} role="muted" w={1} dashed />
            <Arr from={[84, 154]} to={[84, 104]} role="c1" w={1.8} />
            <T x={78} y={136} anchor="end" role="c1">
              v_GS
            </T>
            <Wire pts={[[142, 44], [192, 44]]} role="muted" w={1} dashed />
            <Wire pts={[[142, 156], [192, 156]]} role="muted" w={1} dashed />
            <Arr from={[192, 154]} to={[192, 46]} role="c1" w={1.8} />
            <T x={200} y={104} anchor="start" role="c1">
              v_DS
            </T>
            <Arr from={[124, 52]} to={[124, 74]} role="c2" w={1.8} />
            <T x={118} y={68} anchor="end" role="c2">
              i_DS
            </T>
            <T x={30} y={86} anchor="start">
              i_G = 0
            </T>
          </Frame>
        </Panel>
        <Panel title="S model">
          <Plane x={[-2, 2]} y={[-2, 2]} tickStep={1} maxHeight={260} axisLabels={['v_DS (V)', 'i_DS (mA)']} label="S model on the v_DS, i_DS plane: for v_GS below V_T the curve is the horizontal axis, i_DS = 0 (off); for v_GS at least V_T the curve is the vertical axis, v_DS = 0 (on).">
            <PolyLine pts={[[-2, 0], [2, 0]]} series="lib-c1" width={3.5} />
            <PolyLine pts={[[0, -2], [0, 2]]} series="lib-c2" width={3.5} />
            <PlaneText at={[1.9, 0]} anchor="end" offset={[0, 18]} series="lib-c1">
              off
            </PlaneText>
            <PlaneText at={[0, 1.6]} offset={[8, 0]} series="lib-c2">
              on
            </PlaneText>
          </Plane>
          <Frame w={260} h={74} label="Equivalent circuits for the S model: an open switch when off, a closed switch (short) when on.">
            <SwitchIcon x={16} open />
            <T x={46} y={62} role="c1">
              off: open
            </T>
            <SwitchIcon x={146} open={false} />
            <T x={176} y={62} role="c2">
              on: short
            </T>
          </Frame>
        </Panel>
        <Panel title="SR model, R_ON = 1 kΩ">
          <Plane x={[-2, 2]} y={[-2, 2]} tickStep={1} maxHeight={260} axisLabels={['v_DS (V)', 'i_DS (mA)']} label="SR model with R_ON = 1 kilo-ohm: off is the horizontal axis, on is the straight line i_DS = v_DS / 1 kilo-ohm through (−2 V, −2 mA), the origin and (2 V, 2 mA).">
            <PolyLine pts={[[-2, 0], [2, 0]]} series="lib-c1" width={3.5} />
            <PolyLine pts={[[-2, -2], [2, 2]]} series="lib-c2" width={3.5} />
            <PlaneText at={[1.9, 0]} anchor="end" offset={[0, 18]} series="lib-c1">
              off
            </PlaneText>
            <PlaneText at={[-0.2, 1.4]} anchor="end" series="lib-c2">
              slope 1/R_ON
            </PlaneText>
          </Plane>
          <Frame w={260} h={74} label="Equivalent circuits for the SR model: an open switch when off, a closed switch in series with R_ON when on.">
            <SwitchIcon x={16} open />
            <T x={46} y={62} role="c1">
              off: open
            </T>
            <SwitchIcon x={110} open={false} r />
            <T x={152} y={62} role="c2">
              on: R_ON in series
            </T>
          </Frame>
        </Panel>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── i3-1 ───────────────────────── */

const D31 = { ...THRESH_DEFAULT, A: 0.3 }

function I31() {
  const [c, setC] = useState({ ...D31 })
  const [q, setQ] = useState<Quality>('worst')
  const set = (k: keyof typeof c) => (x: number) => setC((p) => ({ ...p, [k]: x }))
  const t: Thresholds = { vol: c.vol, vil: c.vil, vih: c.vih, voh: c.voh }
  const ok = validOrder(t)
  const m = margins(t)
  const res = useMemo(() => runBits(t, c.A, q), [c.vol, c.vil, c.vih, c.voh, c.A, q]) // eslint-disable-line react-hooks/exhaustive-deps
  const right = res.filter((r) => r.correct).length
  const forb = res.filter((r) => r.decision === '?').length
  const bound = (n: number, label: string): ReactNode => (n <= 0 ? <span style={{ color: col('c4') }}>{fmt(n, 2)} V</span> : <span aria-label={label}>{fmt(n, 2)} V</span>)
  const boundaries = ok ? res.map((r, k) => ({ r, k })).filter((x) => x.r.boundary) : []
  const reset = () => {
    setC({ ...D31 })
    setQ('worst')
  }
  return (
    <Fig
      id="i3-1"
      number="3.4"
      kind="Interactive"
      title="Send a bit pattern through noise and see whether the receiver still reads it correctly."
      note="Voltages are on the vertical axis, time (bit number) on the horizontal axis. The noise is chosen to push every bit toward the forbidden region; no other noise of the same size can do worse. Errors appear only when the amplitude reaches the smaller margin."
    >
      <ControlGrid>
        <SliderField label="V_OL" value={c.vol} min={0} max={1.5} step={0.05} onChange={set('vol')} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
        <SliderField label="V_IL" value={c.vil} min={0.1} max={2.5} step={0.05} onChange={set('vil')} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
        <SliderField label="V_IH" value={c.vih} min={2.5} max={4.9} step={0.05} onChange={set('vih')} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
        <SliderField label="V_OH" value={c.voh} min={3.5} max={5} step={0.05} onChange={set('voh')} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
        <SliderField label="Noise amplitude A" value={c.A} min={0} max={3} step={0.05} onChange={set('A')} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Toggle label="Sender quality" value={q} onChange={(v) => setQ(v as Quality)} options={[{ value: 'worst', label: 'Worst legal' }, { value: 'ideal', label: 'Ideal' }]} />
        <ResetButton onClick={reset} />
      </div>
      {!ok ? (
        <p role="status" aria-live="polite" className={`mt-3 text-sm ${WARN}`}>
          Not a valid discipline: thresholds must increase
        </p>
      ) : null}
      <div className="mt-4">
        <ChartFrame label={`Bit pattern 0 1 0 1 1 0 0 1. Top: the sent voltage for each bit. Bottom: the received voltage after adversarial noise of ${fmt(c.A, 2)} volts, over bands for the thresholds V_OL ${fmt(c.vol, 2)}, V_IL ${fmt(c.vil, 2)}, V_IH ${fmt(c.vih, 2)}, V_OH ${fmt(c.voh, 2)}.${ok ? ` ${right} of 8 bits are read correctly.` : ' Received row disabled: thresholds are not in increasing order.'}`} height={(w) => Math.round(Math.min(400, Math.max(340, w * 0.8)))}>
          {(w, h) => {
            const l = 40
            const r = 8
            const slot = (w - l - r) / 8
            const cx = (k: number) => l + slot * (k + 0.5)
            const topY = linear(0, 5, 150, 22)
            const botY = linear(0, 5, h - 34, 196)
            const stepPath = res.map((b, k) => `${k ? 'L' : 'M'}${(l + slot * k).toFixed(1)},${topY(b.sent).toFixed(1)}L${(l + slot * (k + 1)).toFixed(1)},${topY(b.sent).toFixed(1)}`).join('')
            return (
              <g fontSize={12}>
                {[0, 1, 2, 3, 4, 5].map((v) => (
                  <g key={v}>
                    <line x1={l} x2={w - r} y1={topY(v)} y2={topY(v)} className="stroke-line" />
                    <text x={l - 6} y={topY(v) + 4} textAnchor="end" className="fill-ink-muted">
                      {v}
                    </text>
                    <line x1={l} x2={w - r} y1={botY(v)} y2={botY(v)} className="stroke-line" />
                    <text x={l - 6} y={botY(v) + 4} textAnchor="end" className="fill-ink-muted">
                      {v}
                    </text>
                  </g>
                ))}
                <text x={l} y={12} className="fill-ink-muted" fontWeight={600}>
                  sent (V)
                </text>
                <text x={l} y={186} className="fill-ink-muted" fontWeight={600}>
                  received (V)
                </text>
                <path d={stepPath} fill="none" strokeWidth={2.5} style={{ stroke: col('c1') }} />
                {ok ? (
                  <g>
                    <rect x={l} y={botY(t.vih)} width={w - l - r} height={botY(t.vil) - botY(t.vih)} style={{ fill: col('c4'), fillOpacity: 0.15 }} />
                    <rect x={l} y={botY(t.vil)} width={w - l - r} height={botY(0) - botY(t.vil)} style={{ fill: col('c3'), fillOpacity: 0.08 }} />
                    <rect x={l} y={botY(5)} width={w - l - r} height={botY(t.vih) - botY(5)} style={{ fill: col('c3'), fillOpacity: 0.08 }} />
                    {[t.vol, t.voh].map((v) => (
                      <line key={`o${v}`} x1={l} x2={w - r} y1={botY(v)} y2={botY(v)} strokeWidth={1.5} strokeDasharray="5 4" style={{ stroke: col('c1') }} />
                    ))}
                    {[t.vil, t.vih].map((v) => (
                      <line key={`i${v}`} x1={l} x2={w - r} y1={botY(v)} y2={botY(v)} strokeWidth={1.5} strokeDasharray="5 4" style={{ stroke: col('c2') }} />
                    ))}
                    {res.map((b, k) => {
                      const colr = b.boundary ? 'var(--color-accent)' : b.correct ? col('c3') : col('c4')
                      return (
                        <g key={k}>
                          <line x1={cx(k)} x2={cx(k)} y1={botY(b.sent)} y2={botY(b.received)} strokeWidth={1.25} strokeDasharray="2 3" style={{ stroke: col('muted') }} />
                          <circle cx={cx(k)} cy={botY(b.received)} r={6} strokeWidth={2} style={{ fill: colr, stroke: 'var(--color-paper)' }} />
                          <text x={cx(k)} y={botY(b.received) + (b.bit === 1 ? 20 : -11)} textAnchor="middle" fontWeight={700} style={{ fill: b.decision === '?' ? col('c4') : 'var(--color-ink)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
                            {b.decision}
                          </text>
                        </g>
                      )
                    })}
                  </g>
                ) : null}
                {res.map((_, k) => (
                  <text key={`b${k}`} x={cx(k)} y={h - 8} textAnchor="middle" className="fill-ink" fontWeight={600}>
                    {BITS[k]}
                  </text>
                ))}
                <text x={l - 6} y={h - 8} textAnchor="end" className="fill-ink-muted">
                  bit
                </text>
              </g>
            )
          }}
        </ChartFrame>
      </div>
      <Key
        items={[
          { role: 'c1', text: 'V_OL, V_OH (sender)', dashed: true },
          { role: 'c2', text: 'V_IL, V_IH (receiver)', dashed: true },
          { role: 'c4', text: 'forbidden band / error' },
          { role: 'c3', text: 'read correctly' },
        ]}
      />
      {boundaries.length > 0 ? (
        <p role="status" aria-live="polite" className={`mt-2 text-sm ${WARN}`}>
          {`Bits ${boundaries.map((x) => x.k + 1).join(', ')}: boundary: not guaranteed (the receiver is not obliged to read them).`}
        </p>
      ) : null}
      <div className="mt-3">
        <StatGrid cols={3}>
          <Stat label="NM_L = V_IL − V_OL" value={bound(m.nml, 'low margin')} sub={ok && m.nml <= 0 ? 'no guaranteed margin' : undefined} />
          <Stat label="NM_H = V_OH − V_IH" value={bound(m.nmh, 'high margin')} sub={ok && m.nmh <= 0 ? 'no guaranteed margin' : undefined} />
          <Stat label="Guaranteed noise bound" value={ok ? bound(m.bound, 'bound') : '—'} />
          <Stat label="Margin left = bound − A" value={ok ? `${fmt(m.bound - c.A, 2)} V` : '—'} />
          <Stat label="Bits read correctly" value={ok ? `${right} of 8` : '—'} emphasis={ok && right < 8} />
          <Stat label="Forbidden readings" value={ok ? String(forb) : '—'} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── gate circuits (f3-4, i3-2) ───────────────────────── */

const ON_ROLE = (on: boolean): Role => (on ? 'c2' : 'muted')

function GateDrawing({ kind, n, on, label, names }: { kind: GateKind; n: number; on?: boolean[]; label: string; names?: string[] }) {
  const m = inputsOf(kind, n)
  const letters = names ?? ['A', 'B', 'C', 'D']
  const isOn = (k: number) => (on ? on[k] : true)
  const nor = kind === 'nor'
  const rightX = nor ? 90 + 52 * (m - 1) : 150
  const bottom = kind === 'nand' ? 162 + 52 * (m - 1) : 162
  const H = bottom + 56
  return (
    <Frame w={270} h={H} maxWidth={440} label={label}>
      <Dt at={[90, 16]} open r={3.5} />
      <T x={100} y={20} anchor="start" bold>
        V_S
      </T>
      <Wire pts={[[90, 16], [90, 26]]} />
      <Res a={[90, 26]} b={[90, 110]} role="c1" />
      <T x={80} y={72} anchor="end" role="c1">
        R_L
      </T>
      <Wire pts={[[90, 110], [nor ? rightX : 150, 110]]} />
      <Dt at={[90, 110]} />
      <T x={(nor ? rightX : 150) + 8} y={114} anchor="start" bold>
        out
      </T>
      {kind === 'nand'
        ? Array.from({ length: m }, (_, k) => (
            <g key={k}>
              <Mos at={[78, 136 + 52 * k]} role={ON_ROLE(isOn(k))} w={isOn(k) ? 2.4 : 1.4} />
              <Wire pts={[[52, 136 + 52 * k], mosPorts(78, 136 + 52 * k).g]} role={ON_ROLE(isOn(k))} w={isOn(k) ? 2.4 : 1.4} />
              <T x={46} y={140 + 52 * k} anchor="end" bold>
                {letters[k]}
              </T>
            </g>
          ))
        : Array.from({ length: m }, (_, k) => {
            const x = 78 + 52 * k
            return (
              <g key={k}>
                <Mos at={[x, 136]} role={ON_ROLE(isOn(k))} w={isOn(k) ? 2.4 : 1.4} />
                <Wire pts={[[x - 26, 136], mosPorts(x, 136).g]} role={ON_ROLE(isOn(k))} w={isOn(k) ? 2.4 : 1.4} />
                <T x={x - 32} y={140} anchor="end" bold>
                  {letters[k]}
                </T>
                {k > 0 ? <Wire pts={[[x + 12 - 52, 110], [x + 12, 110]]} /> : null}
              </g>
            )
          })}
      {kind === 'nand' ? (
        <g>
          <Wire pts={[[90, bottom], [90, bottom + 12]]} />
          <Gnd at={[90, bottom + 12]} />
        </g>
      ) : (
        <g>
          {m > 1 ? <Wire pts={[[90, 162], [rightX, 162]]} /> : null}
          {Array.from({ length: m }, (_, k) => (
            <Dt key={k} at={[90 + 52 * k, 110]} r={k === 0 ? 3.2 : 2.4} />
          ))}
          <Wire pts={[[(90 + rightX) / 2, 162], [(90 + rightX) / 2, 176]]} />
          <Gnd at={[(90 + rightX) / 2, 176]} />
        </g>
      )}
    </Frame>
  )
}

/* ───────────────────────── f3-4 ───────────────────────── */

function WorstBar({ v, label }: { v: number; label: string }) {
  return (
    <div className="mt-3">
      <p className="text-sm text-ink">{label}</p>
      <div className="relative mt-1 h-5 rounded-sm border border-line-strong" role="img" aria-label={`Worst-case low output ${fmt(v, 4)} volts against the V_OL line at 0.5 volts, on a 0 to 1 volt scale`}>
        <div className="h-full rounded-sm" style={{ width: `${Math.min(100, v * 100)}%`, background: col('c3') }} />
        <div className="absolute inset-y-0 border-l-2 border-dashed border-ink" style={{ left: '50%' }} />
      </div>
      <div className="mt-0.5 flex justify-between text-xs text-ink-muted">
        <span>0 V</span>
        <span>V_OL = 0.5 V (dashed)</span>
        <span>1 V</span>
      </div>
    </div>
  )
}

function F34() {
  const RL = 20
  const vi = divider(5, RL, 1)
  const vn = divider(5, RL, 2)
  const vo1 = divider(5, RL, 1)
  const vo2 = divider(5, RL, 0.5)
  return (
    <Fig
      id="f3-4"
      number="3.5"
      title="Inverter, NAND and NOR from a pull-up resistor and MOSFET pull-down networks, with the SR-model output voltages."
      note="The pull-up is 20 kΩ in all three gates. A NAND's two series MOSFETs give the largest low output; raising the number of series inputs raises it further."
    >
      <PanelGrid>
        <Panel title="Inverter">
          <GateDrawing kind="inverter" n={1} label="Inverter: V_S of 5 volts, pull-up R_L of 20 kilo-ohms to the output node, one MOSFET from the output to ground, input A." />
          <Table caption="Inverter truth table" head={['A', 'Output']} rows={[['0', '1: 5 V'], ['1', `0: 5 × 1/21 = ${fmt(vi, 4)} V`]]} />
          <WorstBar v={vi} label={`Worst-case low: ${fmt(vi, 4)} V`} />
        </Panel>
        <Panel title="NAND (series)">
          <GateDrawing kind="nand" n={2} label="NAND: V_S of 5 volts, pull-up R_L of 20 kilo-ohms, two MOSFETs in series from the output to ground, inputs A and B." />
          <Table caption="NAND truth table" head={['A B', 'Output']} rows={[['any 0', '1: 5 V'], ['1 1', `0: 5 × 2/22 = ${fmt(vn, 4)} V (worst case)`]]} />
          <WorstBar v={vn} label={`Worst-case low: ${fmt(vn, 4)} V`} />
        </Panel>
        <Panel title="NOR (parallel)">
          <GateDrawing kind="nor" n={2} label="NOR: V_S of 5 volts, pull-up R_L of 20 kilo-ohms, two MOSFETs in parallel from the output to ground, inputs A and B." />
          <Table
            caption="NOR truth table"
            head={['A B', 'Output']}
            rows={[
              ['0 0', '1: 5 V'],
              ['exactly one 1', `0: 5 × 1/21 = ${fmt(vo1, 4)} V (worst case)`],
              ['1 1', `0: 5 × 0.5/20.5 = ${fmt(vo2, 4)} V`],
            ]}
          />
          <WorstBar v={vo1} label={`Worst-case low: ${fmt(vo1, 4)} V`} />
        </Panel>
      </PanelGrid>
      <Key items={[{ role: 'c1', text: 'pull-up R_L = 20 kΩ' }, { role: 'c2', text: 'MOSFET on: R_ON = 1 kΩ' }, { role: 'c3', text: 'worst-case low bar (all below 0.5 V, so all pass)' }]} />
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

const D32 = { kind: 'inverter' as GateKind, n: 2, vS: 5, rOn: 1, rL: 10, vT: 1, ...THRESH_DEFAULT }

const KIND_NAME: Record<GateKind, string> = { inverter: 'inverter', nand: 'NAND', nor: 'NOR' }

function I32() {
  const [c, setC] = useState({ ...D32 })
  const [ins, setIns] = useState([true, true, true, true])
  const set = (k: keyof typeof c) => (x: number) => setC((p) => ({ ...p, [k]: x }))
  const spec: Thresholds = { vol: c.vol, vil: c.vil, vih: c.vih, voh: c.voh }
  const g = { kind: c.kind, n: c.n, vS: c.vS, rOn: c.rOn, rL: c.rL, vT: c.vT, spec }
  const a = useMemo(() => analyseGate(g), [c]) // eslint-disable-line react-hooks/exhaustive-deps
  const m = inputsOf(c.kind, c.n)
  const specBad = !(c.vol > 0 && validOrder(spec))
  const reset = () => {
    setC({ ...D32 })
    setIns([true, true, true, true])
  }
  const tick = (ok: boolean) => (ok ? <span style={{ color: col('c3') }}>✓</span> : <span style={{ color: col('c4') }}>✗</span>)
  return (
    <Fig
      id="i3-2"
      number="3.6"
      kind="Interactive"
      title="Design an SR-model gate: choose the gate, the supply and the resistors, and see whether it obeys the static discipline."
      note="The MOSFET is replaced by R_ON when its gate voltage is at least V_T and by an open circuit otherwise; the gate draws no current. The output is a divider between R_L and the pull-down path."
    >
      <div className="flex flex-wrap items-center gap-3">
        <Toggle label="Gate kind" value={c.kind} onChange={(v) => setC((p) => ({ ...p, kind: v as GateKind }))} options={(['inverter', 'nand', 'nor'] as GateKind[]).map((k) => ({ value: k, label: KIND_NAME[k] }))} />
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ControlGrid>
          {c.kind !== 'inverter' ? <SliderField label="Number of inputs N" value={c.n} min={2} max={4} step={1} onChange={set('n')} format={(x) => String(x)} /> : null}
          <SliderField label="V_S" value={c.vS} min={1} max={10} step={0.1} onChange={set('vS')} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
          <SliderField label="R_ON" value={c.rOn} min={0.1} max={5} step={0.1} onChange={set('rOn')} format={(x) => `${fmtTrim(x, 2)} kΩ`} unit="kΩ" />
          <SliderField label="R_L" value={c.rL} min={1} max={100} step={0.5} onChange={set('rL')} format={(x) => `${fmtTrim(x, 2)} kΩ`} unit="kΩ" />
          <SliderField label="V_T" value={c.vT} min={0.5} max={3} step={0.1} onChange={set('vT')} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
          <SliderField label="V_OL" value={c.vol} min={0} max={2} step={0.05} onChange={set('vol')} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
          <SliderField label="V_IL" value={c.vil} min={0} max={3} step={0.05} onChange={set('vil')} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
          <SliderField label="V_IH" value={c.vih} min={2} max={5} step={0.05} onChange={set('vih')} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
          <SliderField label="V_OH" value={c.voh} min={3} max={6} step={0.05} onChange={set('voh')} format={(x) => `${fmtTrim(x, 2)} V`} unit="V" />
        </ControlGrid>
      </div>
      {specBad ? (
        <p role="status" aria-live="polite" className={`mt-3 text-sm ${WARN}`}>
          Choose 0 &lt; V_OL &lt; V_IL &lt; V_IH &lt; V_OH
        </p>
      ) : null}
      {c.vS < c.voh ? (
        <p role="status" aria-live="polite" className={`mt-2 text-sm ${WARN}`}>
          V_high below V_OH: supply too low
        </p>
      ) : null}
      <div className="mt-4">
        <PanelGrid>
          <Panel title="Circuit (inputs lit when on)">
            <GateDrawing
              kind={c.kind}
              n={c.n}
              on={ins.map((x) => x && c.vS >= c.vT)}
              label={`${KIND_NAME[c.kind]} gate with ${m} input${m > 1 ? 's' : ''}: pull-up R_L = ${fmtTrim(c.rL, 2)} kilo-ohms, each MOSFET R_ON = ${fmtTrim(c.rOn, 2)} kilo-ohms when on. Currently ${ins.slice(0, m).map((x, k) => `input ${'ABCD'[k]} is ${x ? 1 : 0}`).join(', ')}.`}
            />
            <div className="mt-2 flex flex-wrap gap-2">
              {Array.from({ length: m }, (_, k) => (
                <ActionButton key={k} pressed={ins[k]} onClick={() => setIns((p) => p.map((x, j) => (j === k ? !x : x)))}>
                  {`${'ABCD'[k]} = ${ins[k] ? 1 : 0}`}
                </ActionButton>
              ))}
            </div>
          </Panel>
          <Panel title="Output for every input combination">
            <ChartFrame label={`Bar chart of the output voltage for each of the ${a.rows.length} input combinations of the ${KIND_NAME[c.kind]} gate, against the V_OL line at ${fmt(c.vol, 2)} volts and the V_OH line at ${fmt(c.voh, 2)} volts.`} height={() => 280}>
              {(w, h) => {
                const l = 40
                const r = 8
                const t = 14
                const bt = m >= 3 ? 56 : 34
                const top = Math.max(c.vS, c.voh, 1) * 1.12
                const y = linear(0, top, h - bt, t)
                const slot = (w - l - r) / a.rows.length
                const bw = Math.min(40, slot * 0.7)
                const ticks = Array.from({ length: Math.floor(top) + 1 }, (_, k) => k).filter((k) => k % Math.max(1, Math.ceil(top / 6)) === 0)
                return (
                  <g fontSize={12}>
                    {ticks.map((v) => (
                      <g key={v}>
                        <line x1={l} x2={w - r} y1={y(v)} y2={y(v)} className="stroke-line" />
                        <text x={l - 6} y={y(v) + 4} textAnchor="end" className="fill-ink-muted">
                          {v}
                        </text>
                      </g>
                    ))}
                    {a.rows.map((row, k) => {
                      const cx = l + slot * (k + 0.5)
                      const low = row.pd !== null
                      const bad = low && row.vOut > c.vol
                      const role: Role = low ? (bad ? 'c4' : 'c3') : 'c1'
                      return (
                        <g key={row.mask}>
                          <rect x={cx - bw / 2} y={y(row.vOut)} width={bw} height={Math.max(0.5, y(0) - y(row.vOut))} style={{ fill: col(role), fillOpacity: 0.85 }} />
                          {m <= 2 ? (
                            <text x={cx} y={y(row.vOut) - 5} textAnchor="middle" fontWeight={600} className="fill-ink" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
                              {fmt(row.vOut, 3)}
                            </text>
                          ) : null}
                          {m >= 3 ? (
                            <text transform={`rotate(-90 ${cx + 4} ${h - bt + 8})`} x={cx + 4} y={h - bt + 8} textAnchor="end" className="fill-ink">
                              {row.inputs.join('')}
                            </text>
                          ) : (
                            <text x={cx} y={h - 12} textAnchor="middle" className="fill-ink">
                              {row.inputs.join('')}
                            </text>
                          )}
                        </g>
                      )
                    })}
                    <line x1={l} x2={w - r} y1={y(0)} y2={y(0)} className="stroke-ink-muted" />
                    <line x1={l} x2={w - r} y1={y(c.vol)} y2={y(c.vol)} strokeWidth={2} strokeDasharray="6 4" style={{ stroke: col('c2') }} />
                    <line x1={l} x2={w - r} y1={y(c.voh)} y2={y(c.voh)} strokeWidth={2} strokeDasharray="6 4" style={{ stroke: col('c1') }} />
                    <text x={w - r} y={11} textAnchor="end" className="fill-ink-muted">
                      V (volts); inputs A…
                    </text>
                  </g>
                )
              }}
            </ChartFrame>
            <Key items={[{ role: 'c2', text: 'V_OL', dashed: true }, { role: 'c1', text: 'V_OH', dashed: true }, { role: 'c3', text: 'low output passes' }, { role: 'c4', text: 'low output violates V_OL' }]} />
          </Panel>
        </PanelGrid>
      </div>
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="Worst-case V_low" value={`${fmt(a.vLow, 4)} V`} emphasis={!a.checks.low} />
          <Stat label="V_high" value={`${fmt(a.vHigh, 4)} V`} />
          <Stat label="R_L,min" value={a.rLMin === null ? '—' : `${fmt(a.rLMin, 2)} kΩ`} sub={a.rLMin === null ? 'needs V_OL > 0' : undefined} />
          <Stat label="P_low (output low)" value={`${fmt(a.pLow, 4)} mW`} />
        </StatGrid>
      </div>
      <ul className="mt-3 space-y-1 text-sm text-ink" aria-live="polite" aria-label="Checks">
        <li>
          {tick(a.checks.threshold)} V_IL ≤ V_T ≤ V_IH ({fmt(c.vil, 2)} ≤ {fmt(c.vT, 2)} ≤ {fmt(c.vih, 2)})
        </li>
        <li>
          {tick(a.checks.supply)} V_S ≥ V_OH ({fmt(c.vS, 1)} ≥ {fmt(c.voh, 2)})
        </li>
        <li>
          {tick(a.checks.low)} V_low ≤ V_OL ({fmt(a.vLow, 4)} ≤ {fmt(c.vol, 2)})
        </li>
      </ul>
    </Fig>
  )
}

export function Ch03Visual({ id }: { id: string }) {
  switch (id) {
    case 'f3-1':
      return <F31 />
    case 'f3-2':
      return <F32 />
    case 'f3-3':
      return <F33 />
    case 'i3-1':
      return <I31 />
    case 'f3-4':
      return <F34 />
    case 'i3-2':
      return <I32 />
    default:
      return null
  }
}
