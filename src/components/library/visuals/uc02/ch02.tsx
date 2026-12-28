import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, useContainerWidth } from '@/components/long-form/chart-kit'
import { ActionButton, ButtonRow, LegendItem, Plane, PlaneText, PolyLine, Segment, SeriesLine, fmt, fmtTrim } from '@/components/library/viz-kit'
import { BarChart } from '@/components/library/raster-kit'
import { TreeDiagram, type TreeNodeSpec } from '@/components/library/tree-kit'
import { Fig, LegendList, Panel, PanelGrid, PlaneRect, ScaledSvg, SeriesDot, Status, UnitFrame } from './shared'
import { BAYES_RADAR, BAYES_SCREENING, DICE36, bayes, bayesNotes, coinNotes, coinState, inB, isDouble, naturalFrequencies, networkReliability, predictiveAfterHeads, type BayesState } from './math-ch02'

const p4 = (v: number) => v.toFixed(4)

/* ───────────────────────── f2-1 ───────────────────────── */

function F21() {
  const cells = DICE36
  return (
    <Fig
      id="f2-1"
      number="2.1"
      title="Conditioning on “sum at most 4” keeps six of the 36 outcomes, and two of them are doubles."
      note="Each square is one outcome of two fair dice. Shaded squares are the outcomes consistent with “sum at most 4”. Given B, only the six shaded squares remain possible, and two of them are doubles, so P(doubles | B) = 2/6."
    >
      <PanelGrid>
        <div className="min-w-0">
          <Plane x={[0.5, 6.5]} y={[0.5, 6.5]} grid={false} tickStep={1} axisLabels={['first die', 'second die']} label="Grid of the 36 equally likely outcomes of two dice; the six outcomes with sum at most 4 are shaded, the six doubles on the diagonal are outlined, and (1,1) and (2,2) are both">
            {[0.5, 1.5, 2.5, 3.5, 4.5, 5.5, 6.5].map((v) => (
              <g key={v}>
                <Segment a={[v, 0.5]} b={[v, 6.5]} className="stroke-line" width={1} />
                <Segment a={[0.5, v]} b={[6.5, v]} className="stroke-line" width={1} />
              </g>
            ))}
            {cells.filter(([a, b]) => inB(a, b)).map(([a, b]) => (
              <PlaneRect key={`b${a}${b}`} x={[a - 0.5, a + 0.5]} y={[b - 0.5, b + 0.5]} series="lib-c1" fillOpacity={0.35} strokeWidth={0} />
            ))}
            {cells.filter(([a, b]) => isDouble(a, b)).map(([a, b]) => (
              <PlaneRect key={`d${a}${b}`} x={[a - 0.42, a + 0.42]} y={[b - 0.42, b + 0.42]} series="lib-c2" noFill strokeWidth={3} />
            ))}
            <Segment a={[3.1, 4.3]} b={[2.4, 2.4]} className="stroke-ink" width={1} />
            <Segment a={[3.1, 4.3]} b={[1.4, 1.4]} className="stroke-ink" width={1} />
            <PlaneText at={[3.15, 4.3]} offset={[2, -4]} className="fill-ink text-[11px]">in B and doubles</PlaneText>
          </Plane>
        </div>
        <div className="min-w-0 self-center">
          <div className="rounded-sm border border-line-strong p-4 text-sm leading-relaxed text-ink" aria-label="Probabilities">
            <p className="font-mono">P(doubles) = 6/36 = 1/6</p>
            <p className="font-mono">P(B) = 6/36 = 1/6</p>
            <p className="font-mono">P(doubles | B) = 2/6 = 1/3</p>
          </div>
          <LegendList>
            <LegendItem series="lib-c1">event B: sum at most 4</LegendItem>
            <li className="flex items-baseline gap-2">
              <span aria-hidden="true" className="inline-block h-2.5 w-5 rounded-[2px] border-[3px]" style={{ borderColor: 'var(--lib-c2)' }} />
              <span>doubles</span>
            </li>
          </LegendList>
        </div>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── trees for f2-2 / i2-1 ───────────────────────── */

const wOf = (p: number) => 1 + 7 * p

/** Radar probability tree with live numbers (branch thickness ∝ branch probability). */
function radarNodes(st: BayesState): TreeNodeSpec[] {
  const { a, s, f, leaves } = st
  const t = (v: number) => fmtTrim(v, 4)
  return [
    { id: 'root', parent: null },
    { id: 'A', parent: 'root', label: 'A', edge: t(a), width: wOf(a) },
    { id: 'Ac', parent: 'root', label: 'Aᶜ', edge: t(1 - a), width: wOf(1 - a) },
    { id: 'AB', parent: 'A', edge: t(s), width: wOf(s), colour: 'lib-c1', label: `A,B = ${t(leaves[0])}`, note: 'true detection' },
    { id: 'ABc', parent: 'A', edge: t(1 - s), width: wOf(1 - s), colour: 'lib-c3', label: `A,Bᶜ = ${t(leaves[1])}` },
    { id: 'AcB', parent: 'Ac', edge: t(f), width: wOf(f), colour: 'lib-c1', label: `Aᶜ,B = ${t(leaves[2])}`, note: 'false alarm' },
    { id: 'AcBc', parent: 'Ac', edge: t(1 - f), width: wOf(1 - f), colour: 'lib-c3', label: `Aᶜ,Bᶜ = ${t(leaves[3])}` },
  ]
}

function F22() {
  const st = useMemo(() => bayes(0.05, 0.99, 0.1), [])
  const nodes = useMemo(() => radarNodes(st), [st])
  return (
    <Fig
      id="f2-2"
      number="2.2"
      title="The radar as a tree: multiply along each path, add the leaves that end in a blip."
      note="Branch labels are conditional probabilities given the path so far. The number at the end of a path is the product of its labels. The two leaves inside the bracket add up to P(B)."
    >
      <TreeDiagram nodes={nodes} rowHeight={42} leafLabelWidth={132} label="Probability tree of the radar: a plane is present with probability 0.05 (blip 0.99, no blip 0.01) or absent with probability 0.95 (false blip 0.10, no blip 0.90). Leaves: 0.0495, 0.0005, 0.095, 0.855" />
      <LegendList>
        <LegendItem series="lib-c1">blip leaves, together the event B (bracket: A,B and Aᶜ,B)</LegendItem>
        <LegendItem series="lib-c3">no-blip leaves</LegendItem>
      </LegendList>
      <div className="mt-3 space-y-1 font-mono text-sm text-ink">
        <p>P(B) = 0.0495 + 0.095 = 0.1445</p>
        <p>P(A | B) = 0.0495 / 0.1445 = 99/289 ≈ 0.3426</p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i2-1 ───────────────────────── */

function CountBlocks({ fr }: { fr: ReturnType<typeof naturalFrequencies> }) {
  const parts = [
    { key: 'detected', label: 'detected (plane, blip)', n: fr.detected, series: 'lib-c1' },
    { key: 'miss', label: 'missed (plane, no blip)', n: fr.missed, series: 'lib-c3' },
    { key: 'false', label: 'false alarm (no plane, blip)', n: fr.falseAlarms, series: 'lib-c2' },
    { key: 'tn', label: 'true negative (no plane, no blip)', n: fr.trueNegatives, series: 'lib-c4' },
  ] as const
  return (
    <div>
      <div role="img" aria-label={`${fr.N.toLocaleString('en-US')} trials: ${parts.map((p) => `${p.n.toLocaleString('en-US')} ${p.label}`).join('; ')}`} className="flex h-6 w-full overflow-hidden rounded-sm border border-line-strong">
        {parts.map((p) => (
          <div key={p.key} style={{ flexGrow: p.n, flexBasis: 0, background: `var(--${p.series})`, minWidth: p.n > 0 ? 2 : 0 }} />
        ))}
      </div>
      <ul className="mt-2 grid grid-cols-1 gap-x-6 gap-y-1 text-sm text-ink-muted @min-[30rem]:grid-cols-2">
        {parts.map((p) => (
          <LegendItem key={p.key} series={p.series}>
            {p.label}: <span className="font-mono text-ink">{p.n.toLocaleString('en-US')}</span>
          </LegendItem>
        ))}
      </ul>
    </div>
  )
}

function I21() {
  const [a, setA] = useState<number>(BAYES_RADAR.a)
  const [s, setS] = useState<number>(BAYES_RADAR.s)
  const [f, setF] = useState<number>(BAYES_RADAR.f)
  const st = useMemo(() => bayes(a, s, f), [a, s, f])
  const fr = useMemo(() => naturalFrequencies(a, s, f), [a, s, f])
  const notes = bayesNotes(st)
  const nodes = useMemo(() => radarNodes(st), [st])
  const reset = () => {
    setA(BAYES_RADAR.a)
    setS(BAYES_RADAR.s)
    setF(BAYES_RADAR.f)
  }
  const preset = (p: { a: number; s: number; f: number }) => {
    setA(p.a)
    setS(p.s)
    setF(p.f)
  }
  const is = (p: { a: number; s: number; f: number }) => a === p.a && s === p.s && f === p.f
  const blips = fr.detected + fr.falseAlarms
  const bars = [
    { value: a, series: 'lib-c1' as const, title: `prior P(A) = ${p4(a)}` },
    { value: st.post ?? 0, series: 'lib-c2' as const, title: st.post === null ? 'not defined' : `posterior P(A | B) = ${p4(st.post)}` },
    { value: a, series: 'lib-c1' as const, title: `prior P(A) = ${p4(a)}` },
    { value: st.postNeg ?? 0, series: 'lib-c2' as const, title: st.postNeg === null ? 'not defined' : `posterior P(A | Bᶜ) = ${p4(st.postNeg)}` },
  ]
  return (
    <Fig
      id="i2-1"
      number="2.3"
      kind="Interactive"
      title="Bayes’ rule explorer: change the prior and the likelihoods, and watch the posterior."
      note="The prior a is the belief before the evidence; the posterior is the belief after seeing a blip. Only a, s and f change; the formulas stay fixed. Notice that lowering f or raising a raises the posterior."
    >
      <ControlGrid>
        <SliderField label="Prior a = P(A)" value={a} min={0} max={1} step={0.001} onChange={setA} format={(v) => fmt(v, 3)} />
        <SliderField label="True-positive rate s = P(B | A)" value={s} min={0} max={1} step={0.001} onChange={setS} format={(v) => fmt(v, 3)} />
        <SliderField label="False-positive rate f = P(B | Aᶜ)" value={f} min={0} max={1} step={0.001} onChange={setF} format={(v) => fmt(v, 3)} />
      </ControlGrid>
      <ButtonRow label="Presets">
        <ActionButton pressed={is(BAYES_RADAR)} onClick={() => preset(BAYES_RADAR)}>Radar</ActionButton>
        <ActionButton pressed={is(BAYES_SCREENING)} onClick={() => preset(BAYES_SCREENING)}>Screening test</ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-5">
        <StatGrid cols={4}>
          <Stat label="P(B)" value={p4(st.pB)} sub="a·s + (1−a)·f" />
          <Stat label="Posterior P(A | B)" value={st.post === null ? '—' : p4(st.post)} sub={st.post === null ? 'not defined' : `counts: ${fr.detected.toLocaleString('en-US')} of ${blips.toLocaleString('en-US')}`} emphasis />
          <Stat label="P(A | no blip)" value={st.postNeg === null ? '—' : p4(st.postNeg)} sub={st.postNeg === null ? 'not defined' : undefined} />
          <Stat label="Likelihood ratio s/f" value={st.lr === null ? '—' : st.lr.toFixed(2)} sub={st.lr === null ? 'f = 0: no false alarms' : undefined} />
        </StatGrid>
      </div>
      {notes.map((n) => (
        <Status key={n}>{n}</Status>
      ))}
      <div className="mt-6">
        <PanelGrid>
          <Panel title="Tree with live numbers">
            <TreeDiagram nodes={nodes} rowHeight={42} leafLabelWidth={132} label={`Radar probability tree with prior ${p4(a)}, true-positive rate ${p4(s)}, false-positive rate ${p4(f)}; blip leaves total ${p4(st.pB)}`} />
          </Panel>
          <Panel title="Belief before and after the evidence">
            <BarChart bars={bars} yDomain={[0, 1]} yTicks={[0, 0.25, 0.5, 0.75, 1]} xLabels={['P(A)', 'P(A|B)', 'P(A)', 'P(A|Bᶜ)']} height={190} label={`Prior ${p4(a)} and posterior after a blip ${st.post === null ? 'not defined' : p4(st.post)}; prior ${p4(a)} and posterior after no blip ${st.postNeg === null ? 'not defined' : p4(st.postNeg)}`} />
            <p className="mt-2 text-sm text-ink-muted">Left pair: after a blip. Right pair: after no blip. Prior in the first colour, posterior in the second.</p>
          </Panel>
        </PanelGrid>
      </div>
      <div className="mt-6">
        <p className="label-mono mb-2 text-ink-muted">Natural frequencies, N = 20,000 trials (counts rounded to whole trials)</p>
        <CountBlocks fr={fr} />
      </div>
    </Fig>
  )
}

/* ───────────────────────── f2-3 ───────────────────────── */

const TENTHS: [number, string][] = [[0, '0'], [0.5, '0.5'], [1, '1']]

function F23() {
  return (
    <Fig
      id="f2-3"
      number="2.4"
      title="Independent events cross in a rectangle; disjoint events never overlap."
      note="Area is probability. Left: the overlap area is the product of the two strip areas, so the events are independent. Right: separate regions mean that learning A rules B′ out, which is dependence, not independence."
    >
      <PanelGrid>
        <Panel title="Independent" footer={<span className="font-mono">P(A and B) = 0.2 = 0.4 × 0.5; P(B | A) = 0.5 = P(B)</span>}>
          <Plane x={[-0.16, 1.05]} y={[-0.16, 1.05]} bare label="Unit square: strip A for x from 0.2 to 0.6 (area 0.4) and strip B for y from 0.3 to 0.8 (area 0.5) cross in a rectangle of area 0.2, which equals 0.4 times 0.5">
            <UnitFrame ticks={TENTHS} xName="" yName="" />
            <PlaneRect x={[0.2, 0.6]} y={[0, 1]} series="lib-c1" fillOpacity={0.3} />
            <PlaneRect x={[0, 1]} y={[0.3, 0.8]} series="lib-c2" fillOpacity={0.3} />
            <PlaneText at={[0.4, 0.93]} anchor="middle" series="lib-c1">A</PlaneText>
            <PlaneText at={[0.92, 0.55]} anchor="middle" series="lib-c2">B</PlaneText>
            <PlaneText at={[0.4, 0.55]} anchor="middle" offset={[0, 4]} className="fill-ink text-[11px] font-semibold">A and B</PlaneText>
          </Plane>
        </Panel>
        <Panel title="Disjoint" footer={<span className="font-mono">P(A and B′) = 0, so P(B′ | A) = 0, not 0.125</span>}>
          <Plane x={[-0.16, 1.05]} y={[-0.16, 1.05]} bare label="Unit square: strip A for x from 0.2 to 0.6 and a separate rectangle B′ for x from 0.7 to 0.95 and y from 0.3 to 0.8 (area 0.125); they do not overlap">
            <UnitFrame ticks={TENTHS} xName="" yName="" />
            <PlaneRect x={[0.2, 0.6]} y={[0, 1]} series="lib-c1" fillOpacity={0.3} />
            <PlaneRect x={[0.7, 0.95]} y={[0.3, 0.8]} series="lib-c2" fillOpacity={0.45} />
            <PlaneText at={[0.4, 0.93]} anchor="middle" series="lib-c1">A</PlaneText>
            <PlaneText at={[0.825, 0.86]} anchor="middle" series="lib-c2">B′</PlaneText>
          </Plane>
        </Panel>
      </PanelGrid>
      <LegendList>
        <LegendItem series="lib-c1">A: vertical strip, P(A) = 0.4</LegendItem>
        <LegendItem series="lib-c2">B: horizontal strip, P(B) = 0.5; B′: rectangle of area 0.125</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i2-2 ───────────────────────── */

function TossRow({ n, k }: { n: number; k: number }) {
  if (n === 0) return <p className="text-sm text-ink-muted">no tosses observed</p>
  return (
    <div role="img" aria-label={`${n} tosses observed: ${k} heads and ${n - k} tails`} className="flex flex-wrap gap-1">
      {Array.from({ length: n }, (_, i) => {
        const head = i < k
        return (
          <span key={i} className="flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-semibold" style={head ? { background: 'var(--lib-c1)', borderColor: 'var(--lib-c1)', color: 'var(--color-paper)' } : { borderColor: 'var(--color-ink-muted)', color: 'var(--color-ink-muted)' }}>
            {head ? 'H' : 'T'}
          </span>
        )
      })}
    </div>
  )
}

function I22() {
  const [pA, setPA] = useState(0.9)
  const [pB, setPB] = useState(0.1)
  const [q, setQ] = useState(0.5)
  const [n, setN] = useState(10)
  const [k, setK] = useState(10)
  const [reduced, setReduced] = useState(false)
  const st = useMemo(() => coinState(pA, pB, q, n, k), [pA, pB, q, n, k])
  const notes = coinNotes(pA, pB, q, st)
  const curve = useMemo(() => Array.from({ length: 21 }, (_, j) => ({ j, v: predictiveAfterHeads(pA, pB, q, j) })), [pA, pB, q])
  const segments = useMemo(() => {
    const out: [number, number][][] = []
    let cur: [number, number][] = []
    for (const c of curve) {
      if (c.v === null) {
        if (cur.length) out.push(cur)
        cur = []
      } else cur.push([c.j, c.v])
    }
    if (cur.length) out.push(cur)
    return out
  }, [curve])
  const reset = () => {
    setPA(0.9)
    setPB(0.1)
    setQ(0.5)
    setN(10)
    setK(10)
    setReduced(false)
  }
  const changeN = (v: number) => {
    if (k > v) {
      setK(v)
      setReduced(true)
    } else setReduced(false)
    setN(v)
  }
  const postB = st.posterior === null ? null : 1 - st.posterior
  return (
    <Fig
      id="i2-2"
      number="2.5"
      kind="Interactive"
      title="Two coins, one unknown: why repeated tosses are independent given the coin but not unconditionally."
      note="The coin is chosen once, then tossed repeatedly. Fixing the coin makes the tosses independent, so the dashed line is flat. Not knowing the coin makes each toss evidence about it, so the solid curve climbs toward the bias of the more likely coin."
    >
      <ControlGrid>
        <SliderField label="Bias of coin A, pA" value={pA} min={0} max={1} step={0.01} onChange={setPA} format={(v) => fmt(v, 2)} />
        <SliderField label="Bias of coin B, pB" value={pB} min={0} max={1} step={0.01} onChange={setPB} format={(v) => fmt(v, 2)} />
        <SliderField label="Prior q = P(coin A)" value={q} min={0} max={1} step={0.01} onChange={setQ} format={(v) => fmt(v, 2)} />
        <SliderField label="Number of tosses n" value={n} min={0} max={20} step={1} onChange={changeN} format={(v) => String(v)} unit="tosses" />
        <SliderField label="Number of heads k" value={k} min={0} max={n} step={1} onChange={(v) => { setK(v); setReduced(false) }} format={(v) => String(v)} unit="heads" />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      {reduced ? <Status>k reduced to n</Status> : null}
      <div className="mt-5">
        <p className="label-mono mb-2 text-ink-muted">Observed tosses</p>
        <TossRow n={n} k={k} />
      </div>
      <div className="mt-5">
        <StatGrid cols={3}>
          <Stat label="P(A | data)" value={st.posterior === null ? '—' : p4(st.posterior)} emphasis />
          <Stat label="Predictive P(next = H | data)" value={st.predictive === null ? '—' : p4(st.predictive)} />
          <Stat label="Prior predictive P(H)" value={p4(st.priorPredictive)} />
          <Stat label="P(first two are heads)" value={p4(st.twoHeads)} />
          <Stat label="P(H)²" value={p4(st.product)} />
        </StatGrid>
      </div>
      <p aria-live="polite" className="mt-3 text-sm leading-relaxed text-ink">
        independent given the coin: yes; independent unconditionally: <strong>{st.independent ? 'yes' : 'no'}</strong>
      </p>
      {notes.map((t) => (
        <Status key={t}>{t}</Status>
      ))}
      <div className="mt-6">
        <PanelGrid>
          <Panel title="Which coin is it?">
            <BarChart
              bars={[
                { value: st.posterior ?? 0, series: 'lib-c1', title: st.posterior === null ? 'not defined' : `P(A | data) = ${p4(st.posterior)}` },
                { value: postB ?? 0, series: 'lib-c2', title: postB === null ? 'not defined' : `P(B | data) = ${p4(postB)}` },
              ]}
              yDomain={[0, 1]}
              yTicks={[0, 0.25, 0.5, 0.75, 1]}
              xLabels={['P(A | data)', 'P(B | data)']}
              height={180}
              label={st.posterior === null ? 'Posterior of each coin: undefined, the data are impossible' : `Posterior probability of coin A ${p4(st.posterior)} and of coin B ${p4(postB ?? 0)} given the observed tosses`}
            />
          </Panel>
          <Panel title="Predictive probability of heads">
            <Plane equal={false} aspect={0.62} x={[0, 20]} y={[0, 1]} tickStep={[5, 0.25]} axisLabels={['consecutive heads', 'P(next = H)']} label={`Predictive probability that the next toss is heads against the number of consecutive heads seen, from ${p4(curve[0].v ?? 0)} at zero heads; the dashed line is the bias of coin A, ${fmt(pA, 2)}`}>
              <SeriesLine p={[0, pA]} d={[1, 0]} series="lib-c3" dashed width={2} />
              {segments.map((seg, i) => (seg.length > 1 ? <PolyLine key={i} pts={seg} series="lib-c1" width={2.25} /> : <SeriesDot key={i} at={seg[0]} series="lib-c1" r={3} />))}
              {k === n && st.predictive !== null ? <SeriesDot at={[n, st.predictive]} series="lib-c2" r={5.5} /> : null}
            </Plane>
          </Panel>
        </PanelGrid>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">unknown coin: predictive probability of heads after j consecutive heads</LegendItem>
        <LegendItem series="lib-c3">coin known to be A: always pA (dashed)</LegendItem>
        <LegendItem series="lib-c2">your data, when all {n} tosses are heads</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f2-4 ───────────────────────── */

function F24() {
  const cell = 70
  const o = 30
  const cx = (c: number) => o + c * cell + cell / 2
  const cy = (r: number) => o + r * cell + cell / 2
  const names = [['HH', 'HT'], ['TH', 'TT']]
  return (
    <Fig
      id="f2-4"
      number="2.6"
      title="Pairwise independent but not independent: three events that meet in the same single outcome."
      note="Each outline encloses two of the four equally likely outcomes. Any two outlines share exactly one square, so pairs are independent. The three outlines share the same square, so the triple condition fails."
    >
      <PanelGrid>
        <ScaledSvg w={200} h={200} maxWidth={260} label="Two coin tosses as a 2 by 2 grid: HH, HT in the top row; TH, TT in the bottom row. A, first toss heads, outlines the top row; B, second toss heads, outlines the left column; C, tosses agree, outlines HH and TT. All three outlines contain HH">
          {[0, 1].flatMap((r) =>
            [0, 1].map((c) => (
              <g key={`${r}${c}`}>
                <rect x={o + c * cell} y={o + r * cell} width={cell} height={cell} className="stroke-line-strong" style={{ fill: r === 0 && c === 0 ? 'var(--lib-c4)' : 'none', fillOpacity: 0.3 }} strokeWidth={1} />
                <text x={cx(c)} y={cy(r) + 5} textAnchor="middle" className="fill-ink" style={{ fontSize: 14, fontWeight: 600 }}>
                  {names[r][c]}
                </text>
              </g>
            )),
          )}
          <rect x={o + 5} y={o + 5} width={2 * cell - 10} height={cell - 10} rx={4} style={{ fill: 'none', stroke: 'var(--lib-c1)' }} strokeWidth={3} />
          <rect x={o + 10} y={o + 10} width={cell - 20} height={2 * cell - 20} rx={4} style={{ fill: 'none', stroke: 'var(--lib-c2)' }} strokeWidth={3} strokeDasharray="8 5" />
          <rect x={o + 15} y={o + 15} width={cell - 30} height={cell - 30} rx={4} style={{ fill: 'none', stroke: 'var(--lib-c3)' }} strokeWidth={3} strokeDasharray="2 4" strokeLinecap="round" />
          <rect x={o + cell + 15} y={o + cell + 15} width={cell - 30} height={cell - 30} rx={4} style={{ fill: 'none', stroke: 'var(--lib-c3)' }} strokeWidth={3} strokeDasharray="2 4" strokeLinecap="round" />
        </ScaledSvg>
        <div className="min-w-0">
          <div className="rounded-sm border border-accent/60 bg-accent-soft p-3 text-sm leading-relaxed text-ink">A, B and C all meet in HH: 1/4 (independence would give 1/8)</div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm text-ink">
              <thead>
                <tr className="border-b border-line-strong text-ink-muted">
                  <th className="py-1 pr-3 font-medium">Product</th>
                  <th className="py-1 pr-3 font-medium">Intersection</th>
                </tr>
              </thead>
              <tbody className="font-mono">
                {[
                  ['P(A)P(B) = 1/4', 'P(A ∩ B) = 1/4'],
                  ['P(A)P(C) = 1/4', 'P(A ∩ C) = 1/4'],
                  ['P(B)P(C) = 1/4', 'P(B ∩ C) = 1/4'],
                  ['P(A)P(B)P(C) = 1/8', 'P(A ∩ B ∩ C) = 1/4'],
                ].map(([l, r], i) => (
                  <tr key={l} className={i === 3 ? 'border-t border-line-strong' : 'border-t border-line'}>
                    <td className="py-1 pr-3">{l}</td>
                    <td className="py-1 pr-3">{r}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <LegendList>
            {[
              ['lib-c1', 'solid', 'A: first toss heads (top row)'],
              ['lib-c2', 'dashed', 'B: second toss heads (left column)'],
              ['lib-c3', 'dotted', 'C: tosses agree (HH and TT)'],
            ].map(([c, style, text]) => (
              <li key={c} className="flex items-baseline gap-2">
                <span aria-hidden="true" className="inline-block w-8 border-t-[3px]" style={{ borderColor: `var(--${c})`, borderStyle: style }} />
                <span>{text}</span>
              </li>
            ))}
          </LegendList>
        </div>
      </PanelGrid>
    </Fig>
  )
}

/* ───────────────────────── f2-5 ───────────────────────── */

function NetBox({ x, y, w, text, series, h = 26 }: { x: number; y: number; w: number; text: string; series: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-ink'; h?: number }) {
  return (
    <g>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={3} style={{ fill: 'var(--color-paper)', stroke: `var(--${series})` }} strokeWidth={2} />
      <text x={x} y={y + 4.5} textAnchor="middle" className="fill-ink text-[12px]">
        {text}
      </text>
    </g>
  )
}

function F25() {
  const [ref, W] = useContainerWidth(480)
  const r = networkReliability(0.9)
  const col = (i: number) => (W * (i + 0.5)) / 6
  const boxW = Math.min(52, W / 6 - 8)
  const yT = 52
  const yM = 78
  const yB = 104
  const wire = 'stroke-ink-muted'
  const bound = (i: number) => (W * i) / 6
  const slot = (i: number) => (W * (i + 0.5)) / 5
  const cb = Math.min(60, W / 5 - 8)
  const y2 = 168
  const yTot = 262
  const fx = (col(1) + col(2)) / 2 // fork bar between stage 1 and stage 2
  const jx = (col(3) + col(4)) / 2 // join / fork bar between stage 2 and stage 3
  const ex = (col(4) + col(5)) / 2 // join bar after stage 3
  const stage = (lbl: string, from: number, to: number, series: string) => (
    <text x={(bound(from) + bound(to)) / 2} y={14} textAnchor="middle" className="text-[11px] font-semibold" style={{ fill: `var(--${series})` }}>
      {lbl}
    </text>
  )
  const H = 286
  return (
    <Fig
      id="f2-5"
      number="2.7"
      title="A small network reduced block by block with series and parallel rules (component reliability 0.9)."
      note="Each box is a component that works with probability 0.9, independently of the others. Replacing a block by its reliability uses the series rule p^k and the parallel rule 1 − (1 − p)^k."
    >
      <div ref={ref} className="lib-viz w-full min-w-0">
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Network from A to B in three stages in series. Stage 1: one component, reliability 0.9. Stage 2: two parallel branches of two components each, branch reliability 0.81, stage reliability 0.9639. Stage 3: two components in parallel, reliability 0.99. Collapsed: 0.9, 0.9639, 0.99, total 0.8588" className="block max-w-full select-none">
          {[1, 2, 4, 5].map((i) => (
            <line key={i} x1={bound(i)} x2={bound(i)} y1={22} y2={yB + 24} className="stroke-ink-muted" strokeWidth={1} strokeDasharray="2 4" />
          ))}
          {stage('stage 1', 1, 2, 'lib-c1')}
          {stage('stage 2', 2, 4, 'lib-c2')}
          {stage('stage 3', 4, 5, 'lib-c3')}
          {/* wires */}
          <g className={wire} strokeWidth={1.5} style={{ fill: 'none' }}>
            <line x1={col(0) + 7} x2={col(1) - boxW / 2} y1={yM} y2={yM} />
            <line x1={col(1) + boxW / 2} x2={fx} y1={yM} y2={yM} />
            <line x1={fx} x2={fx} y1={yT} y2={yB} />
            <line x1={fx} x2={col(2) - boxW / 2} y1={yT} y2={yT} />
            <line x1={fx} x2={col(2) - boxW / 2} y1={yB} y2={yB} />
            <line x1={col(2) + boxW / 2} x2={col(3) - boxW / 2} y1={yT} y2={yT} />
            <line x1={col(2) + boxW / 2} x2={col(3) - boxW / 2} y1={yB} y2={yB} />
            <line x1={col(3) + boxW / 2} x2={jx} y1={yT} y2={yT} />
            <line x1={col(3) + boxW / 2} x2={jx} y1={yB} y2={yB} />
            <line x1={jx} x2={jx} y1={yT} y2={yB} />
            <line x1={jx} x2={col(4) - boxW / 2} y1={yT} y2={yT} />
            <line x1={jx} x2={col(4) - boxW / 2} y1={yB} y2={yB} />
            <line x1={col(4) + boxW / 2} x2={ex} y1={yT} y2={yT} />
            <line x1={col(4) + boxW / 2} x2={ex} y1={yB} y2={yB} />
            <line x1={ex} x2={ex} y1={yT} y2={yB} />
            <line x1={ex} x2={col(5) - 7} y1={yM} y2={yM} />
          </g>
          {[col(0), col(5)].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={yM} r={7} style={{ fill: 'var(--color-ink)' }} />
              <text x={x} y={yM - 12} textAnchor="middle" className="fill-ink text-[12px] font-semibold">
                {i === 0 ? 'A' : 'B'}
              </text>
            </g>
          ))}
          <NetBox x={col(1)} y={yM} w={boxW} text="0.9" series="lib-c1" />
          {[yT, yB].map((y) => (
            <g key={y}>
              <NetBox x={col(2)} y={y} w={boxW} text="0.9" series="lib-c2" />
              <NetBox x={col(3)} y={y} w={boxW} text="0.9" series="lib-c2" />
              <NetBox x={col(4)} y={y} w={boxW} text="0.9" series="lib-c3" />
            </g>
          ))}
          <text x={(col(2) + col(3)) / 2} y={yT - 19} textAnchor="middle" className="fill-ink-muted text-[11px]">0.81</text>
          <text x={(col(2) + col(3)) / 2} y={yB + 28} textAnchor="middle" className="fill-ink-muted text-[11px]">0.81</text>
          {/* collapsed */}
          <text x={4} y={y2 - 32} className="fill-ink-muted text-[11px]">each stage as one block</text>
          <g className={wire} strokeWidth={1.5}>
            <line x1={slot(0) + 7} x2={slot(1) - cb / 2} y1={y2} y2={y2} />
            <line x1={slot(1) + cb / 2} x2={slot(2) - cb / 2} y1={y2} y2={y2} />
            <line x1={slot(2) + cb / 2} x2={slot(3) - cb / 2} y1={y2} y2={y2} />
            <line x1={slot(3) + cb / 2} x2={slot(4) - 7} y1={y2} y2={y2} />
          </g>
          {[slot(0), slot(4)].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={y2} r={7} style={{ fill: 'var(--color-ink)' }} />
              <text x={x} y={y2 - 12} textAnchor="middle" className="fill-ink text-[12px] font-semibold">
                {i === 0 ? 'A' : 'B'}
              </text>
            </g>
          ))}
          <NetBox x={slot(1)} y={y2} w={cb} text={fmtTrim(r.stage1, 4)} series="lib-c1" />
          <NetBox x={slot(2)} y={y2} w={cb} text={fmtTrim(r.stage2, 4)} series="lib-c2" />
          <NetBox x={slot(3)} y={y2} w={cb} text={fmtTrim(r.stage3, 4)} series="lib-c3" />
          <text x={slot(1)} y={y2 + 28} textAnchor="middle" className="fill-ink text-[11px] font-semibold">weakest link</text>
          <text x={4} y={yTot - 34} className="fill-ink-muted text-[11px]">whole network:</text>
          <text x={4} y={yTot - 20} className="fill-ink-muted text-[11px]">0.9 × 0.9639 × 0.99</text>
          <NetBox x={W / 2} y={yTot} w={Math.min(80, W / 3)} text={fmtTrim(r.total, 4)} series="lib-ink" h={30} />
        </svg>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">stage 1: one component, 0.9</LegendItem>
        <LegendItem series="lib-c2">stage 2: two parallel branches, each two components in series: 0.9 × 0.9 = 0.81; 1 − (1 − 0.81)² = 0.9639</LegendItem>
        <LegendItem series="lib-c3">stage 3: two components in parallel: 1 − (1 − 0.9)² = 0.99</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'f2-1':
      return <F21 />
    case 'f2-2':
      return <F22 />
    case 'i2-1':
      return <I21 />
    case 'f2-3':
      return <F23 />
    case 'i2-2':
      return <I22 />
    case 'f2-4':
      return <F24 />
    case 'f2-5':
      return <F25 />
    default:
      return null
  }
}
