import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton } from '@/components/long-form/chart-kit'
import { Arrow, LegendItem, Plane, PlaneText, Poly, Segment, fmt, usePlane } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn, type Pt } from '@/components/library/plot-kit'
import { ClampField, Fig, LegendList, Lines, MutedItem, OnOff, Panel, PanelGrid, SeriesDot, ToolRow, WideOnly } from './shared'
import { Stat, StatGrid } from '@/components/long-form/chart-kit'
import {
  equationLine,
  f91X1,
  f91X2,
  f91X3,
  F91_XP,
  f93Input,
  f93Resp,
  F93_DELAY,
  F93_LAG,
  F93_RESP_AMP,
  fractionText,
  I91_DEFAULT,
  I91_LIMIT,
  I91_T,
  i91Model,
  I92_T,
  polyText,
  pulseSeries,
  pulseStats,
  type I91State,
} from './math-ch09'

const SER = ['lib-c1', 'lib-c2', 'lib-c3', 'lib-c4'] as const

const intTicks = (from: number, to: number, step = 1, digits = 0) => {
  const out: { v: number; label: string }[] = []
  const n = Math.round((to - from) / step)
  for (let i = 0; i <= n; i++) {
    const v = Number((from + i * step).toFixed(10))
    out.push({ v, label: fmt(v, digits) })
  }
  return out
}

/* ───────────────────────── f9-1 ───────────────────────── */

function F91Fig() {
  const grid = useMemo(() => sampleFn((t) => t, 0, 8, 960).map(([t]) => t), [])
  const mk = (f: (t: number) => number): Pt[] => grid.map((t) => [t, f(t)])
  const curves = useMemo(() => [mk(f91X1), mk(f91X2), mk(f91X3)], [grid]) // eslint-disable-line react-hooks/exhaustive-deps
  const xp = useMemo(() => mk(F91_XP), [grid]) // eslint-disable-line react-hooks/exhaustive-deps
  const sup = useMemo<Pt[]>(() => [[0, 0], [8, 8]], [])
  const starts = [
    { y: 0, label: '(x(0), x′(0)) = (0, 0)' },
    { y: 1, label: '(1, 0)' },
    { y: -1, label: '(−1, 1)' },
  ]
  return (
    <Fig
      id="f9-1"
      number="9.1"
      title="Every solution of x″ + 2x′ + 5x = 5t settles onto the polynomial solution t − 0.4, which trails the rising support by a constant 0.4."
      note="Three solutions of the rising-support model from different initial states, the polynomial solution t − 2/5 (dashed) and the support height t. The transients decay like e^(−t) while oscillating at pseudo-frequency 2, so every motion approaches the polynomial solution, which rises at the support's speed but 0.4 below it."
    >
      <Plane x={[0, 8]} y={[-1.5, 8]} axisLabels={['t (s)', 'x (m)']} equal={false} aspect={0.8} maxHeight={470} tickStep={1} label="Three solutions of x″ + 2x′ + 5x = 5t for t from 0 to 8 seconds, x from −1.5 to 8 metres, starting at heights 0, 1 and −1. Each wobbles and merges with the dashed polynomial solution x_p = t − 2/5 by about t = 4. A thin grey line is the support height y = t, always 0.4 above x_p; a bracket at t = 7 between 7 and 6.6 is labelled lag bv/k = 0.4.">
        <Curve pts={sup} muted width={1.5} opacity={0.8} />
        {curves.map((c, i) => (
          <Curve key={i} pts={c} series={SER[i]} width={2.5} />
        ))}
        <Curve pts={xp} series="lib-ink" dashed width={2.5} />
        {starts.map((s, i) => (
          <SeriesDot key={i} at={[0, s.y]} series={SER[i]} r={5.5} />
        ))}
        <Segment a={[7, 6.6]} b={[7, 7]} className="stroke-ink" width={2.25} />
        <Segment a={[6.88, 6.6]} b={[7.12, 6.6]} className="stroke-ink" width={2.25} />
        <Segment a={[6.88, 7]} b={[7.12, 7]} className="stroke-ink" width={2.25} />
        <WideOnly min={460}>
          <PlaneText at={[7, 6.8]} anchor="end" offset={[-12, 26]} className="fill-ink text-[12px]">lag bv/k = 0.4</PlaneText>
          <PlaneText at={[5.6, 5.2]} anchor="end" offset={[-4, 8]} className="fill-ink text-[12px]">x_p = t − 2/5</PlaneText>
          <PlaneText at={[3.6, 3.6]} anchor="end" offset={[-6, -12]} className="fill-ink-muted text-[12px]">support y = t</PlaneText>
        </WideOnly>
      </Plane>
      <LegendList>
        {starts.map((s, i) => (
          <LegendItem key={i} series={SER[i]}>
            {s.label}
            {i === 0 ? ' — x₁ = e^(−t)(0.4 cos 2t − 0.3 sin 2t) + t − 0.4' : i === 1 ? ' — x₂ = e^(−t)(1.4 cos 2t + 0.2 sin 2t) + t − 0.4' : ' — x₃ = e^(−t)(−0.6 cos 2t − 0.3 sin 2t) + t − 0.4'}
          </LegendItem>
        ))}
        <MutedItem dashed>x_p = t − 2/5 (dashed black): the polynomial solution</MutedItem>
        <MutedItem>support height y = t (thin grey), 0.4 above x_p at every time</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i9-1 ───────────────────────── */

const t3 = (n: number): string => {
  const r = Number(n.toFixed(4))
  return String(Object.is(r, -0) ? 0 : r).replace('-', '−')
}

function EqLine({ terms, rhs }: { terms: { coef: number; letter: string; diag: boolean }[]; rhs: number }) {
  return (
    <div className="font-mono text-sm leading-relaxed text-ink [overflow-wrap:anywhere]">
      {terms.map((t, i) => {
        const neg = t.coef < 0
        const body = `${t3(Math.abs(t.coef))} ${t.letter}`
        return (
          <span key={i}>
            {i === 0 ? (neg ? '−' : '') : neg ? ' − ' : ' + '}
            <span style={t.diag ? { color: 'var(--lib-c4)', fontWeight: 700 } : undefined}>{body}</span>
          </span>
        )
      })}
      {` = ${t3(rhs)}`}
    </div>
  )
}

function I91Fig() {
  const [s, setS] = useState<I91State>(I91_DEFAULT)
  const [showRest, setShowRest] = useState(true)
  const set = (k: keyof I91State) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const m = useMemo(() => i91Model(s), [s])
  const zeroOp = m.poly.status === 'zero-operator'
  const algebraic = m.poly.status === 'algebraic'
  const p = m.poly
  const stable = m.roots.allNegative
  const na = 'not applicable'
  const frac = (v: number) => {
    const f = fractionText(v)
    return f ? ` = ${f}` : ''
  }
  const reset = () => {
    setS(I91_DEFAULT)
    setShowRest(true)
  }
  const label = `Input q(t), polynomial solution x_p(t)${m.rest && showRest ? ' and the solution from rest' : ''} for t from 0 to 10${zeroOp ? '; no curves because p is the zero polynomial' : ''}.`
  return (
    <Fig
      id="i9-1"
      number="9.2"
      kind="Interactive"
      title="Undetermined coefficients for a second-order operator and a quadratic input: watch the triangular system, and watch the trial form change when the constant term vanishes."
      note="The operator a₂D² + a₁D + a₀ acts on a trial polynomial; equating coefficients gives a triangular system. With a₀ nonzero the diagonal entries all equal a₀; set a₀ = 0 and the trial gains a power of t and loses its constant term. The from-rest curve approaches x_p only when both roots have negative real part."
    >
      <ControlGrid>
        <ClampField label="a₂ (coefficient of x″)" value={s.a2} min={-5} max={5} step={0.5} onChange={set('a2')} format={(v) => fmt(v, 1)} />
        <ClampField label="a₁ (coefficient of x′)" value={s.a1} min={-5} max={5} step={0.5} onChange={set('a1')} format={(v) => fmt(v, 1)} />
        <ClampField label="a₀ (coefficient of x)" value={s.a0} min={-5} max={5} step={0.5} onChange={set('a0')} format={(v) => fmt(v, 1)} />
        <ClampField label="c₂ (coefficient of t²)" value={s.c2} min={-10} max={10} step={0.5} onChange={set('c2')} format={(v) => fmt(v, 1)} />
        <ClampField label="c₁ (coefficient of t)" value={s.c1} min={-10} max={10} step={0.5} onChange={set('c1')} format={(v) => fmt(v, 1)} />
        <ClampField label="c₀ (constant term)" value={s.c0} min={-10} max={10} step={0.5} onChange={set('c0')} format={(v) => fmt(v, 1)} />
      </ControlGrid>
      <ToolRow>
        <OnOff label="Show solution from rest" value={showRest} onChange={setShowRest} />
        <ResetButton onClick={reset} />
      </ToolRow>
      <p className="mt-4 font-mono text-sm text-ink [overflow-wrap:anywhere]" aria-live="polite">
        {equationLine({ a2: s.a2, a1: s.a1, a0: s.a0 }, { c2: s.c2, c1: s.c1, c0: s.c0 })}
      </p>
      <div className="mt-4 grid grid-cols-1 gap-4 @min-[40rem]:grid-cols-2">
        <div className="min-w-0 rounded-sm border border-line-strong p-3" aria-live="polite">
          <p className="label-mono mb-2 text-ink-muted">trial form and coefficient equations</p>
          {zeroOp ? (
            <p className="text-sm text-ink">p is the zero polynomial: there is no equation</p>
          ) : algebraic ? (
            <p className="text-sm text-ink">No derivatives: this is the algebraic equation a₀ x = q, so x = q/a₀</p>
          ) : (
            <>
              <p className="font-mono text-sm text-ink">{p.trial}</p>
              <div className="mt-2 space-y-1">
                {p.eqs.map((e, i) => (
                  <EqLine key={i} terms={e.terms} rhs={e.rhs} />
                ))}
              </div>
              <p className="mt-2 text-xs text-ink-muted">The diagonal coefficient of each equation is highlighted.</p>
            </>
          )}
        </div>
        <div className="min-w-0">
          <StatGrid cols={2}>
            <Stat label="k (multiplicity of 0 as a root of p)" value={p.k === null ? na : String(p.k)} emphasis />
            <Stat label="x_p" value={zeroOp ? na : m.zeroInput ? '0 (zero input: the polynomial solution is 0)' : polyText(p.coef)} />
          </StatGrid>
        </div>
      </div>
      <Lines>
        {zeroOp ? null : algebraic ? (
          <p>x = q/a₀ = {polyText(p.coef)}</p>
        ) : (
          <>
            <p>
              A = {fmt(p.A, 4)}
              {frac(p.A)}; B = {fmt(p.B, 4)}
              {frac(p.B)}; C = {fmt(p.C, 4)}
              {frac(p.C)}
            </p>
          </>
        )}
        {zeroOp ? null : <p>residual max over t in [0, 10] of |p(D)x_p − q|: {fmt(m.residual, 4)}</p>}
        <p>roots of a₂s² + a₁s + a₀: {m.roots.text ?? 'none (no derivatives)'}</p>
        {zeroOp ? null : algebraic ? null : (
          <p role="status" className="inline-block rounded-sm border border-line-strong px-2 py-1" style={{ borderColor: stable ? 'var(--lib-c3)' : 'var(--lib-c1)' }}>
            {stable ? 'all roots have negative real part: every solution approaches x_p' : 'some root has real part ≥ 0: solutions need not approach x_p'}
          </p>
        )}
        {m.zeroInput && !zeroOp ? <p>zero input: the polynomial solution is 0</p> : null}
        {m.leaves && showRest ? <p>solution from rest leaves the plot range (unstable)</p> : null}
      </Lines>
      <div className="mt-4">
        <Plane x={[0, I91_T]} y={zeroOp ? [-1, 1] : m.range} axisLabels={['t', 'x']} equal={false} aspect={0.55} maxHeight={400} label={label}>
          <HLine y={0} dashed={false} />
          {zeroOp ? null : <Curve pts={m.qPts} series="lib-c3" width={1.5} />}
          {zeroOp ? null : <Curve pts={m.xpPts} series="lib-c1" width={3.5} />}
          {!zeroOp && m.rest && showRest ? <Curve pts={m.restPts} series="lib-c2" width={2.5} /> : null}
        </Plane>
      </div>
      <LegendList>
        <LegendItem series="lib-c3">input q(t) = c₂ t² + c₁ t + c₀ (thin)</LegendItem>
        <LegendItem series="lib-c1">polynomial solution x_p(t) (thick)</LegendItem>
        <LegendItem series="lib-c2">solution from rest, x(0) = 0 and x′(0) = 0 (x(0) = 0 only for a first-order equation); not drawn beyond ±{I91_LIMIT}</LegendItem>
        <li className="flex items-baseline gap-2">
          <span aria-hidden="true" className="inline-block h-3 w-3 shrink-0 rounded-full" style={{ background: 'var(--lib-c4)' }} />
          <span>diagonal coefficient of each coefficient equation</span>
        </li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f9-2 ───────────────────────── */

type BoxKind = 'const' | 'times'

function OpBox({ children, kind }: { children: ReactNode; kind: BoxKind }) {
  return (
    <span className="inline-block rounded-sm border-2 bg-paper px-2 py-1 font-mono text-sm text-ink" style={{ borderColor: kind === 'const' ? 'var(--lib-c1)' : 'var(--lib-c3)' }}>
      {children}
    </span>
  )
}

function Flow({ label }: { label?: string }) {
  return (
    <span className="inline-flex min-w-[3.5rem] flex-col items-center text-ink-muted" aria-hidden="true">
      <span className="font-mono text-xs leading-tight text-ink">{label ?? ' '}</span>
      <span className="leading-none">⟶</span>
    </span>
  )
}

function Fn({ children, tone }: { children: ReactNode; tone?: 'equal' | 'unequal' }) {
  return (
    <span
      className="inline-block rounded-sm px-2 py-1 font-mono text-sm text-ink"
      style={tone ? { border: `2px solid var(--${tone === 'equal' ? 'lib-c2' : 'lib-c4'})`, background: 'var(--color-paper)', fontWeight: 700 } : undefined}
    >
      {children}
    </span>
  )
}

function FlowRow({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="rounded-sm border border-line px-3 py-2">
      <p className="text-xs text-ink-muted">{name}</p>
      <div className="mt-1 flex flex-wrap items-center gap-x-1 gap-y-2">{children}</div>
    </div>
  )
}

function F92Fig() {
  return (
    <Fig
      id="f9-2"
      number="9.3"
      title="Constant-coefficient operators can be composed in either order, but D and “multiply by t” cannot."
      note="Each box is an operator; functions flow left to right. Because the coefficients 1 and 2 are constants, both orders give the same result as the multiplied-out polynomial operator. With the variable coefficient t the two orders differ by exactly the input function, as in the identity DM − MD = I."
    >
      <div className="space-y-3" role="img" aria-label="Operator box diagram. Constant-coefficient operators: t² through D + 2 gives 2t² + 2t, through D + 1 gives 2t² + 6t + 2. t² through D + 1 gives t² + 2t, through D + 2 gives 2t² + 6t + 2. t² through D² + 3D + 2 gives 2t² + 6t + 2. All three outputs are equal. Variable coefficient: t² through multiply by t gives t³, through D gives 3t²; t² through D gives 2t, through multiply by t gives 2t². These two outputs are not equal; the difference is t².">
        <FlowRow name="(D + 1)(D + 2) t²  — apply D + 2 first">
          <Fn>u = t²</Fn>
          <Flow />
          <OpBox kind="const">D + 2</OpBox>
          <Flow label="2t² + 2t" />
          <OpBox kind="const">D + 1</OpBox>
          <Flow />
          <Fn tone="equal">2t² + 6t + 2</Fn>
        </FlowRow>
        <FlowRow name="(D + 2)(D + 1) t²  — apply D + 1 first">
          <Fn>u = t²</Fn>
          <Flow />
          <OpBox kind="const">D + 1</OpBox>
          <Flow label="t² + 2t" />
          <OpBox kind="const">D + 2</OpBox>
          <Flow />
          <Fn tone="equal">2t² + 6t + 2</Fn>
        </FlowRow>
        <FlowRow name="(D² + 3D + 2) t²  — the multiplied-out operator (equal to both rows above)">
          <span className="font-mono text-sm text-ink" style={{ color: 'var(--lib-c2)' }}>=</span>
          <Fn>u = t²</Fn>
          <Flow />
          <OpBox kind="const">D² + 3D + 2</OpBox>
          <Flow />
          <Fn tone="equal">2t² + 6t + 2</Fn>
        </FlowRow>
        <FlowRow name="D (M t²) — multiply by t first, then differentiate">
          <Fn>u = t²</Fn>
          <Flow />
          <OpBox kind="times">multiply by t</OpBox>
          <Flow label="t³" />
          <OpBox kind="const">D</OpBox>
          <Flow />
          <Fn tone="unequal">3t²</Fn>
        </FlowRow>
        <FlowRow name="M (D t²) — differentiate first, then multiply by t">
          <Fn>u = t²</Fn>
          <Flow />
          <OpBox kind="const">D</OpBox>
          <Flow label="2t" />
          <OpBox kind="times">multiply by t</OpBox>
          <Flow />
          <Fn tone="unequal">2t²</Fn>
        </FlowRow>
        <p className="font-mono text-sm text-ink">
          <span style={{ color: 'var(--lib-c4)', fontWeight: 700 }}>3t² ≠ 2t²</span> — difference = u = t²
        </p>
      </div>
      <p className="mt-3 text-xs leading-snug text-ink-muted">Convention: L₁ L₂ u means apply L₂ first, so the box applied first is the right-hand factor; boxes act left to right.</p>
      <LegendList>
        <li className="flex items-baseline gap-2">
          <span aria-hidden="true" className="inline-block h-3 w-5 shrink-0 rounded-sm border-2" style={{ borderColor: 'var(--lib-c1)' }} />
          <span>constant-coefficient operator</span>
        </li>
        <li className="flex items-baseline gap-2">
          <span aria-hidden="true" className="inline-block h-3 w-5 shrink-0 rounded-sm border-2" style={{ borderColor: 'var(--lib-c3)' }} />
          <span>multiplication by t (variable coefficient)</span>
        </li>
        <li className="flex items-baseline gap-2">
          <span aria-hidden="true" className="inline-block h-3 w-5 shrink-0 rounded-sm border-2" style={{ borderColor: 'var(--lib-c2)' }} />
          <span>the three equal outputs 2t² + 6t + 2</span>
        </li>
        <li className="flex items-baseline gap-2">
          <span aria-hidden="true" className="inline-block h-3 w-5 shrink-0 rounded-sm border-2" style={{ borderColor: 'var(--lib-c4)' }} />
          <span>the unequal outputs 3t² and 2t²</span>
        </li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f9-3 ───────────────────────── */

/** Tick grid with labels at multiples of π/2 (every π when the plane is narrow) and input-axis ticks on the left. */
function PiGrid() {
  const { width } = usePlane()
  const step = width >= 460 ? 0.5 : 1
  const lab = (n: number): string => {
    if (n === 0) return '0'
    const half = Math.round(n * 2)
    if (half % 2 === 0) return half / 2 === 1 ? 'π' : `${half / 2}π`
    return half === 1 ? 'π/2' : `${half}π/2`
  }
  const xt = Array.from({ length: Math.round(4 / step) + 1 }, (_, i) => ({ v: i * step * Math.PI, label: lab(i * step) }))
  return <TickGrid xTicks={xt} yTicks={intTicks(-10, 10, 5)} xLabel="t" yLabel="input" />
}

function F93Panel({ c, title }: { c: number; title: string }) {
  const T = 4 * Math.PI
  const k = 10.5 / 2.5
  const input = useMemo(() => sampleFn((t) => f93Input(c, t), 0, T, 500), [c, T])
  const resp = useMemo(() => sampleFn((t) => k * f93Resp(c, t), 0, T, 500), [c, T, k])
  const inPk = [c, c + 2 * Math.PI]
  const rsPk = [c + F93_LAG, c + F93_LAG + 2 * Math.PI]
  const second = 1
  return (
    <Panel title={title}>
      <Plane x={[0, T]} y={[-10.5, 10.5]} equal={false} bare aspect={0.4} maxHeight={260} label={`${title}. Input (left axis, −10.5 to 10.5) and response (right axis, −2.5 to 2.5) for t from 0 to 4π. Input peaks at ${c === 0 ? 't = 0 and 2π' : 't = π/3 = 1.0472 and 7.3304'}; response peaks at ${c === 0 ? 't = 0.4636 and 6.7468' : 't = 1.5108 and 7.7940'}; the lag between them is 0.4636.`}>
        <PiGrid />
        <HLine y={0} dashed={false} />
        <VLine x={2 * Math.PI} dashed />
        <Curve pts={input} series="lib-c3" width={2.5} />
        <Curve pts={resp} series="lib-c1" width={2.5} />
        {inPk.map((t) => (
          <SeriesDot key={`i${t}`} at={[t, 10]} series="lib-c3" r={4.5} />
        ))}
        {rsPk.map((t) => (
          <SeriesDot key={`r${t}`} at={[t, k * F93_RESP_AMP]} series="lib-c1" r={4.5} />
        ))}
        <Segment a={[inPk[second], 10.3]} b={[rsPk[second], 10.3]} className="stroke-ink-muted" width={2} />
        <Segment a={[inPk[second], 9.6]} b={[inPk[second], 10.3]} className="stroke-ink-muted" width={1.5} />
        <Segment a={[rsPk[second], 9.6]} b={[rsPk[second], 10.3]} className="stroke-ink-muted" width={1.5} />
        <WideOnly min={460}>
          <PlaneText at={[rsPk[second], 10.3]} anchor="start" offset={[10, 12]} className="fill-ink text-[12px]">lag 0.4636</PlaneText>
          <PlaneText at={[0.1, -6.5]} anchor="start" offset={[6, 0]} series="lib-c3">input amplitude 10</PlaneText>
          <PlaneText at={[0.1, -9]} anchor="start" offset={[6, 0]} series="lib-c1">response amplitude √5 = 2.236</PlaneText>
        </WideOnly>
        {[-2.5, -1.25, 0, 1.25, 2.5].map((v) => (
          <PlaneText key={v} at={[T, v * k]} anchor="end" offset={[-3, v === 2.5 ? 12 : v === -2.5 ? -3 : 4]} series="lib-c1">
            {fmt(v, v % 1 === 0 ? 1 : 2)}
          </PlaneText>
        ))}
        {c > 0 ? (
          <>
            <Arrow from={[2 * Math.PI, 8.4]} to={[2 * Math.PI + F93_DELAY, 8.4]} series="lib-ink" width={2} />
            <WideOnly min={460}>
              <PlaneText at={[2 * Math.PI + F93_DELAY, 8.4]} anchor="start" offset={[8, -14]} className="fill-ink text-[12px]">delay c = π/3</PlaneText>
            </WideOnly>
          </>
        ) : null}
      </Plane>
    </Panel>
  )
}

function F93Fig() {
  return (
    <Fig
      id="f9-3"
      number="9.4"
      title="Delaying the input of x″ + 2x′ + 5x = 10 cos t by π/3 delays the response by exactly π/3, with no change of shape."
      note="Top: the input 10 cos t and the particular solution 2 cos t + sin t. Bottom: the same input delayed by π/3 and the same response delayed by π/3. The amplitude ratio √5/10 = 0.2236 and the lag 0.4636 are identical, because the coefficients do not depend on time."
    >
      <div className="space-y-4">
        <F93Panel c={0} title="input 10 cos t and response 2 cos t + sin t" />
        <F93Panel c={F93_DELAY} title="delayed input 10 cos(t − π/3) and response 2 cos(t − π/3) + sin(t − π/3)" />
      </div>
      <LegendList>
        <LegendItem series="lib-c3">input (left axis, −10.5 to 10.5), amplitude 10</LegendItem>
        <LegendItem series="lib-c1">response (right axis, −2.5 to 2.5, labels in the plot), amplitude √5 = {fmt(F93_RESP_AMP, 3)}; x_p = √5 cos(t − 0.4636)</LegendItem>
        <MutedItem>grey bracket: the lag 0.4636 between the input peak and the response peak near t = 2π (top) and 2π + π/3 (bottom); dashed vertical: t = 2π</MutedItem>
        <li>peaks — top: input at t = 0 and 2π, response at 0.4636 and 6.7468; bottom: input at 1.0472 and 7.3304, response at 1.5108 and 7.7940</li>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i9-2 ───────────────────────── */

function I92Fig() {
  const [c, setC] = useState(2)
  const [ref, setRef] = useState(true)
  const data = useMemo(() => pulseSeries(c), [c])
  const stats = useMemo(() => pulseStats(data), [data])
  const pts = (v: number[]): Pt[] => data.ts.map((t, i) => [t, v[i]])
  const A = useMemo(() => pts(data.a), [data]) // eslint-disable-line react-hooks/exhaustive-deps
  const Aref = useMemo(() => pts(data.aRef), [data]) // eslint-disable-line react-hooks/exhaustive-deps
  const B = useMemo(() => pts(data.b), [data]) // eslint-disable-line react-hooks/exhaustive-deps
  const Bref = useMemo(() => pts(data.bRef), [data]) // eslint-disable-line react-hooks/exhaustive-deps
  const band: [number, number][] = [[c, -0.05], [c + 1, -0.05], [c + 1, 1], [c, 1]]
  const failed = 'computation failed'
  const val = (v: number, d: number) => (stats.ok ? fmt(v, d) : failed)
  const reset = () => {
    setC(2)
    setRef(true)
  }
  const panel = (title: string, s: 'lib-c1' | 'lib-c2', x: Pt[], xr: Pt[], pk: { value: number; at: number }, diff: number, aria: string) => (
    <Panel title={title}>
      <Plane x={[0, I92_T]} y={[-0.05, 1]} axisLabels={['t', 'x']} equal={false} aspect={0.8} maxHeight={330} tickStep={[2, 0.2]} label={aria}>
        <Poly pts={band} series="lib-c4" opacity={0.16} width={0} />
        <HLine y={0} dashed={false} />
        {ref ? <Curve pts={xr} series={s} dashed width={2} opacity={0.9} /> : null}
        <Curve pts={x} series={s} width={3} />
        {stats.ok ? <SeriesDot at={[pk.at, pk.value]} series={s} r={5} /> : null}
      </Plane>
      <div className="mt-2 text-sm leading-relaxed text-ink" aria-live="polite">
        <p>
          peak {val(pk.value, 4)} at t = {val(pk.at, 2)}
        </p>
        <p>
          max |x(t) − x_ref(t)| = {val(diff, 4)} <span className="text-ink-muted">(difference from shifted c = 0 response)</span>
        </p>
      </div>
    </Panel>
  )
  return (
    <Fig
      id="i9-2"
      number="9.5"
      kind="Interactive"
      title="Delay a pulse and compare the responses of a time-invariant system and a time-varying one."
      note="The same unit pulse, delayed by c, drives two first-order systems from rest. In the constant-coefficient system the response just slides right (difference 0); in the system whose coefficient t/2 grows with time, the later pulse meets stronger damping and produces a smaller, differently shaped response."
    >
      <ControlGrid>
        <ClampField label="Delay c" unit="seconds" value={c} min={0} max={6} step={0.25} onChange={setC} format={(v) => fmt(v, 2)} />
      </ControlGrid>
      <ToolRow>
        <OnOff label="Show c = 0 response shifted by c" value={ref} onChange={setRef} />
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-5">
        <PanelGrid>
          {panel('x′ + x = q (LTI)', 'lib-c1', A, Aref, stats.peakA, stats.diffA, `Response of the time-invariant system x′ + x = q to the unit pulse on [${fmt(c, 2)}, ${fmt(c + 1, 2)}] from rest, for t from 0 to 10. Peak ${val(stats.peakA.value, 4)} at t = ${val(stats.peakA.at, 2)}.`)}
          {panel('x′ + (t/2) x = q (time-varying)', 'lib-c2', B, Bref, stats.peakB, stats.diffB, `Response of the time-varying system x′ + (t/2)x = q to the same pulse, for t from 0 to 10. Peak ${val(stats.peakB.value, 4)} at t = ${val(stats.peakB.at, 2)}.`)}
        </PanelGrid>
      </div>
      <Lines>
        {c === 0 ? <p>c = 0: nothing is delayed</p> : null}
        <p className="text-ink-muted">
          x_A = 0 before c; 1 − e^(−(t − c)) on [c, c + 1]; (e − 1) e^(−(t − c)) afterwards. x_B(t) = e^(−t²/4) ∫ from c to min(t, c + 1) of e^(s²/4) ds. Peaks and differences are found on a grid of 4001 points on [0, 10].
        </p>
      </Lines>
      <LegendList>
        <LegendItem series="lib-c1">x_A, the response of x′ + x = q; dashed: the c = 0 response shifted right by c</LegendItem>
        <LegendItem series="lib-c2">x_B, the response of x′ + (t/2) x = q; dashed: the c = 0 response shifted right by c</LegendItem>
        <LegendItem series="lib-c4">the pulse q(t) = 1 on [c, c + 1] (light band)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch09Visual({ id }: { id: string }) {
  switch (id) {
    case 'f9-1':
      return <F91Fig />
    case 'i9-1':
      return <I91Fig />
    case 'f9-2':
      return <F92Fig />
    case 'f9-3':
      return <F93Fig />
    case 'i9-2':
      return <I92Fig />
    default:
      return null
  }
}

