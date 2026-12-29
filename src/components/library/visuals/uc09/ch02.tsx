import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, Legend, ResetButton, SliderField, Stat, StatGrid, lineSwatch } from '@/components/long-form/chart-kit'
import { WidthBox } from '@/components/library/viz-kit'
import { ChartPlot } from '@/components/library/prob-kit'
import { Curve, Fig, HaloText, Hint, Panel, PanelGrid, STROKE, SelectField, Seg, Status, boxSw, usd } from './shared'
import {
  ACT_LABEL,
  F21,
  F22,
  F23_LEFT,
  F23_RIGHT,
  I21_DEFAULT,
  I21_RANGES,
  I22_DEFAULT,
  I22_RANGES,
  LOSE,
  WIN,
  f21Cells,
  i21,
  peopleCounts,
  prevalenceGrid,
  screening,
  type Act,
} from './math-ch02'

const f2 = (v: number) => v.toFixed(2)
const f3 = (v: number) => v.toFixed(3)
const f4 = (v: number) => v.toFixed(4)

/* ───────────────────────── f2-1 ───────────────────────── */

function F21Fig() {
  const cells = f21Cells()
  const pa = F21.prior
  const q = F21.reliability
  return (
    <Fig
      id="f2-1"
      number="2.1"
      title="The friend's advice as a divided box: truth across, advice up."
      note="Each rectangle's area is a joint probability. The width of a column is the prior; the height inside it is the friend's reliability. Gathering the “says b” cells and asking what share is in the b column gives the posterior 8/11."
    >
      <WidthBox>
        {(w) => {
          const narrow = w < 300 // phone / high zoom: shorter axis labels so nothing is clipped or overlaps
          const padL = narrow ? 30 : 56
          const padR = 10
          const padT = 8
          const s = Math.max(100, Math.min(380, w - padL - padR))
          const x0 = padL
          const y0 = padT
          const wa = pa * s
          const wb = (1 - pa) * s
          const bottom = y0 + s
          const H = bottom + 56
          const yAt = (frac: number) => y0 + (1 - frac) * s // frac measured from the bottom
          const cell = (x: number, wd: number, f0: number, f1: number, right: boolean, area: number, name: string, saysB: boolean) => (
            <g key={name}>
              <rect x={x} y={yAt(f1)} width={wd} height={(f1 - f0) * s} style={{ fill: right ? 'var(--lib-c1)' : 'var(--lib-c2)', fillOpacity: 0.55, stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
              {saysB ? <rect x={x + 2} y={yAt(f1) + 2} width={wd - 4} height={(f1 - f0) * s - 4} className="fill-none stroke-ink" strokeWidth={1.75} strokeDasharray="5 3" /> : null}
              <text x={x + wd / 2} y={yAt((f0 + f1) / 2) + (wd > 70 ? -2 : -1)} textAnchor="middle" className="fill-ink text-[13px] font-semibold">
                {area.toFixed(2)}
              </text>
              <text x={x + wd / 2} y={yAt((f0 + f1) / 2) + 13} textAnchor="middle" className="fill-ink text-[11px]">
                {name}
              </text>
            </g>
          )
          return (
            <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} role="img" aria-label="A unit square divided into four rectangles. Column a has width 0.60 and column b width 0.40. In column a, friend says a has area 0.48 and says b 0.12. In column b, says b has area 0.32 and says a 0.08. The two says-b cells are outlined and total 0.44; the share in column b is 0.32 over 0.44, which is 8 over 11." className="block max-w-full select-none">
              {cell(x0, wa, 0, q, true, cells.aSaysA, 'a, says a', false)}
              {cell(x0, wa, q, 1, false, cells.aSaysB, 'a, says b', true)}
              {cell(x0 + wa, wb, 0, 1 - q, false, cells.bSaysA, 'b, says a', false)}
              {cell(x0 + wa, wb, 1 - q, 1, true, cells.bSaysB, 'b, says b', true)}
              <rect x={x0} y={y0} width={s} height={s} className="fill-none stroke-ink-muted" strokeWidth={1.25} />
              <text x={x0 + wa / 2} y={bottom + 17} textAnchor="middle" className="fill-ink text-[12px] font-semibold">
                {narrow ? 'a 0.60' : 'P(a) = 0.60'}
              </text>
              <text x={x0 + wa + wb / 2} y={bottom + 17} textAnchor="middle" className="fill-ink text-[12px] font-semibold">
                {narrow ? 'b 0.40' : 'P(b) = 0.40'}
              </text>
              <text x={x0 + s / 2} y={bottom + 38} textAnchor="middle" className="fill-ink-muted text-[12px]">
                {narrow ? 'Correct answer' : 'Correct answer (width = prior)'}
              </text>
              <text transform={`translate(14 ${y0 + s / 2}) rotate(-90)`} textAnchor="middle" className="fill-ink-muted text-[12px]">
                {narrow ? 'Friend’s reply' : 'Friend’s reply (height = reliability)'}
              </text>
            </svg>
          )
        }}
      </WidthBox>
      <Legend
        items={[
          { swatch: boxSw(0, true), label: 'friend is right (0.48 and 0.32)' },
          { swatch: boxSw(1, true), label: 'friend is wrong (0.12 and 0.08)' },
          { swatch: <span className="block h-3 w-5 rounded-[2px] border-2 border-dashed border-ink" />, label: '“says b” cells' },
        ]}
      />
      <div className="mt-3 space-y-1 text-sm text-ink" aria-live="polite">
        <p>
          <span className="font-semibold">P(says b) = 0.12 + 0.32 = 0.44</span>, the two dashed cells.
        </p>
        <p>
          <span className="font-semibold">P(b | says b) = 0.32 / 0.44 = 8/11</span>: the share of the dashed cells that lies in column b.
        </p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── people grids (f2-3, i2-2) ───────────────────────── */

/**
 * `cols` × `rows` squares, one per person, drawn as four paths. Order: sick positives, healthy positives (the dark
 * squares, contiguous at the top), then sick negatives and healthy negatives (light). A bracket on the right
 * spans the dark squares.
 */
function PeopleGrid({ cols, rows, sickPos, healthyPos, sickNeg, healthyNeg, label }: { cols: number; rows: number; sickPos: number; healthyPos: number; sickNeg: number; healthyNeg: number; label: string }) {
  const groups = useMemo(() => {
    const spec = [
      { n: sickPos, fill: 'var(--lib-c1)', op: 1 },
      { n: healthyPos, fill: 'var(--lib-c2)', op: 1 },
      { n: sickNeg, fill: 'var(--lib-c1)', op: 0.28 },
      { n: healthyNeg, fill: 'var(--lib-c2)', op: 0.28 },
    ]
    const size = 0.84
    let i = 0
    return spec.map((g) => {
      let d = ''
      for (let j = 0; j < g.n; j++, i++) d += `M${(i % cols) + 0.08} ${Math.floor(i / cols) + 0.08}h${size}v${size}h-${size}Z`
      return { ...g, d }
    })
  }, [cols, sickPos, healthyPos, sickNeg, healthyNeg])
  const darkRows = Math.ceil((sickPos + healthyPos) / cols)
  return (
    <svg viewBox={`0 0 ${cols + 2.2} ${rows}`} width="100%" role="img" aria-label={label} className="block h-auto max-w-full">
      {groups.map((g, k) => (
        <path key={k} d={g.d} style={{ fill: g.fill, fillOpacity: g.op }} />
      ))}
      <path d={`M${cols + 0.4} 0.1 H${cols + 0.9} V${darkRows - 0.1} H${cols + 0.4}`} className="fill-none stroke-ink" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

const PEOPLE_LEGEND = [
  { swatch: boxSw(0), label: 'sick, positive' },
  { swatch: boxSw(1), label: 'healthy, positive (false alarm)' },
  { swatch: boxSw(0, true), label: 'sick, negative' },
  { swatch: boxSw(1, true), label: 'healthy, negative' },
]

/* ───────────────────────── f2-3 ───────────────────────── */

function F23Panel({ cfg, cols, rows, title }: { cfg: typeof F23_LEFT; cols: number; rows: number; title: string }) {
  const c = peopleCounts(cfg.total, cfg.prev, cfg.sens, 1 - cfg.fp)
  const pos = c.sickPos + c.healthyPos
  return (
    <Panel title={title}>
      <PeopleGrid cols={cols} rows={rows} {...c} label={`${cfg.total.toLocaleString('en-US')} people as squares: ${c.sickPos} sick positives, ${c.healthyPos} healthy positives, ${c.sickNeg} sick negatives, ${c.healthyNeg} healthy negatives.`} />
      <p className="mt-2 text-sm text-ink" aria-live="polite">
        Positives: {pos}, sick among them: {c.sickPos}, posterior {c.sickPos}/{pos} = <span className="font-semibold">{f3(c.sickPos / pos)}</span>
      </p>
    </Panel>
  )
}

function F23Fig() {
  return (
    <Fig
      id="f2-3"
      number="2.2"
      title="Two populations of 1,000 and 10,000 people tested: how many positives are really sick?"
      note="Dark squares are people who test positive. Sick positives (c1) are a minority of the dark squares in the right panel because the healthy group is 99 times larger than the sick group."
    >
      <PanelGrid cols={2}>
        <F23Panel cfg={F23_LEFT} cols={40} rows={25} title="Malaria: 20% prevalence, sensitivity 0.94, false-positive 0.09 (1,000 people)" />
        <F23Panel cfg={F23_RIGHT} cols={100} rows={100} title="Rare disease: 1% prevalence, sensitivity 0.95, false-positive 0.03 (10,000 people)" />
      </PanelGrid>
      <Legend items={PEOPLE_LEGEND} />
      <Hint>Each square is one person; the bracket at the right of each grid spans all the dark squares (everyone who tested positive).</Hint>
    </Fig>
  )
}

/* ───────────────────────── i2-2 ───────────────────────── */

const LOG_TICKS = [0.001, 0.01, 0.1, 0.5]
const logLabel = (v: number) => {
  const x = 10 ** v
  const hit = LOG_TICKS.find((t) => Math.abs(Math.log10(t) - v) < 1e-6)
  return hit !== undefined ? String(hit) : x.toPrecision(2)
}

function I22Fig() {
  const [prev, setPrev] = useState(I22_DEFAULT.prev)
  const [sens, setSens] = useState(I22_DEFAULT.sens)
  const [spec, setSpec] = useState(I22_DEFAULT.spec)
  const [k, setK] = useState(I22_DEFAULT.k)
  const r = screening(prev, sens, spec, k)
  const counts = peopleCounts(1000, prev, sens ** k, 1 - (1 - spec) ** k)
  const curve = useMemo(() => prevalenceGrid().map((p) => [Math.log10(p), screening(p, sens, spec, k).posterior] as [number, number]), [sens, spec, k])
  const reset = () => {
    setPrev(I22_DEFAULT.prev)
    setSens(I22_DEFAULT.sens)
    setSpec(I22_DEFAULT.spec)
    setK(I22_DEFAULT.k)
  }
  const lx = Math.log10(prev)
  return (
    <Fig
      id="i2-2"
      number="2.3"
      kind="Interactive"
      title="How a positive test result depends on how common the disease is."
      note="The curve is the posterior probability of disease after one or more positive tests. Prevalence moves along the curve; sensitivity and correct-negative rate move the curve."
    >
      <ControlGrid>
        <SliderField label="Prevalence p" value={prev} min={I22_RANGES.prev[0]} max={I22_RANGES.prev[1]} step={0.001} onChange={setPrev} format={(v) => v.toFixed(3)} />
        <SliderField label="Sensitivity P(+ | disease)" value={sens} min={I22_RANGES.sens[0]} max={I22_RANGES.sens[1]} step={0.001} onChange={setSens} format={(v) => v.toFixed(3)} />
        <SliderField label="Correct-negative rate P(− | no disease)" value={spec} min={I22_RANGES.spec[0]} max={I22_RANGES.spec[1]} step={0.001} onChange={setSpec} format={(v) => v.toFixed(3)} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-end gap-4">
        <div className="w-48 max-w-full">
          <SelectField label="Number of positive tests" value={String(k)} onChange={(v) => setK(Number(v))} options={[{ value: '1', label: '1' }, { value: '2', label: '2' }, { value: '3', label: '3' }]} />
        </div>
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[Math.log10(0.001), Math.log10(0.5)]}
          y={[0, 1]}
          xTicks={LOG_TICKS.map(Math.log10)}
          xFormat={logLabel}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          yFormat={(v) => v.toFixed(2)}
          xLabel="prevalence (log scale)"
          yLabel="posterior probability of disease"
          height={() => 280}
          label={`Curve of the posterior probability of disease against prevalence on a log axis from 0.001 to 0.5, for sensitivity ${sens.toFixed(3)}, correct-negative rate ${spec.toFixed(3)} and ${k} positive test${k > 1 ? 's' : ''}. The current prevalence ${prev.toFixed(3)} gives ${f3(r.posterior)}.`}
        >
          {(c) => (
            <g>
              <Seg c={c} a={[Math.log10(0.001), 0.5]} b={[Math.log10(0.5), 0.5]} dash="6 4" width={1.25} />
              <HaloText x={c.box.l + 6} y={c.sy(0.5) - 6} size={11}>
                50-50
              </HaloText>
              <Curve c={c} pts={curve} series="lib-c1" width={2.5} />
              <circle cx={c.sx(lx)} cy={c.sy(r.posterior)} r={6.5} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
            </g>
          )}
        </ChartPlot>
      </div>
      <Legend items={[{ swatch: lineSwatch(STROKE[0]), label: 'posterior against prevalence' }, { swatch: boxSw(1), label: 'current prevalence' }, { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: '50-50' }]} />
      <div className="mt-4 max-w-sm">
        <PeopleGrid cols={40} rows={25} {...counts} label={`1,000 people as squares: ${counts.sickPos} sick positives, ${counts.healthyPos} healthy positives, ${counts.sickNeg} sick negatives, ${counts.healthyNeg} healthy negatives.`} />
      </div>
      <Legend items={PEOPLE_LEGEND} />
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="P(+)" value={f4(r.pPos)} />
          <Stat label="Posterior P(disease | +)" value={f3(r.posterior)} emphasis />
          <Stat label="Sick positives per 1,000" value={counts.sickPos} />
          <Stat label="Healthy positives per 1,000" value={counts.healthyPos} />
        </StatGrid>
      </div>
      {r.useless ? <Status>This test carries no useful information</Status> : null}
      {k > 1 ? <Status>assumes the tests are independent given true status</Status> : null}
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

interface TNode {
  id: string
  parent: string | null
  kind: 'decision' | 'chance' | 'end'
  /** Line(s) of text at the node: leaves get them on the right, internal nodes get a value above. */
  name?: string
  value?: string
  edge?: string
  chosen?: boolean
}

const dollars2 = (v: number) => usd(v, Number.isInteger(Math.round(v * 100) / 100) ? 0 : 2)

const TREE: TNode[] = [
  { id: 'D0', parent: null, kind: 'decision', value: usd(F22.root), chosen: true },
  { id: 'walk', parent: 'D0', kind: 'end', name: 'Walk away', value: usd(500000) },
  { id: 'A', parent: 'D0', kind: 'chance', name: 'Answer a, no call', value: usd(F22.noCallA) },
  { id: 'B', parent: 'D0', kind: 'chance', name: 'Answer b, no call', value: usd(F22.noCallB) },
  { id: 'C1', parent: 'D0', kind: 'chance', value: usd(F22.root), chosen: true, edge: 'Phone friend' },
  { id: 'Sa', parent: 'C1', kind: 'decision', value: dollars2(F22.afterA.a), edge: 'says a 0.56', chosen: true },
  { id: 'Sb', parent: 'C1', kind: 'decision', value: dollars2(F22.afterB.b), edge: 'says b 0.44', chosen: true },
  { id: 'Saa', parent: 'Sa', kind: 'chance', name: 'Answer a', value: dollars2(F22.afterA.a), chosen: true },
  { id: 'Sab', parent: 'Sa', kind: 'chance', name: 'Answer b', value: dollars2(F22.afterA.b) },
  { id: 'Saw', parent: 'Sa', kind: 'end', name: 'Walk away', value: usd(500000) },
  { id: 'Sba', parent: 'Sb', kind: 'chance', name: 'Answer a', value: dollars2(F22.afterB.a) },
  { id: 'Sbb', parent: 'Sb', kind: 'chance', name: 'Answer b', value: dollars2(F22.afterB.b), chosen: true },
  { id: 'Sbw', parent: 'Sb', kind: 'end', name: 'Walk away', value: usd(500000) },
]

function layoutRows(nodes: TNode[]) {
  const kids: Record<string, string[]> = {}
  for (const n of nodes) if (n.parent) (kids[n.parent] ??= []).push(n.id)
  const depth: Record<string, number> = {}
  const row: Record<string, number> = {}
  let next = 0
  const walk = (id: string, d: number): number => {
    depth[id] = d
    const ch = kids[id] ?? []
    if (!ch.length) return (row[id] = next++)
    const ys = ch.map((c) => walk(c, d + 1))
    return (row[id] = ys.reduce((a, b) => a + b, 0) / ys.length)
  }
  walk('D0', 0)
  return { depth, row, leaves: next }
}
const TREE_LAYOUT = layoutRows(TREE)

function F22Fig() {
  const byId = Object.fromEntries(TREE.map((n) => [n.id, n]))
  const hasKids = new Set(TREE.map((n) => n.parent))
  return (
    <Fig
      id="f2-2"
      number="2.4"
      title="The game-show decision tree, folded back from right to left."
      note="Read right to left. At a circle take the weighted average; at a square take the largest value. The probabilities after the friend speaks are posteriors, not the prior."
    >
      <WidthBox>
        {(w) => {
          const rowH = 38
          const padL = 22
          const padT = 42
          const leafW = Math.max(84, Math.min(130, w * 0.27))
          const span = Math.max(90, w - padL - leafW - 4)
          const X = (id: string) => padL + (TREE_LAYOUT.depth[id] / 3) * span
          const Y = (id: string) => padT + TREE_LAYOUT.row[id] * rowH
          const H = padT + (TREE_LAYOUT.leaves - 1) * rowH + 26
          const edges = TREE.filter((n) => n.parent)
          const ordered = [...edges.filter((n) => !n.chosen), ...edges.filter((n) => n.chosen)]
          return (
            <svg width={w} height={H} viewBox={`0 0 ${w} ${H}`} role="img" aria-label="Decision tree folded back from right to left. The root decision offers walk away, answer a, answer b, or phone a friend. Phone a friend is a chance node worth 806,400: with probability 0.56 the friend says a, after which answering a is worth 861,714.29; with probability 0.44 the friend says b, after which answering b is worth 736,000. Phone a friend is chosen." className="block max-w-full select-none">
              {ordered.map((n) => {
                const p = byId[n.parent as string]
                const x1 = X(p.id)
                const y1 = Y(p.id)
                const x2 = X(n.id)
                const y2 = Y(n.id)
                const pruned = !n.chosen
                const mx = x1 + (x2 - x1) * 0.62
                const my = y1 + (y2 - y1) * 0.62
                const ang = Math.atan2(y2 - y1, x2 - x1)
                const nx = -Math.sin(ang)
                const ny = Math.cos(ang)
                const tx = Math.cos(ang)
                const ty = Math.sin(ang)
                return (
                  <g key={n.id}>
                    <line x1={x1} y1={y1} x2={x2} y2={y2} style={{ stroke: pruned ? 'var(--color-ink-muted)' : 'var(--lib-c1)', opacity: pruned ? 0.6 : 1 }} strokeWidth={pruned ? 1.5 : 3.5} strokeLinecap="round" />
                    {pruned
                      ? [-2.5, 2.5].map((o) => (
                          <line key={o} x1={mx + tx * o - nx * 7} y1={my + ty * o - ny * 7} x2={mx + tx * o + nx * 7} y2={my + ty * o + ny * 7} className="stroke-ink-muted" strokeWidth={1.75} />
                        ))
                      : null}
                    {n.edge ? (
                      <text x={x1 + (x2 - x1) * 0.5} y={y1 + (y2 - y1) * 0.5 - 8} textAnchor="middle" className="text-[11px] font-medium" style={{ fill: 'var(--color-ink)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
                        {n.edge}
                      </text>
                    ) : null}
                  </g>
                )
              })}
              {TREE.map((n) => {
                const x = X(n.id)
                const y = Y(n.id)
                const internal = hasKids.has(n.id)
                const colour = n.chosen ? 'var(--lib-c1)' : 'var(--color-ink-muted)'
                return (
                  <g key={n.id}>
                    {n.kind === 'decision' ? (
                      <rect x={x - 8} y={y - 8} width={16} height={16} style={{ fill: 'var(--color-paper)', stroke: colour }} strokeWidth={2} />
                    ) : n.kind === 'chance' ? (
                      <circle cx={x} cy={y} r={8.5} style={{ fill: 'var(--color-paper)', stroke: colour }} strokeWidth={2} />
                    ) : (
                      <circle cx={x} cy={y} r={3.5} style={{ fill: colour }} />
                    )}
                    {internal ? (
                      <text x={x} y={y - 14} textAnchor="middle" className="fill-ink text-[11px] font-semibold" paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={4}>
                        {n.value}
                      </text>
                    ) : (
                      <text x={x + 14} y={y - 2} className="text-[11px]" style={{ fill: 'var(--color-ink)', fontWeight: n.chosen ? 700 : 400 }}>
                        <tspan>{n.name}</tspan>
                        <tspan x={x + 14} dy={13} className="fill-ink-muted">
                          {n.value}
                        </tspan>
                      </text>
                    )}
                  </g>
                )
              })}
              <text x={padL} y={14} className="fill-ink-muted text-[11px]">
                root value {usd(F22.root)}
              </text>
              <text x={padL} y={28} className="fill-ink-muted text-[11px]">
                best: phone a friend
              </text>
            </svg>
          )
        }}
      </WidthBox>
      <Legend
        items={[
          { swatch: <span className="block h-3 w-3 border-2 border-ink" />, label: 'square = your choice' },
          { swatch: <span className="block h-3 w-3 rounded-full border-2 border-ink" />, label: 'circle = chance' },
          { swatch: <span className="font-mono text-sm leading-none text-ink-muted">//</span>, label: 'double slash = not chosen' },
          { swatch: lineSwatch(STROKE[0]), label: 'chosen path' },
        ]}
      />
      <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink-muted">
        <li>Answer a, no call: 0.60 × {usd(WIN)} + 0.40 × {usd(LOSE)} = {usd(F22.noCallA)}. Answer b, no call: 0.40 × {usd(WIN)} + 0.60 × {usd(LOSE)} = {usd(F22.noCallB)}.</li>
        <li>After “says a” (posteriors 6/7 and 1/7): answer a = {dollars2(F22.afterA.a)}, answer b = {dollars2(F22.afterA.b)}, walk = {usd(500000)}. Best: answer a.</li>
        <li>After “says b” (posteriors 8/11 and 3/11): answer b = {dollars2(F22.afterB.b)}, answer a = {dollars2(F22.afterB.a)}, walk = {usd(500000)}. Best: answer b.</li>
        <li>Phone a friend: 0.56 × {dollars2(F22.afterA.a)} + 0.44 × {dollars2(F22.afterB.b)} = {usd(F22.root)}.</li>
      </ul>
    </Fig>
  )
}

/* ───────────────────────── i2-1 ───────────────────────── */

function ValueBars({ rows, max }: { rows: { key: string; label: string; value: number; best: boolean }[]; max: number }) {
  return (
    <ul className="space-y-3" aria-label="Expected winnings of each strategy">
      {rows.map((r) => (
        <li key={r.key}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm text-ink">
            <span>{r.label}</span>
            <span className="font-mono font-semibold">{usd(r.value)}</span>
          </div>
          <div className="mt-1 h-5 w-full rounded-[2px] bg-paper-muted" role="presentation">
            <div className="h-5 rounded-[2px]" style={{ width: `${Math.max(0.4, (Math.max(0, r.value) / max) * 100)}%`, background: r.best ? 'var(--lib-c1)' : 'var(--lib-c2)', opacity: r.best ? 0.95 : 0.6 }} />
          </div>
        </li>
      ))}
    </ul>
  )
}

function Cell({ children, head }: { children: ReactNode; head?: boolean }) {
  return <div className={`min-w-0 px-2 py-1.5 text-sm [overflow-wrap:anywhere] ${head ? 'font-semibold text-ink' : 'text-ink-muted'}`}>{children}</div>
}

function I21Fig() {
  const [p, setP] = useState(I21_DEFAULT.p)
  const [q, setQ] = useState(I21_DEFAULT.q)
  const [wv, setW] = useState(I21_DEFAULT.w)
  const r = useMemo(() => i21({ p, q, w: wv }), [p, q, wv])
  const reset = () => {
    setP(I21_DEFAULT.p)
    setQ(I21_DEFAULT.q)
    setW(I21_DEFAULT.w)
  }
  const bestLabel = r.strategies.find((s) => s.key === r.bestStrategy)!.label
  const actText = (rep: 'a' | 'b') => {
    const x = r.says[rep]
    return `${ACT_LABEL[x.best]}${x.tie ? ' (tie)' : ''}`
  }
  const post = (v: number | null) => (v === null ? '—' : f3(v))
  const order: Act[] = ['a', 'b', 'walk']
  return (
    <Fig
      id="i2-1"
      number="2.5"
      kind="Interactive"
      title="Phone a friend: how reliable must the friend be, and when does walking away win?"
      note="The bars show expected winnings of each strategy. The prior, the friend's reliability and the walk-away amount change; the payoffs 1,000,000 and 32,000 stay fixed."
    >
      <ControlGrid>
        <SliderField label="Prior P(answer is a)" value={p} min={I21_RANGES.p[0]} max={I21_RANGES.p[1]} step={0.01} onChange={setP} format={f2} />
        <SliderField label="Friend’s reliability q = P(says the true letter)" value={q} min={I21_RANGES.q[0]} max={I21_RANGES.q[1]} step={0.01} onChange={setQ} format={f2} />
        <SliderField label="Walk-away amount W" value={wv} min={I21_RANGES.w[0]} max={I21_RANGES.w[1]} step={10000} onChange={setW} format={(v) => usd(v)} unit="$" />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-5">
        <ValueBars rows={r.strategies.map((s) => ({ key: s.key, label: s.label === 'Phone friend' ? 'Phone a friend and play best' : s.label === 'Best answer, no call' ? 'Best answer without a call' : s.label, value: s.value, best: s.key === r.bestStrategy || (r.strategyTie && Math.abs(s.value - Math.max(...r.strategies.map((t) => t.value))) < 1e-6) }))} max={Math.max(WIN, ...r.strategies.map((s) => s.value))} />
      </div>
      <div className="mt-5 grid grid-cols-[minmax(0,1.1fr)_repeat(3,minmax(0,1fr))] rounded-sm border border-line-strong" role="table" aria-label="Joint probabilities and best act after each reply">
        <Cell head>Reply</Cell>
        <Cell head>P(reply)</Cell>
        <Cell head>Best act</Cell>
        <Cell head>Value</Cell>
        <Cell>says a</Cell>
        <Cell>{f3(r.says.a.prob)}</Cell>
        <Cell>{actText('a')}</Cell>
        <Cell>{usd(r.says.a.value)}</Cell>
        <Cell>says b</Cell>
        <Cell>{f3(r.says.b.prob)}</Cell>
        <Cell>{actText('b')}</Cell>
        <Cell>{usd(r.says.b.value)}</Cell>
      </div>
      <div className="mt-3 grid grid-cols-3 rounded-sm border border-line-strong" role="table" aria-label="Joint table: probability of each state and reply">
        <Cell head>Joint</Cell>
        <Cell head>says a</Cell>
        <Cell head>says b</Cell>
        <Cell head>answer is a</Cell>
        <Cell>{f4(r.cells.aSaysA)}</Cell>
        <Cell>{f4(r.cells.aSaysB)}</Cell>
        <Cell head>answer is b</Cell>
        <Cell>{f4(r.cells.bSaysA)}</Cell>
        <Cell>{f4(r.cells.bSaysB)}</Cell>
      </div>
      <p className="mt-2 text-xs text-ink-faint">
        Value of an act after a reply = Σ over states of joint probability × payoff (walk = W × P(reply)). Acts after “says a”: {order.map((a) => `${ACT_LABEL[a]} ${usd(r.says.a.values[a])}`).join(', ')}. After “says b”: {order.map((a) => `${ACT_LABEL[a]} ${usd(r.says.b.values[a])}`).join(', ')}.
      </p>
      <div className="mt-3">
        <StatGrid cols={4}>
          <Stat label="P(says a)" value={f3(r.says.a.prob)} />
          <Stat label="P(says b)" value={f3(r.says.b.prob)} />
          <Stat label="P(a | says a)" value={post(r.says.a.posterior)} />
          <Stat label="P(b | says b)" value={post(r.says.b.posterior)} />
          <Stat label="EMV with the friend" value={usd(r.emvFriend)} />
          <Stat label="EMV without the friend" value={usd(r.emvNoFriend)} />
          <Stat label="Value of the information" value={usd(r.voi)} emphasis />
          <Stat label="Best strategy" value={<span className="text-lg">{r.strategyTie ? 'Tie' : bestLabel}</span>} />
        </StatGrid>
      </div>
      {r.noInformation ? <Status>Friend’s advice carries no information: posteriors equal the prior</Status> : null}
      {r.noValue ? <Status>No value: the friend cannot change your decision</Status> : null}
      {r.strategyTie || r.noCallTie || r.says.a.tie || r.says.b.tie ? <Status>Tie: either choice has the same EMV</Status> : null}
    </Fig>
  )
}

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'f2-1':
      return <F21Fig />
    case 'f2-3':
      return <F23Fig />
    case 'i2-2':
      return <I22Fig />
    case 'f2-2':
      return <F22Fig />
    case 'i2-1':
      return <I21Fig />
    default:
      return null
  }
}
