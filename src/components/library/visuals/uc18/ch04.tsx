import { useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, seriesColour, type ChartColour, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { HBracket, SBar, VBracket } from '../uc11/draw'
import { KeyList } from '../uc13/shared'
import { ACCENT, Badge, ChartMarker, Fig, HRule, Key, Lbl, Panel, PanelGrid, Reading, VRule, narrow, num, ticks } from './shared'
import { HBar, StackBars } from './bars'
import { BASE, BAILOUT, CREDIT_DEFAULT, bailoutGame, bankTally, binomialPmf, credit, portfolio, type CreditParams } from './math-ch04'

export function Ch04Visual({ id }: { id: string }) {
  switch (id) {
    case 'f4-1':
      return <F41Fig />
    case 'f4-2':
      return <F42Fig />
    case 'i4-1':
      return <I41Fig />
    case 'i4-2':
      return <I42Fig />
    case 'f4-3':
      return <F43Fig />
    case 'f4-4':
      return <F44Fig />
    default:
      return null
  }
}

/* ───────────────────────── small HTML building blocks ───────────────────────── */

const tint = (col: string, pct = 16) => `color-mix(in oklab, ${col} ${pct}%, var(--color-paper))`

/** A rounded card with a coloured border (a date, a bank, a firm). `flag` swaps the border to the accent. */
function Card({ title, tone = 'lib-c1', flag, dashed, children }: { title?: ReactNode; tone?: 'lib-c1' | 'lib-c2' | 'lib-c3' | 'lib-c4' | 'ink'; flag?: boolean; dashed?: boolean; children?: ReactNode }) {
  const col = flag ? ACCENT : tone === 'ink' ? 'var(--color-ink-muted)' : `var(--${tone})`
  return (
    <div className="min-w-0 rounded-sm border-2 px-3 py-2 text-sm leading-snug text-ink" style={{ borderColor: col, borderStyle: dashed ? 'dashed' : 'solid', background: tint(col, 10) }}>
      {title ? <p className="font-semibold">{title}</p> : null}
      {children}
    </div>
  )
}

/** A horizontal bar of proportional parts with the value inside each part (labels go in a legend below). */
function Split({ parts, total }: { parts: { value: number; series: ChartColour }[]; total: number }) {
  return (
    <div className="flex h-9 w-full overflow-hidden rounded-sm border border-line-strong" role="img" aria-label={parts.map((p) => p.value).join(' + ') + ` = ${total}`}>
      {parts.map((p, i) => (
        <span key={i} className="flex items-center justify-center text-sm font-semibold text-ink" style={{ width: `${(p.value / total) * 100}%`, background: tint(seriesColour(p.series), 45), borderRight: i < parts.length - 1 ? '2px solid var(--color-paper)' : undefined }}>
          {p.value}
        </span>
      ))}
    </div>
  )
}

const Arrow = ({ down = true }: { down?: boolean }) => (
  <p aria-hidden="true" className="text-center text-lg leading-none text-ink-muted">
    {down ? '↓' : '→'}
  </p>
)

/* ───────────────────────── f4-1: the three dates ───────────────────────── */

function F41Fig() {
  return (
    <Fig
      id="f4-1"
      number="4.1"
      title="The three dates of the liquidity-shock model, with the cash that moves at each."
      evidence="SYNTHESIS"
      note="Dates run left to right (top to bottom on a narrow screen); numbers are amounts of cash. The overrun at date 1 happens with probability one half; if it is paid, revenue 30 arrives at date 2 in both states of the world. Of the 30, 18 must stay with the entrepreneur for incentives and 12 can be pledged to outsiders."
    >
      <div className="@container">
        <div role="group" aria-label="Timeline: at t = 0 the project costs I = 10, financed by 8 from the entrepreneur and 2 from small investors. At t = 1 with probability 1/2 there is an overrun and 20 more is needed; with probability 1/2 nothing more is needed. At t = 2 revenue R = 30 arrives in both states (only if the 20 is found in the overrun state; otherwise 0). Of the 30, 18 stays with the entrepreneur and 12 is pledgeable income. Expected outlay 10 + (1/2)(20) = 20, expected revenue 30, surplus 10." className="grid grid-cols-1 gap-2 @min-[40rem]:grid-cols-[1fr_auto_1fr_auto_1fr] @min-[40rem]:gap-x-2">
          <div className="min-w-0 space-y-2">
            <p className="label-mono text-ink">t = 0</p>
            <Card title="Project cost I = 10">
              <div className="mt-2">
                <Split parts={[{ value: 8, series: 'lib-c1' }, { value: 2, series: 'lib-c2' }]} total={10} />
              </div>
              <KeyList items={[{ series: 'lib-c1', text: '8 entrepreneur A' }, { series: 'lib-c2', text: '2 small investors' }]} />
            </Card>
          </div>
          <div className="self-center">
            <p aria-hidden="true" className="text-center text-lg text-ink-muted">
              <span className="@min-[40rem]:hidden">↓</span>
              <span className="hidden @min-[40rem]:inline">→</span>
            </p>
          </div>
          <div className="min-w-0 space-y-2">
            <p className="label-mono text-ink">t = 1</p>
            <Card title="Overrun, probability 1/2" tone="lib-c4">
              <p>
                <span className="font-semibold" style={{ color: ACCENT }}>
                  X = 20
                </span>{' '}
                needed
              </p>
            </Card>
            <Card title="No overrun, probability 1/2" tone="ink">
              <p>nothing more</p>
            </Card>
          </div>
          <div className="self-center">
            <p aria-hidden="true" className="text-center text-lg text-ink-muted">
              <span className="@min-[40rem]:hidden">↓</span>
              <span className="hidden @min-[40rem]:inline">→</span>
            </p>
          </div>
          <div className="min-w-0 space-y-2">
            <p className="label-mono text-ink">t = 2</p>
            <Card title="Revenue R = 30" dashed tone="lib-c4">
              <p className="text-ink-muted">only if the 20 is found; otherwise 0</p>
            </Card>
            <Card title="Revenue R = 30" tone="ink" />
            <div>
              <Split parts={[{ value: 18, series: 'lib-c1' }, { value: 12, series: 'lib-c2' }]} total={30} />
              <KeyList items={[{ series: 'lib-c1', text: '18 entrepreneur R_E' }, { series: 'lib-c2', text: '12 pledgeable income P' }]} />
            </div>
          </div>
        </div>
      </div>
      <p className="mt-3 rounded-sm border-t-2 border-ink-muted pt-2 text-sm leading-snug text-ink-muted">Expected outlay 10 + (1/2)(20) = 20; expected revenue 30; surplus 10. The overrun makes the project dearer, not less productive.</p>
    </Fig>
  )
}

/* ───────────────────────── f4-2: ask versus pledge ───────────────────────── */

function F42Fig() {
  const y: [number, number] = [0, 24]
  const yt = ticks(0, 24, 4)
  const overrun = (c: ChartCtx) => (
    <g>
      <HRule c={c} y={20} series="lib-c4" width={1.75} />
      <HaloText x={c.box.r - 4} y={c.sy(20) - 6} anchor="end" size={11} series="lib-c4" bold>
        overrun 20
      </HaloText>
    </g>
  )
  return (
    <Fig
      id="f4-2"
      number="4.2"
      title="Finance as you go: at date 1 the overrun needs 20 but at most 12 can be promised."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="The overrun of 20 must be paid at date 1; the most the entrepreneur can promise from date-2 revenue is 12. Reordering who is paid first (right panel) moves value among investors but leaves the maximum promise at 12."
    >
      <PanelGrid cols={2}>
        <Panel title="A. Ask versus pledge">
          <StackBars
            bars={[
              { x: 0, cat: 'needed: 20', segs: [{ value: 20, series: 'lib-c4' }] },
              { x: 1, cat: 'largest promise: 12', segs: [{ value: 12, series: 'lib-c2' }] },
            ]}
            domain={[-0.6, 1.6]}
            y={y}
            yTicks={yt}
            yLabel="cash at date 1 / promise at date 2"
            label="Panel A: two bars on an axis from 0 to 24. The cash needed at date 1 is 20; the largest promise is 12. A dashed line at 20 marks the overrun, and a bracket between the tops shows a gap of 8."
            overlay={(c) => (
              <g>
                {overrun(c)}
                <VBracket x={c.sx(1.5)} y1={c.sy(12)} y2={c.sy(20)} dir={-1} series="lib-c4" />
                <HaloText x={c.sx(1.5) - 9} y={(c.sy(12) + c.sy(20)) / 2 + 4} anchor="end" size={11} series="lib-c4" bold>
                  gap 8
                </HaloText>
              </g>
            )}
          />
        </Panel>
        <Panel title="B. Seniority does not help">
          <StackBars
            bars={[
              { x: 0, cat: 'old investors senior', segs: [{ value: 12, series: 'lib-c2', text: 'old: 12' }] },
              { x: 1, cat: 'new investors senior (old get 0)', segs: [{ value: 12, series: 'lib-c2', text: 'new: 12' }] },
            ]}
            domain={[-0.6, 1.6]}
            y={y}
            yTicks={yt}
            yLabel="cash at date 1 / promise at date 2"
            label="Panel B: two bars of equal height 12 on an axis from 0 to 24, one where old investors are senior (old: 12) and one where new investors are senior (new: 12, old investors get 0). A dashed line at 20 marks the overrun; the gap between 12 and 20 is shaded and reads still 8 short."
            overlay={(c) => (
              <g>
                <rect x={c.sx(-0.6)} y={c.sy(20)} width={c.sx(1.6) - c.sx(-0.6)} height={c.sy(12) - c.sy(20)} style={{ fill: 'var(--lib-c4)', fillOpacity: 0.15 }} />
                <rect x={c.sx(0.6)} y={c.sy(12)} width={c.sx(1.4) - c.sx(0.6)} height={c.sy(0) - c.sy(12)} className="fill-none" style={{ stroke: 'var(--lib-c3)' }} strokeWidth={3} />
                {overrun(c)}
                <HaloText x={c.sx(0.5)} y={(c.sy(12) + c.sy(20)) / 2 + 4} anchor="middle" size={11} series="lib-c4" bold>
                  still 8 short
                </HaloText>
              </g>
            )}
          />
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c4', text: 'Cash needed at date 1 (overrun 20); shaded: the shortfall' },
          { series: 'lib-c2', text: 'Largest promise 12; in panel B the new investors’ claim has a c3 outline' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i4-1: design a credit line ───────────────────────── */

/** Simple fraction text (a/b, b ≤ 12) when `v` is exactly one, else null. */
const asFraction = (v: number): string | null => {
  for (let b = 2; b <= 12; b++) {
    const a = Math.round(v * b)
    if (a > 0 && a < b && Math.abs(v - a / b) < 1e-9) {
      return `${a}/${b}`
    }
  }
  return null
}

function I41Fig() {
  const [p, setP] = useState<CreditParams>({ ...CREDIT_DEFAULT })
  const set = (k: keyof CreditParams) => (v: number) => setP((s) => ({ ...s, [k]: v }))
  const c = useMemo(() => credit(p), [p])
  const msgs: string[] = []
  if (c.status === 'no-pledgeable') msgs.push('No pledgeable income: nothing can be promised.')
  if (c.status === 'not-financeable' && c.P > 0) msgs.push(`Not financeable: pledgeable income is short by ${num(-c.slack)} even with a credit line.`)
  if (c.status === 'no-line-needed') msgs.push('No credit line needed: investors can refinance the overrun themselves (X ≤ P).')
  if (c.status === 'no-risk') msgs.push('No overrun risk: q = 0, so the fee is 0 and no credit line is used.')
  if (c.shareReason === 'q-one') msgs.push('Bank share s is not defined: every firm has an overrun, so there is nothing to diversify.')
  if (c.share !== null && c.share > 1) msgs.push('Not feasible: expected overrun exceeds pledgeable income (s > 1).')
  const greyed = c.status === 'not-financeable' || c.status === 'no-pledgeable'
  const badge = c.status === 'financeable' ? 'Financeable' : c.status === 'no-line-needed' || c.status === 'no-risk' ? 'No credit line needed' : 'Not financeable'
  const shareText = c.shareReason === 'not-needed' ? 'not needed' : c.shareReason === 'q-one' ? 'not defined' : c.shareReason === 'no-pledgeable' ? '—' : c.share === null ? '—' : `${num(c.share, 3)}${asFraction(c.share) ? ` (${asFraction(c.share)})` : ''}`
  const AX = 40
  const bars: { label: string; value: number; series: ChartColour }[] = [
    { label: `pledgeable income P = ${num(c.P)}`, value: c.P, series: 'lib-c2' },
    { label: `needed (I − A) + qX = ${num(c.N)}`, value: c.N, series: 'lib-c4' },
    { label: `overrun X = ${num(p.X)}`, value: p.X, series: 'lib-c3' },
  ]
  return (
    <Fig
      id="i4-1"
      number="4.3"
      kind="Interactive"
      title="Design a credit line: when is the project financeable, and what must the fee be?"
      note="Move the overrun probability above one half and watch the project stop being financeable at the baseline. Lower X below P and the credit line becomes unnecessary. The fee is the bank’s expected loss on the loan it must make. Fixed: I = 10, A = 8, R = 30."
    >
      <ControlGrid>
        <StrictSliderField name="q" label="Overrun probability q" value={p.q} min={0} max={1} step={0.05} onChange={set('q')} format={(v) => num(v, 2)} />
        <StrictSliderField name="X" label="Overrun X (cash)" value={p.X} min={0} max={40} step={1} onChange={set('X')} format={(v) => num(v, 0)} />
        <StrictSliderField name="R_E" label="Entrepreneur’s share R_E of the 30" value={p.RE} min={0} max={BASE.R} step={1} onChange={set('RE')} format={(v) => num(v, 0)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={() => setP({ ...CREDIT_DEFAULT })} />
      </div>
      <div className="mt-3" aria-live="polite">
        <Badge strong={c.status === 'not-financeable' || c.status === 'no-pledgeable'}>
          <span aria-hidden="true">{c.status === 'financeable' ? '✓ ' : c.status === 'not-financeable' || c.status === 'no-pledgeable' ? '✗ ' : '○ '}</span>
          {badge}
        </Badge>
        {msgs.map((m) => (
          <p key={m} className="mt-2 text-sm leading-snug" style={{ color: c.status === 'not-financeable' || c.status === 'no-pledgeable' ? ACCENT : undefined }}>
            {m}
          </p>
        ))}
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[0, AX]}
          y={[0, 3]}
          xTicks={ticks(0, AX, 10)}
          yTicks={[]}
          xLabel="cash"
          label={`Three horizontal bars on an axis from 0 to 40: pledgeable income P = ${num(c.P)}, needed (I − A) + qX = ${num(c.N)}, overrun X = ${num(p.X)}. ${c.slack >= 0 ? 'Pledgeable income covers the need.' : 'Pledgeable income falls short of the need.'}`}
          height={(w) => (w < 380 ? 230 : 250)}
        >
          {(ctx: ChartCtx) => {
            const row = (i: number) => ctx.sy(i + 0.5)
            const cl = (v: number) => Math.min(Math.max(v, 0), AX)
            const nLine = cl(c.N)
            return (
              <g>
                {bars.map((b, i) => (
                  <g key={b.label}>
                    <HaloText x={ctx.box.l + 4} y={row(i) - 20} size={11} bold>
                      {b.label}
                      {b.value > AX ? ' (off scale →)' : ''}
                    </HaloText>
                    <HBar c={ctx} row={row(i)} h={24} segs={[{ from: 0, to: cl(b.value), series: b.series }]} />
                  </g>
                ))}
                <VRule c={ctx} x={nLine} series="lib-c4" width={1.75} />
                <ChartMarker c={ctx} at={[nLine, 0.5 + 0]} series="lib-c4" shape="diamond" size={6} title="where the need meets pledgeable income" />
                <ChartMarker c={ctx} at={[cl(c.P), 0.5]} series="lib-c2" shape="ring" size={7} title="pledgeable income P" />
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c2', text: 'Pledgeable income P = R − R_E' },
          { series: 'lib-c4', text: 'Needed (I − A) + qX; dashed line at the need, ring at P' },
          { series: 'lib-c3', text: 'Overrun X' },
        ]}
      />
      <StatGrid cols={4}>
        <Stat label="Pledgeable income P" value={num(c.P, 0)} />
        <Stat label="Needed N" value={num(c.N)} />
        <Stat label="Slack P − N" value={num(c.slack)} emphasis={c.slack < 0} />
        <div className={greyed ? 'opacity-40' : undefined}>
          <Stat label="Fee f" value={num(c.fee)} sub={greyed ? 'not applicable' : undefined} />
        </div>
        <Stat label="Investors’ contribution" value={num(c.contribution)} />
        <div className={greyed ? 'opacity-40' : undefined}>
          <Stat label="Bank share s" value={shareText} sub={greyed ? 'not applicable' : undefined} />
        </div>
        <Stat label="Surplus with line" value={num(c.surplusWith)} />
        <Stat label="Surplus without" value={c.surplusWithout === null ? 'investors would not lend' : num(c.surplusWithout)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── i4-2: how many firms? ───────────────────────── */

function I42Fig() {
  const [n, setN] = useState(10)
  const [kRaw, setK] = useState(5)
  const [rho, setRho] = useState(0)
  const K = Math.min(kRaw, n)
  const m = useMemo(() => portfolio(n, K, rho), [n, K, rho])
  const pmf = useMemo(() => binomialPmf(n), [n])
  const maxP = Math.max(...pmf)
  const kStar = Math.min(m.threshold, n)
  const verdict = K === 0 ? 'No overrun: nothing to pay' : m.diff === 0 ? 'Exactly enough' : m.diff < 0 ? `Shortfall of ${num(-m.diff, 0)}` : `Enough, with ${num(m.diff, 0)} to spare`
  const step = n > 30 ? 5 : n > 14 ? 2 : 1
  const reset = () => {
    setN(10)
    setK(5)
    setRho(0)
  }
  return (
    <Fig
      id="i4-2"
      number="4.4"
      kind="Interactive"
      title="How many firms does a bank need? Portfolio value versus liquidity promised."
      note="Each firm contributes 12 if it has an overrun and 8 if it does not; each overrun costs 20. With no buffer the bank copes only if at most half its firms are hit, and with many firms that happens about half the time; a buffer moves the threshold up. The finite-portfolio analysis is beyond the course."
    >
      <ControlGrid>
        <StrictSliderField name="n" label="Firms in the portfolio, n" value={n} min={1} max={40} step={1} onChange={setN} format={(v) => num(v, 0)} />
        <StrictSliderField name="K" label={`Firms with an overrun, K (0 to ${n})`} value={K} min={0} max={n} step={1} onChange={setK} format={(v) => num(v, 0)} />
        <StrictSliderField name="ρ" label="Cash buffer ρ" value={rho} min={0} max={120} step={1} onChange={setRho} format={(v) => num(v, 0)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <PanelGrid cols={2}>
          <Panel title="Value versus need, for this K">
            <StackBars
              bars={[
                { x: 0, cat: 'portfolio value V', segs: [{ value: m.V, series: 'lib-c3' }] },
                { x: 1, cat: 'liquidity needed N', segs: [{ value: m.N, series: 'lib-c4' }] },
              ]}
              domain={[-0.6, 1.6]}
              yLabel="cash"
              height={260}
              label={`Two bars: portfolio value V = ${num(m.V, 0)} and liquidity needed N = ${num(m.N, 0)} for K = ${K} overruns out of n = ${n} firms. ${verdict}.`}
            />
          </Panel>
          <Panel title={`Number of overruns K, Binomial(${n}, 1/2)`}>
            <ChartPlot
              x={[-0.5, n + 0.5]}
              y={[0, Math.ceil(maxP * 1.2 * 20) / 20]}
              xTicks={(w) => ticks(0, n, w < 380 ? Math.max(step, 5) : step)}
              yTicks={ticks(0, Math.ceil(maxP * 1.2 * 20) / 20, maxP > 0.3 ? 0.1 : 0.05)}
              yFormat={(v) => num(v, 2)}
              xLabel="K (firms with an overrun)"
              yLabel="probability"
              height={() => 260}
              label={`Histogram of the number K of firms with an overrun out of ${n}. Bars up to K* = ${m.threshold} are solvent; the rest are shortfalls. The probability of being solvent is ${num(m.pSolvent, 3)}.`}
            >
              {(c) => (
                <g>
                  {pmf.map((v, k) => (
                    <SBar key={k} c={c} x={k} w={0.8} to={v} series={k <= m.threshold ? 'lib-c2' : 'lib-c4'} />
                  ))}
                  <VRule c={c} x={kStar} series="lib-ink" width={1.5} />
                  <Lbl c={c} at={[kStar, maxP * 1.2]} dx={kStar > n / 2 ? -5 : 5} dy={12} anchor={kStar > n / 2 ? 'end' : 'start'} size={11} bold>
                    {`K* = ${m.threshold}`}
                  </Lbl>
                  <ChartMarker c={c} at={[K, pmf[K]]} series="lib-ink" shape="ring" size={6} title="chosen K" />
                </g>
              )}
            </ChartPlot>
          </Panel>
        </PanelGrid>
      </div>
      <Key
        items={[
          { series: 'lib-c3', text: 'Portfolio value V' },
          { series: 'lib-c4', text: 'Liquidity needed N; histogram bars beyond K* (shortfall)' },
          { series: 'lib-c2', text: 'Histogram bars with K ≤ K* (solvent)' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Value V" value={num(m.V, 0)} />
        <Stat label="Need N" value={num(m.N, 0)} />
        <Stat label="V − N" value={num(m.diff, 0)} emphasis={m.diff < 0} />
        <Stat label="Verdict" value={<span style={m.diff < 0 ? { color: ACCENT } : undefined}>{verdict}</span>} />
        <Stat label="Threshold K*" value={num(m.threshold, 0)} sub={m.threshold >= n ? 'at least n: always solvent' : undefined} />
        <Stat label="Probability of being solvent" value={num(m.pSolvent, 3)} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── f4-3: one bank versus two ───────────────────────── */

function FirmChip({ overrun }: { overrun: boolean }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-sm border px-2 py-1 text-sm" style={{ borderColor: overrun ? ACCENT : 'var(--color-line-strong)', color: overrun ? ACCENT : undefined }}>
      <span aria-hidden="true">{overrun ? '▲' : '●'}</span>
      {overrun ? 'overrun' : 'no overrun'}
    </span>
  )
}

function F43Fig() {
  const t = bankTally()
  return (
    <Fig
      id="f4-3"
      number="4.5"
      title="One diversified bank versus two banks that each lend to one firm: enough liquidity in total, but not in the right place."
      evidence="SYNTHESIS"
      note="Each firm has bought a credit line of 20 for a fee of 4. On the left the shocks cancel inside one balance sheet; on the right they cancel only across two balance sheets, and the lucky bank is under no obligation to help the unlucky one. The assumption that a bank can borrow against its 12 claim but no more is the author’s."
    >
      <PanelGrid cols={2}>
        <Panel title="A. One bank, many firms">
          <div className="space-y-2" role="group" aria-label={`One bank lends to many firms, half of which have an overrun. It pays out (1/2)(20) = ${t.oneBank.pays}. Its portfolio is worth (1/2)(12) + (1/2)(2/3)(12) = 6 + 4 = ${t.oneBank.portfolio}. Balance: ${t.oneBank.portfolio} = ${t.oneBank.pays}.`}>
            <Card title="Bank" tone="lib-c3">
              <p>pays out (1/2)(20) = {t.oneBank.pays}</p>
              <p>portfolio value (1/2)(12) + (1/2)(2/3)(12) = 6 + 4 = {t.oneBank.portfolio}</p>
              <p className="font-semibold">
                {t.oneBank.portfolio} = {t.oneBank.pays}
              </p>
            </Card>
            <Arrow />
            <div className="flex flex-wrap gap-2">
              <FirmChip overrun />
              <FirmChip overrun />
              <FirmChip overrun={false} />
              <FirmChip overrun={false} />
            </div>
          </div>
        </Panel>
        <Panel title="B. Two banks, two firms">
          <div className="space-y-2" role="group" aria-label={`Bank 1 lends to Firm 1, which has an overrun: fee +${t.bank1.fee}, pays −${t.bank1.pays}, claim +${t.bank1.claim}, net ${t.bank1.net}; it can assemble ${t.bank1.assemble} but needs ${t.bank1.need}, so it is short ${t.bank1.short}. Bank 2 lends to Firm 2, which has no overrun: fee +${t.bank2.fee}, pays 0, net +${t.bank2.net}. A transfer of 4 from Bank 2 to Bank 1 has no incentive. Aggregate 4 + 4 + 12 = 20 = need.`}>
            <div className="grid grid-cols-[1fr_auto] items-start gap-2">
              <Card title="Bank 1" tone="lib-c3" flag>
                <p>fee +4, pays −20, claim +12: net −4</p>
                <p>can assemble 4 + 12 = 16; needs 20; short 4</p>
              </Card>
              <FirmChip overrun />
            </div>
            <p aria-hidden="true" className="text-center text-sm leading-snug text-ink-muted">
              ↑ <span className="line-through decoration-2" style={{ textDecorationColor: ACCENT }}>transfer of 4</span>: no incentive
            </p>
            <div className="grid grid-cols-[1fr_auto] items-start gap-2">
              <Card title="Bank 2" tone="lib-c3">
                <p>fee +4, pays 0: net +4</p>
              </Card>
              <FirmChip overrun={false} />
            </div>
            <p className="text-sm font-semibold">aggregate 4 + 4 + 12 = 20 = need</p>
          </div>
        </Panel>
      </PanelGrid>
      <Reading items={['Red outline: Bank 1 is short by 4 although the two banks together hold exactly the 20 needed. The crossed-out arrow is the transfer from Bank 2 that no one obliges it to make.']} />
    </Fig>
  )
}

/* ───────────────────────── f4-4: bailout game ───────────────────────── */

function Leaf({ children, chosen }: { children: ReactNode; chosen?: boolean }) {
  return (
    <div className={`rounded-sm border px-2 py-1 text-sm leading-snug ${chosen ? 'border-2 border-ink font-semibold' : 'border-line-strong'}`}>{children}</div>
  )
}

function F44Fig() {
  const g = useMemo(() => bailoutGame(), [])
  const bars: { label: string; short: string; v: number; series: ChartColour }[] = [
    { label: 'commitment: banks diversify', short: 'commitment: diversify', v: g.diversify.welfare, series: 'lib-c2' },
    { label: 'equilibrium: concentrate and rescue', short: 'equilibrium: rescue', v: g.rescue.welfare, series: 'lib-c4' },
    { label: 'concentrate, no rescue', short: 'no rescue', v: g.noRescue.welfare, series: 'muted' },
  ]
  return (
    <Fig
      id="f4-4"
      number="4.6"
      title="A stylised bailout game: banks that expect a rescue do not diversify."
      evidence="SYNTHESIS"
      note="Welfare is expected surplus per firm net of the diversification cost k, the franchise loss F and the waste λ on public funds. Solve from the last move backwards: after the shock rescue beats no rescue, so banks that expect it concentrate. The numbers are invented to show the structure (beyond the course)."
    >
      <PanelGrid cols={2}>
        <Panel title="Game tree (thick = equilibrium path)">
          <div role="group" aria-label={`Game tree. Node 1: banks choose Diversify or Concentrate. Diversify gives welfare ${g.diversify.welfare} and bank payoff ${g.diversify.bank}. After Concentrate and the overrun, node 2: the government chooses Rescue (welfare ${g.rescue.welfare}, banks ${g.rescue.bank}) or No rescue (welfare ${g.noRescue.welfare}, banks ${g.noRescue.bank}). The government rescues because ${g.rescue.welfare} > ${g.noRescue.welfare}; banks therefore concentrate because ${g.rescue.bank} > ${g.diversify.bank}.`} className="space-y-2 text-ink">
            <p className="text-sm font-semibold">Node 1: banks choose</p>
            <div className="ml-2 space-y-3 border-l-2 border-line-strong pl-3">
              <div>
                <p className="text-sm text-ink-muted">Diversify</p>
                <Leaf>welfare 9 = 10 − 1 · banks −1</Leaf>
              </div>
              <div className="border-l-4 border-ink pl-3 -ml-[0.8rem]">
                <p className="pl-[0.2rem] text-sm font-semibold">Concentrate (thick: since 0 &gt; −1)</p>
                <p className="mt-1 text-sm font-semibold">Node 2: after the overrun, the government chooses</p>
                <div className="mt-1 ml-2 space-y-2 border-l-2 border-line-strong pl-3">
                  <div className="border-l-4 border-ink pl-3 -ml-[0.8rem]">
                    <p className="pl-[0.2rem] text-sm font-semibold">Rescue (thick: since 8 &gt; 3.5)</p>
                    <Leaf chosen>welfare 8 = 10 − (1/2)(8)(0.5) · banks 0</Leaf>
                  </div>
                  <div>
                    <p className="text-sm text-ink-muted">No rescue</p>
                    <Leaf>welfare 3.5 = 5 − (1/2)(3) · banks −1.5</Leaf>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Panel>
        <Panel title="Welfare of the three outcomes">
          <ChartPlot
            x={[0, 10]}
            y={[0, 3]}
            xTicks={ticks(0, 10, 1)}
            yTicks={[]}
            xLabel="welfare"
            height={() => 260}
            label={`Horizontal bars of welfare on an axis from 0 to 10: ${bars.map((b) => `${b.label} ${b.v}`).join('; ')}. A bracket marks the cost of no commitment, 9 − 8 = 1.`}
          >
            {(c) => {
              const wide = !narrow(c, 360)
              const row = (i: number) => 52 + i * 70
              return (
                <g>
                  {bars.map((b, i) => (
                    <g key={b.label}>
                      <HaloText x={c.box.l + 4} y={row(i) - 19} size={11} bold>
                        {wide ? b.label : b.short}
                      </HaloText>
                      <HBar c={c} row={row(i)} h={26} segs={[{ from: 0, to: b.v, series: b.series, text: String(b.v) }]} />
                    </g>
                  ))}
                  <HBracket x1={c.sx(8)} x2={c.sx(9)} y={row(0) + 18} dir={1} series="lib-c4" />
                  <HaloText x={c.box.r - 2} y={row(0) + 42} anchor="end" size={11} series="lib-c4" bold>
                    {wide ? 'cost of no commitment: 1' : 'cost: 1'}
                  </HaloText>
                </g>
              )
            }}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Reading items={[`Parameters: k = ${BAILOUT.k}, F = ${BAILOUT.F}, λ = ${BAILOUT.lambda}, rescue fiscal cost ${BAILOUT.rescueCost} per overrun firm, q = 1/2.`, 'Bank payoffs: diversify −1; concentrate and rescue 0; concentrate and no rescue −1.5. The government cannot commit not to rescue, so the equilibrium welfare is 8 instead of 9.']} />
    </Fig>
  )
}
