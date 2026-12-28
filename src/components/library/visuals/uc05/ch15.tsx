import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { Arrow, LegendItem, Plane, PlaneText, Poly, Ring, fmt, fmtTrim } from '@/components/library/viz-kit'
import { Curve, HLine, TickGrid, VLine, sampleFn, type Pt } from '@/components/library/plot-kit'
import { ClampField, Fig, LegendList, Lines, MutedItem, Panel, PanelGrid, PoleX, SeriesDot, ToolRow, WideOnly, ticks } from './shared'
import {
  F152_PANELS,
  F153_D2,
  F153_PEAK,
  F153_PEAK_W,
  F153_POLES,
  F153_W0,
  I151_DEFAULT,
  I151_W_MAX,
  I152_DEFAULT,
  I152_T_MAX,
  f151A,
  f151B,
  f153Gain,
  i151Curve,
  i151Info,
  i152Info,
  i152Range,
  i152X,
  piecesAround,
  type I151State,
  type I152State,
} from './math-ch15'

const alert = (text: string) => (
  <p role="status" className="mt-4 rounded-sm border border-accent/60 bg-accent-soft px-4 py-3 text-sm text-ink">
    {text}
  </p>
)

/* ───────────────────────── f15-1 ───────────────────────── */

function F151Fig() {
  const xL = ticks(-3, 3, 1)
  const xR = ticks(-4, 4, 1)
  const yT = ticks(0, 4, 1)
  const left = useMemo(() => piecesAround(f151A, -3, 3, [0]), [])
  const right = useMemo(() => piecesAround(f151B, -4, 4, [-2, 2]), [])
  const marks = (pts: Pt[], color: 'lib-c1' | 'lib-c2') => pts.map((p) => <SeriesDot key={p.join(',')} at={p} series={color} r={4.5} />)
  const upArrow = (x: number) => <Arrow from={[x, 3.45]} to={[x, 3.95]} series="lib-ink" width={1.75} />
  return (
    <Fig
      id="f15-1"
      number="15.1"
      title="Near a pole the magnitude of a rational function climbs without limit: the poles are the tent poles of the graph of |F|."
      note="Graphs of the magnitude of two rational functions for real s. At each pole the graph has a vertical asymptote; far from the poles it falls towards 0. For complex s the same picture becomes a surface over the plane with a spike above every pole."
    >
      <PanelGrid cols={2}>
        <Panel title="|F₁(s)| = 1/|s|" footer="off scale: |1/s| = 10 at s = 0.1; 100 at s = 0.01. Ordinary points: (1, 1), (−2, 0.5), (3, 0.333).">
          <Plane x={[-3, 3]} y={[-0.1, 4]} equal={false} bare aspect={0.85} maxHeight={300} label="Graph of |1/s| for real s from −3 to 3, vertical axis 0 to 4, clipped at the top. It climbs without limit on both sides of the vertical asymptote at s = 0 (pole s = 0, red cross on the axis). Marked ordinary points (1, 1), (−2, 0.5) and (3, 0.333).">
            <TickGrid xTicks={xL} yTicks={yT} xLabel="s (real)" yLabel="|F(s)|" />
            <VLine x={0} dashed series="lib-ink" width={1.5} />
            {left.map((pc, i) => (
              <Curve key={i} pts={pc} series="lib-c1" width={3} />
            ))}
            {upArrow(-0.22)}
            {upArrow(0.22)}
            {marks([[1, 1], [-2, 0.5], [3, 1 / 3]], 'lib-c1')}
            <PoleX at={[0, 0]} series="lib-c4" size={5} />
            <PlaneText at={[0, 2.4]} anchor="start" offset={[8, 0]} className="fill-ink text-[12px]">pole s = 0</PlaneText>
          </Plane>
        </Panel>
        <Panel title="|F₂(s)| = 1/|s² − 4|" footer="marked: (0, 0.25), (3, 0.2), (−3, 0.2), (2.1, 2.439), (1.9, 2.564).">
          <Plane x={[-4, 4]} y={[-0.1, 4]} equal={false} bare aspect={0.85} maxHeight={300} label="Graph of 1/|s² − 4| for real s from −4 to 4, vertical axis 0 to 4, clipped at the top, with vertical asymptotes at the poles s = −2 and s = 2 (red crosses on the axis). Marked points (0, 0.25), (3, 0.2), (−3, 0.2), (2.1, 2.439) and (1.9, 2.564).">
            <TickGrid xTicks={xR} yTicks={yT} xLabel="s (real)" yLabel="|F(s)|" />
            <VLine x={-2} dashed series="lib-ink" width={1.5} />
            <VLine x={2} dashed series="lib-ink" width={1.5} />
            {right.map((pc, i) => (
              <Curve key={i} pts={pc} series="lib-c2" width={3} />
            ))}
            {upArrow(-2.25)}
            {upArrow(-1.75)}
            {upArrow(1.75)}
            {upArrow(2.25)}
            {marks([[0, 0.25], [3, 0.2], [-3, 0.2], [2.1, 1 / 0.41], [1.9, 1 / 0.39]], 'lib-c2')}
            <PoleX at={[-2, 0]} series="lib-c4" size={5} />
            <PoleX at={[2, 0]} series="lib-c4" size={5} />
            <WideOnly min={300}>
              <PlaneText at={[-2, 3.2]} anchor="end" offset={[-34, 0]} className="fill-ink text-[12px]">pole s = −2</PlaneText>
              <PlaneText at={[2, 3.2]} anchor="start" offset={[34, 0]} className="fill-ink text-[12px]">pole s = 2</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">|1/s|: 1 at s = 1, 0.5 at s = −2, 0.333 at s = 3; the curve is broken at the pole and clipped at 4 with an arrow</LegendItem>
        <LegendItem series="lib-c2">1/|s² − 4|: 0.25 at s = 0, 0.2 at s = ±3; 2.439 at s = 2.1 and 2.564 at s = 1.9, still climbing as s approaches 2</LegendItem>
        <LegendItem series="lib-c4">crosses on the horizontal axis: the poles; dashed vertical lines: the asymptotes</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f15-2 ───────────────────────── */

function F152Fig() {
  return (
    <Fig
      id="f15-2"
      number="15.2"
      title="Where a pole sits in the plane decides the shape of its term in the response: left decays, right grows, height is the oscillation frequency."
      note="Each panel shows one pole (or conjugate pair) and the corresponding term of the unforced response. Moving left shrinks the envelope, moving up raises the frequency, and crossing the imaginary axis turns decay into growth."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-8 @min-[64rem]:grid-cols-2">
          {F152_PANELS.map((p) => {
            const curve = sampleFn(p.f, 0, 10, 600)
            const env = p.env ? sampleFn(p.env, 0, 10, 100) : null
            const envN = env ? env.map(([t, v]) => [t, -v] as Pt) : null
            return (
              <Panel key={p.tag} title={`${p.tag} ${p.title}`} footer={p.text}>
                <div className="@container">
                  <div className="grid grid-cols-1 gap-3 @min-[26rem]:grid-cols-[2fr_3fr]">
                    <Plane x={[-4, 4]} y={[-4, 4]} equal bare maxHeight={220} label={`Pole diagram for panel ${p.tag}: poles at ${p.poles.map((q) => (q[1] === 0 ? fmt(q[0], 1) : `${fmt(q[0], 1)} ${q[1] > 0 ? '+' : '−'} ${Math.abs(q[1])}i`)).join(' and ')}. Real part from −4 to 4, imaginary part from −4 to 4; the left half-plane is shaded and the imaginary axis highlighted.`}>
                      <TickGrid xTicks={ticks(-4, 4, 2)} yTicks={ticks(-4, 4, 2)} xLabel="Re" yLabel="Im" />
                      <Poly pts={[[-4, -4], [0, -4], [0, 4], [-4, 4]]} series="lib-c3" opacity={0.1} width={0} />
                      <VLine x={0} dashed={false} width={2.5} series="lib-ink" />
                      <HLine y={0} dashed={false} />
                      {p.poles.map((q) => (
                        <PoleX key={q.join(',')} at={q} series="lib-c4" size={5.5} />
                      ))}
                      {p.tag === '(a)' ? (
                        <WideOnly min={150}>
                          <PlaneText at={[-4, -3.2]} anchor="start" offset={[6, 0]} className="fill-ink-muted text-[12px]">stable side</PlaneText>
                        </WideOnly>
                      ) : null}
                    </Plane>
                    <Plane x={[0, 10]} y={p.y} equal={false} bare aspect={0.62} maxHeight={220} label={`Signal for panel ${p.tag}: ${p.text}. Time from 0 to 10, vertical range ${p.y[0]} to ${p.y[1]}.`}>
                      <TickGrid xTicks={ticks(0, 10, 2)} yTicks={ticks(p.y[0], p.y[1], p.yStep, 1, (v) => fmtTrim(v, 2))} xLabel="t" />
                      {p.y[0] < 0 ? <HLine y={0} dashed={false} /> : null}
                      {env && envN ? (
                        <>
                          <Curve pts={env} muted dashed width={1.25} />
                          <Curve pts={envN} muted dashed width={1.25} />
                        </>
                      ) : null}
                      <Curve pts={curve} series={p.series} width={2.75} />
                      {p.mark ? <SeriesDot at={p.mark} series={p.series} r={4.5} /> : null}
                    </Plane>
                  </div>
                </div>
              </Panel>
            )
          })}
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">stable: poles strictly left of the imaginary axis (a, b, e)</LegendItem>
        <LegendItem series="lib-c2">borderline: poles on the imaginary axis, the oscillation never decays (d)</LegendItem>
        <LegendItem series="lib-c3">unstable: poles right of the axis (c, f)</LegendItem>
        <LegendItem series="lib-c4">crosses: the poles; heavy vertical line: the imaginary axis; green tint: the left half-plane</LegendItem>
        <MutedItem dashed>dashed grey: the envelope ± e^(at) (e, f); dots mark 0.0498 in (a) and (b)</MutedItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f15-3 ───────────────────────── */

function F153Fig() {
  const curve = useMemo(() => sampleFn(f153Gain, 0, 8, 400), [])
  const g3 = f153Gain(F153_W0)
  return (
    <Fig
      id="f15-3"
      number="15.4"
      title="The gain at frequency omega is one over the product of the distances from i·omega to the poles."
      note="Top: poles at −1 plus or minus 3i and the point 3i with its two distances to the poles. Bottom: the amplitude response. The gain is large near ω = 3 because one distance is short. The peak is a little to the left, at the square root of 8."
    >
      <div className="space-y-6">
        <Panel title="s-plane for W(s) = 1/(s² + 2s + 10)">
          <Plane x={[-4, 2]} y={[-5, 5]} maxHeight={380} label="s-plane, Re(s) from −4 to 2 and Im(s) from −5 to 5. Poles of W at −1 + 3i and −1 − 3i (crosses). The filled dot at iω = 3i (ω = 3) is joined to the near pole by a segment of length d1 = 1 and to the far pole by a segment of length d2 = √37 = 6.083. The imaginary axis is highlighted.">
            <TickGrid xTicks={ticks(-4, 2, 1)} yTicks={ticks(-5, 5, 1)} xLabel="Re(s)" yLabel="Im(s)" />
            <HLine y={0} dashed={false} />
            <VLine x={0} dashed={false} width={3} series="lib-c3" />
            <Seg a={[0, 3]} b={[-1, 3]} series="lib-c1" />
            <Seg a={[0, 3]} b={[-1, -3]} series="lib-c2" />
            {F153_POLES.map((q) => (
              <PoleX key={q.join(',')} at={q} series="lib-c4" size={6} label={q[1] > 0 ? '−1 + 3i' : '−1 − 3i'} labelOffset={[-12, q[1] > 0 ? -12 : 20]} />
            ))}
            <SeriesDot at={[0, 3]} series="lib-ink" r={5} label="iω, ω = 3" labelOffset={[10, -8]} />
            <PlaneText at={[-0.5, 3]} anchor="middle" offset={[0, -10]} series="lib-c1">d1 = 1</PlaneText>
            <PlaneText at={[-0.5, 0]} anchor="start" offset={[10, 4]} series="lib-c2">d2 = {fmt(F153_D2, 3)}</PlaneText>
          </Plane>
        </Panel>
        <Panel title="amplitude response g(ω) = 1/√((10 − ω²)² + 4ω²)" footer={`g(3) = 1/(1 × 6.083) = ${fmt(g3, 4)}; the peak at ω = √8 = 2.83 has g = 1/6 = ${fmt(F153_PEAK, 4)}, slightly left of ω = 3.`}>
          <Plane x={[0, 8]} y={[0, 0.2]} equal={false} bare aspect={0.55} maxHeight={320} label="Gain curve g(ω) for ω from 0 to 8, vertical axis 0 to 0.2. Marked points: (0, 0.1), the maximum (2.828, 0.1667) with an open circle, (3, 0.1644) on the dashed vertical line at ω = 3, and (5, 0.0555).">
            <TickGrid xTicks={ticks(0, 8, 1)} yTicks={ticks(0, 0.2, 0.05, 2)} xLabel="ω" yLabel="g(ω)" />
            <VLine x={F153_W0} dashed series="lib-ink" width={1.5} />
            <Curve pts={curve} series="lib-c1" width={3} />
            <SeriesDot at={[0, 0.1]} series="lib-c1" r={4.5} />
            <SeriesDot at={[5, f153Gain(5)]} series="lib-c1" r={4.5} />
            <SeriesDot at={[F153_W0, g3]} series="lib-c1" r={4} />
            <Ring at={[F153_PEAK_W, F153_PEAK]} series="lib-c3" r={7} width={2} />
            <WideOnly min={400}>
              <PlaneText at={[F153_PEAK_W, F153_PEAK]} anchor="end" offset={[-12, -10]} className="fill-ink text-[12px]">peak, ω = √8 = 2.83, g = 1/6</PlaneText>
              <PlaneText at={[F153_W0, g3]} anchor="start" offset={[10, 6]} className="fill-ink text-[12px]">g(3) = 1/(1 × 6.083) = 0.1644</PlaneText>
              <PlaneText at={[0, 0.1]} anchor="start" offset={[8, -8]} className="fill-ink-muted text-[12px]">(0, 0.1)</PlaneText>
              <PlaneText at={[5, f153Gain(5)]} anchor="start" offset={[8, -8]} className="fill-ink-muted text-[12px]">(5, 0.0555)</PlaneText>
            </WideOnly>
          </Plane>
        </Panel>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">short distance d1 = 1 (to the pole −1 + 3i); gain curve g(ω)</LegendItem>
        <LegendItem series="lib-c2">long distance d2 = 6.083 (to the pole −1 − 3i)</LegendItem>
        <LegendItem series="lib-c3">highlighted imaginary axis (top); open circle: the peak at ω = √8, g = 1/6</LegendItem>
        <MutedItem dashed>dashed vertical line: ω = 3, g(3) = 1/(d1 d2) = 0.1644; the peak (2.828) lies slightly to its left; red-purple crosses: the poles</MutedItem>
      </LegendList>
    </Fig>
  )
}

function Seg({ a, b, series }: { a: Pt; b: Pt; series: 'lib-c1' | 'lib-c2' }) {
  return <Curve pts={[a, b]} series={series} width={3.25} />
}

/* ───────────────────────── i15-1 ───────────────────────── */

const cplx = (re: number, im: number) => `${fmt(re, 3)} ${im < 0 ? '−' : '+'} ${fmt(Math.abs(im), 3)} i`

function I151Fig() {
  const [s, setS] = useState<I151State>(I151_DEFAULT)
  const info = useMemo(() => i151Info(s), [s])
  const curve = useMemo(() => i151Curve(s.b, s.k), [s.b, s.k])
  const set = (k: keyof I151State) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const reset = () => setS(I151_DEFAULT)
  const top = info.top
  const poles: Pt[] = info.complex ? [[-info.sigma, info.beta], [-info.sigma, -info.beta]] : [[info.r1, 0], [info.r2, 0]]
  const upper = poles[0]
  const lower = poles[1]
  const yS = top <= 2 ? 0.2 : top <= 5 ? 0.5 : 2
  const wPos = s.w
  const polesText = info.complex ? (s.b === 0 ? `${fmt(0, 3)} ± ${fmt(info.beta, 3)} i` : `${fmt(-info.sigma, 3)} ± ${fmt(info.beta, 3)} i`) : `${fmt(info.r1, 3)} and ${fmt(info.r2, 3)}`
  const noRes = 'no practical resonance: the maximum is at omega = 0'
  return (
    <Fig
      id="i15-1"
      number="15.5"
      kind="Interactive"
      title="Move the poles of a spring system and watch the amplitude response follow."
      note="Left: the poles of x″ + bx′ + kx (crosses) and the points plus and minus iω on the imaginary axis. Right: the amplitude response. Light damping puts a tall peak near the imaginary part of the poles; heavier damping lowers the peak and, once b² reaches 2k, removes it."
    >
      <ControlGrid>
        <ClampField label="Damping b" value={s.b} min={0} max={4} step={0.05} onChange={set('b')} format={(v) => fmt(v, 2)} />
        <ClampField label="Spring constant k" value={s.k} min={0.1} max={5} step={0.05} onChange={set('k')} format={(v) => fmt(v, 2)} />
        <ClampField label="Driving frequency ω" unit="rad/time" value={s.w} min={0} max={5} step={0.05} onChange={set('w')} format={(v) => fmt(v, 2)} />
      </ControlGrid>
      <ToolRow>
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="@container mt-5">
        <div className="grid grid-cols-1 gap-6 @min-[40rem]:grid-cols-[2fr_3fr]">
          <Panel title="pole diagram">
            <Plane x={[-5, 1]} y={[-5, 5]} maxHeight={380} label={`Pole diagram, Re(s) from −5 to 1 and Im(s) from −5 to 5. Poles: ${polesText}. The points ±i${fmt(s.w, 2)} are on the imaginary axis; segments join +iω to both poles with lengths d1 = ${fmt(info.d1, 3)} and d2 = ${fmt(info.d2, 3)}.`}>
              <TickGrid xTicks={ticks(-5, 1, 1)} yTicks={ticks(-5, 5, 1)} xLabel="Re" yLabel="Im" />
              <HLine y={0} dashed={false} />
              <VLine x={0} dashed={false} width={3} series="lib-c3" />
              {s.w > 0 ? (
                <>
                  <Curve pts={[[0, wPos], upper]} series="lib-c1" width={2.75} />
                  <Curve pts={[[0, wPos], lower]} series="lib-c2" width={2.75} />
                </>
              ) : null}
              {poles.map((q, i) => (
                <PoleX key={i} at={q} series="lib-c4" size={6} />
              ))}
              <SeriesDot at={[0, wPos]} series="lib-ink" r={5} />
              <Ring at={[0, -wPos]} series="lib-ink" r={5} width={1.75} />
            </Plane>
          </Panel>
          <Panel title="amplitude response G(ω)">
            <Plane x={[0, I151_W_MAX]} y={[0, top]} equal={false} bare aspect={0.8} maxHeight={380} label={`Amplitude response G(ω) = k/|p(iω)| for ω from 0 to 5, vertical axis 0 to ${fmt(top, 1)}. Current ω = ${fmt(s.w, 2)}, G = ${info.infinite ? 'infinite (resonance)' : fmt(info.G, 3)}.${info.resonance && info.wr !== null && Number.isFinite(info.peak) ? ` Peak ${fmt(info.peak, 3)} at ω = ${fmt(info.wr, 3)}.` : ''}`}>
              <TickGrid xTicks={ticks(0, 5, 0.5, 1)} yTicks={ticks(0, Math.floor(top / yS + 1e-9) * yS, yS, yS < 1 ? 1 : 0)} xLabel="ω" yLabel="G" />
              <Curve pts={curve} series="lib-c3" width={3} />
              <VLine x={wPos} dotted series="lib-ink" />
              {info.infinite ? <Arrow from={[wPos, top * 0.85]} to={[wPos, top * 0.98]} series="lib-ink" width={2} /> : Math.abs(info.G) <= top ? <SeriesDot at={[wPos, info.G]} series="lib-c1" r={5.5} /> : null}
              {s.b === 0 ? <Arrow from={[Math.sqrt(s.k), top * 0.85]} to={[Math.sqrt(s.k), top * 0.98]} series="lib-ink" width={2} /> : null}
              {info.resonance && info.wr !== null && Number.isFinite(info.peak) && info.peak <= top && info.wr <= I151_W_MAX ? <Ring at={[info.wr, info.peak]} series="lib-c4" r={7} width={2} /> : null}
            </Plane>
          </Panel>
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-c4">crosses: the poles of x″ + bx′ + kx; open circle on the curve: the practical-resonance peak</LegendItem>
        <LegendItem series="lib-c1">+iω and its distance d1 to the upper pole; dot on the gain curve at the current ω</LegendItem>
        <LegendItem series="lib-c2">distance d2 to the other pole; hollow dot: −iω</LegendItem>
        <LegendItem series="lib-c3">gain curve G(ω) (right); highlighted imaginary axis (left)</LegendItem>
      </LegendList>
      {s.b === 0 ? alert('undamped: poles on the imaginary axis, the gain is unbounded at omega = sqrt(k)') : null}
      {info.infinite ? alert('gain infinite (resonance)') : null}
      {!info.resonance ? alert(noRes) : null}
      <Lines>
        <p>poles: {polesText}</p>
        <p>
          distances from iω: d1 = {fmt(info.d1, 3)}, d2 = {fmt(info.d2, 3)}; product d1 d2 = {fmt(info.product, 3)}
        </p>
        <p>{info.complex ? `σ = ${fmt(info.sigma, 3)}, β = ${fmt(info.beta, 3)}` : 'real poles: no oscillation'}</p>
      </Lines>
      <StatGrid cols={4}>
        <Stat label="G(ω) = k/|p(iω)|" value={info.infinite ? 'gain infinite (resonance)' : fmt(info.G, 3)} emphasis />
        <Stat label="check k/(d1 d2)" value={info.infinite || info.product === 0 ? 'gain infinite (resonance)' : fmt(s.k / info.product, 3)} />
        <Stat label="practical resonance ω_r" value={info.wr === null ? noRes : fmt(info.wr, 3)} />
        <Stat label="peak gain" value={info.resonance ? (Number.isFinite(info.peak) ? fmt(info.peak, 3) : 'unbounded') : 'G(0) = 1.000'} />
      </StatGrid>
      {info.complex && s.b > 0 ? <p className="mt-2 text-sm text-ink-muted">{`poles ${cplx(-info.sigma, info.beta)} and ${cplx(-info.sigma, -info.beta)}`}</p> : null}
    </Fig>
  )
}

/* ───────────────────────── i15-2 ───────────────────────── */

function I152Fig() {
  const [s, setS] = useState<I152State>(I152_DEFAULT)
  const info = useMemo(() => i152Info(s), [s])
  const range = useMemo(() => i152Range(s), [s])
  const set = (k: 'a' | 'beta' | 'r') => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const reset = () => setS(I152_DEFAULT)
  const sig = useMemo(() => sampleFn((t) => i152X(s, t), 0, I152_T_MAX, 1000), [s])
  const env = useMemo(() => sampleFn((t) => Math.exp(s.a * t), 0, I152_T_MAX, 200), [s.a])
  const envN = useMemo(() => env.map(([t, v]) => [t, -v] as Pt), [env])
  const series = info.verdict === 'stable' ? 'lib-c1' : 'lib-c3'
  const top = range.top
  const yS = top <= 2 ? 0.5 : top <= 5 ? 1 : top <= 10 ? 2 : 5
  const poles: Pt[] = s.beta > 1e-9 ? [[s.a, s.beta], [s.a, -s.beta]] : [[s.a, 0]]
  return (
    <Fig
      id="i15-2"
      number="15.3"
      kind="Interactive"
      title="Place a pair of poles and see the unforced response and the stability verdict."
      note="The red X marks are the poles. Slide a to the left of zero and the response dies out; put it on zero and the oscillation never decays; push it right and the response grows. The height β of the pole sets the oscillation frequency."
    >
      <ControlGrid>
        <ClampField label="Real part a" unit="per unit time" value={s.a} min={-3} max={2} step={0.05} onChange={set('a')} format={(v) => fmt(v, 2)} />
        <ClampField label="Imaginary part β" unit="rad per unit time" value={s.beta} min={0} max={6} step={0.05} onChange={set('beta')} format={(v) => fmt(v, 2)} />
        <div className="min-w-0">
          <p className="mb-2 text-sm leading-snug text-ink">Extra real pole</p>
          <Toggle
            label="Extra real pole"
            options={[
              { value: 'off', label: 'Off' },
              { value: 'on', label: 'On' },
            ]}
            value={s.extra ? 'on' : 'off'}
            onChange={(v) => setS((o) => ({ ...o, extra: v === 'on' }))}
          />
        </div>
        {s.extra ? <ClampField label="Real pole r" unit="per unit time" value={s.r} min={-4} max={2} step={0.05} onChange={set('r')} format={(v) => fmt(v, 2)} /> : null}
      </ControlGrid>
      <ToolRow>
        <ResetButton onClick={reset} />
      </ToolRow>
      <div className="@container mt-5">
        <div className="grid grid-cols-1 gap-6 @min-[40rem]:grid-cols-[2fr_3fr]">
          <Panel title="s-plane">
            <Plane x={[-4, 3]} y={[-6, 6]} maxHeight={420} label={`s-plane, Re(s) from −4 to 3 and Im(s) from −6 to 6, left half-plane shaded, imaginary axis highlighted. Pole pair ${fmt(s.a, 2)} ± ${fmt(s.beta, 2)} i${s.extra ? ` and a real pole at ${fmt(s.r, 2)}` : ''}. ${info.verdictText}.`}>
              <TickGrid xTicks={ticks(-4, 3, 1)} yTicks={ticks(-6, 6, 1)} xLabel="Re" yLabel="Im" />
              <Poly pts={[[-4, -6], [0, -6], [0, 6], [-4, 6]]} series="lib-c3" opacity={0.1} width={0} />
              <VLine x={0} dashed={false} width={3} series="lib-ink" />
              <HLine y={0} dashed={false} />
              {poles.map((q, i) => (
                <PoleX key={i} at={q} series="lib-c4" size={6} />
              ))}
              {s.extra ? <PoleX at={[s.r, 0]} series="lib-c4" size={6} /> : null}
              {s.beta > 1e-9 ? <Arrow from={[s.a, 0]} to={[s.a, s.beta]} series="lib-ink" width={1.5} dashed /> : null}
              <WideOnly min={260}>
                <PlaneText at={[s.a, s.beta]} anchor="start" offset={[10, -8]} className="fill-ink text-[12px]">frequency β</PlaneText>
                <PlaneText at={[Math.min(s.a, 0), 0]} anchor="end" offset={[-4, 16]} className="fill-ink text-[12px]">decay rate −a</PlaneText>
              </WideOnly>
            </Plane>
          </Panel>
          <Panel title="unforced response x(t)" footer={range.exceeds ? 'grows beyond the plot' : undefined}>
            <Plane x={[0, I152_T_MAX]} y={[-top, top]} equal={false} bare aspect={0.8} maxHeight={420} label={`Unforced response x(t) for t from 0 to 20, vertical range ±${top}. ${info.verdictText}.${range.exceeds ? ' The signal grows beyond the plot.' : ''}`}>
              <TickGrid xTicks={ticks(0, 20, 2)} yTicks={ticks(-Math.floor(top / yS) * yS, Math.floor(top / yS) * yS, yS, yS < 1 ? 1 : 0)} xLabel="t" />
              <HLine y={0} dashed={false} />
              <Curve pts={env} muted dashed width={1.25} />
              <Curve pts={envN} muted dashed width={1.25} />
              <Curve pts={sig} series={series} width={2.75} />
            </Plane>
          </Panel>
        </div>
      </div>
      <LegendList>
        <LegendItem series="lib-c4">crosses: the poles a ± iβ{s.extra ? ' and the extra real pole r' : ''}</LegendItem>
        <LegendItem series={series}>x(t) = e^(at) cos(βt){s.extra ? ' + e^(rt)' : ''}; {info.verdict === 'stable' ? 'stable' : 'not stable'}</LegendItem>
        <MutedItem dashed>dashed grey: the envelope ± e^(at); green tint: the left half-plane</MutedItem>
      </LegendList>
      {info.double ? <p className="mt-2 text-sm text-ink-muted">double pole at a (β = 0): the plotted signal is e^(at)</p> : null}
      <Lines>
        <p className="font-semibold">{info.verdictText}</p>
      </Lines>
      <StatGrid cols={4}>
        <Stat label="dominant real part" value={fmt(info.dominant, 2)} emphasis />
        {info.verdict === 'unstable' ? (
          <Stat label="grows: doubling time ln 2 / a" value={fmt(info.doubling ?? Number.NaN, 3)} />
        ) : info.verdict === 'marginal' ? (
          <Stat label="time constant 1/|a|" value="none: no decay" />
        ) : (
          <Stat label="time constant 1/|a|" value={fmt(info.tau ?? Number.NaN, 2)} />
        )}
        {info.verdict === 'stable' ? <Stat label="time to fall to 1 percent" value={fmt(info.onePercent ?? Number.NaN, 2)} /> : null}
        <Stat label="period 2π/β" value={info.period === null ? 'no oscillation' : fmt(info.period, 2)} />
      </StatGrid>
      {alertIfExtra(s, info.dominant)}
    </Fig>
  )
}

function alertIfExtra(s: I152State, dominant: number) {
  return s.extra && s.r > s.a && dominant === s.r ? alert('the extra real pole is the right-most pole, so it sets the verdict') : null
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch15Visual({ id }: { id: string }) {
  switch (id) {
    case 'f15-1':
      return <F151Fig />
    case 'f15-2':
      return <F152Fig />
    case 'i15-2':
      return <I152Fig />
    case 'f15-3':
      return <F153Fig />
    case 'i15-1':
      return <I151Fig />
    default:
      return null
  }
}
