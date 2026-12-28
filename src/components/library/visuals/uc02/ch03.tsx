import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, niceTicks, useContainerWidth } from '@/components/long-form/chart-kit'
import { LegendItem, Plane, PlaneText, PolyLine, Segment, fmt } from '@/components/library/viz-kit'
import { BarChart } from '@/components/library/raster-kit'
import { TreeDiagram, type TreeNodeSpec } from '@/components/library/tree-kit'
import { Fig, LegendList, Panel, PanelGrid, ScaledSvg, SeriesDot, Status, useSvgId } from './shared'
import { ROOK_CHOICES, attacked, binomialModes, binomialPmf, birthdayQ, birthdayThreshold, choose, countSafe, groupDigits, listTree, pairs, pascalRows, probText, rookNumbers } from './math-ch03'

/* ───────────────────────── f3-1 ───────────────────────── */

function F31() {
  const nodes = useMemo<TreeNodeSpec[]>(() => {
    const path = new Set(['A', 'AC', 'ACB'])
    return listTree().map((n) => {
      const leaf = n.depth === 3
      const onPath = path.has(n.id)
      const inA = n.id.startsWith('A')
      const colour = onPath ? ('lib-c2' as const) : inA ? ('lib-c1' as const) : undefined
      return {
        id: n.id || 'root',
        parent: n.parent === null ? null : n.parent || 'root',
        edge: n.letter,
        label: leaf ? n.id.split('').join('-') : undefined,
        colour,
        labelColour: colour,
      }
    })
  }, [])
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="A three-stage tree: 4 choices, then 3, then 2, gives 24 ordered lists."
      note="Each path from the root to a leaf is one ordered list. Every stage-1 node has 3 children and every stage-2 node has 2 children, so the leaves number 4 × 3 × 2 = 24. The letters on the branches differ from node to node; only the counts matter."
    >
      <TreeDiagram nodes={nodes} rowHeight={20} leafLabelWidth={52} columns={[['stage 1:', '4 choices'], ['stage 2:', '3 choices'], ['stage 3:', '2 choices']]} label="Tree of ordered lists of three distinct letters from A, B, C, D: 4 first choices, 3 second choices, 2 third choices, 24 leaves. All lists beginning with A and the single list A-C-B are highlighted" />
      <p className="mt-3 font-mono text-sm text-ink">4 × 3 × 2 = 24 = 4!/1!</p>
      <LegendList>
        <LegendItem series="lib-c1">all lists beginning with A: 3 × 2 = 6</LegendItem>
        <LegendItem series="lib-c2">one list: A-C-B</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f3-3 ───────────────────────── */

const ROWS = pascalRows(8)

function F33() {
  const [ref, W] = useContainerWidth(480)
  const leftW = 22
  const rightW = 34
  const s = Math.max(13, Math.min(38, (W - leftW - rightW - 16) / 8))
  const cx0 = leftW + (W - leftW - rightW) / 2
  const rowY = (n: number) => 36 + n * 28
  const ex = (n: number, k: number) => cx0 + (k - n / 2) * s
  const H = rowY(8) + 70
  const child: [number, number] = [ex(6, 2), rowY(6)]
  const parents: [number, number][] = [[ex(5, 1), rowY(5)], [ex(5, 2), rowY(5)]]
  const arrow = (from: [number, number], to: [number, number]) => {
    const dx = to[0] - from[0]
    const dy = to[1] - from[1]
    const len = Math.hypot(dx, dy)
    const ux = dx / len
    const uy = dy / len
    const a: [number, number] = [from[0] + ux * 11, from[1] + uy * 11]
    const b: [number, number] = [to[0] - ux * 12, to[1] - uy * 12]
    const head = `M${b[0]} ${b[1]}l${-ux * 7 + -uy * 3.5} ${-uy * 7 + ux * 3.5}l${uy * 7} ${-ux * 7}Z`
    return (
      <g key={`${from}`} className="stroke-ink fill-ink">
        <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeWidth={1.5} />
        <path d={head} strokeWidth={0} />
      </g>
    )
  }
  return (
    <Fig
      id="f3-3"
      number="3.2"
      title="Pascal’s triangle: each entry is the sum of the two above it, and each row sums to a power of 2."
      note="Row n lists the number of k-element subsets of an n-element set for k = 0 to n. An entry counts subsets that contain a fixed element (the entry above-left) plus subsets that do not (the entry above-right). The row sum counts all subsets, 2ⁿ."
    >
      <div ref={ref} className="lib-viz w-full min-w-0">
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Pascal's triangle, rows 0 to 8, with row sums 1, 2, 4, 8, 16, 32, 64, 128, 256. The entry C(6,2) = 15 is highlighted with its two parents C(5,1) = 5 and C(5,2) = 10" className="block max-w-full select-none">
          <line x1={cx0} x2={cx0} y1={18} y2={rowY(8) + 14} className="stroke-ink-muted" strokeWidth={1} strokeDasharray="4 4" />
          <text x={4} y={14} className="fill-ink-muted text-[11px] italic">n</text>
          <text x={W - 4} y={14} textAnchor="end" className="fill-ink-muted text-[11px]">row sum</text>
          {ROWS.map((row, n) => (
            <g key={n}>
              <text x={4} y={rowY(n) + 4} className="fill-ink-muted text-[11px]">{n}</text>
              <text x={W - 4} y={rowY(n) + 4} textAnchor="end" className="fill-ink-muted text-[11px]">{2 ** n}</text>
              {row.map((v, k) => {
                const hi = n === 6 && k === 2
                const par = n === 5 && (k === 1 || k === 2)
                return (
                  <g key={k}>
                    {hi || par ? <circle cx={ex(n, k)} cy={rowY(n)} r={11.5} style={{ fill: hi ? 'var(--lib-c1)' : 'var(--lib-c2)' }} /> : null}
                    <text x={ex(n, k)} y={rowY(n) + 4.5} textAnchor="middle" className={`text-[13px] ${hi || par ? 'font-semibold' : ''}`} style={{ fill: hi || par ? 'var(--color-paper)' : 'var(--color-ink)' }}>
                      {v}
                    </text>
                  </g>
                )
              })}
            </g>
          ))}
          {parents.map((p) => arrow(p, child))}
          <text x={cx0} y={rowY(8) + 36} textAnchor="middle" className="fill-ink-muted text-[11px]">C(n,k) = C(n,n−k)</text>
          <text x={cx0} y={rowY(8) + 58} textAnchor="middle" className="text-[13px] font-semibold" style={{ fill: 'var(--lib-c1)' }}>15 = 5 + 10</text>
        </svg>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">C(6,2) = 15</LegendItem>
        <LegendItem series="lib-c2">its parents C(5,1) = 5 and C(5,2) = 10</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i3-1 ───────────────────────── */

function I31() {
  const [n, setN] = useState(10)
  const [p, setP] = useState(0.5)
  const [k, setK] = useState(3)
  const [reduced, setReduced] = useState(false)
  const pmf = useMemo(() => binomialPmf(n, p), [n, p])
  const modes = binomialModes(pmf)
  const one = Math.pow(p, k) * Math.pow(1 - p, n - k)
  const total = pmf.reduce((a, b) => a + b, 0)
  const max = Math.max(...pmf)
  const top = Math.max(max * 1.15, 1e-3)
  const yTicks = niceTicks(0, top, 4).filter((t) => t <= top + 1e-12)
  const bars = pmf.map((v, i) => ({
    value: v < 5e-5 ? 0 : v,
    series: i === k ? ('lib-c2' as const) : ('lib-c1' as const),
    title: `P(${i}) = ${v < 0.001 ? v.toExponential(3).replace('e-', 'e−') : v.toFixed(4)}`,
  }))
  const xLabels = pmf.map((_, i) => (n > 20 && i % 5 !== 0 ? '' : String(i)))
  const reset = () => {
    setN(10)
    setP(0.5)
    setK(3)
    setReduced(false)
  }
  const changeN = (v: number) => {
    if (k > v) {
      setK(v)
      setReduced(true)
    } else setReduced(false)
    setN(v)
  }
  return (
    <Fig
      id="i3-1"
      number="3.3"
      kind="Interactive"
      title="Binomial probabilities: how the chance of k heads in n tosses changes with n and p."
      note="Each bar is the probability of exactly that many heads in n independent tosses with chance p of heads on each. Changing p moves the hump; changing n widens it. The bars always add to 1 because exactly one of the values 0 to n must happen."
    >
      <ControlGrid>
        <SliderField label="Number of tosses n" value={n} min={1} max={40} step={1} onChange={changeN} format={(v) => String(v)} unit="tosses" />
        <SliderField label="Chance of heads p" value={p} min={0} max={1} step={0.01} onChange={setP} format={(v) => fmt(v, 2)} />
        <SliderField label="Heads k" value={k} min={0} max={n} step={1} onChange={(v) => { setK(v); setReduced(false) }} format={(v) => String(v)} unit="heads" />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      {reduced ? <Status>k reduced to n</Status> : null}
      {p === 0 ? <Status>p = 0: heads are impossible</Status> : null}
      {p === 1 ? <Status>p = 1: heads are certain</Status> : null}
      <div className="mt-5">
        <BarChart
          bars={bars}
          first={0}
          yDomain={[0, top]}
          yTicks={yTicks}
          xLabels={xLabels}
          vlines={[{ at: n * p, label: 'n p' }]}
          height={230}
          label={`Probability of exactly k heads in ${n} tosses with chance ${fmt(p, 2)} of heads, for k from 0 to ${n}; the selected k = ${k} is highlighted; the most likely number of heads is ${modes.join(' and ')}`}
        />
      </div>
      <div className="mt-4">
        <StatGrid cols={3}>
          <Stat label="Sequences with k heads: C(n,k) =" value={choose(n, k).toLocaleString('en-US')} />
          <Stat label="One such sequence: pᵏ(1−p)ⁿ⁻ᵏ =" value={probText(one)} />
          <Stat label="P(exactly k heads) =" value={pmf[k].toFixed(4)} emphasis />
          <Stat label="Most likely number of heads:" value={modes.join(' and ')} />
          <Stat label="Sum over all k =" value={total.toFixed(4)} />
        </StatGrid>
      </div>
      <LegendList>
        <LegendItem series="lib-c2">the selected k</LegendItem>
        <LegendItem series="lib-c1">the other values; bars below 0.00005 are drawn at zero height (hover for the value)</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

function I32() {
  const [n, setN] = useState(23)
  const [d, setD] = useState(365)
  const q = useMemo(() => birthdayQ(d, 100), [d])
  const mStar = useMemo(() => birthdayThreshold(d), [d])
  const reached = mStar !== null && mStar <= 100
  const Q = q[n]
  const S = 1 - Q
  const curve = useMemo<[number, number][]>(() => q.map((v, m) => [m, 1 - v]), [q])
  const reset = () => {
    setN(23)
    setD(365)
  }
  return (
    <Fig
      id="i3-2"
      number="3.4"
      kind="Interactive"
      title="The birthday problem: how quickly a shared birthday becomes likely."
      note="The curve shows the probability that at least two of m people share a birthday, assuming d equally likely days and independent birthdays. The marker is the chosen group size. The probability depends on the number of pairs, which grows like m squared, not on m alone."
    >
      <ControlGrid max={2}>
        <SliderField label="Number of people n" value={n} min={1} max={100} step={1} onChange={setN} format={(v) => String(v)} unit="people" />
        <SliderField label="Number of days d" value={d} min={2} max={1000} step={1} onChange={setD} format={(v) => String(v)} unit="days" />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      {n === 1 ? <Status>one person cannot share a birthday</Status> : null}
      {n > d ? <Status>more people than days: a shared birthday is certain (pigeonhole)</Status> : null}
      <div className="mt-5">
        <Plane equal={false} aspect={0.6} x={[0, 100]} y={[0, 1.05]} tickStep={[20, 0.25]} axisLabels={['number of people m', 'P(shared birthday)']} label={`Probability of a shared birthday against the number of people m for ${d} equally likely days; at n = ${n} people it is ${S.toFixed(4)}; ${reached ? `it first reaches one half at ${mStar} people` : 'it does not reach one half within 100 people'}`}>
          <Segment a={[0, 0.5]} b={[100, 0.5]} dashed className="stroke-ink-muted" width={1.25} />
          <PolyLine pts={curve} series="lib-c1" width={2.25} />
          <Segment a={[n, 0]} b={[n, S]} dashed className="stroke-ink" width={1.25} />
          <SeriesDot at={[n, S]} series="lib-c2" r={6} />
          {reached ? (
            <g>
              <SeriesDot at={[mStar as number, 0]} series="lib-c3" r={5} />
              <PlaneText at={[mStar as number, 0]} offset={[8, -8]} className="fill-ink text-[11px] font-semibold">m* = {mStar}</PlaneText>
            </g>
          ) : null}
          <PlaneText at={[100, 0.5]} anchor="end" offset={[-4, -5]} className="fill-ink-muted text-[11px]">1/2</PlaneText>
        </Plane>
      </div>
      <div className="mt-4">
        <StatGrid cols={4}>
          <Stat label="P(all different birthdays) =" value={Q.toFixed(4)} />
          <Stat label="P(at least two share) =" value={S.toFixed(4)} emphasis />
          <Stat label="Number of pairs C(n,2) =" value={pairs(n).toLocaleString('en-US')} />
          <Stat label="Smallest group with P(shared) ≥ 1/2:" value={reached ? String(mStar) : '—'} sub={reached ? undefined : 'not reached by 100 people'} />
        </StatGrid>
      </div>
      <LegendList>
        <LegendItem series="lib-c1">P(shared birthday) for m people</LegendItem>
        <LegendItem series="lib-c2">your group size n</LegendItem>
        <LegendItem series="lib-c3">smallest m with P(shared) ≥ 1/2</LegendItem>
      </LegendList>
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

const COLS = 'abcdefgh'

/** An 8 × 8 board with rooks and the squares they attack (hatched), or a plain n × n board of safe squares. */
function Board({ rooks, n = 8, label }: { rooks: [number, number][]; n?: number; label: string }) {
  const uid = useSvgId()
  const grid = useMemo(() => attacked(rooks), [rooks])
  const size = 160
  const cell = size / n
  const ox = 18
  const oy = 4
  return (
    <ScaledSvg w={182} h={184} maxWidth={240} label={label}>
      <defs>
        <pattern id={`${uid}-hatch`} width={5} height={5} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={5} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={1.4} />
        </pattern>
      </defs>
      {Array.from({ length: n }, (_, r) =>
        Array.from({ length: n }, (_, c) => {
          const hit = n === 8 && grid[r][c]
          const x = ox + c * cell
          const y = oy + (n - 1 - r) * cell
          return (
            <g key={`${r}-${c}`}>
              <rect x={x} y={y} width={cell} height={cell} className="stroke-line-strong" style={{ fill: hit ? 'var(--lib-c2)' : 'var(--color-paper)', fillOpacity: hit ? 0.22 : 1 }} strokeWidth={0.8} />
              {hit ? <rect x={x} y={y} width={cell} height={cell} fill={`url(#${uid}-hatch)`} opacity={0.55} /> : null}
            </g>
          )
        }),
      )}
      {n === 8
        ? rooks.map(([c, r]) => (
            <path key={`${c}${r}`} transform={`translate(${ox + (c + 0.5) * cell} ${oy + (7 - r + 0.5) * cell}) scale(1.05)`} d="M-6.5 8H6.5V5H4.5V-1L6.5-3V-8H3.5V-5.5H1.5V-8H-1.5V-5.5H-3.5V-8H-6.5V-3L-4.5-1V5H-6.5Z" style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={0.8} />
          ))
        : null}
      {n === 8 ? (
        <g className="fill-ink-muted" style={{ fontSize: 9 }} textAnchor="middle">
          {Array.from({ length: 8 }, (_, c) => (
            <text key={c} x={ox + (c + 0.5) * cell} y={oy + size + 12}>{COLS[c]}</text>
          ))}
          {Array.from({ length: 8 }, (_, r) => (
            <text key={r} x={ox - 7} y={oy + (7 - r + 0.5) * cell + 3.2}>{r + 1}</text>
          ))}
        </g>
      ) : null}
    </ScaledSvg>
  )
}

function F32() {
  const R1: [number, number][] = [[3, 2]]
  const R2: [number, number][] = [[3, 2], [6, 5]]
  const safe1 = countSafe(attacked(R1))
  const safe2 = countSafe(attacked(R2))
  const { safe, all, ratio } = rookNumbers()
  return (
    <Fig
      id="f3-2"
      number="3.5"
      title="Each safe rook placement deletes a row and a column, shrinking an 8 by 8 board to 7 by 7 and then 6 by 6."
      note="A rook attacks everything in its row and column. Removing those from the board leaves a smaller square board for the next rook, so the choices are the squares 64, 49, 36, … of the board sizes 8, 7, 6, … The total count of placements ignores safety and gives 64, 63, 62, … choices."
    >
      <PanelGrid cols={4}>
        <Panel title="Board after rook 1 (d3)" footer={`after rook 1: ${safe1} safe squares`}>
          <Board rooks={R1} label={`8 by 8 board with a rook on d3; its row and column are hatched; ${safe1} squares remain safe`} />
        </Panel>
        <Panel title="Board after rook 2 (g6)" footer={`after rook 2: ${safe2} safe squares`}>
          <Board rooks={R2} label={`8 by 8 board with rooks on d3 and g6; rows 3 and 6 and columns d and g are hatched; ${safe2} squares remain safe`} />
        </Panel>
        <Panel title="Slide the pieces together: 7 × 7" footer="49 squares, all safe for rook 2">
          <Board rooks={[]} n={7} label="7 by 7 board of safe squares left after deleting the row and column of the first rook" />
        </Panel>
        <Panel title="Slide the pieces together: 6 × 6" footer="36 squares, all safe for rook 3">
          <Board rooks={[]} n={6} label="6 by 6 board of safe squares left after deleting the rows and columns of the first two rooks" />
        </Panel>
      </PanelGrid>
      <LegendList>
        <li className="flex items-baseline gap-2">
          <Rook />
          <span>rook</span>
        </li>
        <LegendItem series="lib-c2">attacked row/column (hatched)</LegendItem>
        <li className="flex items-baseline gap-2">
          <span aria-hidden="true" className="inline-block h-3 w-5 rounded-[2px] border border-line-strong bg-paper" />
          <span>safe square</span>
        </li>
      </LegendList>
      <div className="@container mt-5">
        <p className="label-mono mb-2 text-ink-muted">Choices for each of the 8 rooks (safe placements)</p>
        <div className="grid grid-cols-4 gap-2 @min-[34rem]:grid-cols-8">
          {ROOK_CHOICES.map((c, i) => (
            <div key={i} className="rounded-sm border border-line-strong px-2 py-1 text-center">
              <p className="text-[11px] text-ink-muted">rook {i + 1}</p>
              <p className="font-mono text-sm text-ink">{c}</p>
            </div>
          ))}
        </div>
        <div className="mt-3 space-y-1 font-mono text-sm leading-relaxed text-ink [overflow-wrap:anywhere]" aria-live="polite">
          <p>64 × 49 × 36 × 25 × 16 × 9 × 4 × 1 = {groupDigits(safe)} = (8!)²</p>
          <p>64 × 63 × … × 57 = 64!/56! = {groupDigits(all)}</p>
          <p>{groupDigits(safe)} / {groupDigits(all)} ≈ {ratio.toExponential(3).replace('e-', 'e−')}</p>
        </div>
      </div>
    </Fig>
  )
}

function Rook() {
  return (
    <svg aria-hidden="true" viewBox="-9 -10 18 20" className="inline-block h-4 w-4 shrink-0 self-center">
      <path d="M-6.5 8H6.5V5H4.5V-1L6.5-3V-8H3.5V-5.5H1.5V-8H-1.5V-5.5H-3.5V-8H-6.5V-3L-4.5-1V5H-6.5Z" style={{ fill: 'var(--lib-c1)' }} />
    </svg>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch03Visual({ id }: { id: string }) {
  switch (id) {
    case 'f3-1':
      return <F31 />
    case 'f3-3':
      return <F33 />
    case 'i3-1':
      return <I31 />
    case 'i3-2':
      return <I32 />
    case 'f3-2':
      return <F32 />
    default:
      return null
  }
}
