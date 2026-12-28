import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { Plane } from '@/components/library/viz-kit'
import { Fig, Key, LegendList, Lines, SelectField } from './shared'
import { Lbl, Mk, Pts, Seg } from './graph'
import { Poly2 } from './analysis'
import { sig } from './math-ch07'
import { DEFAULT112, DEFS112, argmax112, d112, def112, domain112, fn112, samples112, smallestM112, yRange112, type Seq112 } from './math-ch11'

const fmt3 = (v: number) => String(Number(v.toFixed(3)))

export function I112Fig() {
  const [seq, setSeq] = useState<Seq112>(DEFAULT112.seq)
  const d = def112(seq)
  const [params, setParams] = useState<Record<string, number>>(() => Object.fromEntries(DEFS112.map((s) => [s.id, s.param?.def ?? 0])))
  const [n, setN] = useState(DEFAULT112.n)
  const [eps, setEps] = useState(DEFAULT112.eps)
  const p = params[seq]
  const reset = () => {
    setParams((q) => ({ ...q, [seq]: d.param?.def ?? 0 }))
    setN(DEFAULT112.n)
    setEps(DEFAULT112.eps)
  }
  const dn = d112(seq, p, n)
  const mres = useMemo(() => smallestM112(seq, p, eps), [seq, p, eps])
  const [lo, hi] = domain112(seq, p)
  const span = hi - lo
  const xw: [number, number] = span < 0.02 ? [lo - 0.05, hi + 0.05] : [lo - 0.04 * span, hi + 0.04 * span]
  const yw = yRange112(seq, p, n, eps)
  const samp = useMemo(() => samples112(seq, p, n), [seq, p, n])
  const inside = dn < eps
  const xm = argmax112(seq, p, n, eps)
  const bOne = seq === 'A' && p >= 1
  // runs of the graph where |f_n − f| ≥ ε, drawn in c4 on top
  const bad = useMemo(() => {
    const runs: [number, number][][] = []
    let cur: [number, number][] = []
    for (const s of samp) {
      if (s.gap >= eps && !(bOne && s.x >= 1)) cur.push([s.x, s.y])
      else if (cur.length) {
        runs.push(cur)
        cur = []
      }
    }
    if (cur.length) runs.push(cur)
    return runs
  }, [samp, eps, bOne])
  const good = useMemo(() => samp.filter((s) => !(bOne && s.x >= 1)).map((s) => [s.x, s.y] as [number, number]), [samp, bOne])
  const limPts = useMemo(() => samp.filter((s) => !(bOne && s.x >= 1)).map((s) => [s.x, s.lim] as [number, number]), [samp, bOne])
  const tube = useMemo(() => {
    const up = limPts.map((q) => [q[0], q[1] + eps] as [number, number])
    const dn2 = limPts.map((q) => [q[0], q[1] - eps] as [number, number]).reverse()
    return [...up, ...dn2]
  }, [limPts, eps])
  const mText = mres.kind === 'M' ? String(mres.M) : mres.kind === 'none' ? 'none' : '> 10^6'
  const note = bOne
    ? 'supremum 1, approached as x → 1 but not attained; no M exists'
    : seq === 'C'
      ? 'no M exists: dₙ = 2n grows without bound'
      : seq === 'D' && p <= 0
        ? 'd_n = 1/2 for all n; no M exists'
        : null
  const step = seq === 'A' ? 0.1 : seq === 'C' ? 0.2 : seq === 'E' ? 0.5 : seq === 'D' ? 0.2 : 1
  return (
    <Fig
      id="i11-2"
      number="11.6"
      kind="Interactive"
      title="Test uniform convergence yourself: watch the largest gap dₙ and see whether the graph of fₙ fits inside the ε-tube."
      note="The shaded tube contains all points within ε of the limit function; the highlighted parts of the graph of fₙ are outside it. The readout dₙ is the largest vertical gap; uniform convergence on the chosen domain means dₙ → 0. Shrinking the domain away from the trouble spot (b < 1, a > 0, c < 1) restores uniform convergence; for the tents nothing does."
    >
      <ControlGrid max={2}>
        <SelectField label="Sequence" value={seq} onChange={(v) => setSeq(v as Seq112)} options={DEFS112.map((s) => ({ value: s.id, label: `(${s.id}) ${s.label}` }))} />
        {d.param ? <SliderField key={seq} label={d.param.label} value={p} min={d.param.min} max={d.param.max} step={d.param.step} onChange={(v) => setParams((q) => ({ ...q, [seq]: v }))} format={fmt3} /> : <div />}
        <SliderField label="Index n" value={n} min={1} max={300} step={1} onChange={setN} format={(v) => String(v)} />
        <SliderField label="Tolerance ε" value={eps} min={0.001} max={0.5} step={0.001} onChange={setEps} format={fmt3} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <Plane x={xw} y={yw} equal={false} aspect={0.62} tickStep={[step, seq === 'C' ? Math.max(1, Math.round((yw[1] - yw[0]) / 6)) : seq === 'E' ? 0.5 : seq === 'B' ? 0.5 : 0.2]} label={`Graph of f_${n} for sequence ${seq} on [${fmt3(lo)}, ${fmt3(hi)}] with the ε-tube of half-width ${fmt3(eps)} around the limit. The largest gap is ${sig(dn, 6)}, so f_${n} ${inside ? 'lies inside' : 'leaves'} the tube.`}>
          <Poly2 pts={tube} fill="lib-c3" fillOpacity={0.25} />
          {bOne ? <Seg a={[1, 1 - eps]} b={[1, 1 + eps]} series="lib-c3" width={7} opacity={0.5} /> : null}
          <Pts pts={limPts} series="lib-c2" width={2.4} />
          {bOne ? (
            <g>
              <Mk at={[1, 0]} kind="open" series="lib-c2" r={4.5} />
              <Mk at={[1, 1]} kind="dot" series="lib-c2" r={4.5} />
            </g>
          ) : null}
          <Pts pts={good} series="lib-c1" width={2.2} />
          {bad.map((r, i) => (
            <Pts key={i} pts={r} series="lib-c4" width={3} />
          ))}
          <Mk at={[xm, fn112(seq, n, xm)]} kind="ring" series="lib-c4" r={8} />
          {bOne ? <Lbl at={[xm, fn112(seq, n, xm)]} size={11} anchor="end" dx={-10} dy={-8} series="lib-c4">gap → 1 as x → 1</Lbl> : null}
        </Plane>
      </div>
      <LegendList>
        <Key c="lib-c2">limit f</Key>
        <Key c="lib-c3" box>ε-tube around f</Key>
        <Key c="lib-c1">fₙ where |fₙ − f| &lt; ε</Key>
        <Key c="lib-c4">fₙ where |fₙ − f| ≥ ε, and the ring at the point of the largest gap</Key>
      </LegendList>
      <div className="mt-4">
        <StatGrid cols={2}>
          <Stat label="largest gap dₙ =" value={sig(dn, 6)} />
          <Stat label="smallest M with dₘ < ε for all m ≥ M =" value={mText} />
        </StatGrid>
      </div>
      <Lines>
        <p>{inside ? 'fₙ lies inside the ε-tube' : 'fₙ leaves the ε-tube'}</p>
        {note ? <p>{note}</p> : null}
        {seq === 'A' && !bOne && !inside ? <p>escape point x = ε^(1/n) = {sig(eps ** (1 / n), 6)}</p> : null}
        {seq === 'E' ? <p>limit 1/(1 − x); the domain stops at c ≤ 0.99, so x = 1 is never evaluated</p> : null}
      </Lines>
    </Fig>
  )
}
