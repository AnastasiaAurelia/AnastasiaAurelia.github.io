import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { Plane, PlaneText, Poly, Segment, fmt, fmtTrim, LegendItem } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, joinPieces, sampleFn, type Pt } from '@/components/library/plot-kit'
import { ClampField, Fig, LegendList, Lines, MutedItem, Panel, PanelGrid, PoleX, SelectField, SeriesDot, ToolRow, WideOnly, ticks } from './shared'
import {
  F131_A,
  F131_S,
  F131_T,
  F132_PANELS,
  F133_PANELS,
  I131_DEFAULT,
  I131_FUNCS,
  I131_T_MAX,
  I132_DEFAULT,
  I132_T,
  bigFmt,
  i131Info,
  i131Integrand,
  i131LeftRange,
  i131RightRange,
  i131Running,
  i132F,
  i132Info,
  i132Range,
  integrandExp,
  type FnKind,
  type I131State,
  type I132State,
} from './math-ch13'

const alert = (text: string) => (
  <p role="status" className="mt-4 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
    {text}
  </p>
)
const yTicks = (lo: number, hi: number, step: number) => ticks(lo, hi, step, step < 1 ? (step < 0.1 ? 2 : 1) : 0)
/** Area polygon under/over a sampled curve down to y = 0, values clamped so far-off-scale points stay sane. */
const areaPts = (pts: Pt[], lim: number): Pt[] => {
  const c = pts.filter((p) => Number.isFinite(p[1])).map((p) => [p[0], Math.max(-lim, Math.min(lim, p[1]))] as Pt)
  if (c.length === 0) return []
  return [[c[0][0], 0], ...c, [c[c.length - 1][0], 0]]
}

/* ───────────────────────── f13-1 ───────────────────────── */

const F131_PANELS = [
  { s: F131_S[0], series: 'lib-c1' as const, y: [0, 1.2] as [number, number], step: 0.2, title: 's = 3 (s > a): converges', area: 'area up to T = 6: 0.5000 (limit 1/(s − a) = 0.5)' },
  { s: F131_S[1], series: 'lib-c2' as const, y: [0, 1.2] as [number, number], step: 0.2, title: 's = 1 (s = a): diverges', area: 'area up to T = 6: 6, grows without limit' },
  { s: F131_S[2], series: 'lib-c3' as const, y: [0, 21] as [number, number], step: 5, title: 's = 0.5 (s < a): diverges', area: 'area up to T = 6: 38.17, grows without limit' },
]

function F131Fig() {
  const xT = ticks(0, 6, 1)
  return (
    <Fig
      id="f13-1"
      number="13.1"
      title="The integrand e^(at) e^(−st) for a = 1 decays, stays constant or grows depending on whether s is above, at or below a."
      note="Each panel shows f(t) e^(−st) for f(t) = e^t at one value of s. The shaded area is the Laplace integral up to T = 6. It settles to a finite value only in the left panel, where s exceeds a."
    >
      <PanelGrid cols={3}>
        {F131_PANELS.map((p, i) => {
          const curve = sampleFn((t) => integrandExp(F131_A, p.s, t), 0, F131_T, 120)
          return (
            <Panel key={p.s} title={`(${'abc'[i]}) ${p.title}`} footer={p.area}>
              <Plane x={[0, 6]} y={p.y} equal={false} bare aspect={0.85} maxHeight={260} label={`Panel (${'abc'[i]}): the integrand e^(${fmt(F131_A - p.s, 1)} t) for t from 0 to 6 with s = ${p.s} and a = 1, vertical range ${p.y[0]} to ${p.y[1]}. The area under it up to T = 6 is shaded. ${p.area}.`}>
                <TickGrid xTicks={xT} yTicks={yTicks(p.y[0], p.y[1], p.step)} xLabel="t" />
                <Poly pts={areaPts(curve, 100)} series={p.series} opacity={0.2} width={0} />
                <VLine x={6} dotted series="lib-ink" />
                <Curve pts={curve} series={p.series} width={3} />
                <PlaneText at={[6, p.y[1]]} anchor="end" offset={[-6, 28]} className="fill-ink text-[12px]">T = 6</PlaneText>
                <PlaneText at={[0, p.y[1]]} anchor="start" offset={[8, 28]} className="fill-ink-muted text-[12px]">a = 1</PlaneText>
              </Plane>
            </Panel>
          )
        })}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">s = 3: e^(−2t), e^(−12) = 6.1e−6 at T = 6, the area tends to 1/(s − a) = 0.5</LegendItem>
        <LegendItem series="lib-c2">s = 1: the constant 1, the area up to T is T</LegendItem>
        <LegendItem series="lib-c3">s = 0.5: e^(0.5t), e^3 = 20.09 at T = 6, area (e^3 − 1)/0.5 = 38.17</LegendItem>
        <MutedItem dashed>dotted vertical line: the upper limit T = 6; the vertical scales differ between panels</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i13-1 ───────────────────────── */

function I131Fig() {
  const [st, setSt] = useState<I131State>(I131_DEFAULT)
  const info = useMemo(() => i131Info(st), [st])
  const left = useMemo(() => i131LeftRange(st), [st])
  const right = useMemo(() => i131RightRange(st), [st])
  const set = (k: keyof I131State) => (v: number) => setSt((o) => ({ ...o, [k]: v }))
  const integrand = useMemo(
    () => joinPieces(st.fn === 'box' ? [sampleFn((t) => i131Integrand(st, t), 0, 2, 100), sampleFn((t) => i131Integrand(st, t), 2, I131_T_MAX, 4)] : [sampleFn((t) => i131Integrand(st, t), 0, I131_T_MAX, 800)]),
    [st],
  )
  const under = useMemo(
    () => areaPts(st.fn === 'box' ? sampleFn((t) => i131Integrand(st, t), 0, Math.min(st.T, 2), 80).concat(st.T > 2 ? [[st.T, 0] as Pt] : []) : sampleFn((t) => i131Integrand(st, t), 0, st.T, Math.max(20, Math.round(st.T * 40))), 100),
    [st],
  )
  const running = useMemo(() => sampleFn((T) => i131Running(st, T), 0, I131_T_MAX, 600), [st])
  const reset = () => setSt(I131_DEFAULT)
  const xT = ticks(0, 20, 2)
  const chip = info.converges ? 'lib-c3' : 'lib-c1'
  return (
    <Fig
      id="i13-1"
      number="13.2"
      kind="Interactive"
      title="Watch the Laplace integral converge or diverge as the upper limit T grows."
      note="The left curve is f(t) e^(−st); the right curve is its area up to T. Moving T to the right shows whether the area settles. Moving s shows where it stops settling: that boundary is the edge of the region of convergence."
    >
      <ControlGrid>
        <SelectField label="Function f(t)" value={st.fn} onChange={(v) => setSt((o) => ({ ...o, fn: v as FnKind }))} options={I131_FUNCS} />
        {st.fn === 'exp' ? <ClampField label="Exponent a" value={st.a} min={-2} max={2} step={0.1} onChange={set('a')} format={(v) => fmt(v, 1)} /> : null}
        {st.fn === 'cos' ? <ClampField label="Frequency ω" unit="rad" value={st.w} min={0.5} max={6} step={0.5} onChange={set('w')} format={(v) => fmt(v, 1)} /> : null}
        <ClampField label="Real s" value={st.s} min={-1} max={5} step={0.1} onChange={set('s')} format={(v) => fmt(v, 1)} />
        <ClampField label="Upper limit T" value={st.T} min={0.5} max={20} step={0.5} onChange={set('T')} format={(v) => fmt(v, 1)} />
      </ControlGrid>
      <ToolRow>
        <ResetButton onClick={reset} />
        <span role="status" className="label-mono rounded-sm border px-3 py-1.5 text-ink" style={{ borderColor: `var(--${chip})` }}>
          <span aria-hidden="true" className="mr-2 inline-block h-2.5 w-2.5 rounded-full align-middle" style={{ background: `var(--${chip})` }} />
          {info.converges ? 'converges' : info.status}
        </span>
      </ToolRow>
      <div className="@container mt-5">
        <div className="grid grid-cols-1 gap-6 @min-[40rem]:grid-cols-2">
          <Panel title="integrand f(t) e^(−st) and its area from 0 to T" footer={left.clipped ? 'curve clipped at 25' : undefined}>
            <Plane x={[0, I131_T_MAX]} y={[left.lo, left.hi]} equal={false} bare aspect={0.8} maxHeight={320} label={`Integrand f(t) e^(−st) for t from 0 to 20, with the area from 0 to T = ${fmt(st.T, 1)} shaded. ${left.clipped ? 'The curve is clipped at 25.' : ''}`}>
              <TickGrid xTicks={xT} yTicks={yTicks(left.lo, left.hi, left.step)} xLabel="t" />
              <HLine y={0} dashed={false} />
              <Poly pts={under} series="lib-c1" opacity={0.22} width={0} />
              <Curve pts={integrand} series="lib-c1" width={2.5} />
              <VLine x={st.T} dotted series="lib-ink" />
            </Plane>
          </Panel>
          <Panel title="running integral I(T) against T" footer={right.clipped ? 'curve clipped at the top of the plot' : undefined}>
            <Plane x={[0, I131_T_MAX]} y={[right.lo, right.hi]} equal={false} bare aspect={0.8} maxHeight={320} label={`Running integral I(T) for T from 0 to 20 with a marker at T = ${fmt(st.T, 1)}, value ${bigFmt(info.I)}.${info.F !== null ? ` The dashed line is the limit F(s) = ${fmt(info.F, 4)}.` : ' No limit exists.'}`}>
              <TickGrid xTicks={xT} yTicks={yTicks(right.lo, right.hi, right.step)} xLabel="T" />
              <HLine y={0} dashed={false} />
              {info.F !== null ? <HLine y={info.F} dashed series="lib-ink" width={1.5} /> : null}
              <Curve pts={running} series="lib-c2" width={3} />
              <VLine x={st.T} dotted series="lib-ink" />
              {info.huge ? null : <SeriesDot at={[st.T, info.I]} series="lib-c3" r={6} />}
            </Plane>
          </Panel>
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">integrand f(t) e^(−st), area from 0 to T shaded</LegendItem>
        <LegendItem series="lib-c2">I(T) = running integral; the dot is the current T</LegendItem>
        <MutedItem dashed>dashed grey: the limit F(s) when it exists; dotted vertical: T</MutedItem>
      </LegendList>
      <StatGrid cols={4}>
        <Stat label="region of convergence" value={info.region} />
        <Stat label="I(T)" value={bigFmt(info.I)} emphasis />
        <Stat label="F(s)" value={info.F === null ? 'no limit' : fmt(info.F, 4)} />
        <Stat label="gap F(s) − I(T)" value={info.gap === null ? (info.F === null ? 'no limit' : '—') : fmt(info.gap, 4)} />
      </StatGrid>
      {info.converges ? null : alert(info.status)}
    </Fig>
  )
}

/* ───────────────────────── f13-2 ───────────────────────── */

function F132Fig() {
  const xT = ticks(-3, 4, 1)
  const yT = ticks(-3, 3, 1)
  return (
    <Fig
      id="f13-2"
      number="13.3"
      title="The region of convergence is a right half-plane that ends at the right-most pole."
      note="In each panel the shaded half-plane is where the Laplace integral converges. Its left edge passes through the right-most pole of F. To the left of the edge the formula for F continues (analytic continuation), except at the poles themselves."
    >
      <PanelGrid cols={2}>
        {F132_PANELS.map((p) => {
          const edge = `Re(s) = ${fmt(p.sigma, 0)}`
          return (
            <Panel key={p.tag} title={`${p.tag} ${p.f}, ${p.F}`}>
              <Plane x={[-3, 4]} y={[-3, 3]} equal={false} bare aspect={0.78} maxHeight={280} label={`s-plane panel ${p.tag}: ${p.f}, ${p.F}. Horizontal axis Re(s) from −3 to 4, vertical axis Im(s) from −3 to 3. The half-plane Re(s) > ${fmt(p.sigma, 0)} is shaded (region of convergence); poles at ${p.poles.map((q) => (q[1] === 0 ? `s = ${fmt(q[0], 0)}` : `s = ${fmt(q[0], 0)} ${q[1] > 0 ? '+' : '−'} ${Math.abs(q[1])}i`)).join(' and ')}.`}>
                <TickGrid xTicks={xT} yTicks={yT} xLabel="Re(s)" yLabel="Im(s)" />
                <Poly pts={[[p.sigma, -3], [4, -3], [4, 3], [p.sigma, 3]]} series="lib-c1" opacity={0.18} width={0} />
                <HLine y={0} dashed={false} />
                <Segment a={[p.sigma, -3]} b={[p.sigma, 3]} className="stroke-ink" width={2.75} />
                {p.poles.map((q) => (
                  <PoleX key={q.join(',')} at={q} label={q[1] === 0 ? `s = ${fmt(q[0], 0)}` : `s = ${q[1] > 0 ? '' : '−'}${Math.abs(q[1])}i`} labelOffset={q[1] === 0 ? [-10, 24] : [10, q[1] > 0 ? -10 : 20]} />
                ))}
                <PlaneText at={[p.sigma, 3]} anchor="start" offset={[6, 14]} className="fill-ink text-[12px] font-semibold">{edge}</PlaneText>
                <WideOnly min={250}>
                  <PlaneText at={[(p.sigma + 4) / 2, -2.4]} anchor="middle" className="fill-ink text-[12px]">converges</PlaneText>
                  <PlaneText at={[(p.sigma - 3) / 2, -2.4]} anchor="middle" className="fill-ink-muted text-[12px]">diverges</PlaneText>
                </WideOnly>
              </Plane>
            </Panel>
          )
        })}
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">shaded half-plane: region of convergence, Re(s) greater than the real part of the right-most pole</LegendItem>
        <MutedItem>bold vertical line: its boundary, labelled with its equation; black crosses: the poles of F</MutedItem>
        <MutedItem>unshaded side: the formula for F is still defined here (except at the poles), but the integral diverges</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f13-3 ───────────────────────── */

function F133Fig() {
  return (
    <Fig
      id="f13-3"
      number="13.4"
      title="Each pole of F(s) produces a recognisable time function, and a repeated pole adds a factor t."
      note="Left of each panel: where the poles of F(s) sit in the s-plane. Right: the inverse transform. Poles in the left half-plane give decay; poles on the vertical axis give sustained oscillation; repeated poles bring a factor t."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-8 @min-[64rem]:grid-cols-2">
          {F133_PANELS.map((p) => {
            const curve = sampleFn(p.f, 0, p.tMax, 400)
            const env = p.env ? sampleFn(p.env, 0, p.tMax, 200) : null
            const envN = env ? env.map(([t, v]) => [t, -v] as Pt) : null
            return (
              <Panel key={p.tag} title={`${p.tag} ${p.title}: f = ${p.fText}`} footer={p.label}>
                <div className="@container">
                  <div className="grid grid-cols-1 gap-3 @min-[26rem]:grid-cols-[2fr_3fr]">
                    <Plane x={[-3, 3]} y={[-4, 4]} equal maxHeight={220} bare label={`Poles for panel ${p.tag}: ${p.title}. Horizontal axis Re(s) from −3 to 3, vertical axis Im(s) from −4 to 4.`}>
                      <TickGrid xTicks={ticks(-3, 3, 1)} yTicks={ticks(-4, 4, 2)} xLabel="Re" yLabel="Im" />
                      <Poly pts={[[-3, -4], [0, -4], [0, 4], [-3, 4]]} series="lib-ink" opacity={0.06} width={0} />
                      <VLine x={0} dashed={false} width={1.5} />
                      <HLine y={0} dashed={false} />
                      {p.poles.map((q) => (
                        <PoleX key={q.at.join(',')} at={q.at} mult={q.mult} />
                      ))}
                    </Plane>
                    <Plane x={[0, p.tMax]} y={p.y} equal={false} bare aspect={0.62} maxHeight={220} label={`Time function for panel ${p.tag}: f = ${p.fText}, t from 0 to ${p.tMax}, vertical range ${p.y[0]} to ${p.y[1]}. ${p.label}.`}>
                      <TickGrid xTicks={ticks(0, p.tMax, p.tMax === 4 ? 1 : 2)} yTicks={ticks(p.y[0], p.y[1], p.ySteps, 2, (v) => fmtTrim(v, 2))} xLabel="t" />
                      {p.y[0] < 0 ? <HLine y={0} dashed={false} /> : null}
                      {env && envN ? (
                        <>
                          <Curve pts={env} muted dashed width={1.25} />
                          <Curve pts={envN} muted dashed width={1.25} />
                        </>
                      ) : null}
                      <Curve pts={curve} series={p.series} width={3} />
                    </Plane>
                  </div>
                </div>
              </Panel>
            )
          })}
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">simple real pole: e^(pt), decaying (p &lt; 0) or growing (p &gt; 0)</LegendItem>
        <LegendItem series="lib-c2">conjugate pair a ± iω: e^(at) times a sinusoid of frequency ω</LegendItem>
        <LegendItem series="lib-c3">double pole: an extra factor t</LegendItem>
        <MutedItem dashed>dashed grey: envelopes ± e^(−t) and ± t/4; black crosses are poles, a small 2 marks a double pole; shaded strip: left half-plane</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i13-2 ───────────────────────── */

const par = (v: number) => (v < 0 ? `(${fmt(v, 1)})` : fmt(v, 1))

function I132Fig() {
  const [st, setSt] = useState<I132State>(I132_DEFAULT)
  const info = useMemo(() => i132Info(st), [st])
  const range = useMemo(() => i132Range(st), [st])
  const set = (k: keyof I132State) => (v: number) => setSt((o) => ({ ...o, [k]: v }))
  const main = useMemo(() => sampleFn((t) => i132F(st, t), 0, I132_T, 300), [st])
  const compA = useMemo(() => (info.repeated ? [] : sampleFn((t) => info.A * Math.exp(st.a * t), 0, I132_T, 200)), [info, st.a])
  const compB = useMemo(() => (info.repeated ? [] : sampleFn((t) => info.B * Math.exp(st.b * t), 0, I132_T, 200)), [info, st.b])
  const { a, b, c } = st
  const reset = () => setSt(I132_DEFAULT)
  return (
    <Fig
      id="i13-2"
      number="13.5"
      kind="Interactive"
      title="Cover-up coefficients for F(s) = (s + c)/((s − a)(s − b)) and the function they produce."
      note="The cover-up method reads each coefficient off by hiding one factor and setting s to its root. Drag b towards a to see the two exponentials merge: the individual terms become huge and opposite, but their sum tends to a function with a factor t."
    >
      <ControlGrid>
        <ClampField label="Root a" value={a} min={-3} max={3} step={0.1} onChange={set('a')} format={(v) => fmt(v, 1)} />
        <ClampField label="Root b" value={b} min={-3} max={3} step={0.1} onChange={set('b')} format={(v) => fmt(v, 1)} />
        <ClampField label="Numerator constant c" value={c} min={-10} max={10} step={0.5} onChange={set('c')} format={(v) => fmt(v, 1)} />
        <ClampField label="Probe time t₀" value={st.t0} min={0} max={3} step={0.1} onChange={set('t0')} format={(v) => fmt(v, 1)} />
      </ControlGrid>
      <ToolRow>
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="mt-5">
        <Plane x={[0, I132_T]} y={[range.lo, range.hi]} equal={false} bare aspect={0.5} maxHeight={340} label={`Inverse transform f(t) for t from 0 to 3 with a = ${fmt(a, 1)}, b = ${fmt(b, 1)}, c = ${fmt(c, 1)}${info.repeated ? ' (repeated root, component curves hidden)' : ' together with the two components A e^(at) and B e^(bt) (dashed)'}. At t₀ = ${fmt(st.t0, 1)} the value is ${fmt(info.f0, 4)}.${range.clipped ? ' Values beyond ±50 are clipped.' : ''}`}>
          <TickGrid xTicks={ticks(0, 3, 0.5, 1)} yTicks={yTicks(range.lo, range.hi, range.step)} xLabel="t" />
          <HLine y={0} dashed={false} />
          {compA.length ? <Curve pts={compA} series="lib-c2" dashed width={2} /> : null}
          {compB.length ? <Curve pts={compB} series="lib-c3" dashed width={2} /> : null}
          <Curve pts={main} series="lib-c1" width={3.25} />
          <VLine x={st.t0} dotted series="lib-ink" />
          {Math.abs(info.f0) <= 50 ? <SeriesDot at={[st.t0, info.f0]} series="lib-c1" r={6} /> : null}
        </Plane>
        {range.clipped ? <p className="mt-1 text-xs text-ink-muted">clipped: values beyond ±50 are cut off</p> : null}
      </div>
      <LegendList>
        <LegendItem series="lib-c1">f(t) = inverse transform of F(s)</LegendItem>
        {info.repeated ? null : (
          <>
            <LegendItem series="lib-c2">A e^(at), dashed</LegendItem>
            <LegendItem series="lib-c3">B e^(bt), dashed</LegendItem>
          </>
        )}
        <MutedItem dashed>dotted vertical line: the probe time t₀, with a dot on f</MutedItem>
      </LegendList>
      {info.repeated ? (
        <>
          {alert('repeated root: F = 1/(s − a) + (a + c)/(s − a)², so f(t) = (1 + (a + c) t) e^(at)')}
          <Lines mono>
            <p>coefficient of 1/(s − a): 1.000</p>
            <p>coefficient of 1/(s − a)²: a + c = {par(a)} + {par(c)} = {fmt(info.second, 3)}</p>
          </Lines>
        </>
      ) : (
        <Lines mono>
          <p>A: cover (s − a), set s = a: (a + c)/(a − b) = ({fmt(a, 1)} + {par(c)})/({fmt(a, 1)} − {par(b)}) = {fmt(info.A, 3)}</p>
          <p>B: cover (s − b), set s = b: (b + c)/(b − a) = ({fmt(b, 1)} + {par(c)})/({fmt(b, 1)} − {par(a)}) = {fmt(info.B, 3)}</p>
        </Lines>
      )}
      {info.nearly ? alert(`A and B are large (magnitude up to ${fmt(info.large, 1)}) and almost cancel: a nearly repeated root`) : null}
      <StatGrid cols={4}>
        {info.repeated ? <Stat label="coefficients 1 and a + c" value={`1.000 and ${fmt(info.second, 3)}`} /> : <Stat label="A" value={fmt(info.A, 3)} />}
        {info.repeated ? null : <Stat label="B" value={fmt(info.B, 3)} />}
        {info.repeated ? null : <Stat label="A + B" value={fmt(info.sum, 3)} />}
        <Stat label="F(0) = c/(ab)" value={info.F0 === null ? 'F(0): not defined (pole at 0)' : fmt(info.F0, 3)} />
        <Stat label={`f(t₀) at t₀ = ${fmt(st.t0, 1)}`} value={fmt(info.f0, 4)} emphasis />
        <Stat label="check: A/(0 − a) + B/(0 − b) = F(0)" value={info.check === null ? '—' : info.check ? '✓' : '✗'} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch13Visual({ id }: { id: string }) {
  switch (id) {
    case 'f13-1':
      return <F131Fig />
    case 'i13-1':
      return <I131Fig />
    case 'f13-2':
      return <F132Fig />
    case 'f13-3':
      return <F133Fig />
    case 'i13-2':
      return <I132Fig />
    default:
      return null
  }
}
