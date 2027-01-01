import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { ActionButton } from '@/components/library/viz-kit'
import { ClipBox, DArrow, DBox, DText, Fig, HRule, HatchDef, Key, Lbl, Note, Panel, PanelGrid, Reading, SelectField, StaticFrame, Trace, f, roleColour, type Role } from './shared'
import { Diamond, Frame, wrap } from './parts'
import {
  AVGDL,
  COLBERT_DOC_A,
  COLBERT_DOC_B,
  COLBERT_Q,
  DOCS,
  DOC_LEN,
  LATENCIES,
  LAYER_EDGES,
  LAYER_NODES,
  LIST_BM25,
  LIST_DENSE,
  LIST_DENSE_REVERSED,
  NODES,
  QUERIES,
  QUERY_POINT,
  TEXT,
  chunkCount,
  distToQuery,
  fixedChunks,
  hnswWalk,
  idf,
  lengthNorm,
  maxSim,
  rankDocs,
  rrf,
  simGrid,
  tfFactor,
  type Query,
} from './math-ch03'

/* ───────────────────────── f3-1 ───────────────────────── */

function F31() {
  const BX = 30
  const BW = 190
  const off = ['Documents', 'Chunk (size c, overlap o)', 'Embed / count terms', 'Index (inverted index; vector index)']
  const offY = [30, 88, 146, 204]
  const onTop = 290
  const on = [
    { y: onTop, h: 34, role: 'muted' as Role, lines: ['Query'] },
    { y: onTop + 34 + 40, h: 82, role: 'c2' as Role, lines: ['Retrieve: BM25 / dense / hybrid', ...wrap('62 ms per query (BM25, lecture benchmark)', 26)] },
    { y: onTop + 34 + 40 + 82 + 40, h: 82, role: 'c3' as Role, lines: ['Rerank: cross-encoder', ...wrap('10.7 ms per passage (10,700 ms per 1,000, cross-encoder)', 26)] },
    { y: onTop + 34 + 40 + 82 + 40 + 82 + 40, h: 62, role: 'c4' as Role, lines: ['Generate: LLM + citations', 'tokens in the prompt'] },
    { y: onTop + 34 + 40 + 82 + 40 + 82 + 40 + 62 + 30, h: 34, role: 'muted' as Role, lines: ['Answer'] },
  ]
  const narrow = ['all N chunks', '(millions)']
  const labels = [narrow, ['about 100', 'candidates'], ['about 5', 'chunks']]
  const H = on[4].y + on[4].h + 8
  return (
    <Fig
      id="f3-1"
      number="3.1"
      title="The RAG pipeline in two lanes: an offline indexing lane and an online lane that narrows millions of chunks to a few."
      evidence={['SYNTHESIS']}
      note="Upper lane builds the index before any question arrives; lower lane answers one question. Numbers on the arrows are typical orders of magnitude, not measurements of one system, except the two latencies, which come from the lecture's comparison table."
    >
      <StaticFrame w={280} h={H} maxWidth={440} label="RAG pipeline in two lanes. Offline, once and on every document change: Documents, Chunk with size c and overlap o, Embed or count terms, Index. Online, per question: Query, Retrieve with BM25, dense or hybrid at 62 ms per query, Rerank with a cross-encoder at 10.7 ms per passage, Generate with an LLM and citations, Answer. A dashed arrow labelled reads goes from the Index to Retrieve. The number of items narrows from all N chunks to about 100 candidates to about 5 chunks.">
        <DText x={4} y={12} lines={['Offline, once and on every document change']} anchor="start" bold halo={false} size={12} />
        {off.map((t, i) => (
          <g key={t}>
            <DBox x={BX} y={offY[i]} w={BW} h={40} lines={wrap(t, 26)} role="c1" />
            {i < 3 ? <DArrow pts={[[BX + BW / 2, offY[i] + 40], [BX + BW / 2, offY[i + 1]]]} role="ink" width={1.8} /> : null}
          </g>
        ))}
        <DText x={4} y={onTop - 18} lines={['Online, per question']} anchor="start" bold halo={false} size={12} />
        <polygon points={`6,${onTop - 6} 274,${onTop - 6} 214,${on[4].y + on[4].h + 4} 66,${on[4].y + on[4].h + 4}`} style={{ fill: 'var(--color-ink-muted)', fillOpacity: 0.09 }} />
        {on.map((b, i) => (
          <g key={i}>
            <DBox x={BX} y={b.y} w={BW} h={b.h} lines={b.lines} role={b.role} titleLines={1} />
            {i < 4 ? (
              <g>
                <DArrow pts={[[BX + BW / 2, b.y + b.h], [BX + BW / 2, on[i + 1].y]]} role="ink" width={1.8} />
                {i < 3 ? <DText x={BX + BW / 2 - 8} y={b.y + b.h + 20} lines={labels[i]} anchor="end" lh={14} /> : null}
              </g>
            ) : null}
          </g>
        ))}
        <DArrow pts={[[BX + BW, offY[3] + 20], [252, offY[3] + 20], [252, on[1].y + 20], [BX + BW, on[1].y + 20]]} role="ink" width={1.6} dashed />
        <text transform={`translate(240 ${(offY[3] + on[1].y) / 2 + 20}) rotate(-90)`} textAnchor="middle" fontSize={12.5} style={{ fill: 'var(--color-ink)' }} paintOrder="stroke" stroke="var(--color-paper)" strokeWidth={3}>
          reads
        </text>
      </StaticFrame>
      <Key
        items={[
          { series: 'lib-c1', text: 'Offline lane' },
          { series: 'lib-c2', text: 'Retrieve' },
          { series: 'lib-c3', text: 'Rerank' },
          { series: 'lib-c4', text: 'Generate' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f3-2 ───────────────────────── */

function F32() {
  const top = 58
  const R = 22
  const rowY = (i: number) => top + (i - 1) * R
  const tracks = [
    { head: ['Fixed', 'c = 10'], spans: fixedChunks(16, 10, 0), count: chunkCount(16, 10, 0) },
    { head: ['Overlap', 'o = 2'], spans: fixedChunks(16, 10, 2), count: chunkCount(16, 10, 2) },
    { head: ['Sentence', 'split'], spans: [[1, 8], [9, 16]] as [number, number][], count: 2 },
  ]
  const X0 = (t: number) => 96 + t * 62
  return (
    <Fig
      id="f3-2"
      number="3.2"
      title="One 16-token text cut three ways: plain fixed size, fixed size with overlap, and by sentence."
      evidence={['SYNTHESIS']}
      note="Each bar is one chunk; the dashed line is the end of the first sentence. Track 1 cuts inside the second sentence, track 2 repeats tokens 9 and 10 in both chunks, track 3 follows the sentences."
    >
      <StaticFrame w={280} h={top + 16 * R + 56} maxWidth={420} label="Sixteen tokens listed downward: Refunds are available within 30 days of purchase, After 30 days only store credit is offered. Three tracks. Fixed size 10 with no overlap gives chunks 1 to 10 and 11 to 16, cutting inside the second sentence. Fixed size 10 with overlap 2 gives chunks 1 to 10 and 9 to 16, repeating tokens 9 and 10. Splitting by sentence gives chunks 1 to 8 and 9 to 16. Each track has 2 chunks.">
        <HatchDef id="uc64-f32-hatch" series="lib-c3" />
        {TEXT.map((w, i) => (
          <DText key={i} x={4} y={rowY(i + 1) + R / 2 - 1} lines={[`${i + 1} ${w}`]} anchor="start" halo={false} />
        ))}
        {tracks.map((t, ti) => (
          <g key={ti}>
            <DText x={X0(ti) + 28} y={26} lines={t.head} lh={14} halo={false} />
            {t.spans.map(([s, e], ci) => (
              <g key={ci}>
                <rect x={X0(ti) + ci * 29} y={rowY(s)} width={27} height={(e - s + 1) * R - 2} rx={3} style={{ fill: roleColour(ci === 0 ? 'c1' : 'c2'), fillOpacity: 0.5, stroke: roleColour(ci === 0 ? 'c1' : 'c2') }} strokeWidth={1.5} />
                <DText x={X0(ti) + ci * 29 + 13.5} y={rowY(s) + ((e - s + 1) * R) / 2 - 1} lines={[String(ci + 1)]} halo={false} />
              </g>
            ))}
            {ti === 1 ? <rect x={X0(ti)} y={rowY(9)} width={56} height={2 * R - 2} fill="url(#uc64-f32-hatch)" style={{ stroke: roleColour('c3') }} strokeWidth={1.5} fillOpacity={0.9} /> : null}
            <DText x={X0(ti) + 28} y={rowY(16) + R + 20} lines={[String(t.count), 'chunks']} lh={14} halo={false} />
          </g>
        ))}
        <line x1={2} x2={278} y1={rowY(9) - 1} y2={rowY(9) - 1} style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.5} strokeDasharray="6 4" />
        <line x1={X0(0) - 4} x2={X0(0) + 60} y1={rowY(11) - 1} y2={rowY(11) - 1} style={{ stroke: roleColour('c4') }} strokeWidth={4} />
      </StaticFrame>
      <Reading
        items={[
          'Dashed line: the end of the first sentence, after token 8.',
          'Red tick on the first track: the plain cut falls between tokens 10 and 11, cutting inside the sentence.',
          'Hatched region on the second track: tokens 9 and 10 appear in both chunks. Chunk count: ceil((16 − 10) / 8) + 1 = 2.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f3-3 ───────────────────────── */

const PANEL = 220
const GAP = 44
const OFFS: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' }> = {
  D: { dx: -8, dy: -8, anchor: 'end' },
  L: { dx: 8, dy: 16, anchor: 'start' },
  F: { dx: 8, dy: -8, anchor: 'start' },
}

function F33() {
  const walk = useMemo(() => hnswWalk(), [])
  const layers = [2, 1, 0]
  const T = (pi: number) => 26 + pi * (PANEL + GAP)
  const px = (x: number) => 30 + x * 22
  const py = (pi: number, y: number) => T(pi) + (10 - y) * 22
  // Numbered steps: 1 enter at A (layer 2), 2 hop to I, 3 hop to H (layer 1), 4 settle at H (layer 0). Dropping a layer at I is not a numbered step.
  const numbered = walk.path.filter((p, i, a) => i === 0 || a[i - 1].layer === p.layer || i === a.length - 1 || a[i - 1].node !== p.node)
  const stepNo = (layer: number, node: string): number | null => {
    const i = numbered.findIndex((p) => p.layer === layer && p.node === node)
    return i < 0 ? null : i + 1
  }
  const onPath = (layer: number, node: string) => walk.path.some((p) => p.layer === layer && p.node === node)
  const H = T(2) + PANEL + 16
  const drops: { from: number; node: string }[] = [
    { from: 0, node: 'I' },
    { from: 1, node: 'H' },
  ]
  return (
    <Fig
      id="f3-3"
      number="3.3"
      title="HNSW search: a greedy walk that starts on a sparse top layer and ends in the dense bottom layer."
      evidence={['SYNTHESIS']}
      note="Each panel is one layer; all 12 vectors live in the bottom panel and thinner samples above. The thick path is the greedy walk of the search; grey nodes are never compared with the query."
    >
      <StaticFrame w={280} h={H} maxWidth={400} label="Three stacked layers of a small navigable graph with a query point Q at (7.6, 5). Layer 2 has nodes A and I: the search enters at A, distance 7.25, and hops to I, distance 2.04. Layer 1 has A, D, E, H, I: from I it hops to H, distance 1.17. Layer 0 has twelve nodes: at H the neighbours D, F, J, I, L are all farther from Q than H, so the search ends with nearest neighbour H at distance 1.17.">
        {layers.map((layer, pi) => {
          const nodes = LAYER_NODES[layer]
          const examined = walk.examined[layer]
          const title = layer === 0 ? 'Layer 0 (12 nodes)' : layer === 1 ? 'Layer 1 (5 nodes)' : 'Layer 2 (2 nodes)'
          return (
            <g key={layer}>
              <DText x={30} y={T(pi) - 11} lines={[title]} anchor="start" bold halo={false} />
              <rect x={30} y={T(pi)} width={PANEL} height={PANEL} rx={4} style={{ fill: 'var(--color-ink-muted)', fillOpacity: 0.05, stroke: 'var(--color-line-strong)' }} />
              {LAYER_EDGES[layer].map(([a, b]) => {
                const pa = walk.path.findIndex((p) => p.layer === layer && p.node === a)
                const pb = walk.path.findIndex((p) => p.layer === layer && p.node === b)
                const thick = pa >= 0 && pb >= 0 && Math.abs(pa - pb) === 1
                return <line key={a + b} x1={px(NODES[a][0])} y1={py(pi, NODES[a][1])} x2={px(NODES[b][0])} y2={py(pi, NODES[b][1])} style={{ stroke: thick ? roleColour('c2') : 'var(--color-ink-muted)' }} strokeWidth={thick ? 4 : 1} strokeOpacity={thick ? 1 : 0.6} />
              })}
              {nodes.map((n) => {
                const path = onPath(layer, n)
                const ex = examined.has(n)
                const o = OFFS[n] ?? { dx: 8, dy: -8, anchor: 'start' as const }
                const sn = path ? stepNo(layer, n) : null
                return (
                  <g key={n}>
                    <circle cx={px(NODES[n][0])} cy={py(pi, NODES[n][1])} r={path ? 7 : 5.5} style={{ fill: path ? roleColour('c2') : ex ? 'var(--color-paper)' : 'var(--color-ink-muted)', fillOpacity: path || !ex ? 1 : 1, stroke: path ? roleColour('c2') : ex ? roleColour('c1') : 'var(--color-ink-muted)' }} strokeWidth={2} />
                    <DText x={px(NODES[n][0]) + o.dx} y={py(pi, NODES[n][1]) + o.dy} lines={[ex ? `${n} ${distToQuery(n).toPrecision(3)}` : n]} anchor={o.anchor} role={ex ? 'ink' : 'muted'} size={12} />
                    {sn !== null && !(layer === 1 && n === 'I') ? (
                      <g>
                        <circle cx={px(NODES[n][0]) - 14} cy={py(pi, NODES[n][1]) + 13} r={8} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} strokeWidth={1.5} />
                        <text x={px(NODES[n][0]) - 14} y={py(pi, NODES[n][1]) + 17.5} textAnchor="middle" fontSize={12} fontWeight={700} style={{ fill: 'var(--color-ink)' }}>
                          {sn}
                        </text>
                      </g>
                    ) : null}
                  </g>
                )
              })}
              {/* query star */}
              <polygon
                points={Array.from({ length: 10 }, (_, i) => {
                  const r = i % 2 === 0 ? 8 : 3.5
                  const a = (Math.PI / 5) * i - Math.PI / 2
                  return `${px(QUERY_POINT[0]) + r * Math.cos(a)},${py(pi, QUERY_POINT[1]) + r * Math.sin(a)}`
                }).join(' ')}
                style={{ fill: roleColour('c4'), stroke: 'var(--color-paper)' }}
                strokeWidth={1}
              />
              <DText x={px(QUERY_POINT[0]) + 11} y={py(pi, QUERY_POINT[1]) + 14} lines={['Q']} anchor="start" role="c4" />
            </g>
          )
        })}
        {drops.map((d) => (
          <g key={d.node}>
            <DArrow pts={[[px(NODES[d.node][0]), py(d.from, NODES[d.node][1]) + 9], [px(NODES[d.node][0]), py(d.from + 1, NODES[d.node][1]) - 9]]} role="ink" width={1.8} dashed />
            <DText x={px(NODES[d.node][0]) - 8} y={T(d.from) + PANEL + GAP / 2 + 4} lines={['drop a layer']} anchor="end" />
          </g>
        ))}
      </StaticFrame>
      <Key
        items={[
          { series: 'lib-c2', text: 'Path node (filled), thick path = greedy walk' },
          { series: 'lib-c1', text: 'Examined: distance to Q computed' },
          { series: 'lib-ink', text: 'Grey: never compared with the query' },
          { series: 'lib-c4', text: 'Q (star), the query point' },
        ]}
      />
      <Reading
        items={[
          '1: enter at A on layer 2 (distance 7.25). 2: hop to I (2.04); no closer neighbour on layer 2, drop to layer 1 at I.',
          '3: hop to H (1.17); no closer neighbour on layer 1, drop to layer 0 at H.',
          '4: the neighbours of H on layer 0 (D 4.12, F 4.31, J 3.31, I 2.04, L 3.00) are all farther, so the search ends: nearest neighbour H.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i3-1 ───────────────────────── */

function I31() {
  const [k1, setK1] = useState(1.5)
  const [b, setB] = useState(0.75)
  const [q, setQ] = useState<Query>('larchfield audit')
  const [L, setL] = useState(4)
  const reset = () => {
    setK1(1.5)
    setB(0.75)
    setQ('larchfield audit')
    setL(4)
  }
  const ranked = useMemo(() => rankDocs(q, k1, b), [q, k1, b])
  const K = lengthNorm(b, L)
  const terms = [...new Set(q.split(' '))]
  const scale = Math.max(2.5, ...ranked.map((r) => r.score))
  const curve = useMemo(() => [...Array(11).keys()].map((fq) => [fq, tfFactor(fq, k1, K)] as [number, number]), [k1, K])
  const scoreOf = (d: number) => ranked.find((r) => r.doc === d)?.score ?? 0
  const returned = ranked.filter((r) => r.score > 1e-12)
  const key = (s: number) => Math.round(s * 1e9)
  return (
    <Fig
      id="i3-1"
      number="3.4"
      kind="Interactive"
      title="Change k1, b and the query, and watch BM25 re-rank five tiny documents."
      note="Bars show the BM25 score of each document for the chosen query; the curve shows how much the n-th occurrence of a term adds. Corpus and IDF stay fixed; only k1, b, L and the query change."
    >
      <ControlGrid>
        <SliderField label="k1 (how fast repeated terms stop counting)" value={k1} min={0} max={3} step={0.1} format={(v) => v.toFixed(1)} onChange={setK1} />
        <SliderField label="b (length penalty)" value={b} min={0} max={1} step={0.05} format={(v) => v.toFixed(2)} onChange={setB} />
        <SliderField label="Length L for the curve" value={L} min={1} max={20} step={1} unit="tokens" format={(v) => `${v} tokens`} onChange={setL} />
        <SelectField label="Query" value={q} onChange={(v) => setQ(v as Query)} options={QUERIES.map((x) => ({ value: x, label: x }))} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="@container mt-5">
        <div className="grid grid-cols-1 gap-8 @min-[44rem]:grid-cols-2">
          <div className="min-w-0">
            <p className="label-mono mb-2 text-ink-muted">Score of each document</p>
            <ol className="space-y-3" aria-live="polite">
              {ranked.map((r, i) => {
                const zero = r.score <= 1e-12
                const tie = !zero && ranked.some((o, j) => j !== i && key(o.score) === key(r.score))
                return (
                  <li key={r.doc} className={zero ? 'opacity-50' : ''}>
                    <div className="flex items-baseline justify-between gap-2 text-sm">
                      <span className="font-mono text-ink">
                        d{r.doc} {zero ? <span className="text-ink-muted">not returned</span> : tie ? <span className="text-ink-muted">(tie)</span> : null}
                      </span>
                      <span className="font-mono text-ink">{f(r.score, 4)}</span>
                    </div>
                    <div className="mt-1 h-3 rounded-sm bg-line">
                      <div className="h-3 rounded-sm" style={{ width: `${Math.min(100, (r.score / scale) * 100)}%`, background: 'var(--lib-c1)' }} />
                    </div>
                    <p className="mt-1 text-xs text-ink-muted">
                      “{DOCS[r.doc]}” ({DOC_LEN[r.doc]} tokens)
                    </p>
                  </li>
                )
              })}
            </ol>
            {returned.length === 0 ? <p className="mt-2 text-sm text-ink">No document shares a term with the query.</p> : null}
          </div>
          <div className="min-w-0">
            <p className="label-mono mb-2 text-ink-muted">Term-frequency factor g(f) at length L = {L}</p>
            <ChartPlot
              x={[0, 10]}
              y={[0, 4]}
              xTicks={[0, 2, 4, 6, 8, 10]}
              yTicks={[0, 1, 2, 3, 4]}
              xLabel="Term frequency f"
              yLabel="g(f)"
              label={`The factor g(f) for k1 = ${k1.toFixed(1)}, b = ${b.toFixed(2)}, length ${L}, with K = ${f(K, 4)}. The curve rises towards the ceiling k1 + 1 = ${f(k1 + 1, 1)}. At f = 1 it equals ${f(tfFactor(1, k1, K), 4)} and at f = 10 it equals ${f(tfFactor(10, k1, K), 4)}.`}
              height={(w) => Math.round(Math.min(300, Math.max(220, w * 0.7)))}
            >
              {(c: ChartCtx) => (
                <g>
                  <ClipBox c={c}>
                    <HRule c={c} y={k1 + 1} series="lib-c4" />
                  </ClipBox>
                  <Lbl c={c} at={[10, k1 + 1]} dx={-4} dy={k1 + 1 > 3.5 ? 16 : -6} anchor="end" series="lib-c4" bold>
                    {`ceiling k1 + 1 = ${(k1 + 1).toFixed(1)}`}
                  </Lbl>
                  <Trace pts={curve} c={c} series="lib-c1" width={2.5} />
                  {curve.map(([x, y]) => (
                    <circle key={x} cx={c.sx(x)} cy={c.sy(y)} r={3.5} style={{ fill: 'var(--lib-c1)' }} />
                  ))}
                </g>
              )}
            </ChartPlot>
          </div>
        </div>
      </div>
      <StatGrid cols={4}>
        <Stat label="IDF" value={terms.map((t) => f(idf(t), 4)).join(' · ')} sub={terms.join(' · ')} />
        <Stat label={`K at L = ${L}`} value={f(K, 4)} sub={`1 − b + b L / avgdl, avgdl = ${AVGDL}`} />
        <Stat label="Ceiling k1 + 1" value={f(k1 + 1, 1)} />
        <Stat label="g(1) · g(10)" value={`${f(tfFactor(1, k1, K), 4)} · ${f(tfFactor(10, k1, K), 4)}`} />
      </StatGrid>
      <p className="mt-3 text-sm text-ink-muted">
        {k1 === 0 ? 'k1 = 0: repetition is ignored, g = 1 for every f ≥ 1. ' : ''}
        {b === 0 ? 'b = 0: document length is ignored. ' : ''}
        Scores: {[0, 1, 2, 3, 4].map((d) => `d${d} ${f(scoreOf(d), 4)}`).join(', ')}.
      </p>
    </Fig>
  )
}

/* ───────────────────────── i3-2 ───────────────────────── */

function I32() {
  const [k, setK] = useState(60)
  const [rev, setRev] = useState(false)
  const dense = rev ? LIST_DENSE_REVERSED : LIST_DENSE
  const fused = useMemo(() => rrf([LIST_BM25, dense], k), [k, dense])
  const reset = () => {
    setK(60)
    setRev(false)
  }
  const maxScore = 2 / (k + 1)
  const TH = 28
  const TS = 34
  const lx1 = 30
  const lx2 = 150
  const ty = (i: number) => 28 + i * TS
  const tileOf = (list: string[], d: string) => list.indexOf(d)
  return (
    <Fig
      id="i3-2"
      number="3.5"
      kind="Interactive"
      title="Fuse a BM25 list and a dense list with reciprocal rank fusion and vary the constant k."
      note="Each bar is the sum of one contribution per list. The input lists never change except when you reverse the dense list; only k and the order of list 2 do."
    >
      <ControlGrid max={2}>
        <SliderField label="Constant k" value={k} min={0} max={200} step={1} format={(v) => String(v)} onChange={setK} />
        <div className="flex flex-wrap items-end gap-3">
          <ActionButton onClick={() => setRev((r) => !r)} pressed={rev}>
            Reverse dense list
          </ActionButton>
          <ResetButton onClick={reset} />
        </div>
      </ControlGrid>
      <div className="mt-5">
        <PanelGrid>
          <Panel title="Input lists">
            <StaticFrame w={280} h={ty(5) + 6} maxWidth={340} label={`Two ranked lists. List 1, BM25: ${LIST_BM25.join(', ')}. List 2, dense: ${dense.join(', ')}. Lines join the same document in both lists.`}>
              <DText x={lx1 + 25} y={10} lines={['BM25']} role="c1" bold halo={false} />
              <DText x={lx2 + 25} y={10} lines={['Dense']} role="c2" bold halo={false} />
              {RRF_DOCS_LIST.map((d) => {
                const a = tileOf(LIST_BM25, d)
                const c = tileOf(dense, d)
                if (a < 0 || c < 0) return null
                const x1 = lx1 + 50
                const x2 = lx2
                const y1 = ty(a) + TH / 2
                const y2 = ty(c) + TH / 2
                const mx = (x1 + x2) / 2
                const my = (y1 + y2) / 2
                return (
                  <g key={d}>
                    <line x1={x1} y1={y1} x2={mx} y2={my} style={{ stroke: roleColour('c1') }} strokeWidth={1.8} />
                    <line x1={mx} y1={my} x2={x2} y2={y2} style={{ stroke: roleColour('c2') }} strokeWidth={1.8} />
                  </g>
                )
              })}
              {LIST_BM25.map((d, i) => (
                <g key={`a${d}`}>
                  <DBox x={lx1} y={ty(i)} w={50} h={TH} lines={[`${i + 1}  ${d}`]} role="c1" />
                </g>
              ))}
              {dense.map((d, i) => (
                <DBox key={`b${d}`} x={lx2} y={ty(i)} w={50} h={TH} lines={[`${i + 1}  ${d}`]} role="c2" />
              ))}
            </StaticFrame>
          </Panel>
          <Panel title="Fused scores">
            <StaticFrame w={280} h={fused.length * 34 + 8} maxWidth={340} label={`Fused ranking: ${fused.map((r) => `${r.doc} ${r.score.toFixed(6)}${r.tie ? ' tie' : ''}`).join(', ')}.`}>
              {fused.map((r, i) => {
                const y = 4 + i * 34
                const w1 = (r.parts[0] / maxScore) * 120
                const w2 = (r.parts[1] / maxScore) * 120
                return (
                  <g key={r.doc}>
                    <DText x={2} y={y + 12} lines={[`${r.rank} ${r.doc}`]} anchor="start" bold halo={false} />
                    <rect x={36} y={y} width={w1 + w2} height={24} fill="none" style={{ stroke: roleColour('c3') }} strokeWidth={2} />
                    <rect x={36} y={y} width={w1} height={24} style={{ fill: roleColour('c1'), fillOpacity: 0.75 }} />
                    <rect x={36 + w1} y={y} width={w2} height={24} style={{ fill: roleColour('c2'), fillOpacity: 0.75 }} />
                    <DText x={36 + w1 + w2 + 6} y={y + 12} lines={[r.tie ? `${r.score.toFixed(6)} tie` : r.score.toFixed(6)]} anchor="start" halo={false} />
                  </g>
                )
              })}
            </StaticFrame>
          </Panel>
        </PanelGrid>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Contribution of the BM25 list' },
          { series: 'lib-c2', text: 'Contribution of the dense list' },
          { series: 'lib-c3', text: 'Outline: fused score (sum)' },
        ]}
      />
      <p className="mt-3 text-sm text-ink" aria-live="polite">
        Fused order: {fused.map((r) => `${r.doc}${r.tie ? ' (tie)' : ''}`).join(', ')}.
      </p>
    </Fig>
  )
}

const RRF_DOCS_LIST = ['A', 'B', 'C', 'D', 'E', 'F']

/* ───────────────────────── f3-4 ───────────────────────── */

function HeatGrid({ y0, name, doc }: { y0: number; name: string; doc: number[][] }) {
  const grid = simGrid(COLBERT_Q, doc)
  const ms = maxSim(grid)
  const nC = doc.length
  const W = 50
  return (
    <g>
      <DText x={4} y={y0 - 12} lines={[`${name}: MaxSim = ${ms.toFixed(1)}`]} anchor="start" bold halo={false} />
      {grid.map((row, r) => {
        const m = Math.max(...row)
        return row.map((v, c) => (
          <g key={`${r}${c}`}>
            <rect x={38 + c * W} y={y0 + r * 30} width={W - 2} height={28} style={{ fill: roleColour('c3'), fillOpacity: 0.12 + 0.7 * v }} />
            {v === m ? <rect x={38 + c * W} y={y0 + r * 30} width={W - 2} height={28} fill="none" style={{ stroke: 'var(--color-ink)' }} strokeWidth={2.5} /> : null}
            <DText x={38 + c * W + (W - 2) / 2} y={y0 + r * 30 + 14} lines={[v.toFixed(1)]} halo={false} />
          </g>
        ))
      })}
      {COLBERT_Q.map((_, r) => (
        <DText key={r} x={4} y={y0 + r * 30 + 14} lines={[`q${r + 1}`]} anchor="start" halo={false} />
      ))}
      {[...Array(nC).keys()].map((c) => (
        <DText key={c} x={38 + c * W + (W - 2) / 2} y={y0 + 2 * 30 + 12} lines={[`d${c + 1}`]} halo={false} role="muted" />
      ))}
    </g>
  )
}

function Tower({ x, y, w, h, lines, role }: { x: number; y: number; w: number; h: number; lines: string[]; role: Role }) {
  return <DBox x={x} y={y} w={w} h={h} lines={lines} role={role} />
}

function F34() {
  const bars = LATENCIES
  const lg = Math.log10
  return (
    <Fig
      id="f3-4"
      number="3.6"
      title="Bi-encoder, cross-encoder and ColBERT side by side, with their latencies."
      evidence={['SYNTHESIS', 'FORMAL MODEL']}
      note="Left: where query and passage meet in each architecture. Right: reported query latency on a log scale; the cross-encoder figure is per 1,000 passages scored, so it is used to rerank a short list rather than to scan a corpus."
    >
      <PanelGrid cols={3}>
        <Panel title="Bi-encoder">
          <StaticFrame w={280} h={200} maxWidth={320} label="Bi-encoder: a query tower and a passage tower each end in one vector; the two vectors meet in one dot product.">
            <DText x={65} y={10} lines={['query']} role="c1" halo={false} />
            <DText x={215} y={10} lines={['passage']} role="c2" halo={false} />
            <Tower x={10} y={28} w={110} h={44} lines={['Query', 'tower']} role="c1" />
            <Tower x={160} y={28} w={110} h={44} lines={['Passage', 'tower']} role="c2" />
            <rect x={58} y={96} width={14} height={34} style={{ fill: roleColour('c1'), fillOpacity: 0.7 }} />
            <rect x={208} y={96} width={14} height={34} style={{ fill: roleColour('c2'), fillOpacity: 0.7 }} />
            <DArrow pts={[[65, 72], [65, 94]]} role="ink" width={1.6} head={7} />
            <DArrow pts={[[215, 72], [215, 94]]} role="ink" width={1.6} head={7} />
            <DArrow pts={[[72, 132], [112, 152]]} role="ink" width={1.6} head={7} />
            <DArrow pts={[[208, 132], [168, 152]]} role="ink" width={1.6} head={7} />
            <DBox x={85} y={154} w={110} h={32} lines={['dot product']} role="c3" />
          </StaticFrame>
        </Panel>
        <Panel title="Cross-encoder">
          <StaticFrame w={280} h={200} maxWidth={320} label="Cross-encoder: query and passage tokens enter one tower together and the tower outputs one score.">
            <DBox x={30} y={8} w={100} h={30} lines={['query tokens']} role="c1" size={12} />
            <DBox x={150} y={8} w={100} h={30} lines={['passage tokens']} role="c2" size={12} />
            <DArrow pts={[[80, 38], [120, 70]]} role="ink" width={1.6} head={7} />
            <DArrow pts={[[200, 38], [160, 70]]} role="ink" width={1.6} head={7} />
            <Tower x={40} y={72} w={200} h={50} lines={['One tower sees', 'query and passage']} role="muted" />
            <DArrow pts={[[140, 122], [140, 152]]} role="ink" width={1.6} head={7} />
            <DBox x={85} y={154} w={110} h={32} lines={['one score']} role="c3" />
          </StaticFrame>
        </Panel>
        <Panel title="ColBERT">
          <StaticFrame w={280} h={380} maxWidth={320} label="ColBERT: two towers each end in a grid of token vectors. Heat maps of dot products: for document A the row maxima are 0.9 and 0.8, so MaxSim is 1.7; for document B the row maxima are 0.7 and 0.7, so MaxSim is 1.4.">
            <Tower x={10} y={8} w={110} h={40} lines={['Query', 'tower']} role="c1" />
            <Tower x={160} y={8} w={110} h={40} lines={['Passage', 'tower']} role="c2" />
            {[0, 1].map((i) => (
              <rect key={i} x={40 + i * 24} y={64} width={18} height={18} style={{ fill: roleColour('c1'), fillOpacity: 0.7 }} />
            ))}
            {[0, 1, 2].map((i) => (
              <rect key={i} x={186 + i * 24} y={64} width={18} height={18} style={{ fill: roleColour('c2'), fillOpacity: 0.7 }} />
            ))}
            <DArrow pts={[[65, 48], [65, 62]]} role="ink" width={1.4} head={6} />
            <DArrow pts={[[215, 48], [215, 62]]} role="ink" width={1.4} head={6} />
            <DText x={140} y={106} lines={['Dot products of every query token', 'with every passage token']} lh={14} halo={false} />
            <HeatGrid y0={156} name="Passage A" doc={COLBERT_DOC_A} />
            <HeatGrid y0={282} name="Passage B" doc={COLBERT_DOC_B} />
          </StaticFrame>
        </Panel>
      </PanelGrid>
      <div className="mt-6">
        <p className="label-mono mb-2 text-ink-muted">Reported query latency (log scale)</p>
        <ChartPlot
          x={[1, 5]}
          y={[0, 4]}
          xTicks={[1, 2, 3, 4, 5]}
          yTicks={[]}
          xFormat={(v) => (v >= 3 ? `${10 ** (v - 3)}k` : String(10 ** v))}
          xLabel="Milliseconds (log scale)"
          label="Latency bars on a log axis from 10 ms to 100,000 ms. BM25 62 ms. DPR tens of ms, drawn as a band from 10 to 99 ms because no exact figure is given. ColBERT 458 ms. Cross-encoder 10,700 ms per 1,000 passages."
          height={() => 250}
        >
          {(c: ChartCtx) => (
            <g>
              <HatchDef id="uc64-f34-hatch" series="lib-c4" />
              {bars.map((r, i) => {
                const row = bars.length - 1 - i
                const y = c.sy(row + 0.55)
                const h = c.sy(row + 0.1) - y
                const lo = r.ms === null ? lg(r.lo ?? 10) : 1
                const hi = r.ms === null ? lg(r.hi ?? 99) : lg(r.ms)
                return (
                  <g key={r.name}>
                    <rect x={c.sx(lo)} y={y} width={c.sx(hi) - c.sx(lo)} height={h} fill={r.ms === null ? 'url(#uc64-f34-hatch)' : undefined} style={{ fill: r.ms === null ? undefined : 'var(--lib-c4)', stroke: 'var(--lib-c4)', fillOpacity: 0.85 }} strokeWidth={1.5} />
                    <text x={c.sx(1) + 4} y={y - 5} fontSize={12} fontWeight={600} style={{ fill: 'var(--color-ink)' }}>
                      {r.name}
                    </text>
                  </g>
                )
              })}
            </g>
          )}
        </ChartPlot>
        <Reading items={bars.map((r) => `${r.name}: ${r.note}`)} />
        <Note>Latencies from Khattab and Zaharia (2020) on MS MARCO; DPR from a different paper and hardware; rows are only roughly comparable.</Note>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Query side' },
          { series: 'lib-c2', text: 'Passage side' },
          { series: 'lib-c3', text: 'Scoring step' },
          { series: 'lib-c4', text: 'Latency (DPR band hatched)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f3-5 ───────────────────────── */

function F35() {
  const cx = 136
  const tag = (n: number, x: number, y: number, role: 'c1' | 'c2' | 'c3') => (
    <g key={n}>
      <circle cx={x} cy={y} r={9.5} style={{ fill: roleColour(role), stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
      <text x={x} y={y + 4.4} textAnchor="middle" fontSize={12} fontWeight={700} style={{ fill: 'var(--color-paper)' }}>
        {n}
      </text>
    </g>
  )
  return (
    <Fig
      id="f3-5"
      number="3.7"
      title="Agentic RAG: three decisions inside a loop with a hop budget, and where the failure modes enter."
      evidence={['SYNTHESIS']}
      note="The loop is Chapter 1's agent loop with a search tool. The three diamonds and boxes are the decisions of Self-RAG, CRAG and Search-R1; the tags show where each failure of the lecture's table appears."
    >
      <StaticFrame w={280} h={476} maxWidth={440} label="Agentic RAG loop. A Question enters decision 1, retrieve or answer directly. Answering directly goes to the Final answer. Otherwise step 2 writes the query and the search tool (BM25, hybrid or rerank) returns results to decision 3, good enough. Yes goes to the Final answer. No returns to step 2 with a new query, hop h plus 1. A dashed boundary around step 2, the search tool and decision 3 reads at most 3 searches, hop budget enforced by code. Nine numbered failure tags are listed below the figure.">
        <DBox x={76} y={6} w={120} h={30} lines={['Question']} role="muted" />
        <DArrow pts={[[cx, 36], [cx, 54]]} role="ink" width={1.8} head={8} />
        <Diamond cx={cx} cy={92} w={130} h={76} lines={['1. Retrieve', 'or answer', 'directly?']} />
        <DArrow pts={[[201, 92], [272, 92], [272, 440], [196, 440]]} role="ink" width={1.8} head={8} />
        <DText x={206} y={70} lines={['answer', 'directly']} anchor="start" lh={14} />
        <DArrow pts={[[cx, 130], [cx, 160]]} role="ink" width={1.8} head={8} />
        <Frame x={50} y={146} w={166} h={256} />
        <DBox x={76} y={162} w={120} h={38} lines={['2. Write', 'the query']} role="c2" />
        <DArrow pts={[[cx, 200], [cx, 226]]} role="ink" width={1.8} head={8} />
        <DBox x={76} y={226} w={120} h={56} lines={['Search tool', '(BM25 / hybrid', '/ rerank)']} role="c3" titleLines={1} />
        <DArrow pts={[[cx, 282], [cx, 316]]} role="ink" width={1.8} head={8} />
        <Diamond cx={cx} cy={354} w={130} h={76} lines={['3. Good', 'enough?']} />
        <DArrow pts={[[cx, 392], [cx, 420]]} role="ink" width={1.8} head={8} />
        <DText x={cx + 8} y={407} lines={['yes']} anchor="start" />
        <DBox x={76} y={420} w={120} h={40} lines={['Final answer']} role="c2" />
        <DArrow pts={[[71, 354], [60, 354], [60, 181], [76, 181]]} role="ink" width={1.8} head={8} />
        <DText x={2} y={266} lines={['no: new', 'query', '(hop', 'h + 1)']} anchor="start" lh={14} />
        <text transform="translate(232 274) rotate(90)" textAnchor="middle" fontSize={12.5} style={{ fill: 'var(--color-ink)' }}>
          at most 3 searches
        </text>
        <text transform="translate(247 274) rotate(90)" textAnchor="middle" fontSize={12.5} style={{ fill: 'var(--color-ink)' }}>
          (hop budget, enforced by code)
        </text>
        {/* retrieval tags 1-3 on the search tool */}
        {tag(1, 196, 236, 'c1')}
        {tag(2, 196, 254, 'c1')}
        {tag(3, 196, 272, 'c1')}
        {/* reader tags 4-6 on the search-to-diamond arrow */}
        {tag(4, 166, 299, 'c2')}
        {tag(5, 188, 299, 'c2')}
        {tag(6, 210, 299, 'c2')}
        {/* loop tags 7-9 */}
        {tag(7, 60, 300, 'c3')}
        {tag(8, 216, 150, 'c3')}
        {tag(9, 106, 299, 'c3')}
      </StaticFrame>
      <div className="@container mt-4">
        <div className="grid grid-cols-1 gap-3 text-sm @min-[36rem]:grid-cols-3">
          {[
            { g: 'Retrieval side', c: 'lib-c1', items: ['1 recall ceiling', '2 stale index', '3 permission leak'], where: 'on the search tool' },
            { g: 'Reader side', c: 'lib-c2', items: ['4 lost in the middle', '5 distraction', '6 evidence conflict'], where: 'on the arrow from the search tool to decision 3' },
            { g: 'Loop side', c: 'lib-c3', items: ['7 compounding error', '8 no stopping rule', '9 prompt injection'], where: '7 on the "no" arrow, 8 on the dashed boundary, 9 on the search results arrow' },
          ].map((g) => (
            <div key={g.g} className="min-w-0 rounded-sm border border-line p-3" style={{ borderLeft: `4px solid var(--${g.c})` }}>
              <p className="label-mono text-ink-muted">{g.g}</p>
              <ul className="mt-1 text-ink">
                {g.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className="mt-1 text-xs text-ink-muted">{g.where}</p>
            </div>
          ))}
        </div>
      </div>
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
    case 'i3-2':
      return <I32 />
    case 'f3-4':
      return <F34 />
    case 'f3-5':
      return <F35 />
    default:
      return null
  }
}

