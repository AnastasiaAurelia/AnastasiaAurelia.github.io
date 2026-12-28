import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { ActionButton, DragPoint, Plane, usePlane } from '@/components/library/viz-kit'
import { Fig, Key, LegendList, Lines, RED, colour } from './shared'
import { Band, Fx, Lbl, Mk, Seg } from './graph'
import { HLine, PolyLine, XYPlot } from './seqplot'
import { HaloText } from './shared'
import { fixedN, sig, sigFull } from './math-ch07'
import {
  CEIL132,
  DEFAULT131,
  DEFAULT132,
  FLOOR132,
  K131,
  RANGE131,
  TARGET132,
  bound132,
  cStar131,
  curve132,
  deltaG131,
  err132,
  f131,
  fmt132,
  label131,
  n6of132,
  status131,
  stripRuns131,
  tail132,
  worst131,
  yWindow131,
  type Fn131,
} from './math-ch13'

/* ───────────── i13-1 ───────────── */

/** The graph over the strip, coloured by whether it stays inside the band (series 1) or leaves it (accent red). */
function StripGraph({ fn, c, delta, eps }: { fn: Fn131; c: number; delta: number; eps: number }) {
  const { sx, sy } = usePlane()
  const runs = useMemo(() => stripRuns131(fn, c, delta, eps), [fn, c, delta, eps])
  return (
    <g>
      {runs.map((r, i) => (
        <path
          key={i}
          d={r.pts.map((p, j) => `${j === 0 ? 'M' : 'L'}${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join('')}
          fill="none"
          style={{ stroke: r.inside ? 'var(--lib-c1)' : RED }}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
      ))}
    </g>
  )
}

export function I131Fig() {
  const [fn, setFn] = useState<Fn131>(DEFAULT131.fn)
  const [eps, setEps] = useState(DEFAULT131.eps)
  const [delta, setDelta] = useState(DEFAULT131.delta)
  const [c, setC] = useState(DEFAULT131.c)
  const [anchor, setAnchor] = useState(DEFAULT131.c)
  const [note, setNote] = useState<string | null>(null)
  const reset = () => {
    setFn(DEFAULT131.fn)
    setEps(DEFAULT131.eps)
    setDelta(DEFAULT131.delta)
    setC(DEFAULT131.c)
    setAnchor(DEFAULT131.c)
    setNote(null)
  }
  const setCommitted = (v: number) => {
    setC(v)
    setAnchor(v)
  }
  const xw: [number, number] = [anchor - 3, anchor + 3]
  const yw = useMemo(() => yWindow131(fn, xw[0], xw[1]), [fn, xw[0], xw[1]]) // eslint-disable-line react-hooks/exhaustive-deps
  const fc = f131(fn, c)
  const w = useMemo(() => worst131(fn, c, delta), [fn, c, delta])
  const status = status131(w.W, eps)
  const cs = fn === 'sq' ? cStar131(eps, delta) : null
  const dg = deltaG131(eps)
  const fy = f131(fn, w.xStar)
  const csText = ((): string => {
    if (fn !== 'sq') return ''
    if (cs === null) {
      return Math.abs(delta * delta - eps) < 1e-12 ? 'δ² = ε: borderline at c = 0 (c* = 0.0000); this δ fails at every c ≠ 0' : 'δ² ≥ ε: fails already at c = 0'
    }
    if (cs > RANGE131.c[1]) return `c* = ${fixedN(cs, 4)} (outside the slider range; it still exists)`
    return `this δ fails for |c| > c* = ${fixedN(cs, 4)}`
  })()
  const dgText = `guaranteed δ_g = ε/${fixedN(K131, 6)} = ${sigFull(dg, 6)}${dg > RANGE131.delta[1] ? ' — exceeds the slider maximum' : ''}`
  const statusText =
    status === 'works'
      ? 'W < ε: this δ works at c'
      : status === 'bad'
        ? `W > ε: bad pair x = ${sig(w.xStar, 6)}, c = ${sig(c, 6)}`
        : 'W = ε: borderline (the supremum is not attained on the open window, so this δ still works)'
  const lineLabel = (x: number, left: boolean) => (
    <g key={x}>
      <Seg a={[x, yw[0]]} b={[x, yw[1]]} series="muted" dashed width={1.3} />
      <Lbl at={[x, yw[1]]} anchor={left ? 'end' : 'start'} dx={left ? -5 : 5} dy={16} size={11}>beyond here this δ fails</Lbl>
    </g>
  )
  const showCs = cs !== null && cs <= RANGE131.c[1]
  const cMin = Math.max(RANGE131.c[0], xw[0])
  const cMax = Math.min(RANGE131.c[1], xw[1])
  return (
    <Fig
      id="i13-1"
      number="13.1"
      kind="Interactive"
      title="In the uniform continuity game, one radius must serve every point; for x² every radius eventually fails, for 1/(1 + x²) a single radius always works."
      note="The shaded box has width 2δ around c and height 2ε around f(c); the radius δ works at c when the graph stays inside the box. Drag c: for x² the graph eventually escapes the box however small δ is, while for 1/(1 + x²) any δ up to ε/0.6495 works at every c."
    >
      <ControlGrid max={2}>
        <div className="grid content-start gap-2">
          <span className="text-sm text-ink">Function</span>
          <Toggle label="Function" options={[{ value: 'sq', label: 'x²' }, { value: 'rat', label: '1/(1 + x²)' }]} value={fn} onChange={(v) => setFn(v as Fn131)} />
        </div>
        <div />
        <SliderField label="ε" value={eps} min={RANGE131.eps[0]} max={RANGE131.eps[1]} step={0.01} onChange={setEps} format={(v) => fixedN(v, 2)} />
        <SliderField
          label="δ"
          value={delta}
          min={RANGE131.delta[0]}
          max={RANGE131.delta[1]}
          step={0.01}
          onChange={(v) => {
            setDelta(v)
            setNote(null)
          }}
          format={(v) => fixedN(v, 2)}
        />
        <SliderField label="c" value={c} min={RANGE131.c[0]} max={RANGE131.c[1]} step={0.01} onChange={setCommitted} format={(v) => fixedN(v, 2)} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <ActionButton
          disabled={fn !== 'rat'}
          onClick={() => {
            const target = dg
            const clamped = Math.min(RANGE131.delta[1], Math.max(RANGE131.delta[0], target))
            setDelta(clamped)
            setNote(clamped !== target ? `δ_g = ${sigFull(target, 6)} is outside the slider range, so δ was set to ${fixedN(clamped, 2)}` : null)
          }}
        >
          Set δ = guaranteed δ_g
        </ActionButton>
        <ResetButton onClick={reset} />
      </div>
      {note ? (
        <p aria-live="polite" className="mt-2 text-sm text-ink">
          {note}
        </p>
      ) : null}
      <div
        className="mt-5"
        onPointerUp={() => setAnchor(c)}
        onPointerCancel={() => setAnchor(c)}
        onKeyUp={() => setAnchor(c)}
      >
        <Plane
          x={xw}
          y={yw}
          equal={false}
          aspect={0.6}
          axisLabels={['x', 'y']}
          label={`Graph of ${label131(fn)} near c = ${sig(c, 4)}. The vertical strip of half-width δ = ${fixedN(delta, 2)} and the horizontal band f(c) ± ε = ${sig(fc, 4)} ± ${fixedN(eps, 2)} form a box. The worst gap over the strip is W = ${sig(w.W, 6)}, reached at x = ${sig(w.xStar, 4)}; this δ ${status === 'bad' ? 'fails' : 'works'} at c.`}
        >
          <Band x={[c - delta, c + delta]} series="lib-c3" opacity={0.2} />
          <Band y={[fc - eps, fc + eps]} series="lib-c2" opacity={0.2} />
          <Fx f={(x) => f131(fn, x)} from={xw[0]} to={xw[1]} n={300} series="lib-c1" width={1.6} />
          <StripGraph fn={fn} c={c} delta={delta} eps={eps} />
          <Seg a={[w.xStar, fy]} b={[w.xStar, fc]} series="lib-c4" dashed width={1.5} />
          <Lbl at={[w.xStar, (fy + fc) / 2]} dx={7} dy={4} size={11} series="lib-c4">worst gap W</Lbl>
          <Mk at={[w.xStar, fy]} kind="ring" series="lib-c4" r={6} />
          {showCs ? (
            <g>
              {cs !== null && -cs >= xw[0] && -cs <= xw[1] ? lineLabel(-cs, true) : null}
              {cs !== null && cs >= xw[0] && cs <= xw[1] ? lineLabel(cs, false) : null}
            </g>
          ) : null}
          <DragPoint at={[c, fc]} onChange={(p) => setC(Math.min(cMax, Math.max(cMin, Number(p[0].toFixed(2)))))} label="Point c" series="lib-c4" snap={0.01} step={0.01} shiftFactor={10} />
        </Plane>
      </div>
      <LegendList>
        <Key c="lib-c1">graph of f; thick over the strip where it stays inside the band</Key>
        <li className="flex items-baseline gap-2">
          <span aria-hidden="true" className="inline-block shrink-0" style={{ width: 20, height: 0, borderTop: `4px solid ${RED}` }} />
          <span>the part over the strip that leaves the band</span>
        </li>
        <Key c="lib-c3" box>vertical strip c − δ &lt; x &lt; c + δ</Key>
        <Key c="lib-c2" box>horizontal band f(c) − ε &lt; y &lt; f(c) + ε</Key>
        <Key c="lib-c4">the point (c, f(c)) (draggable) and the worst point (x*, f(x*))</Key>
        {fn === 'rat' ? <Key c="muted">{dgText}</Key> : null}
      </LegendList>
      <div className="mt-4">
        <StatGrid cols={2}>
          <Stat label="worst gap W =" value={sig(w.W, 6)} sub={w.exact ? 'exact: 2|c|δ + δ²' : 'sampled on 4001 points'} />
          <Stat label="ε =" value={fixedN(eps, 2)} />
        </StatGrid>
      </div>
      <Lines>
        <p className="font-semibold">{status === 'bad' ? '✗ ' : '✓ '}{statusText}</p>
        {fn === 'sq' ? <p>{csText}</p> : null}
        {fn === 'rat' ? (
          <>
            <p>{dgText}</p>
            <p>{delta <= dg + 1e-12 ? 'δ ≤ δ_g: works at every c' : 'δ > δ_g: not guaranteed (may still work at this c)'}</p>
          </>
        ) : null}
      </Lines>
    </Fig>
  )
}

/* ───────────── i13-2 ───────────── */

const decade = (v: number): string => `1e${Math.round(Math.log10(v))}`.replace('-', '−')
const YTICKS = Array.from({ length: 18 }, (_, i) => Number(`1e${i - 14}`))

export function I132Fig() {
  const [R, setR] = useState(DEFAULT132.R)
  const [n, setN] = useState(DEFAULT132.n)
  const reset = () => {
    setR(DEFAULT132.R)
    setN(DEFAULT132.n)
  }
  const curve = useMemo(() => curve132(R, n), [R, n])
  const B = bound132(R, n)
  const Estar = tail132(R, n)
  const Eneg = err132(-R, n)
  const N6 = useMemo(() => n6of132(R), [R])
  const eR = Math.exp(R)
  const below = Estar < FLOOR132
  const step = R <= 1 ? 0.5 : 1
  const xTicks = useMemo(() => {
    const out: number[] = []
    for (let v = Math.ceil(-R / step) * step; v <= R + 1e-9; v += step) out.push(Number(v.toFixed(6)))
    return out
  }, [R, step])
  const clipB = Math.min(B, CEIL132)
  const fmtX = (v: number) => String(Number(v.toFixed(4))).replace('-', '−')
  return (
    <Fig
      id="i13-2"
      number="13.4"
      kind="Interactive"
      title="The Taylor bound for e^x on [−R, R] always sits above the true error, and both shrink as the degree n grows."
      note="The blue curve is the true error of the degree-n Taylor polynomial of e^x across [−R, R]; the horizontal line is the bound of Theorem 13.5, which does not depend on x. The error is largest at x = R and much smaller for negative x; the bound is never more than e^R times too large and falls to 0 as n grows."
    >
      <ControlGrid max={2}>
        <SliderField label="R" value={R} min={0.5} max={5} step={0.5} onChange={setR} format={(v) => fixedN(v, 1)} />
        <SliderField label="Degree n" value={n} min={0} max={20} step={1} onChange={setN} format={(v) => String(v)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <XYPlot
          label={`Logarithmic plot of the error |e^x − P_${n}(x)| for x from −${R} to ${R}, with the constant bound ${fmt132(B)} drawn as a horizontal line above it. The worst error ${fmt132(Estar)} occurs at x = ${R}${below ? ' (below the plot floor 1e−14)' : ''}.`}
          x={[-R, R]}
          y={[FLOOR132, CEIL132]}
          yLog
          xTicks={xTicks}
          yTicks={YTICKS}
          xFormat={fmtX}
          yFormat={decade}
          left={52}
          right={16}
          top={14}
          xLabel="x"
          height={(wd) => Math.min(460, Math.max(340, wd * 0.78))}
        >
          {(cx) => {
            const cp = curve.map(([x, y]) => [cx.sx(x), cx.sy(Math.max(y, FLOOR132))] as [number, number])
            const yb = cx.sy(clipB)
            const poly = [...cp, [cx.sx(R), yb], [cx.sx(-R), yb]].map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')
            const nearTop = yb < cx.T + 20
            return (
              <g>
                <g clipPath={cx.clip}>
                  <polygon points={poly} style={{ fill: 'var(--lib-c2)' }} opacity={0.12} />
                  <HLine c={cx} py={cx.sy(TARGET132)} col="muted" width={1} dashed opacity={0.7} />
                  <HLine c={cx} py={yb} col="lib-c2" width={2} />
                  <PolyLine pts={cp} c="lib-c1" width={2.4} />
                </g>
                <HaloText x={cx.R - 4} y={cx.sy(TARGET132) - 5} anchor="end" size={11}>10⁻⁶</HaloText>
                <HaloText x={cx.L + 6} y={nearTop ? yb + 15 : yb - 6} size={11} series="lib-c2">{cx.W - cx.L < 190 ? 'bound B' : 'bound e^R R^(n+1)/(n+1)!'}</HaloText>
                {B > CEIL132 ? (
                  <g>
                    <path d={`M${cx.R - 24},${cx.T + 16} L${cx.R - 24},${cx.T + 3} M${cx.R - 29},${cx.T + 8} L${cx.R - 24},${cx.T + 3} L${cx.R - 19},${cx.T + 8}`} fill="none" style={{ stroke: colour('lib-c2') }} strokeWidth={2} />
                    <HaloText x={cx.R - 32} y={cx.T + 16} anchor="end" size={11} series="lib-c2">{`B = ${fmt132(B)} ↑`}</HaloText>
                  </g>
                ) : null}
                {below ? (
                  <HaloText x={cx.R - 4} y={cx.B - 8} anchor="end" size={11} series="lib-c4">worst error below the plot floor</HaloText>
                ) : (
                  <g>
                    <circle cx={cx.sx(R)} cy={cx.sy(Estar)} r={5} style={{ fill: 'var(--lib-c4)', stroke: 'var(--color-paper)' }} strokeWidth={1.25} />
                    <HaloText x={cx.sx(R) - 9} y={cx.sy(Estar) + 18} anchor="end" size={11} series="lib-c4">worst error at x = R</HaloText>
                  </g>
                )}
                <line x1={cx.sx(0)} x2={cx.sx(0)} y1={cx.B} y2={cx.B - 9} style={{ stroke: colour('lib-c1') }} strokeWidth={2} />
                <HaloText x={cx.sx(0)} y={cx.B - 13} anchor="middle" size={11}>0 at x = 0</HaloText>
              </g>
            )
          }}
        </XYPlot>
      </div>
      <LegendList>
        <Key c="lib-c1">true error E_n(x) = |e^x − P_n(x)|</Key>
        <Key c="lib-c2">bound B = e^R R^(n+1)/(n+1)!</Key>
        <Key c="lib-c4">worst error E* at x = R</Key>
        <Key c="muted" dashed>10⁻⁶ reference</Key>
      </LegendList>
      <div className="mt-4">
        <StatGrid cols={2}>
          <Stat label="bound B =" value={fmt132(B)} />
          <Stat label="worst error E* = e^R − P_n(R) =" value={fmt132(Estar)} sub={below ? 'below the plot floor' : undefined} />
          <Stat label="B / E* =" value={sig(B / Estar, 4)} sub={`always between 1 and e^R = ${sig(eR, 4)}`} />
          <Stat label="error at x = −R:" value={fmt132(Eneg)} />
          <Stat label="smallest n with B < 10^-6 for this R: N6 =" value={String(N6)} />
        </StatGrid>
      </div>
      <Lines>
        <p>{B >= Estar ? '✓ the bound is at least the worst error' : 'the bound is below the worst error (rounding)'}</p>
        {B > CEIL132 ? <p>The bound {fmt132(B)} is above the top of the plot (1000), shown by the upward arrow.</p> : null}
      </Lines>
    </Fig>
  )
}
