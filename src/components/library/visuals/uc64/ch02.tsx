import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { ActionButton, ButtonRow } from '@/components/library/viz-kit'
import { ChartMarker, ClipBox, DArrow, DBox, DText, Fig, HRule, Key, Lbl, Note, Panel, PanelGrid, StaticFrame, Trace, VRule, f, roleColour } from './shared'
import { Frame, wrap } from './parts'
import {
  EXACT_SCORES,
  KV_BYTES_PER_TOKEN,
  MASK_ALLOWED,
  MASK_BEFORE,
  MASK_TOKENS,
  Q,
  TOKENS,
  applySampler,
  attentionOutputs,
  causalWeights,
  coverage,
  crossoverContext,
  drawSamples,
  fmtBytes,
  fmtP,
  fullBytes,
  hybridBytes,
  linearBytes,
  majority,
  maskAndRenormalise,
  oddAtMost,
  ridgeIntensity,
  roof,
} from './math-ch02'

/* ───────────────────────── i2-1 ───────────────────────── */

function I21() {
  const [T, setT] = useState(1)
  const [k, setK] = useState(10)
  const [p, setP] = useState(1)
  const [drawn, setDrawn] = useState(false)
  const res = useMemo(() => applySampler(T, k, p), [T, k, p])
  const freq = useMemo(() => (drawn ? drawSamples(res.final, 1000, 7) : null), [drawn, res])
  const upd = <V,>(set: (v: V) => void) => (v: V) => {
    set(v)
    setDrawn(false)
  }
  const reset = () => {
    setT(1)
    setK(10)
    setP(1)
    setDrawn(false)
  }
  const greedy = res.keptCount === 1
  const labelsAngle = (c: ChartCtx) =>
    TOKENS.map((t, i) => (
      <text key={t} transform={`translate(${c.sx(i) + 4} ${c.box.b + 12}) rotate(-40)`} textAnchor="end" fontSize={12} style={{ fill: 'var(--color-ink-muted)' }}>
        {t}
      </text>
    ))
  const sortedPos = (i: number) => res.order.indexOf(i)
  return (
    <Fig
      id="i2-1"
      number="2.1"
      kind="Interactive"
      title="Apply temperature, top-k and top-p to the lecture's next-token distribution and watch which tokens survive."
      note="Bars show the probability of each next token after the tempered, truncated and renormalised pipeline; the pale bars are the original distribution. Temperature changes all bars, top-k and top-p only remove the tail."
    >
      <ControlGrid>
        <SliderField label="Temperature T" value={T} min={0.1} max={3} step={0.05} format={(v) => v.toFixed(2)} onChange={upd(setT)} />
        <SliderField label="Top-k" value={k} min={1} max={10} step={1} format={(v) => String(v)} onChange={upd(setK)} />
        <SliderField label="Top-p" value={p} min={0.05} max={1} step={0.05} format={(v) => v.toFixed(2)} onChange={upd(setP)} />
      </ControlGrid>
      <ButtonRow label="Sampling">
        <ActionButton onClick={() => setDrawn(true)} disabled={greedy}>
          Draw 1000 samples
        </ActionButton>
        <ResetButton onClick={reset} />
      </ButtonRow>
      {greedy ? <p className="mt-2 text-sm text-ink-muted">Only one token can be drawn.</p> : null}
      <div className="mt-4">
        <ChartPlot
          x={[-0.6, 9.6]}
          y={[0, 1]}
          xTicks={[]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          yFormat={(v) => v.toFixed(2)}
          yLabel="Probability"
          padBottom={42}
          label={`Bars for the ten tokens after temperature ${T.toFixed(2)}, top-k ${k} and top-p ${p.toFixed(2)}. ${res.keptCount} tokens survive; the most likely has probability ${fmtP(res.top)}. Pale bars show the original probabilities.`}
          height={(w) => Math.round(Math.min(380, Math.max(300, w * 0.62)))}
        >
          {(c: ChartCtx) => (
            <g>
              {labelsAngle(c)}
              {TOKENS.map((t, i) => {
                const slot = c.sx(1) - c.sx(0)
                const w = slot * 0.74
                return (
                  <g key={t}>
                    <rect x={c.sx(i) - w / 2} y={c.sy(Q[i])} width={w} height={c.sy(0) - c.sy(Q[i])} style={{ fill: 'var(--lib-c2)', fillOpacity: 0.3 }} />
                    {res.kept[i] ? (
                      <rect x={c.sx(i) - w * 0.3} y={c.sy(res.final[i])} width={w * 0.6} height={Math.max(0, c.sy(0) - c.sy(res.final[i]))} style={{ fill: 'var(--lib-c1)' }} />
                    ) : (
                      <line x1={c.sx(i) - w * 0.3} x2={c.sx(i) + w * 0.3} y1={c.sy(0) - 1} y2={c.sy(0) - 1} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={2} />
                    )}
                    {freq && freq[i] > 0 ? <ChartMarker c={c} at={[i, freq[i]]} shape="diamond" series="lib-ink" size={4.5} title={`${t}: ${fmtP(freq[i], 3)} of 1000 samples`} /> : null}
                  </g>
                )
              })}
            </g>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c2', text: 'Base distribution (pale)' },
            { series: 'lib-c1', text: 'Final distribution of surviving tokens' },
            ...(freq ? [{ series: 'lib-ink' as const, text: 'Frequency in 1000 samples (seed 7)' }] : []),
          ]}
        />
      </div>
      <div className="mt-5">
        <p className="label-mono mb-2 text-ink-muted">Cumulative mass of the tempered distribution, tokens sorted by probability</p>
        <ChartPlot
          x={[0.5, 10.5]}
          y={[0, 1]}
          xTicks={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]}
          yTicks={[0, 0.5, 1]}
          yFormat={(v) => v.toFixed(1)}
          xLabel="Rank by tempered probability"
          label={`Cumulative probability of the tempered distribution over ranks 1 to 10, with a dashed line at top-p ${p.toFixed(2)}.`}
          height={() => 190}
        >
          {(c: ChartCtx) => (
            <g>
              <HRule c={c} y={p} series="lib-c4" />
              <Lbl c={c} at={[10.4, p]} dy={p > 0.85 ? 16 : -6} anchor="end" series="lib-c4" bold>
                {`top-p ${p.toFixed(2)}`}
              </Lbl>
              <Trace pts={res.cumulative.map((v, i) => [i + 1, v])} c={c} series="lib-c3" width={2.5} />
              {res.cumulative.map((v, i) => (
                <ChartMarker key={i} c={c} at={[i + 1, v]} series="lib-c3" size={4} title={`${TOKENS[res.order[i]]}: ${fmtP(v)}`} />
              ))}
            </g>
          )}
        </ChartPlot>
        <p className="mt-1 text-sm text-ink-muted">Sorted order: {res.order.map((i) => TOKENS[i]).join(', ')}.</p>
      </div>
      <StatGrid cols={4}>
        <Stat label="Tokens kept" value={String(res.keptCount)} />
        <Stat label="Most likely token" value={fmtP(res.top)} sub={greedy ? 'greedy' : undefined} />
        <Stat label="Entropy (nats)" value={fmtP(res.entropy)} />
        <Stat label="Mass kept before renormalising" value={fmtP(res.massKept)} />
      </StatGrid>
      <span className="sr-only">{TOKENS.map((t, i) => `${t} ${fmtP(res.final[i])} rank ${sortedPos(i) + 1}`).join('; ')}</span>
    </Fig>
  )
}

/* ───────────────────────── f2-1 ───────────────────────── */

const COLS = [36, 102, 168, 234]
const WORDS = ['The', 'class', 'was', 'about']

function Plus({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={9} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink)' }} strokeWidth={1.5} />
      <path d={`M${x - 5},${y} H${x + 5} M${x},${y - 5} V${y + 5}`} style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.5} />
    </g>
  )
}

function F21() {
  const ink = 'ink' as const
  const icon = [
    [0.3, 0.55, 0.2, 0.4, 0.25],
    [0.2, 0.35, 0.5, 0.25, 0.3],
    [0.45, 0.2, 0.3, 0.5, 0.25],
    [0.7, 0.14, 0.1, 0.08, 0.06],
  ]
  return (
    <Fig
      id="f2-1"
      number="2.3"
      title="A decoder-only transformer: from tokens to a next-token distribution at every position."
      evidence={['SYNTHESIS']}
      note="Each of the four positions has its own column; attention is the only place where columns exchange information, and the causal mask means information flows only from left to right. The block is repeated N times; only the first block receives embeddings and only the last feeds the head."
    >
      <StaticFrame w={280} h={646} maxWidth={440} label="Decoder-only transformer, data flowing from bottom to top. Four tokens The, class, was, about each get a token embedding plus a position embedding. A dashed frame labelled Transformer block, repeated N times contains Layer Norm, multi-head causal self-attention with a lower-triangular mask and a residual connection, Layer Norm, a feed-forward network per position and a second residual connection. Above the frame are a final Layer Norm, the LM head, Softmax, and one next-token bar chart per position. The last position gives to 0.3171, as 0.0491, the 0.036.">
        {/* outputs */}
        {COLS.map((cx, i) => (
          <g key={cx}>
            <rect x={cx - 24} y={8} width={48} height={40} rx={4} style={{ fill: 'var(--color-paper)', stroke: i === 3 ? roleColour('c4') : 'var(--color-line-strong)' }} strokeWidth={1.5} />
            {icon[i].map((h, j) => (
              <rect key={j} x={cx - 21 + j * 8.6} y={44 - h * 34} width={6} height={h * 34} style={{ fill: roleColour('c4') }} />
            ))}
          </g>
        ))}
        <DText x={140} y={63} lines={['P(next token) at every position']} halo={false} />
        <DText x={140} y={86} lines={['last position: to 0.3171, as 0.0491,', 'the 0.036, …']} role="c4" lh={14} halo={false} />
        {COLS.map((cx) => (
          <DArrow key={cx} pts={[[cx, 138], [cx, 114]]} role={ink} width={1.3} head={7} />
        ))}
        <DBox x={30} y={104} w={220} h={24} lines={['Softmax']} role="c4" />
        {COLS.map((cx) => (
          <DArrow key={cx} pts={[[cx, 168], [cx, 130]]} role={ink} width={1.3} head={7} />
        ))}
        <DBox x={30} y={138} w={220} h={28} lines={['LM head (linear to |V| logits)']} role="c4" />
        <DBox x={30} y={186} w={220} h={24} lines={['Layer Norm']} role="muted" />
        {COLS.map((cx) => (
          <DArrow key={cx} pts={[[cx, 224], [cx, 212]]} role={ink} width={1.3} head={7} />
        ))}
        <DArrow pts={[[140, 252], [140, 212]]} role={ink} width={1.8} head={8} />
        {/* block frame */}
        <Frame x={4} y={216} w={272} h={312} />
        <DText x={10} y={236} lines={['Transformer block,', 'repeated N times']} anchor="start" lh={14} halo={false} />
        {/* second residual stream: ⊕2 */}
        <Plus x={140} y={268} />
        <DArrow pts={[[140, 259], [140, 212]]} role={ink} width={1.8} head={8} />
        {COLS.map((cx) => (
          <g key={cx}>
            <DBox x={cx - 23} y={290} w={46} h={28} lines={['FFN']} role="c3" size={12.5} />
            <DArrow pts={[[cx, 290], [cx + (140 - cx) * 0.55, 277]]} role={ink} width={1.2} head={6} />
            <DArrow pts={[[cx, 338], [cx, 318]]} role={ink} width={1.2} head={6} />
          </g>
        ))}
        <DBox x={30} y={338} w={220} h={22} lines={['Layer Norm']} role="muted" />
        {/* residual 2 */}
        <DArrow pts={[[140, 372], [268, 372], [268, 268], [149, 268]]} role={ink} width={1.6} head={8} />
        <DArrow pts={[[140, 383], [140, 361]]} role={ink} width={1.8} head={7} />
        <Plus x={140} y={392} />
        <DArrow pts={[[140, 414], [140, 401]]} role={ink} width={1.8} head={7} />
        <DBox x={30} y={414} w={220} h={44} lines={['Multi-head causal', 'self-attention']} role="c2" />
        {/* lower-triangular mask icon */}
        {[0, 1, 2].flatMap((r) =>
          [0, 1, 2].map((q) =>
            q <= r ? <rect key={`${r}${q}`} x={206 + q * 11} y={422 + r * 11} width={9} height={9} style={{ fill: roleColour('c2') }} /> : <rect key={`${r}${q}`} x={206 + q * 11} y={422 + r * 11} width={9} height={9} fill="none" style={{ stroke: roleColour('c2') }} strokeWidth={0.8} />,
          ),
        )}
        <DBox x={30} y={478} w={220} h={22} lines={['Layer Norm']} role="muted" />
        <DArrow pts={[[140, 478], [140, 458]]} role={ink} width={1.3} head={6} />
        {/* residual 1 */}
        <DArrow pts={[[36, 514], [14, 514], [14, 392], [131, 392]]} role={ink} width={1.6} head={8} />
        {COLS.map((cx) => (
          <DArrow key={cx} pts={[[cx - 9, 543], [cx - 9, 500]]} role={ink} width={1.3} head={6} />
        ))}
        {/* embeddings */}
        {COLS.map((cx, i) => (
          <g key={cx}>
            <Plus x={cx - 9} y={552} />
            <DBox x={cx + 6} y={542} w={32} h={20} lines={['pos']} role="c1" size={12.5} />
            <DArrow pts={[[cx + 6, 552], [cx + 1, 552]]} role={ink} width={1.2} head={5} />
            <DBox x={cx - 30} y={580} w={56} h={22} lines={['Embed']} role="c1" size={12.5} />
            <DArrow pts={[[cx - 9, 580], [cx - 9, 561]]} role={ink} width={1.3} head={6} />
            <DArrow pts={[[cx - 4, 626], [cx - 4, 604]]} role={ink} width={1.3} head={6} />
            <DText x={cx - 4} y={638} lines={[WORDS[i]]} />
          </g>
        ))}
      </StaticFrame>
      <Key
        items={[
          { series: 'lib-c1', text: 'Token and position embeddings (pos = positional embedding)' },
          { series: 'lib-c2', text: 'Multi-head causal self-attention (triangle = causal mask)' },
          { series: 'lib-c3', text: 'Feed-forward network (FFN), one per position' },
          { series: 'lib-c4', text: 'LM head, softmax and next-token distributions' },
        ]}
      />
      <Note>Layer Norm boxes are grey; the two loops are the residual connections that add a block's input back to its output.</Note>
    </Fig>
  )
}

/* ───────────────────────── f2-2 ───────────────────────── */

function cellStyle(w: number | null) {
  if (w === null) return { background: 'repeating-linear-gradient(45deg, color-mix(in srgb, var(--color-ink-muted) 45%, transparent) 0 2px, transparent 2px 6px)' }
  return { background: `color-mix(in srgb, var(--lib-c1) ${Math.round(w * 100)}%, var(--color-paper))`, color: w > 0.5 ? 'var(--color-paper)' : 'var(--color-ink)' }
}

function F22() {
  const w = useMemo(() => causalWeights(EXACT_SCORES), [])
  const out = useMemo(() => attentionOutputs(w), [w])
  const scores = [
    ['0.7071', '', ''],
    ['0.0000', '0.7071', ''],
    ['0.7071', '2.1213', '2.8284'],
  ]
  const head = (t: string) => (
    <span className="text-center text-xs text-ink-muted" aria-hidden="true">
      {t}
    </span>
  )
  return (
    <Fig
      id="f2-2"
      number="2.2"
      title="Causal attention weights for the three-token worked example."
      note="Row i is the query of token i, column j the key of token j. Hatched cells are future positions removed by the mask; each row of weights sums to 1 and multiplies the value vectors to give the output on the right."
    >
      <div
        role="img"
        aria-label={`Attention weights. Row 1: 1.0000, masked, masked. Row 2: ${f(w[1][0], 4)}, ${f(w[1][1], 4)}, masked. Row 3: ${f(w[2][0], 4)}, ${f(w[2][1], 4)}, ${f(w[2][2], 4)}. Each row sums to 1.0000. Outputs: (2.0000, 0.0000), (${f(out[1][0], 4)}, ${f(out[1][1], 4)}), (${f(out[2][0], 4)}, ${f(out[2][1], 4)}). Scaled scores: row 1 0.7071; row 2 0.0000, 0.7071; row 3 0.7071, 2.1213, 2.8284.`}
        className="mx-auto w-full max-w-[34rem] font-mono text-sm"
      >
        <p className="label-mono mb-2 text-ink-muted">Attention weights (4 decimals)</p>
        <div className="grid grid-cols-[1.5rem_repeat(3,minmax(0,1fr))_minmax(0,1fr)] gap-1">
          <span />
          {head('k1')}
          {head('k2')}
          {head('k3')}
          {head('row sum')}
          {w.map((row, i) => (
            <div key={i} className="contents">
              <span className="self-center text-xs text-ink-muted" aria-hidden="true">
                q{i + 1}
              </span>
              {row.map((v, j) => (
                <span key={j} className="flex h-10 items-center justify-center rounded-sm border border-line text-[0.8rem]" style={cellStyle(v)}>
                  {v === null ? <span className="rounded-sm bg-paper px-1 text-[0.7rem] text-ink-muted">−∞</span> : f(v, 4)}
                </span>
              ))}
              <span className="flex items-center justify-center text-[0.8rem] text-ink">1.0000</span>
            </div>
          ))}
        </div>
        <p className="mt-1 text-xs text-ink-muted">−∞ hatched = future position, weight 0</p>
        <p className="label-mono mb-2 mt-5 text-ink-muted">Output vectors</p>
        <ul className="space-y-0.5 text-[0.85rem] text-ink">
          {out.map((o, i) => (
            <li key={i}>
              token {i + 1}: ({f(o[0], 4)}, {f(o[1], 4)})
            </li>
          ))}
        </ul>
        <p className="label-mono mb-2 mt-5 text-ink-muted">Scaled scores QKᵀ/√2</p>
        <div className="grid grid-cols-[1.5rem_repeat(3,minmax(0,1fr))] gap-1">
          {scores.map((row, i) => (
            <div key={i} className="contents">
              <span className="self-center text-xs text-ink-muted" aria-hidden="true">
                q{i + 1}
              </span>
              {row.map((v, j) => (
                <span key={j} className="flex h-8 items-center justify-center rounded-sm border border-line text-[0.8rem] text-ink" style={v === '' ? cellStyle(null) : undefined}>
                  {v}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs text-ink-muted" aria-hidden="true">
          <span>0</span>
          <span className="h-3 flex-1 rounded-sm border border-line" style={{ background: 'linear-gradient(to right, var(--color-paper), var(--lib-c1))' }} />
          <span>1</span>
        </div>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f2-3 ───────────────────────── */

const L10 = Math.log10
const LOGN = [...Array(61).keys()].map((i) => 1 + (i / 60) * 5)
const P_TICKS = (v: number) => (v >= 6 ? `${10 ** (v - 6)}M` : v >= 3 ? `${10 ** (v - 3)}k` : String(10 ** v))
const B_TICKS = (v: number) => (v >= 9 ? `${10 ** (v - 9)} GB` : v >= 6 ? `${10 ** (v - 6)} MB` : `${10 ** (v - 3)} kB`)

function F23() {
  const n0 = 100000
  const xo = L10(n0)
  const cross = crossoverContext()
  return (
    <Fig
      id="f2-3"
      number="2.4"
      title="Memory held per sequence: a growing KV cache against a fixed linear-attention state, and a hybrid in between."
      note="Both axes are logarithmic. The cache grows in proportion to the number of tokens kept, the state does not grow at all, and the hybrid keeps a smaller cache for its few full-attention layers plus a small constant state. The model dimensions are illustrative, not those of a particular product."
    >
      <ChartPlot
        x={[1, 6]}
        y={[5, 11]}
        xTicks={[1, 2, 3, 4, 5, 6]}
        yTicks={[5, 6, 7, 8, 9, 10, 11]}
        xFormat={P_TICKS}
        yFormat={B_TICKS}
        xLabel="Context length n (tokens)"
        yLabel="Bytes held"
        padRight={20}
        label={`Log-log plot of memory per sequence against context length. The full-attention KV cache is ${KV_BYTES_PER_TOKEN} bytes per token and reaches ${fmtBytes(fullBytes(n0))} at 100,000 tokens. The linear-attention state is constant at 8.39 MB. The hybrid reaches ${fmtBytes(hybridBytes(n0))}. The full cache and the state cross at n = ${cross}.`}
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.75)))}
      >
        {(c: ChartCtx) => (
          <g>
            <VRule c={c} x={xo} series="muted" dotted />
            <ClipBox c={c}>
              <Trace pts={LOGN.map((x) => [x, L10(fullBytes(10 ** x))])} c={c} series="lib-c1" width={2.5} />
              <Trace pts={LOGN.map((x) => [x, L10(linearBytes())])} c={c} series="lib-c2" width={2.5} />
              <Trace pts={LOGN.map((x) => [x, L10(hybridBytes(10 ** x))])} c={c} series="lib-c3" width={2.5} />
            </ClipBox>
            <ChartMarker c={c} at={[L10(cross), L10(linearBytes())]} shape="ring" series="lib-ink" size={6} />
            <Lbl c={c} at={[L10(cross), L10(linearBytes())]} dx={10} dy={20} bold>
              n = 64: both 8.39 MB
            </Lbl>
            {(
              [
                [fullBytes(n0), 'lib-c1'],
                [hybridBytes(n0), 'lib-c3'],
                [linearBytes(), 'lib-c2'],
              ] as const
            ).map(([b, s]) => (
              <g key={s}>
                <ChartMarker c={c} at={[xo, L10(b)]} series={s} size={5} />
                <Lbl c={c} at={[xo, L10(b)]} dx={-9} dy={-7} anchor="end" series={s} bold>
                  {fmtBytes(b)}
                </Lbl>
              </g>
            ))}
            <Lbl c={c} at={[xo, 5]} dx={-4} dy={-6} anchor="end">
              n = 100,000
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Full-attention KV cache: 32 layers, 8 KV heads, head dim 128, 16-bit (131,072 B per token)' },
          { series: 'lib-c2', text: 'Linear-attention state: 32 layers, 8 heads of 128 × 128, 16-bit (8,388,608 B, constant)' },
          { series: 'lib-c3', text: 'Hybrid: 8 full-attention + 24 linear layers (32,768 B per token + 6,291,456 B)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f2-4 ───────────────────────── */

function F24() {
  const ridge = ridgeIntensity()
  const xr = L10(ridge)
  const pts = [
    { I: 1, y: 3, name: 'Decode, batch 1', s: 'lib-c2' as const },
    { I: 32, y: 96, name: 'Decode, batch 32', s: 'lib-c3' as const },
    { I: 2000, y: 1000, name: 'Prefill, 2000 tokens', s: 'lib-c4' as const },
  ]
  const roofPts: [number, number][] = [
    [L10(0.5), L10(roof(0.5))],
    [xr, 3],
    [4, 3],
  ]
  return (
    <Fig
      id="f2-4"
      number="2.5"
      title="Roofline chart: decode sits on the memory slope, prefill on the compute roof."
      note="Intensity is arithmetic operations per byte moved from memory. Generating one token reads every weight once for one multiply-add, so intensity is about 1; processing B tokens per weight read multiplies intensity by B. The hardware numbers are hypothetical."
    >
      <ChartPlot
        x={[L10(0.5), 4]}
        y={[0, L10(2000)]}
        xTicks={[0, 1, 2, 3, 4]}
        yTicks={[0, 1, 2, 3]}
        xFormat={(v) => String(10 ** v).replace(/(\d)(\d{3})$/, '$1,$2')}
        yFormat={(v) => String(10 ** v).replace(/(\d)(\d{3})$/, '$1,$2')}
        xLabel="Arithmetic intensity (FLOP per byte)"
        yLabel="TFLOP/s attainable"
        label="Log-log roofline. Performance rises along the memory slope 3 times the intensity up to the ridge at intensity 333.3 and then stays at the compute roof of 1000 TFLOP/s. Decode at batch 1 sits at intensity 1 and 3 TFLOP/s, 0.3 percent of peak. Decode at batch 32 sits at intensity 32 and 96 TFLOP/s. Prefill of a 2000-token prompt sits at intensity 2000 on the roof at 1000 TFLOP/s."
        height={(w) => Math.round(Math.min(400, Math.max(290, w * 0.7)))}
      >
        {(c: ChartCtx) => (
          <g>
            <VRule c={c} x={xr} series="muted" />
            <Trace pts={roofPts} c={c} series="lib-c1" width={3} />
            <Lbl c={c} at={[xr, L10(2000)]} dx={-6} dy={14} anchor="end" bold>
              memory-bound
            </Lbl>
            <Lbl c={c} at={[xr, L10(2000)]} dx={6} dy={14} anchor="start" bold>
              compute-bound
            </Lbl>
            <Lbl c={c} at={[xr, 0]} dx={5} dy={-6} anchor="start">
              ridge 333
            </Lbl>
            {pts.map((p) => (
              <g key={p.name}>
                <ChartMarker c={c} at={[L10(p.I), L10(p.y)]} series={p.s} size={6} />
              </g>
            ))}
            <Lbl c={c} at={[0, L10(3)]} dx={9} dy={18} series="lib-c2" bold>
              Decode, batch 1
            </Lbl>
            <Lbl c={c} at={[L10(32), L10(96)]} dx={9} dy={18} series="lib-c3" bold>
              Decode, batch 32
            </Lbl>
            <Lbl c={c} at={[L10(2000), 3]} dx={-4} dy={22} anchor="end" series="lib-c4" bold>
              Prefill
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c2', text: 'Decode, batch 1: intensity 1, 3 TFLOP/s (0.3% of peak)' },
          { series: 'lib-c3', text: 'Decode, batch 32: intensity 32, 96 TFLOP/s' },
          { series: 'lib-c4', text: 'Prefill, 2000-token prompt: intensity 2000, 1000 TFLOP/s' },
        ]}
      />
      <Note>8-billion-parameter example: decode takes 5.33 ms per token (memory-bound); prefill needs about 16 microseconds of compute per token.</Note>
    </Fig>
  )
}

/* ───────────────────────── f2-5 ───────────────────────── */

const STAGES = [
  { title: '1. Pretraining', obj: 'next-token cross-entropy', data: 'large mixed corpus of web, code and mathematics', res: 'predictor of text', vol: 1, mix: [70, 20, 10] },
  { title: '2. Midtraining', obj: 'same loss', data: 'mixture shifted to target domains', res: 'predictor tuned to the domain', vol: 0.45, mix: [40, 30, 30] },
  { title: '3. Post-training', obj: 'instruction fine-tuning loss, preference model, and verifiable reward', data: 'instructions and responses, human comparisons, programs that check answers', res: 'assistant that follows instructions', vol: 0.2, mix: null },
  { title: '4. Agent training', obj: 'reward on whole trajectories', data: 'recorded action and observation sequences in environments', res: 'model that acts over many steps', vol: 0.12, mix: null },
]

function F25() {
  const BW = 224
  const layout = useMemo(() => {
    let y = 8
    return STAGES.map((s) => {
      const blocks = [
        { k: 'Objective', t: s.obj },
        { k: 'Data', t: s.data },
        { k: 'Result', t: s.res },
      ].map((b) => wrap(`${b.k}: ${b.t}`, 29))
      const lines = blocks.reduce((a, b) => a + b.length, 0)
      // Text boxes are ~19 px tall on a 15 px line pitch, so blocks need >= 5 px between them or label-layout nudges them.
      const h = 38 + lines * 15 + blocks.length * 6 + (s.mix ? 24 : 0) + 14
      const box = { y, h, blocks }
      y += h + 26
      return box
    })
  }, [])
  const H = layout[3].y + layout[3].h + 8
  const barColours = ['c1', 'c2', 'c3'] as const
  return (
    <Fig
      id="f2-5"
      number="2.6"
      title="The model pipeline from pretraining to agent training: what changes at each stage."
      evidence={['SYNTHESIS']}
      note="Left to right in the lecture, top to bottom here, is the order in which stages are run. The stacked bars show an invented mixture shift as in Worked example 2.10."
    >
      <StaticFrame w={280} h={H} maxWidth={440} label="Four stages from pretraining to agent training, each with an objective, data and result. Pretraining: next-token cross-entropy on a large mixed corpus, giving a predictor of text; mixture 70 percent web, 20 percent code, 10 percent mathematics. Midtraining: same loss, mixture shifted to target domains (40, 30, 30 percent). Post-training: instruction fine-tuning, a preference model and verifiable reward. Agent training: reward on whole trajectories. A bracket marks post-training and agent training as using reward signals.">
        {STAGES.map((s, i) => {
          const L = layout[i]
          let ty = L.y + 26
          return (
            <g key={s.title}>
              <rect x={8} y={L.y} width={BW} height={L.h} rx={6} style={{ fill: 'var(--color-paper)', stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} />
              <DText x={16} y={L.y + 15} lines={[s.title]} anchor="start" bold halo={false} />
              {L.blocks.map((lines, bi) => {
                const y0 = ty
                ty += lines.length * 15 + 6
                return <DText key={bi} x={16} y={y0 + (lines.length * 15) / 2 - 2} lines={lines} anchor="start" halo={false} />
              })}
              {s.mix ? (
                <g>
                  {(() => {
                    let x = 16
                    return s.mix.map((m, j) => {
                      const w = (m / 100) * (BW - 16)
                      const x0 = x
                      x += w
                      return (
                        <g key={j}>
                          <rect x={x0} y={ty + 4} width={w} height={18} style={{ fill: roleColour(barColours[j]), fillOpacity: 0.55, stroke: 'var(--color-paper)' }} />
                          <DText x={x0 + w / 2} y={ty + 13} lines={[`${m}%`]} halo={false} size={12} />
                        </g>
                      )
                    })
                  })()}
                </g>
              ) : null}
              <rect x={16} y={L.y + L.h - 12} width={s.vol * (BW - 16)} height={6} rx={3} style={{ fill: 'var(--color-ink-muted)', fillOpacity: 0.55 }} />
              {i < 3 ? <DArrow pts={[[120, L.y + L.h], [120, L.y + L.h + 26]]} role="ink" width={2} /> : null}
            </g>
          )
        })}
        <path d={`M240,${layout[2].y} h6 V${layout[3].y + layout[3].h} h-6`} fill="none" style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} />
        <text transform={`translate(266 ${(layout[2].y + layout[3].y + layout[3].h) / 2}) rotate(90)`} textAnchor="middle" fontSize={12.5} style={{ fill: 'var(--color-ink)' }}>
          uses reward signals
        </text>
      </StaticFrame>
      <Key
        items={[
          { series: 'lib-c1', text: 'Web' },
          { series: 'lib-c2', text: 'Code' },
          { series: 'lib-c3', text: 'Mathematics' },
          { series: 'lib-ink', text: 'Thin grey bar: relative data volume (qualitative)' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i2-2 ───────────────────────── */

function I22() {
  const [p, setP] = useState(0.6)
  const [k, setK] = useState(5)
  const [K, setKmax] = useState(15)
  const reset = () => {
    setP(0.6)
    setK(5)
    setKmax(15)
  }
  const xs = [...Array(K).keys()].map((i) => i + 1)
  const cov = xs.map((x) => [x, coverage(p, x)] as [number, number])
  const maj = xs.filter((x) => x % 2 === 1).map((x) => [x, majority(p, x)] as [number, number])
  const kOdd = oddAtMost(k)
  const c = coverage(p, k)
  const m = majority(p, kOdd)
  const below = p < 0.5 - 1e-9
  const half = Math.abs(p - 0.5) < 1e-9
  const mColour = below ? 'lib-c4' : 'lib-c2'
  return (
    <Fig
      id="i2-2"
      number="2.7"
      kind="Interactive"
      title="How accuracy grows with the number of samples: coverage with a verifier versus a majority vote."
      note="The upper curve is the chance that at least one of k independent samples is correct (needs a way to recognise the correct one); the lower curve is the chance that the most common answer is correct. Both curves assume independent samples."
    >
      <ControlGrid>
        <SliderField label="Per-sample accuracy p" value={p} min={0.01} max={0.99} step={0.01} format={(v) => v.toFixed(2)} onChange={setP} />
        <SliderField label="Selected k" value={k} min={1} max={25} step={1} unit="samples" format={(v) => `${v} samples`} onChange={setK} />
        <SliderField label="Maximum k on the axis" value={K} min={5} max={25} step={1} format={(v) => String(v)} onChange={setKmax} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[1, K]}
          y={[0, 1]}
          xTicks={(w) => [...Array(K).keys()].map((i) => i + 1).filter((v) => v === 1 || v % (w < 380 ? 5 : K > 15 ? 2 : 1) === 0 || v === K)}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          yFormat={(v) => v.toFixed(2)}
          xLabel="Number of samples k"
          yLabel="Probability"
          label={`Coverage and majority-vote accuracy for per-sample accuracy ${p.toFixed(2)} against the number of samples up to ${K}. At k = ${k}: coverage ${f(c, 5)}, majority vote ${f(m, 5)}.`}
        >
          {(cx: ChartCtx) => (
            <g>
              <HRule c={cx} y={p} series="muted" />
              <VRule c={cx} x={k} series="lib-ink" dashed={false} width={1} />
              <Trace pts={cov} c={cx} series="lib-c1" width={2.5} />
              <Trace pts={maj} c={cx} series={mColour} width={2.5} />
              {cov.map(([x, y]) => (
                <circle key={`c${x}`} cx={cx.sx(x)} cy={cx.sy(y)} r={3} style={{ fill: 'var(--lib-c1)' }} />
              ))}
              {maj.map(([x, y]) => (
                <circle key={`m${x}`} cx={cx.sx(x)} cy={cx.sy(y)} r={3} style={{ fill: `var(--${mColour})` }} />
              ))}
              <Lbl c={cx} at={[K, p]} dx={-4} dy={p > 0.9 ? 16 : -6} anchor="end">
                {`single sample ${p.toFixed(2)}`}
              </Lbl>
            </g>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c1', text: 'Coverage (with a perfect verifier)' },
            { series: mColour, text: below ? 'Majority vote (red: worse than one sample)' : 'Majority vote (odd k only)' },
            { series: 'lib-ink', text: 'Selected k (vertical line); dashed grey line: single-sample accuracy' },
          ]}
        />
      </div>
      <StatGrid cols={3}>
        <Stat label={`Coverage at k = ${k}`} value={f(c, 5)} />
        <Stat label={`Majority vote at k = ${kOdd}`} value={f(m, 5)} sub={k % 2 === 0 ? 'majority uses odd k' : undefined} />
        <Stat label="Cost multiplier" value={`${k}.0x`} sub="relative to one sample">
        </Stat>
      </StatGrid>
      <div className="mt-3" role="img" aria-label={`Cost: ${k} samples cost ${k} times one sample`}>
        <div className="flex items-center gap-2 text-xs text-ink-muted">
          <span className="w-16 shrink-0">1 sample</span>
          <span className="h-3 rounded-sm" style={{ width: `${100 / 25}%`, background: 'var(--lib-c3)' }} />
        </div>
        <div className="mt-1 flex items-center gap-2 text-xs text-ink-muted">
          <span className="w-16 shrink-0">{k} samples</span>
          <span className="h-3 rounded-sm" style={{ width: `${(k / 25) * 100}%`, background: 'var(--lib-c3)' }} />
        </div>
      </div>
      {below ? <p className="mt-3 text-sm font-semibold text-ink">Voting makes this worse than one sample</p> : null}
      {half ? <p className="mt-3 text-sm font-semibold text-ink">Voting gives no gain (stays at 0.50000)</p> : null}
      <p className="mt-2 text-sm text-ink-muted">Assumes independent samples and one dominant wrong answer.</p>
    </Fig>
  )
}

/* ───────────────────────── f2-6 ───────────────────────── */

function F26() {
  const { after, retained } = useMemo(() => maskAndRenormalise(MASK_BEFORE, MASK_ALLOWED), [])
  const S = (x: number, y: number, label: string, role: 'c1' | 'muted' = 'c1', double?: boolean) => (
    <g key={label}>
      <circle cx={x} cy={y} r={20} style={{ fill: roleColour(role), fillOpacity: 0.14, stroke: roleColour(role) }} strokeWidth={2} />
      {double ? <circle cx={x} cy={y} r={25} fill="none" style={{ stroke: roleColour(role) }} strokeWidth={2} /> : null}
      <DText x={x} y={y} lines={[label]} halo={false} size={label === 'END' ? 12 : 12.5} />
    </g>
  )
  const SC = 190
  const rows = (vals: number[], base: number, kind: 'before' | 'after') =>
    MASK_TOKENS.map((t, i) => {
      const y = base + i * 24
      const allowed = MASK_ALLOWED[i]
      const w = vals[i] * SC
      return (
        <g key={t}>
          <DText x={4} y={y + 8} lines={[t]} anchor="start" halo={false} />
          {w > 0 ? (
            <rect x={64} y={y} width={w} height={16} style={{ fill: allowed ? roleColour(kind === 'after' ? 'c2' : 'c1') : 'var(--color-ink-muted)', fillOpacity: allowed ? 0.8 : 0.35 }} />
          ) : null}
          {!allowed && kind === 'before' ? (
            <g style={{ stroke: 'var(--color-ink)' }} strokeWidth={1.5}>
              <line x1={64 + w - 12} y1={y + 2} x2={64 + w - 2} y2={y + 14} />
              <line x1={64 + w - 12} y1={y + 14} x2={64 + w - 2} y2={y + 2} />
            </g>
          ) : null}
          <DText x={64 + w + 6} y={y + 8} lines={[kind === 'before' ? vals[i].toFixed(2) : allowed ? vals[i].toFixed(4) : '0']} anchor="start" halo={false} />
          {!allowed && kind === 'after' ? <DText x={80} y={y + 8} lines={['logit set to −∞']} anchor="start" role="muted" halo={false} /> : null}
        </g>
      )
    })
  return (
    <Fig
      id="f2-6"
      number="2.8"
      title="A finite-state machine for the intent field, and what masking does to the first token."
      evidence={['SYNTHESIS', 'FORMAL MODEL']}
      note="At every step the machine says which tokens are legal; the others get probability zero and the rest are scaled up to sum to 1. The result is always a legal value, but not necessarily a correct one."
    >
      <PanelGrid>
        <Panel title="The automaton">
          <StaticFrame w={280} h={300} maxWidth={340} label="Finite-state machine with states S0 start, S1 after meeting, S2 after intro, S3 after follow, S4 after -up, and the accepting double-circle END. S0 goes to S1 on meeting, to S2 on intro and to S3 on follow. S3 goes to S4 on -up. S1, S2 and S4 go to END on end of value.">
            {S(34, 150, 'S0')}
            {S(124, 30, 'S1')}
            {S(124, 105, 'S2')}
            {S(124, 200, 'S3')}
            {S(124, 272, 'S4')}
            {S(236, 150, 'END', 'muted', true)}
            <DArrow pts={[[48, 135], [108, 40]]} role="ink" width={1.6} />
            <DArrow pts={[[54, 144], [104, 110]]} role="ink" width={1.6} />
            <DArrow pts={[[52, 163], [106, 192]]} role="ink" width={1.6} />
            <DArrow pts={[[124, 220], [124, 252]]} role="ink" width={1.6} />
            <DArrow pts={[[142, 38], [214, 134]]} role="ink" width={1.6} />
            <DArrow pts={[[144, 105], [211, 144]]} role="ink" width={1.6} />
            <DArrow pts={[[141, 266], [216, 170]]} role="ink" width={1.6} />
            <DText x={86} y={74} lines={['meeting']} anchor="end" />
            <DText x={74} y={104} lines={['intro']} anchor="end" />
            <DText x={86} y={193} lines={['follow']} anchor="end" />
            <DText x={136} y={236} lines={['-up']} anchor="start" />
            <DText x={236} y={196} lines={['end of value']} />
          </StaticFrame>
          <Note>S0 start; S1 after “meeting”; S2 after “intro”; S3 after “follow”; S4 after “-up”; END accepting.</Note>
        </Panel>
        <Panel title="First token at state S0">
          <StaticFrame w={280} h={300} maxWidth={340} label={`Two bar charts over the tokens meeting, intro, follow, Sure and The at state S0. Before masking: 0.30, 0.05, 0.10, 0.40, 0.15. After masking and renormalising by ${retained.toFixed(2)}: ${after.map((v) => v.toFixed(4)).join(', ')}. Sure and The are forbidden: logit set to minus infinity. Retained mass 0.45, removed mass 0.55.`}>
            <DText x={4} y={10} lines={['Before masking']} anchor="start" bold halo={false} />
            {rows(MASK_BEFORE, 22, 'before')}
            <path d="M206,24 h6 V86 h-6" fill="none" style={{ stroke: roleColour('c1') }} strokeWidth={1.5} />
            <DText x={218} y={55} lines={['0.45', 'retained']} anchor="start" role="c1" lh={14} halo={false} />
            <path d="M206,94 h6 V142 h-6" fill="none" style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.5} />
            <DText x={218} y={118} lines={['0.55', 'removed']} anchor="start" role="muted" lh={14} halo={false} />
            <DText x={4} y={166} lines={['After masking, ÷ 0.45']} anchor="start" bold halo={false} />
            {rows(after, 178, 'after')}
          </StaticFrame>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Allowed tokens' },
          { series: 'lib-ink', text: 'Forbidden tokens (grey, crossed)' },
          { series: 'lib-c2', text: 'Renormalised probabilities' },
        ]}
      />
    </Fig>
  )
}

export function Ch02Visual({ id }: { id: string }) {
  switch (id) {
    case 'i2-1':
      return <I21 />
    case 'f2-1':
      return <F21 />
    case 'f2-2':
      return <F22 />
    case 'f2-3':
      return <F23 />
    case 'f2-4':
      return <F24 />
    case 'f2-5':
      return <F25 />
    case 'i2-2':
      return <I22 />
    case 'f2-6':
      return <F26 />
    default:
      return null
  }
}
