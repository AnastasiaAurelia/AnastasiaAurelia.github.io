import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ActionButton, Plane } from '@/components/library/viz-kit'
import { OnOff } from '@/components/library/visuals/uc04/shared'
import { Fig, HaloText, Key, LegendList, Lines, Panel, PanelGrid } from './shared'
import { Fx, Lbl, Mk, Seg } from './graph'
import { Rect } from './analysis'
import { RejectSlider } from './guard'
import { XYPlot, VLine as XVLine } from './seqplot'
import { fixedN } from './math-ch07'
import { DEFAULT101, DEFS101, F101, F102, N101, N101_MESSAGE, def101, f103, omegaAffine, omegaSqrt, omegaSquare, parseN101, riemann101, window101, type Fn101, type Tag101 } from './math-ch10'
import { F104Fig, F105Fig, I102Fig } from './ch10b'

const sq = (x: number) => x * x

/* ───────────── f10-1 ───────────── */

export function F101Fig() {
  return (
    <Fig
      id="f10-1"
      number="10.1"
      title="Three Riemann sums for f(x) = x² on [0, 2] with four equal pieces: left endpoints, right endpoints and midpoints."
      note="The same partition with three tag rules. Because x² is increasing, left tags give the smallest possible Riemann sum for this partition and right tags the largest; every Riemann sum, including the midpoint one, lies between 1.75 and 3.75, and so does the exact value 8/3."
    >
      <PanelGrid cols={3}>
        {F101.panels.map((p) => (
          <Panel key={p.tag} title={p.title}>
            <Plane x={[-0.1, 2.1]} y={[-0.2, 4.3]} equal={false} aspect={0.95} tickStep={[0.5, 1]} label={`Graph of x squared on 0 to 2 with four rectangles of width 0.5 and ${p.tag} tags ${p.tags.join(', ')}; heights ${p.heights.join(', ')}; the sum is ${p.S}.`}>
              {p.tags.map((_, k) => (
                <Rect key={k} x0={k * 0.5} x1={(k + 1) * 0.5} y0={0} y1={p.heights[k]} fill="lib-c2" fillOpacity={0.3} line="lib-c2" />
              ))}
              <Fx f={sq} from={0} to={2} series="lib-c1" width={2.4} />
              {p.tags.map((t, k) => (
                <g key={`t${k}`}>
                  <Seg a={[t, 0]} b={[t, p.heights[k]]} series="muted" dashed width={1} />
                  <Mk at={[t, p.heights[k]]} kind="dot" series="lib-c3" r={4} />
                </g>
              ))}
              <Lbl at={[0.05, 4.0]} size={11}>exact area 8/3 ≈ 2.667</Lbl>
            </Plane>
          </Panel>
        ))}
      </PanelGrid>
      <LegendList>
        <Key c="lib-c1">graph of f(x) = x²</Key>
        <Key c="lib-c2" box>rectangles with height f(ξₖ) and width 0.5</Key>
        <Key c="lib-c3">tag points (ξₖ, f(ξₖ)) with dashed drop lines</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────── i10-1 ───────────── */

const TAGS: { value: Tag101; label: string }[] = [
  { value: 'left', label: 'left' },
  { value: 'right', label: 'right' },
  { value: 'midpoint', label: 'midpoint' },
  { value: 'random', label: 'random' },
]

export function I101Fig() {
  const [fn, setFn] = useState<Fn101>(DEFAULT101.fn)
  const [n, setN] = useState(DEFAULT101.n)
  const [tag, setTag] = useState<Tag101>(DEFAULT101.tag)
  const [seed, setSeed] = useState(DEFAULT101.seed)
  const [bounds, setBounds] = useState(DEFAULT101.bounds)
  const reset = () => {
    setFn(DEFAULT101.fn)
    setN(DEFAULT101.n)
    setTag(DEFAULT101.tag)
    setSeed(DEFAULT101.seed)
    setBounds(DEFAULT101.bounds)
  }
  const d = def101(fn)
  const r = useMemo(() => riemann101(fn, n, tag, seed), [fn, n, tag, seed])
  const win = useMemo(() => window101(fn), [fn])
  const lowHigh = useMemo(() => {
    if (!bounds) return []
    return r.xi.map((_, k) => {
      const l = d.a + k * r.h
      const rr = k === n - 1 ? d.b : d.a + (k + 1) * r.h
      return { l, r: rr, lo: d.minOn(l, rr), hi: d.maxOn(l, rr) }
    })
  }, [bounds, r, d, n])
  const thin = n > 60
  const labelText = `Graph of ${d.label} with ${n} rectangles, ${tag} tags; Riemann sum ${fixedN(r.S, 6)} against the exact integral ${fixedN(r.exact, 6)}.`
  const lo = r.exact - 1.5
  const hi = r.exact + 1.5
  return (
    <Fig
      id="i10-1"
      number="10.2"
      kind="Interactive"
      title="Riemann sum explorer: change the number of pieces and the tag rule and watch the sum approach the integral."
      note="The plot shows f, the rectangles of the chosen Riemann sum and the tags. The number line compares S with the exact integral; the shaded band is the guarantee of Corollary 10.5, which holds for every choice of tags. Increasing n shrinks the band, the spread and the error together."
    >
      <ControlGrid max={2}>
        <div className="grid content-start gap-2">
          <span className="text-sm text-ink">Function</span>
          <Toggle label="Function" options={DEFS101.map((f) => ({ value: f.id, label: f.id }))} value={fn} onChange={(v) => setFn(v as Fn101)} />
          <span className="text-xs text-ink-muted">{d.label}</span>
        </div>
        <div className="grid content-start gap-2">
          <span className="text-sm text-ink">Tag rule</span>
          <Toggle label="Tag rule" options={TAGS} value={tag} onChange={(v) => setTag(v as Tag101)} />
        </div>
        <RejectSlider
          label="Pieces n"
          value={n}
          min={N101.min}
          max={N101.max}
          step={1}
          onChange={setN}
          format={(v) => String(v)}
          reject={(v) => (parseN101(String(v)) === null ? N101_MESSAGE : null)}
        />
        <div className="flex flex-wrap items-end gap-3">
          <ActionButton onClick={() => setSeed((s) => s + 1)} disabled={tag !== 'random'}>Re-sample (seed {seed})</ActionButton>
          <OnOff label="show lower/upper" value={bounds} onChange={setBounds} />
        </div>
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <Plane x={win.x} y={win.y} equal={false} aspect={0.62} tickStep={fn === 'F1' ? [0.5, 1] : fn === 'F2' ? [Math.PI / 2, 0.5] : [0.25, 0.25]} label={labelText}>
          {r.xi.map((_, k) => {
            const l = d.a + k * r.h
            const rr = k === n - 1 ? d.b : d.a + (k + 1) * r.h
            return <Rect key={k} x0={l} x1={rr} y0={0} y1={r.heights[k]} fill="lib-c2" fillOpacity={0.3} line="lib-c2" width={thin ? 0.6 : 1.4} />
          })}
          {lowHigh.map((q, k) => (
            <g key={`b${k}`}>
              <Rect x0={q.l} x1={q.r} y0={0} y1={q.hi} line="lib-c4" width={thin ? 0.8 : 1.6} />
              <Rect x0={q.l} x1={q.r} y0={0} y1={q.lo} line="lib-c4" width={thin ? 0.8 : 1.6} dashed />
            </g>
          ))}
          <Fx f={d.f} from={d.a} to={d.b} n={300} series="lib-c1" width={2.4} />
          {r.xi.map((t, k) => (n <= 100 ? <Mk key={`d${k}`} at={[t, r.heights[k]]} kind="dot" series="lib-c3" r={n > 30 ? 2.2 : 3.6} /> : null))}
        </Plane>
      </div>
      <LegendList>
        <Key c="lib-c1">graph of f</Key>
        <Key c="lib-c2" box>rectangles of the Riemann sum</Key>
        <Key c="lib-c3">tags (shown for n ≤ 100)</Key>
        {bounds ? <Key c="lib-c4">upper-sum rectangles (solid outline) and lower-sum rectangles (dashed outline)</Key> : null}
      </LegendList>
      <div className="mt-5">
        <p className="label-mono mb-2 text-ink-muted">number line: exact integral, S and the guaranteed band</p>
        <XYPlot
          label={`Number line from ${fixedN(lo, 2)} to ${fixedN(hi, 2)}. The exact integral is ${fixedN(r.exact, 6)}, the Riemann sum S is ${fixedN(r.S, 6)}, and the shaded band of half-width ${fixedN(r.bound, 6)} around the exact value is the guaranteed error bound.`}
          x={[lo, hi]}
          y={[0, 1]}
          xTicks={niceTicks(lo, hi, 7)}
          yTicks={[]}
          left={14}
          top={6}
          height={() => 96}
        >
          {(c) => {
            const bx0 = Math.max(c.L, c.sx(r.exact - r.bound))
            const bx1 = Math.min(c.R, c.sx(r.exact + r.bound))
            const off = r.S < lo || r.S > hi
            const sxS = Math.min(c.R - 4, Math.max(c.L + 4, c.sx(r.S)))
            return (
              <g>
                <rect x={bx0} y={c.T} width={Math.max(0, bx1 - bx0)} height={c.B - c.T} style={{ fill: 'var(--lib-c3)' }} opacity={0.2} />
                <XVLine c={c} px={c.sx(r.exact)} col="lib-c1" width={3} />
                <line x1={sxS} x2={sxS} y1={c.T + 14} y2={c.B} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={3} />
                <HaloText x={c.sx(r.exact)} y={c.T + 12} anchor="middle" series="lib-c1" size={12}>exact</HaloText>
                <HaloText x={sxS} y={c.B - 8} anchor={sxS > (c.L + c.R) / 2 ? 'end' : 'start'} series="lib-c2" size={12}>{off ? `S = ${fixedN(r.S, 3)} (off scale)` : 'S'}</HaloText>
              </g>
            )
          }}
        </XYPlot>
        <LegendList>
          <Key c="lib-c1">exact integral</Key>
          <Key c="lib-c2">Riemann sum S</Key>
          <Key c="lib-c3" box>band: exact ± ω_f(norm)(b − a)</Key>
        </LegendList>
      </div>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="Norm = (b − a)/n" value={fixedN(r.norm, 6)} />
          <Stat label="S = Riemann sum" value={fixedN(r.S, 6)} />
          <Stat label="Exact integral" value={fixedN(r.exact, 6)} />
          <Stat label="Error S − exact" value={fixedN(r.error, 6)} />
          <Stat label="Spread = upper − lower" value={fixedN(r.spread, 6)} sub={`upper ${fixedN(r.upper, 6)}, lower ${fixedN(r.lower, 6)}`} />
          <Stat label="Bound = ω_f(norm)(b − a)" value={fixedN(r.bound, 6)} sub="guaranteed |error| ≤ bound" />
        </StatGrid>
      </div>
      <Lines>
        <p>{Math.abs(r.error) <= r.bound + 1e-12 ? '✓ |error| ≤ bound' : '|error| exceeds the bound (rounding)'}{tag === 'random' ? ` · random tags, seed ${seed}` : ''}</p>
      </Lines>
    </Fig>
  )
}

/* ───────────── f10-2 ───────────── */

export function F102Fig() {
  const { windowA: A, windowB: B, eta } = F102
  const root = (x: number) => Math.sqrt(x)
  return (
    <Fig
      id="f10-2"
      number="10.3"
      title="The modulus of continuity measures the worst change of f over any window of width η; it tends to 0 as η tends to 0."
      note="Left: windows of the same width η = 0.25 catch different rises; the modulus of continuity is the largest, here at the left end. Right: for each function ω(η) goes to 0 as η goes to 0 (Theorem I); for √x it does so with a vertical tangent, for x² and the affine function linearly."
    >
      <PanelGrid cols={2}>
        <Panel title="windows of width η = 0.25 on √x">
          <Plane x={[-0.05, 1.05]} y={[-0.05, 1.1]} equal={false} aspect={0.85} tickStep={[0.25, 0.25]} label="Graph of the square root of x on 0 to 1. Window A, from 0 to 0.25, rises by 0.5, which is the modulus ω(0.25). Window B, from 0.5 to 0.75, rises by only 0.159.">
            <Rect x0={A.lo} x1={A.hi} y0={-0.05} y1={1.1} fill="lib-c2" fillOpacity={0.14} />
            <Rect x0={B.lo} x1={B.hi} y0={-0.05} y1={1.1} fill="lib-c3" fillOpacity={0.14} />
            <Fx f={root} from={0} to={1} series="lib-c1" width={2.4} />
            <Seg a={[A.hi, 0]} b={[A.hi, A.rise]} series="lib-c2" width={3} />
            <Seg a={[0, A.rise]} b={[A.hi, A.rise]} series="lib-c2" dashed width={1.2} />
            <Seg a={[B.hi, Math.sqrt(0.5)]} b={[B.hi, Math.sqrt(0.75)]} series="lib-c3" width={3} />
            <Seg a={[B.lo, Math.sqrt(0.5)]} b={[B.hi, Math.sqrt(0.5)]} series="lib-c3" dashed width={1.2} />
            <Lbl at={[A.hi, 0.25]} size={11} series="lib-c2" dx={6}>rise 0.5 = ω(0.25)</Lbl>
            <Lbl at={[B.hi, 0.79]} size={11} series="lib-c3" dx={-4} dy={-12} anchor="middle">rise 0.159</Lbl>
          </Plane>
        </Panel>
        <Panel title="ω(η) for three functions">
          <Plane x={[0, 1]} y={[0, 4.2]} equal={false} aspect={0.85} tickStep={[0.25, 1]} axisLabels={['η', 'ω']} label="Moduli of continuity for η from 0 to 1: the square root of η for √x on [0, 1], 4η − η² for x² on [0, 2], and 2η for 2x + 1 on [0, 2]. At η = 0.25 the values are 0.5, 0.9375 and 0.5.">
            <Fx f={omegaSqrt} from={0} to={1} n={300} series="lib-c1" width={2.4} />
            <Fx f={omegaSquare} from={0} to={1} n={100} series="lib-c2" width={2.4} />
            <Fx f={omegaAffine} from={0} to={1} n={100} series="lib-c3" width={2.4} />
            <Seg a={[eta, 0]} b={[eta, 4.2]} series="muted" dashed width={1} />
            <Mk at={[eta, omegaSquare(eta)]} kind="dot" series="lib-c2" r={4.5} />
            <Mk at={[eta, omegaAffine(eta)]} kind="open" series="lib-c3" r={6} />
            <Mk at={[eta, omegaSqrt(eta)]} kind="dot" series="lib-c1" r={3.2} />
            <Lbl at={[eta, omegaSquare(eta)]} size={11} dx={6} dy={-6}>0.9375</Lbl>
            <Lbl at={[eta, 0.5]} size={11} dx={8} dy={16}>0.5</Lbl>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <Key c="lib-c2" box>window A = [0, 0.25]: rise 0.5</Key>
        <Key c="lib-c3" box>window B = [0.5, 0.75]: rise 0.159</Key>
        <Key c="lib-c1">ω for √x on [0, 1] (right panel)</Key>
        <Key c="lib-c2">ω = 4η − η² for x² on [0, 2]</Key>
        <Key c="lib-c3">ω = 2η for 2x + 1 on [0, 2]</Key>
      </LegendList>
    </Fig>
  )
}

/* ───────────── f10-3 ───────────── */

export function F103Fig() {
  const d = useMemo(() => f103(), [])
  return (
    <Fig
      id="f10-3"
      number="10.4"
      title="Refining a partition: each coarse rectangle is replaced by thinner rectangles whose heights differ from the coarse height by at most ω_f(norm of the coarse partition)."
      note="Outlined: the coarse Riemann sum (S = 5). Filled: a refinement with midpoint tags (S′ = 2.625). Within each block all heights are values of f on the same coarse subinterval, so each differs from the coarse height by at most ω_f(1) = 3."
    >
      <Plane x={[-0.1, 2.1]} y={[-0.2, 4.3]} equal={false} aspect={0.7} tickStep={[0.5, 1]} label="Graph of x squared on 0 to 2. Coarse partition 0, 1, 2 with right tags 1 and 2 gives rectangles of heights 1 and 4 (outlined, sum 5). The fine partition with step 0.5 and midpoint tags gives thinner filled rectangles of heights 0.0625, 0.5625, 1.5625, 3.0625 (sum 2.625). A dotted line at x = 1 separates the two blocks.">
        {d.fineTags.map((_, k) => (
          <Rect key={k} x0={k * 0.5} x1={(k + 1) * 0.5} y0={0} y1={d.fine[k]} fill="lib-c3" fillOpacity={0.35} />
        ))}
        {[0, 1].map((b) => (
          <Rect key={`c${b}`} x0={b} x1={b + 1} y0={0} y1={d.coarse[b]} line="lib-c2" width={3} />
        ))}
        <Fx f={sq} from={0} to={2} series="lib-c1" width={2.2} />
        <Seg a={[1, -0.2]} b={[1, 4.3]} series="muted" dotted width={1.5} />
        {d.coarseTags.map((t, k) => (
          <Mk key={`a${k}`} at={[t, d.coarse[k]]} kind="dot" series="lib-c2" r={4.5} />
        ))}
        {d.fineTags.map((t, k) => (
          <Mk key={`b${k}`} at={[t, d.fine[k]]} kind="dot" series="lib-c3" r={3.6} />
        ))}
        <Lbl at={[0.5, 3.4]} anchor="middle" dx={0} dy={0} size={12}>block 1</Lbl>
        <Lbl at={[1.0, 4.1]} anchor="start" dx={-70} dy={0} size={12}>block 2 →</Lbl>
      </Plane>
      <LegendList>
        <Key c="lib-c1">graph of f(x) = x²</Key>
        <Key c="lib-c2">coarse rectangles (outline) with tags 1 and 2</Key>
        <Key c="lib-c3" box>fine rectangles (filled) with midpoint tags</Key>
      </LegendList>
      <Lines>
        <p>block 1: |1 − {fixedN(d.blocks[0].fineArea, 4)}| = {fixedN(d.blocks[0].diff, 4)} ≤ ω(1)·1 = {d.omega1}</p>
        <p>block 2: |4 − {fixedN(d.blocks[1].fineArea, 4)}| = {fixedN(d.blocks[1].diff, 4)} ≤ {d.omega1}</p>
        <p>|S − S′| = {fixedN(d.total, 3)} ≤ ω(1)(b − a) = {d.bound}</p>
      </Lines>
    </Fig>
  )
}

/** Dispatcher for chapter 10. */
export function Ch10Visual({ id }: { id: string }) {
  switch (id) {
    case 'f10-1':
      return <F101Fig />
    case 'i10-1':
      return <I101Fig />
    case 'f10-2':
      return <F102Fig />
    case 'f10-3':
      return <F103Fig />
    case 'f10-4':
      return <F104Fig />
    case 'i10-2':
      return <I102Fig />
    case 'f10-5':
      return <F105Fig />
    default:
      return null
  }
}
