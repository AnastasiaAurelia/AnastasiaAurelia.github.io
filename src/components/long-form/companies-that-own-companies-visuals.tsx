import { useState, type ReactNode } from 'react'
import {
  chainRights,
  crossHoldings,
  deferralAdvantage,
  deferralBreakEvenYears,
  dividendFlow,
  dualClassCapital,
  liabilitySeparation,
  mutualPair,
  reinvestVsPayout,
  symmetricRingOverstatement,
  tunneling,
  type DeferralState,
} from '@/lib/companies-that-own-companies-math'
import graphData from '@/content/articles/data/companies-that-own-companies-graph-data.json'
import {
  AXIS_LABEL,
  ChartFrame,
  ControlGrid,
  Figure,
  Legend,
  NOTE,
  ResetButton,
  SliderField,
  Stat,
  StatGrid,
  TICK,
  Toggle,
  boxSwatch,
  fmtPct,
  lineSwatch,
  linear,
  niceTicks,
} from './chart-kit'
import { COMPANIES_THAT_OWN_COMPANIES_FIGURE_NUMBERS as NUM } from './companies-that-own-companies-visual-ids'

/**
 * Native figures and calculators for "Control Multiplied, Ownership Divided: Why the Wealthy Own Companies That Own
 * Companies". Every number is computed live from src/lib/companies-that-own-companies-math.ts, which is checked case by
 * case against the private Python reference model (81-case parity fixture). Defaults reproduce the article's worked
 * examples. Source data (Morikawa's Kokudo stakes, the World Bank control premia as quoted by Schneider, Cunningham and
 * Cuba's Berkshire float) is labelled SOURCE DATA; every other input is illustrative.
 */

/* ----------------------------------------------------------------------------- formatting */

const MINUS = '−'
/** 1,234.56 with a true minus sign; never "-0.00". */
function fmt2(v: number): string {
  if (!Number.isFinite(v)) return '—'
  const a = Math.abs(v)
  const s = a.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return v < 0 && Number(a.toFixed(2)) !== 0 ? `${MINUS}${s}` : s
}
function fmtSigned2(v: number): string {
  if (!Number.isFinite(v)) return '—'
  if (Math.abs(v) < 0.005) return '0.00'
  return v > 0 ? `+${fmt2(v)}` : fmt2(v)
}
function fmt1(v: number): string {
  if (!Number.isFinite(v)) return '—'
  return v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
}
const fmtX = (v: number) => `${fmt2(v)}×`
const fmtInt = (v: number) => Math.round(v).toLocaleString('en-US')
/** Stake as the reader would write it: 40%, 48.7%, 22.4%. */
function fmtStake(a: number): string {
  return `${Number((a * 100).toFixed(2))}%`
}

/** Inline badge stating what kind of numbers a figure shows. */
function KindBadge({ children }: { children: ReactNode }) {
  return <p className="label-mono mb-4 inline-block rounded-sm border border-line-strong px-2 py-1 text-ink-muted">{children}</p>
}
const ILLUSTRATIVE = 'Illustrative model · inputs are the author’s, not measurements'

function Toolbar({ children }: { children: ReactNode }) {
  return <div className="mb-5 flex flex-wrap items-center gap-3">{children}</div>
}

/** A visually hidden data table that mirrors a chart for screen-reader users. */
function SrTable({ caption, head, rows }: { caption: string; head: string[]; rows: (string | number)[][] }) {
  return (
    // the wrapper, not the table, is visually hidden: a table ignores the 1px sr-only width and would widen the page
    <div className="sr-only">
    <table>
      <caption>{caption}</caption>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i}>
            {r.map((c, j) => (j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>))}
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  )
}

/** Splits a label into at most two lines at a space nearest the middle. */
function twoLines(label: string): string[] {
  if (label.length <= 11 || !label.includes(' ')) return [label]
  const mid = label.length / 2
  let best = -1
  label.split('').forEach((c, i) => {
    if (c === ' ' && (best < 0 || Math.abs(i - mid) < Math.abs(best - mid))) best = i
  })
  return [label.slice(0, best), label.slice(best + 1)]
}

function Arrow({ x, y, dir }: { x: number; y: number; dir: 'right' | 'down' }) {
  const pts = dir === 'right' ? `${x},${y} ${x - 7},${y - 4} ${x - 7},${y + 4}` : `${x},${y} ${x - 4},${y - 7} ${x + 4},${y - 7}`
  return <polygon points={pts} className="fill-ink" />
}

/* =========================================================== shared: ownership chain diagram */

const WIDE = 576

/**
 * Owner → company 1 → … boxes with the stake on every link. Under each company two bars: a full-width "control" bar
 * (dashed outline when a link at or above it is not a majority) and the owner's cumulative cash-flow right (accent).
 * Horizontal from 36rem, vertical below.
 */
function ChainDiagram({ names, stakes, ariaLabel }: { names: string[]; stakes: number[]; ariaLabel: string }) {
  const chain = chainRights(stakes)
  const minority = new Set(chain.minority_links)
  const N = names.length
  const firstMinority = chain.minority_links.length ? Math.min(...chain.minority_links) : Infinity
  return (
    <ChartFrame label={ariaLabel} height={(w) => (w >= WIDE ? 172 : 14 + N * 64)}>
      {(w) => {
        if (w >= WIDE) {
          const pad = 8
          const gap = Math.min(44, Math.max(26, (w - 2 * pad) / N * 0.3))
          const bw = (w - 2 * pad - (N - 1) * gap) / N
          return (
            <>
              {names.map((name, i) => {
                const x = pad + i * (bw + gap)
                const lines = twoLines(name)
                const per = i > 0 ? chain.per_layer[i - 1] : null
                const looseControl = i > 0 && firstMinority <= i - 1
                return (
                  <g key={i}>
                    <rect x={x} y={30} width={bw} height={44} rx={3} className="fill-paper stroke-ink" strokeWidth={1.5} />
                    {lines.map((l, k) => (
                      <text key={k} x={x + bw / 2} y={lines.length === 1 ? 57 : 49 + k * 15} textAnchor="middle" className={NOTE}>
                        {l}
                      </text>
                    ))}
                    {per !== null ? (
                      <>
                        <rect x={x} y={86} width={bw} height={9} className={looseControl ? 'fill-paper stroke-ink' : 'fill-line-strong stroke-line-strong'} strokeWidth={1.25} strokeDasharray={looseControl ? '4 3' : undefined} />
                        <rect x={x} y={102} width={bw} height={9} className="fill-paper stroke-line-strong" strokeWidth={1} />
                        <rect x={x} y={102} width={Math.max(1.5, bw * per)} height={9} className="fill-accent" />
                        <text x={x + bw / 2} y={129} textAnchor="middle" className={NOTE}>
                          {fmtPct(per, 2)}
                        </text>
                        {minority.has(i - 1) ? (
                          <text textAnchor="middle" className={TICK}>
                            <tspan x={x + bw / 2} y={147}>minority</tspan>
                            <tspan x={x + bw / 2} y={161}>control</tspan>
                          </text>
                        ) : null}
                      </>
                    ) : null}
                    {i < N - 1 ? (
                      <>
                        <line x1={x + bw} x2={x + bw + gap - 1} y1={52} y2={52} className="stroke-ink" strokeWidth={1.75} strokeDasharray={minority.has(i) ? '4 3' : undefined} />
                        <Arrow x={x + bw + gap} y={52} dir="right" />
                        <text x={x + bw + gap / 2} y={20} textAnchor="middle" className={NOTE}>
                          {fmtStake(stakes[i])}
                        </text>
                      </>
                    ) : null}
                  </g>
                )
              })}
            </>
          )
        }
        const bx = 8
        const bwid = 92
        const barL = bx + bwid + 14
        const barR = w - 56
        return (
          <>
            {names.map((name, i) => {
              const y = 10 + i * 64
              const lines = twoLines(name)
              const per = i > 0 ? chain.per_layer[i - 1] : null
              const looseControl = i > 0 && firstMinority <= i - 1
              return (
                <g key={i}>
                  <rect x={bx} y={y} width={bwid} height={36} rx={3} className="fill-paper stroke-ink" strokeWidth={1.5} />
                  {lines.map((l, k) => (
                    <text key={k} x={bx + bwid / 2} y={lines.length === 1 ? y + 22 : y + 15 + k * 14} textAnchor="middle" className={NOTE}>
                      {l}
                    </text>
                  ))}
                  {per !== null ? (
                    <>
                      <rect x={barL} y={y + 5} width={Math.max(10, barR - barL)} height={9} className={looseControl ? 'fill-paper stroke-ink' : 'fill-line-strong stroke-line-strong'} strokeWidth={1.25} strokeDasharray={looseControl ? '4 3' : undefined} />
                      <rect x={barL} y={y + 21} width={Math.max(10, barR - barL)} height={9} className="fill-paper stroke-line-strong" strokeWidth={1} />
                      <rect x={barL} y={y + 21} width={Math.max(1.5, (barR - barL) * per)} height={9} className="fill-accent" />
                      <text x={w - 8} y={y + 26} textAnchor="end" className={NOTE}>
                        {fmtPct(per, 2)}
                      </text>
                    </>
                  ) : null}
                  {i < N - 1 ? (
                    <>
                      <line x1={bx + bwid / 2} x2={bx + bwid / 2} y1={y + 36} y2={y + 63} className="stroke-ink" strokeWidth={1.75} strokeDasharray={minority.has(i) ? '4 3' : undefined} />
                      <Arrow x={bx + bwid / 2} y={y + 64} dir="down" />
                      <text x={bx + bwid / 2 + 10} y={y + 54} className={NOTE}>
                        {fmtStake(stakes[i])}
                        {minority.has(i) ? ' · minority control' : ''}
                      </text>
                    </>
                  ) : null}
                </g>
              )
            })}
          </>
        )
      }}
    </ChartFrame>
  )
}

const chainLegend = (
  <Legend
    items={[
      { swatch: boxSwatch('bg-line-strong'), label: 'Control bar (full width: every link a majority)' },
      {
        swatch: (
          <svg width="22" height="10" aria-hidden="true">
            <rect x="1" y="1" width="20" height="8" className="fill-paper stroke-ink" strokeDasharray="4 3" />
          </svg>
        ),
        label: 'Dashed: a link at or above is not a majority',
      },
      { swatch: boxSwatch('bg-accent'), label: 'Owner’s cash-flow right (cumulative product of the stakes)' },
    ]}
  />
)

/* =========================================================== Figure 1: Hadley pyramid (static) */

type HadleyRow = { levels: number; cash_flow: number; multiple: number }
const HADLEY = (graphData.hadley_levels as HadleyRow[]).filter((r) => r.levels <= 3)

function HoldingPyramidDiagram() {
  const rows = [{ levels: 0, cash_flow: 1, multiple: 1 }, ...HADLEY]
  const names = ['Owner’s own capital', 'Level 1 company', 'Level 2 company', 'Level 3 company']
  const maxMult = rows[rows.length - 1].multiple
  const label =
    'Hadley’s holding pyramid: the owner’s capital at the top controls level 1 with 51% of its votes, level 1 controls level 2 with 51%, and level 2 controls level 3 with 51%. ' +
    `Controlled assets per unit owned: ${rows.map((r) => `${r.multiple.toFixed(2)} times`).join(', ')}. The owner’s share of the profits at each level: ${rows.map((r) => fmtPct(r.cash_flow, r.levels === 0 ? 0 : r.levels === 1 ? 0 : 1)).join(', ')}.`
  return (
    <Figure
      idPrefix="ctoc-pyramid"
      number={NUM['holding-pyramid-diagram']}
      title="Each level holds a bare majority of the next, and the owner’s share of the profits keeps falling"
      evidence={['CONCEPTUAL']}
      note={
        <>
          Each level controls the next with a bare majority. Control never falls below 51%; the owner’s share of the bottom company’s
          profits falls to about 13%. Hadley’s illustration, computed here from 0.51<sup>n</sup>; ×1.96, ×3.84, ×7.54 controlled per unit owned.
        </>
      }
    >
      <KindBadge>Identity · Hadley’s illustration</KindBadge>
      <ChartFrame label={label} height={(w) => (w < 420 ? 330 : 320)}>
        {(w) => {
          const colW = w < 420 ? 62 : 104
          const left = 8
          const zone = w - colW - 2 * left
          const rowH = 80
          return (
            <>
              <text x={w - 8} y={14} textAnchor="end" className={TICK}>
                owner’s share of the
              </text>
              <text x={w - 8} y={28} textAnchor="end" className={TICK}>
                profits at this level
              </text>
              {rows.map((r, i) => {
                const y = 40 + i * rowH
                const bw = Math.max(18, (zone * r.multiple) / maxMult)
                const x = left
                return (
                  <g key={i}>
                    <text x={left} y={y + 4} className={NOTE}>
                      {names[i]} · ×{r.multiple.toFixed(2)}
                    </text>
                    <rect x={x} y={y + 12} width={bw} height={32} rx={3} className={i === 0 ? 'fill-accent' : 'fill-paper stroke-ink'} strokeWidth={1.5} />
                    {i > 0 ? (
                      <>
                        <line x1={x + 14} x2={x + 14} y1={y - rowH + 44} y2={y + 11} className="stroke-ink" strokeWidth={1.5} />
                        <Arrow x={x + 14} y={y + 12} dir="down" />
                      </>
                    ) : null}
                    {i > 0 ? (
                      <text x={x + 22} y={y - 6} className={TICK}>
                        51% of votes
                      </text>
                    ) : null}
                    <text x={w - 8} y={y + 34} textAnchor="end" className="fill-ink text-[18px] font-semibold">
                      {fmtPct(r.cash_flow, r.levels <= 1 ? 0 : 1)}
                    </text>
                  </g>
                )
              })}
            </>
          )
        }}
      </ChartFrame>
      <SrTable
        caption="Hadley pyramid levels"
        head={['Level', 'Controlled per unit owned', "Owner's share of the profits"]}
        rows={rows.map((r) => [r.levels === 0 ? 'Owner' : `Level ${r.levels}`, `${r.multiple.toFixed(2)}×`, fmtPct(r.cash_flow, 1)])}
      />
    </Figure>
  )
}

/* =========================================================== Figure 2: Kokudo-Seibu chain (static, source data) */

const KOKUDO = graphData.kokudo_chain_SOURCE_DATA as { nodes: string[]; stakes: number[]; per_layer_cash_flow: number[] }

function KokudoSeibuChain() {
  const chain = chainRights(KOKUDO.stakes)
  const names = ['Yoshiaki Tsutsumi', 'Kokudo', 'Seibu Railways', 'Seibu subsidiary']
  const label = `Morikawa’s chain for the Tsutsumi family: Tsutsumi owns 40% of Kokudo, Kokudo owns 48.7% of Seibu Railways, Seibu Railways owns 100% of a subsidiary. Cash-flow rights ${KOKUDO.per_layer_cash_flow.map((v) => fmtPct(v, 2)).join(', ')}. The first two links are minority links.`
  return (
    <Figure
      idPrefix="ctoc-kokudo"
      number={NUM['kokudo-seibu-chain']}
      title="Tsutsumi, Kokudo and Seibu: a real chain with two numbers"
      evidence={['EMPIRICAL']}
      note={
        <>
          Source data: Morikawa’s figures for the Tsutsumi family’s holdings in the 1990s. Neither of the first two links is a majority.
        </>
      }
    >
      <KindBadge>Source data</KindBadge>
      <ChainDiagram names={names} stakes={KOKUDO.stakes} ariaLabel={label} />
      {chainLegend}
      <p className="mt-3 text-sm text-ink-muted">
        <span className="font-medium text-ink">
          Control {fmtPct(chain.control, 0)} (weakest link) · cash-flow right {fmtPct(chain.cash_flow, 1)} · wedge ×{chain.wedge.toFixed(2)}
        </span>
      </p>
      <SrTable
        caption="Kokudo-Seibu chain"
        head={['Company', 'Link stake', 'Cumulative cash-flow right']}
        rows={names.slice(1).map((n, i) => [n, fmtStake(KOKUDO.stakes[i]), fmtPct(KOKUDO.per_layer_cash_flow[i], 2)])}
      />
    </Figure>
  )
}

/* =========================================================== Figure 3 / I1: ownership chain explorer */

type ChainPreset = 'kokudo' | 'hadley' | 'li' | 'custom'
const PRESETS: Record<Exclude<ChainPreset, 'custom'>, { n: number; stakes: number[]; label: string }> = {
  kokudo: { n: 3, stakes: [0.4, 0.487, 1, 1, 1], label: 'Kokudo–Seibu (source data)' },
  hadley: { n: 3, stakes: [0.51, 0.51, 0.51, 1, 1], label: 'Hadley 51% × 3' },
  li: { n: 1, stakes: [0.224, 1, 1, 1, 1], label: 'Li Ka-shing 22.4%' },
}
const I1_DEFAULTS = { preset: 'kokudo' as ChainPreset, n: 3, stakes: [...PRESETS.kokudo.stakes], dual: false, sOverride: null as number | null }
const ONE_THIRD = 1 / 3

function OwnershipChainExplorer() {
  const [s, setS] = useState(I1_DEFAULTS)
  const stakes = s.stakes.slice(0, s.n)
  const r = chainRights(stakes)
  const sEff = s.sOverride ?? ONE_THIRD
  const dual = dualClassCapital(sEff, 0.5)
  const names = ['Owner', ...Array.from({ length: s.n }, (_, i) => (i === s.n - 1 && s.n > 1 ? 'Bottom company' : `Company ${i + 1}`))]
  const pickPreset = (p: ChainPreset) =>
    setS((o) => (p === 'custom' ? { ...o, preset: 'custom' } : { ...o, preset: p, n: PRESETS[p].n, stakes: [...PRESETS[p].stakes] }))
  const setStake = (k: number) => (v: number) =>
    setS((o) => ({ ...o, preset: 'custom', stakes: o.stakes.map((a, i) => (i === k ? v : a)) }))
  const aria = `Ownership chain of ${s.n} link${s.n > 1 ? 's' : ''} with stakes ${stakes.map(fmtStake).join(', ')}. Cash-flow right ${fmtPct(r.cash_flow, 2)}, control ${fmtPct(r.control, 1)}, wedge ${r.wedge.toFixed(2)} times.`
  return (
    <Figure
      idPrefix="ctoc-chain"
      number={NUM['ownership-chain-explorer']}
      kind="Interactive"
      title="Control multiplies, ownership divides"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Identities: cash-flow right c = Π a<sub>k</sub> (Equation 1); control v = min a<sub>k</sub>, the weakest-link convention (Equation 2); wedge v/c;
          leverage 1/c; capital needed for votes with non-voting shares = q·s (Equation 3). Real control depends on how dispersed the other
          shareholders are, on agreements and on law. The Kokudo and Li stakes are source data (Morikawa; Chan); Hadley’s 51% is his illustration.
        </>
      }
    >
      <KindBadge>Identity · Kokudo and Li stakes are source data</KindBadge>
      <Toolbar>
        <Toggle
          label="Chain preset"
          value={s.preset}
          onChange={(v) => pickPreset(v as ChainPreset)}
          options={[
            { value: 'kokudo', label: 'Kokudo' },
            { value: 'hadley', label: 'Hadley' },
            { value: 'li', label: 'Li' },
            { value: 'custom', label: 'Custom' },
          ]}
        />
        <ResetButton onClick={() => setS({ ...I1_DEFAULTS, stakes: [...I1_DEFAULTS.stakes] })} />
      </Toolbar>
      <p className="mb-4 text-sm text-ink-muted" data-testid="i1-preset">
        Preset: {s.preset === 'custom' ? 'Custom (any edit switches to Custom)' : PRESETS[s.preset].label}
      </p>
      <ControlGrid max={3}>
        <SliderField
          label="Number of links (n)"
          value={s.n}
          min={1}
          max={5}
          step={1}
          onChange={(v) => setS((o) => ({ ...o, preset: 'custom', n: v }))}
          format={(v) => `${v} link${v > 1 ? 's' : ''}`}
          unit="links"
        />
        {stakes.map((a, k) => (
          <SliderField
            key={k}
            label={k === 0 ? 'Link 1: the owner’s stake in company 1' : `Link ${k + 1}: company ${k}’s stake in company ${k + 1}`}
            value={a}
            min={0.01}
            max={1}
            step={0.001}
            onChange={setStake(k)}
            format={(v) => fmtPct(v, 1)}
            inputScale={100}
            unit="%"
          />
        ))}
      </ControlGrid>
      <p className="mt-3 text-sm text-ink-muted">Majority threshold: 50% (a link is a majority only if it is strictly more than half).</p>
      <StatGrid cols={4} className="mt-5">
        <Stat label="Cash-flow right" value={fmtPct(r.cash_flow, 2)} sub="owner’s share of the bottom company’s profits" emphasis />
        <Stat label="Control" value={fmtPct(r.control, 1)} sub="weakest link" />
        <Stat label="Wedge" value={fmtX(r.wedge)} sub="control ÷ cash-flow right" />
        <Stat label="Control leverage" value={fmtX(r.leverage)} sub="bottom company controlled per unit of the owner’s capital in it" />
      </StatGrid>
      <p className="mt-4 text-sm leading-relaxed text-ink" data-testid="i1-state" data-state={r.state}>
        <span className="font-medium">{r.state === 'MAJORITY_CHAIN' ? 'Majority chain.' : 'Minority link.'}</span>{' '}
        {r.state === 'MAJORITY_CHAIN'
          ? 'Every link is a strict majority, so control passes through the whole chain.'
          : 'Control then depends on how dispersed the other shareholders are.'}
      </p>
      {r.minority_links.length ? (
        <ul className="mt-2 list-disc pl-5 text-sm text-ink-muted" data-testid="i1-minority">
          {r.minority_links.map((i) => (
            <li key={i}>
              Link {i + 1} ({fmtStake(stakes[i])}) {stakes[i] === 0.5 ? 'is exactly half: a tie, not a majority' : 'is not a majority'}
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-6">
        <ChainDiagram names={names} stakes={stakes} ariaLabel={aria} />
        {chainLegend}
      </div>
      <h4 className="label-mono mb-3 mt-8 text-ink-muted">Non-voting shares at the bottom company (Equation 3)</h4>
      <Toolbar>
        <Toggle
          label="Non-voting shares at the bottom company"
          value={s.dual ? 'on' : 'off'}
          onChange={(v) => setS((o) => ({ ...o, dual: v === 'on' }))}
          options={[
            { value: 'off', label: 'Off' },
            { value: 'on', label: 'On' },
          ]}
        />
      </Toolbar>
      {s.dual ? (
        <>
          <ControlGrid max={2}>
            <SliderField
              label="Voting share of capital (s)"
              value={s.sOverride ?? 0.333}
              min={0.1}
              max={1}
              step={0.001}
              onChange={(v) => setS((o) => ({ ...o, sOverride: v }))}
              format={(v) => fmtPct(v, 1)}
              inputScale={100}
              unit="%"
              hint="Default one-third: two-thirds of the capital has no vote."
            />
          </ControlGrid>
          <StatGrid cols={2} className="mt-5">
            <Stat label="Capital needed for 50% of the votes" value={fmtPct(dual.capital_share, 1)} sub="q × s with q = 50%" emphasis />
            <Stat label="Capital per vote vs one share, one vote" value={dual.leverage === null ? '—' : `×${dual.leverage.toFixed(1)}`} sub="votes per unit of capital" />
          </StatGrid>
        </>
      ) : null}
      <SrTable
        caption="Ownership chain, link by link"
        head={['Link', 'Stake', 'Cumulative cash-flow right', 'Majority']}
        rows={stakes.map((a, i) => [`Link ${i + 1}`, fmtStake(a), fmtPct(r.per_layer[i], 2), a > 0.5 ? 'yes' : 'no'])}
      />
    </Figure>
  )
}

/* =========================================================== Figure 4 / I2: dividend flow simulator */

const I2_DEFAULTS = { profit: 100, a: [0.4, 0.487, 1.0], p: [0.5, 0.5, 1.0], t: 0, tp: 0.2 }
const LAYER_NAMES = ['operating company', 'middle company', 'top holding']

type Seg = { key: 'up' | 'owner' | 'others' | 'tax' | 'retained'; value: number }
const SEG_CLASS: Record<Seg['key'], string> = {
  up: 'fill-accent-soft stroke-accent',
  owner: 'fill-accent',
  others: 'fill-ink-muted',
  tax: 'fill-ink',
  retained: 'fill-line-strong',
}
const SEG_WORD: Record<Seg['key'], string> = { up: 'moving up', owner: 'owner', others: 'other holders', tax: 'tax', retained: 'retained' }

function DividendFlowSimulator() {
  const [s, setS] = useState(I2_DEFAULTS)
  const setA = (k: number) => (v: number) => setS((o) => ({ ...o, a: o.a.map((x, i) => (i === k ? v : x)) }))
  const setP = (k: number) => (v: number) => setS((o) => ({ ...o, p: o.p.map((x, i) => (i === k ? v : x)) }))
  const r = dividendFlow(s.profit, s.a, s.p, [s.t, s.t], s.tp)
  const others = r.minority_leak.reduce((a, b) => a + b, 0)
  const taxes = r.tax_by_layer.reduce((a, b) => a + b, 0)
  const total = r.owner_cash + others + taxes + r.group_retained
  const stop = s.profit > 0 ? s.p.findIndex((x) => x === 0) : -1

  // Node k = operating company, middle company, top holding, owner. inflow = cash arriving (before tax at that node).
  const nodes = (() => {
    const out: { name: string; inflow: number; segs: Seg[] }[] = []
    let inflow = s.profit
    for (let k = 0; k < 3; k++) {
      const tax = k === 0 ? 0 : r.tax_by_layer[k - 1]
      const up = inflow - tax - r.retained_by_layer[k] - r.minority_leak[k]
      out.push({
        name: LAYER_NAMES[k],
        inflow,
        segs: [
          { key: 'up', value: up },
          { key: 'others', value: r.minority_leak[k] },
          { key: 'tax', value: tax },
          { key: 'retained', value: r.retained_by_layer[k] },
        ],
      })
      inflow = up
    }
    out.push({
      name: 'owner',
      inflow,
      segs: [
        { key: 'owner', value: r.owner_cash },
        { key: 'tax', value: r.tax_by_layer[2] },
      ],
    })
    return out
  })()

  const aria = `Where ${fmt2(s.profit)} of profit goes: owner ${fmt2(r.owner_cash)}, other shareholders ${fmt2(others)}, tax ${fmt2(taxes)}, retained inside the group ${fmt2(r.group_retained)}. Total ${fmt2(total)}.`
  const summary: { key: Seg['key']; value: number }[] = [
    { key: 'owner', value: r.owner_cash },
    { key: 'others', value: others },
    { key: 'tax', value: taxes },
    { key: 'retained', value: r.group_retained },
  ]
  return (
    <Figure
      idPrefix="ctoc-dividends"
      number={NUM['dividend-flow-simulator']}
      kind="Interactive"
      title="Following the money upward"
      evidence={['FORMAL MODEL']}
      note={
        <>
          An accounting identity: the four destinations always add up to the profit. Payouts and taxes are illustrative; real groups also move cash by loans,
          fees and transfer prices. Tax between companies is set by national law; the default 0% is an assumption. In the US the deduction depends on
          ownership share, holding period and financing (26 U.S.C. §243, with §246(c), §246(b) and §246A; checked 2026-12-21). Not legal or tax advice.
        </>
      }
    >
      <KindBadge>{ILLUSTRATIVE}</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS({ ...I2_DEFAULTS, a: [...I2_DEFAULTS.a], p: [...I2_DEFAULTS.p] })} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Bottom-company profit" value={s.profit} min={0} max={1000} step={10} onChange={(v) => setS((o) => ({ ...o, profit: v }))} format={(v) => `${fmtInt(v)} units`} unit="units" />
        <SliderField label="Link 1: owner’s stake in the top holding (a₁)" value={s.a[0]} min={0.01} max={1} step={0.001} onChange={setA(0)} format={(v) => fmtPct(v, 1)} inputScale={100} unit="%" />
        <SliderField label="Link 2: top holding’s stake in the middle company (a₂)" value={s.a[1]} min={0.01} max={1} step={0.001} onChange={setA(1)} format={(v) => fmtPct(v, 1)} inputScale={100} unit="%" />
        <SliderField label="Link 3: middle company’s stake in the operating company (a₃)" value={s.a[2]} min={0.01} max={1} step={0.001} onChange={setA(2)} format={(v) => fmtPct(v, 1)} inputScale={100} unit="%" />
        <SliderField label="Payout, operating company (p₀)" value={s.p[0]} min={0} max={1} step={0.05} onChange={setP(0)} format={(v) => fmtPct(v, 0)} inputScale={100} unit="%" />
        <SliderField label="Payout, middle company (p₁)" value={s.p[1]} min={0} max={1} step={0.05} onChange={setP(1)} format={(v) => fmtPct(v, 0)} inputScale={100} unit="%" />
        <SliderField label="Payout, top holding (p₂)" value={s.p[2]} min={0} max={1} step={0.05} onChange={setP(2)} format={(v) => fmtPct(v, 0)} inputScale={100} unit="%" />
        <SliderField label="Tax on intercompany dividends, each layer (t)" value={s.t} min={0} max={0.5} step={0.01} onChange={(v) => setS((o) => ({ ...o, t: v }))} format={(v) => fmtPct(v, 0)} inputScale={100} unit="%" hint="Applies to both holding layers." />
        <SliderField label="Owner’s personal dividend tax (tₚ)" value={s.tp} min={0} max={0.6} step={0.01} onChange={(v) => setS((o) => ({ ...o, tp: v }))} format={(v) => fmtPct(v, 0)} inputScale={100} unit="%" />
      </ControlGrid>
      {r.state === 'NO_PROFIT' ? (
        <p className="mt-4 text-sm text-ink" data-testid="i2-state" data-state="NO_PROFIT">
          <span className="font-medium">No profit.</span> No profit to distribute: every flow is zero.
        </p>
      ) : stop >= 0 ? (
        <p className="mt-4 text-sm text-ink" data-testid="i2-state" data-state="STOPS">
          <span className="font-medium">Cash stops at the {LAYER_NAMES[stop]}.</span> Its payout is 0%, so nothing is paid up from there and the owner receives 0.00.
        </p>
      ) : (
        <p className="sr-only" data-testid="i2-state" data-state="OK">Cash reaches the owner.</p>
      )}
      <StatGrid cols={3} className="mt-5">
        <Stat label="Owner’s cash" value={fmt2(r.owner_cash)} sub={r.owner_share_of_profit === null ? '—: no profit to distribute' : `${fmtPct(r.owner_share_of_profit, 2)} of the profit, after personal tax`} emphasis />
        <Stat label="Direct-ownership equivalent" value={fmt2(r.direct_equivalent)} sub="same cash-flow right held directly, one payout" />
        <Stat label="Cash gap vs direct" value={fmt2(r.cash_gap_vs_direct)} sub="kept or taxed inside the chain, not necessarily lost" />
        <Stat
          label="Retained inside the group"
          value={fmt2(r.group_retained)}
          sub={`operating ${fmt2(r.retained_by_layer[0])} · middle ${fmt2(r.retained_by_layer[1])} · top ${fmt2(r.retained_by_layer[2])}`}
        />
        <Stat label="Paid to other shareholders" value={fmt2(others)} sub="at every level of the chain" />
        <Stat label="Taxes" value={fmt2(taxes)} sub="company layers plus the owner’s personal tax" />
        <Stat label="Owner’s cash-flow right" value={fmtPct(r.cash_flow_right, 2)} sub="product of the three stakes" />
      </StatGrid>
      <h4 className="label-mono mb-3 mt-8 text-ink-muted">Where the profit goes</h4>
      {r.state === 'NO_PROFIT' ? (
        <p className="text-sm text-ink-muted">Nothing to draw: the profit is zero.</p>
      ) : (
        <>
          <FlowChart nodes={nodes} profit={s.profit} ariaLabel={aria} />
          <p className="mt-2 text-xs text-ink-faint">The pale band is cash moving up to the next company; the bars show where each company’s inflow ends up.</p>
        </>
      )}
      <div className="mt-4" aria-hidden="true">
        <div className="flex h-5 w-full overflow-hidden rounded-sm border border-line-strong">
          {summary.map((g) => (
            <div
              key={g.key}
              className={g.key === 'owner' ? 'bg-accent' : g.key === 'others' ? 'bg-ink-muted' : g.key === 'tax' ? 'bg-ink' : 'bg-line-strong'}
              style={{ width: `${s.profit > 0 ? (g.value / s.profit) * 100 : 0}%` }}
            />
          ))}
        </div>
      </div>
      <Legend
        items={summary.map((g) => ({
          swatch: boxSwatch(g.key === 'owner' ? 'bg-accent' : g.key === 'others' ? 'bg-ink-muted' : g.key === 'tax' ? 'bg-ink' : 'bg-line-strong'),
          label: `${g.key === 'owner' ? 'Owner' : g.key === 'others' ? 'Other shareholders' : g.key === 'tax' ? 'Tax' : 'Retained inside the group'} ${fmt2(g.value)}`,
        }))}
      />
      <p className="mt-2 text-sm text-ink-muted" data-testid="i2-total">
        Total {fmt2(total)} = the profit {fmt2(s.profit)}
      </p>
      <SrTable
        caption="Where the profit goes, by company"
        head={['Company', 'Cash arriving', 'Moving up', 'Other shareholders', 'Tax', 'Retained']}
        rows={nodes.slice(0, 3).map((n) => [n.name, fmt2(n.inflow), fmt2(n.segs[0].value), fmt2(n.segs[1].value), fmt2(n.segs[2].value), fmt2(n.segs[3].value)])}
      />
    </Figure>
  )
}

function FlowChart({ nodes, profit, ariaLabel }: { nodes: { name: string; inflow: number; segs: Seg[] }[]; profit: number; ariaLabel: string }) {
  return (
    <ChartFrame label={ariaLabel} height={(w) => (w >= WIDE ? 270 : 8 + nodes.length * 56)}>
      {(w) => {
        if (w >= WIDE) {
          const lm = 8
          const barW = 16
          const labelRoom = 128
          const span = (w - lm - labelRoom - barW) / (nodes.length - 1)
          const top = 34
          const sc = (270 - top - 14) / profit
          return (
            <>
              {nodes.map((n, k) => {
                const x = lm + k * span
                let y = top
                const anchor = k === 0 ? 'start' : 'middle'
                return (
                  <g key={k}>
                    <text x={anchor === 'start' ? x : x + barW / 2} y={18} textAnchor={anchor} className={NOTE}>
                      {n.name[0].toUpperCase() + n.name.slice(1)}
                    </text>
                    {n.segs.map((sg, i) => {
                      const hh = sg.value * sc
                      const y0 = y
                      y += hh
                      if (hh <= 0.0001) return null
                      return (
                        <g key={i}>
                          <rect x={x} y={y0} width={barW} height={hh} className={SEG_CLASS[sg.key]} strokeWidth={sg.key === 'up' ? 1 : 0} />
                          {sg.key === 'up' && k < nodes.length - 1 ? (
                            <rect x={x + barW} y={y0} width={span - barW} height={hh} className="fill-accent-soft" opacity={0.9} />
                          ) : null}
                          {sg.key !== 'up' && hh >= 12 ? (
                            <text x={x + barW + 6} y={y0 + hh / 2} dominantBaseline="middle" className={TICK}>
                              {SEG_WORD[sg.key]} {fmt2(sg.value)}
                            </text>
                          ) : null}
                        </g>
                      )
                    })}
                  </g>
                )
              })}
            </>
          )
        }
        const lm = 8
        const full = w - 2 * lm
        return (
          <>
            {nodes.map((n, k) => {
              const y = 6 + k * 56
              let x = lm
              return (
                <g key={k}>
                  <text x={lm} y={y + 12} className={NOTE}>
                    {n.name[0].toUpperCase() + n.name.slice(1)} · {fmt2(n.inflow)} arrives
                  </text>
                  {n.segs.map((sg, i) => {
                    const ww = (sg.value / profit) * full
                    const x0 = x
                    x += ww
                    return ww > 0.0001 ? <rect key={i} x={x0} y={y + 20} width={ww} height={22} className={SEG_CLASS[sg.key]} strokeWidth={sg.key === 'up' ? 1 : 0} /> : null
                  })}
                </g>
              )
            })}
          </>
        )
      }}
    </ChartFrame>
  )
}

/* =========================================================== Figure 5 / I4: tunnelling incentive */

const I4_DEFAULTS = { T: 100, cLow: 0.1948, cHigh: 0.4, delta: 0.2 }
const TUNNEL_TEXT: Record<string, string> = {
  PROFITABLE: 'The controller gains even though value is destroyed.',
  INDIFFERENT: 'Exactly at break-even: the controller neither gains nor loses.',
  UNPROFITABLE: 'Too much value is destroyed: the transfer no longer pays the controller.',
  NO_TRANSFER: 'No value is moved, so nothing changes hands.',
}
const TUNNEL_WORD: Record<string, string> = { PROFITABLE: 'Profitable', INDIFFERENT: 'Indifferent', UNPROFITABLE: 'Unprofitable', NO_TRANSFER: 'No transfer' }

function TunnelingIncentiveCalculator() {
  const [s, setS] = useState(I4_DEFAULTS)
  const set = (k: keyof typeof I4_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const r = tunneling(s.T, s.cLow, s.cHigh, s.delta)
  const outsidersNet = r.minority_loss_low - r.minority_gain_high
  const star = r.breakeven_destroyed
  const noPay = star < 0
  const gainAt = (d: number) => s.T * ((1 - d) * s.cHigh - s.cLow)
  const aria = `Controller's gain against the share of value destroyed, from 0% to 100%, for a transfer of ${fmtInt(s.T)}. At ${fmtPct(s.delta, 0)} destroyed the gain is ${fmtSigned2(r.controller_gain)}. ${noPay ? 'Moving value this way never pays the controller.' : `Break-even at ${fmtPct(star, 1)} destroyed.`}`
  return (
    <Figure
      idPrefix="ctoc-tunnel"
      number={NUM['tunneling-incentive-calculator']}
      kind="Interactive"
      title="When destroying value still pays"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Equation 4: G = T[(1 − δ)c<sub>high</sub> − c<sub>low</sub>]; break-even δ* = 1 − c<sub>low</sub>/c<sub>high</sub>. An incentive model only: it ignores penalties, reputation and
          private benefits. It is not an allegation about any person or company. Nothing in the source collection alleges that Tsutsumi, Li or any other
          person named here tunnelled value, and the example uses their published shareholdings only because they are real numbers.
        </>
      }
    >
      <KindBadge>{ILLUSTRATIVE}</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I4_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={2}>
        <SliderField label="Value moved (T)" value={s.T} min={0} max={1000} step={10} onChange={set('T')} format={(v) => `${fmtInt(v)} units`} unit="units" />
        <SliderField label="Controller’s cash-flow share in the source company (c_low)" value={s.cLow} min={0.01} max={1} step={0.0001} onChange={set('cLow')} format={(v) => fmtPct(v, 2)} inputScale={100} unit="%" />
        <SliderField label="Controller’s cash-flow share in the destination company (c_high)" value={s.cHigh} min={0.01} max={1} step={0.0001} onChange={set('cHigh')} format={(v) => fmtPct(v, 2)} inputScale={100} unit="%" />
        <SliderField label="Share of value destroyed in the transfer (δ)" value={s.delta} min={0} max={1} step={0.01} onChange={set('delta')} format={(v) => fmtPct(v, 0)} inputScale={100} unit="%" />
      </ControlGrid>
      <p className="mt-4 text-sm text-ink" data-testid="i4-state" data-state={r.state}>
        <span className="font-medium">{TUNNEL_WORD[r.state]}.</span> {TUNNEL_TEXT[r.state]}
      </p>
      <StatGrid cols={3} className="mt-5">
        <Stat label="Controller’s gain" value={fmtSigned2(r.controller_gain)} sub={TUNNEL_WORD[r.state]} emphasis />
        <Stat label="Outside owners whose claims run through the source company lose" value={fmt2(r.minority_loss_low)} sub="at every level of the chain above it" />
        <Stat label="Outside owners of the destination gain" value={fmt2(r.minority_gain_high)} />
        <Stat label="Value destroyed" value={fmt2(r.value_destroyed)} />
        <Stat label="Outsiders’ net loss" value={fmt2(outsidersNet)} sub="source loss − destination gain = controller’s gain + value destroyed" />
        <Stat
          label="Break-even destruction δ*"
          value={noPay ? 'None' : fmtPct(star, 1)}
          sub={noPay ? 'Moving value this way never pays the controller; reverse the direction.' : 'the controller gains while δ is below this'}
        />
      </StatGrid>
      <ChartFrame label={aria} height={(w) => (w < 480 ? 250 : 270)}>
        {(w, h) => {
          const m = { l: 56, r: 14, t: 16, b: 40 }
          const g0 = gainAt(0)
          const g1 = gainAt(1)
          let lo = Math.min(0, g0, g1)
          let hi = Math.max(0, g0, g1)
          if (hi - lo < 1e-9) {
            lo = -1
            hi = 1
          }
          const pad = (hi - lo) * 0.08
          const x = linear(0, 1, m.l, w - m.r)
          const y = linear(lo - pad, hi + pad, h - m.b, m.t)
          const showBand = !noPay && star > 0 && s.cHigh > s.cLow
          return (
            <>
              {niceTicks(lo, hi, 4).map((t) => (
                <g key={`y${t}`}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={t === 0 ? 1.5 : 1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fmtInt(t)}
                  </text>
                </g>
              ))}
              {[0, 0.25, 0.5, 0.75, 1].map((t) => (
                <text key={`x${t}`} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {Math.round(t * 100)}%
                </text>
              ))}
              {showBand ? <polygon points={`${x(0)},${y(0)} ${x(0)},${y(g0)} ${x(star)},${y(0)}`} className="fill-accent-soft" /> : null}
              <line x1={x(0)} y1={y(g0)} x2={x(1)} y2={y(g1)} className="stroke-accent" strokeWidth={2.5} />
              {showBand ? (
                <>
                  <line x1={x(star)} x2={x(star)} y1={m.t} y2={h - m.b} className="stroke-ink" strokeDasharray="4 3" strokeWidth={1.25} />
                  <text x={x(star) + 5} y={m.t + 10} className={NOTE}>
                    δ* {fmtPct(star, 1)}
                  </text>
                </>
              ) : null}
              <circle cx={x(s.delta)} cy={y(gainAt(s.delta))} r={5} className="fill-accent stroke-paper" strokeWidth={1.5} />
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                share of value destroyed, δ
              </text>
              <text x={m.l} y={11} className={AXIS_LABEL}>
                controller’s gain
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Controller’s gain for this transfer' },
          { swatch: boxSwatch('bg-accent-soft'), label: 'Profitable for the controller although value is destroyed (0 to δ*)' },
          { swatch: lineSwatch('stroke-ink', '4 3'), label: 'Break-even δ*' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== Figure 6: control premia (static, source data) */

const PREMIA = graphData.control_premia_SOURCE_DATA as unknown as { rows: [string, number, number][] }

function ControlPremiumChart() {
  const rows = PREMIA.rows
  const label = `Control premia by country, two measures. ${rows.map(([c, b, v]) => `${c}: block premium ${fmtPct(b, 0)}, voting premium ${fmtPct(v, 0)}`).join('; ')}.`
  return (
    <Figure
      idPrefix="ctoc-premia"
      number={NUM['control-premium-chart']}
      title="How much more control-conferring shares cost than minority shares"
      evidence={['EMPIRICAL']}
      note={<>One study, two different measures, as quoted by Schneider (2013); not current market data. World Bank (2007), via Schneider.</>}
    >
      <KindBadge>Source data</KindBadge>
      <ChartFrame label={label} height={(w) => (w < 420 ? 360 : 330)}>
        {(w, h) => {
          const m = { l: w < 420 ? 84 : 104, r: 40, t: 8, b: 30 }
          const x = linear(0, 0.7, m.l, w - m.r)
          const groupH = (h - m.t - m.b) / rows.length
          const bh = Math.min(20, (groupH - 12) / 2)
          return (
            <>
              {[0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7].map((t) => (
                <g key={t}>
                  <line x1={x(t)} x2={x(t)} y1={m.t} y2={h - m.b} className="stroke-line" strokeWidth={1} />
                  <text x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                    {Math.round(t * 100)}%
                  </text>
                </g>
              ))}
              {rows.map(([country, block, vote], i) => {
                const y0 = m.t + i * groupH + (groupH - 2 * bh - 2) / 2
                return (
                  <g key={country}>
                    <text x={m.l - 8} y={y0 + bh + 1} textAnchor="end" dominantBaseline="middle" className={NOTE}>
                      {country}
                    </text>
                    <rect x={m.l} y={y0} width={Math.max(1, x(block) - m.l)} height={bh} className="fill-accent" />
                    <text x={x(block) + 5} y={y0 + bh / 2} dominantBaseline="middle" className={TICK}>
                      {fmtPct(block, 0)}
                    </text>
                    <rect x={m.l} y={y0 + bh + 2} width={Math.max(1, x(vote) - m.l)} height={bh} className="fill-ink-muted" />
                    <text x={x(vote) + 5} y={y0 + bh + 2 + bh / 2} dominantBaseline="middle" className={TICK}>
                      {fmtPct(vote, 0)}
                    </text>
                  </g>
                )
              })}
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: boxSwatch('bg-accent'), label: 'Block premium (upper bar)' },
          { swatch: boxSwatch('bg-ink-muted'), label: 'Voting premium (lower bar)' },
        ]}
      />
      <SrTable
        caption="Control premia by country"
        head={['Country', 'Block premium', 'Voting premium']}
        rows={rows.map(([c, b, v]) => [c, fmtPct(b, 0), fmtPct(v, 0)])}
      />
    </Figure>
  )
}

/* =========================================================== Figure 7: cross-holding diagram (static) */

const OVERSTATEMENT_CURVE = (graphData.cross_overstatement_curve as [number, number][]).map(([x]) => [x, symmetricRingOverstatement(x)] as [number, number])

/** Inset curve: overstatement s/(1-s) against the fraction of each firm held inside the group. */
function OverstatementCurve({ marker, ariaLabel, markerLabel }: { marker: number; ariaLabel: string; markerLabel: string }) {
  return (
    <ChartFrame label={ariaLabel} height={(w) => (w < 420 ? 170 : 190)}>
      {(w, h) => {
        const m = { l: 48, r: 14, t: 14, b: 38 }
        const x = linear(0, 0.6, m.l, w - m.r)
        const y = linear(0, 1.5, h - m.b, m.t)
        const pts = OVERSTATEMENT_CURVE.map(([a, b]) => `${x(a)},${y(b)}`).join(' ')
        const inside = marker <= 0.6
        return (
          <>
            {[0, 0.5, 1, 1.5].map((t) => (
              <g key={t}>
                <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                  {Math.round(t * 100)}%
                </text>
              </g>
            ))}
            {[0, 0.2, 0.4, 0.6].map((t) => (
              <text key={t} x={x(t)} y={h - m.b + 15} textAnchor="middle" className={TICK}>
                {Math.round(t * 100)}%
              </text>
            ))}
            <polyline points={pts} fill="none" className="stroke-accent" strokeWidth={2.5} />
            {inside ? (
              <>
                <circle cx={x(marker)} cy={y(symmetricRingOverstatement(marker))} r={5} className="fill-accent stroke-paper" strokeWidth={1.5} />
                <text x={x(marker) - 8} y={y(symmetricRingOverstatement(marker)) - 8} textAnchor="end" className={NOTE}>
                  {markerLabel}
                </text>
              </>
            ) : (
              <text x={w - m.r} y={m.t + 12} textAnchor="end" className={NOTE}>
                {markerLabel} (beyond this axis)
              </text>
            )}
            <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
              share of each firm held inside the group
            </text>
            <text x={m.l} y={9} className={AXIS_LABEL}>
              overstatement
            </text>
          </>
        )
      }}
    </ChartFrame>
  )
}

function CrossHoldingDiagram() {
  const x = 0.25
  const p = mutualPair(100, 100, x)
  const stake = p.v_A - 100
  const label = `Two firms, A and B, each own 25% of the other. Each firm's value is its own business of 100 plus a stake of ${stake.toFixed(1)} in the other, ${p.v_A.toFixed(1)} in all. The two values add to ${p.sum_market_values.toFixed(1)} while the real businesses are worth ${p.real_assets.toFixed(0)}.`
  return (
    <Figure
      idPrefix="ctoc-crossdiagram"
      number={NUM['cross-holding-diagram']}
      title="Why market values count the same business twice"
      evidence={['FORMAL MODEL']}
      note={<>Each firm’s value includes a slice of the other’s. Outsiders still own exactly the 200 of real business. Illustrative values: each firm’s own business is 100 and each holds 25% of the other.</>}
    >
      <KindBadge>Identity · illustrative values</KindBadge>
      <ChartFrame label={label} height={(w) => (w < 420 ? 330 : 300)}>
        {(w, h) => {
          const narrow = w < 420
          const pad = 12
          const colW = (w - 2 * pad - 24) / 2
          const cxA = pad + colW / 2
          const cxB = w - pad - colW / 2
          const r = Math.min(34, colW / 2 - 4)
          const cy = 46
          const maxV = p.sum_market_values
          const barX = (cx: number) => cx - colW / 2
          const scale = colW / p.v_A
          const barH = 18
          return (
            <>
              {[
                [cxA, 'A'],
                [cxB, 'B'],
              ].map(([cx, name]) => (
                <g key={String(name)}>
                  <circle cx={cx as number} cy={cy} r={r} className="fill-paper stroke-ink" strokeWidth={1.75} />
                  <text x={cx as number} y={cy + 6} textAnchor="middle" className="fill-ink text-[18px] font-semibold">
                    {name as string}
                  </text>
                </g>
              ))}
              <line x1={cxA + r + 4} x2={cxB - r - 8} y1={cy - 10} y2={cy - 10} className="stroke-ink" strokeWidth={1.5} />
              <Arrow x={cxB - r - 4} y={cy - 10} dir="right" />
              <line x1={cxB - r - 4} x2={cxA + r + 8} y1={cy + 12} y2={cy + 12} className="stroke-ink" strokeWidth={1.5} />
              <polygon points={`${cxA + r + 4},${cy + 12} ${cxA + r + 11},${cy + 8} ${cxA + r + 11},${cy + 16}`} className="fill-ink" />
              <text x={w / 2} y={cy - 16} textAnchor="middle" className={NOTE}>
                owns 25%
              </text>
              <text x={w / 2} y={cy + 30} textAnchor="middle" className={NOTE}>
                owns 25%
              </text>
              {[cxA, cxB].map((cx, i) => {
                const bx = barX(cx)
                const ownW = 100 * scale
                const stW = stake * scale
                const y = 112
                return (
                  <g key={i}>
                    <text x={cx} y={y - 8} textAnchor="middle" className={NOTE}>
                      Value {p.v_A.toFixed(1)}
                    </text>
                    <rect x={bx} y={y} width={ownW} height={barH} className="fill-line-strong" />
                    <rect x={bx + ownW} y={y} width={stW} height={barH} className="fill-accent" />
                    <text x={cx} y={y + barH + 15} textAnchor="middle" className={TICK}>
                      {narrow ? '100 + 33.3' : 'own business 100 + stake 33.3'}
                    </text>
                  </g>
                )
              })}
              {(() => {
                const y = 196
                const bx = pad
                const totalW = w - 2 * pad
                const sc = totalW / (maxV * 1.04)
                return (
                  <g>
                    <text x={bx} y={y - 8} className={NOTE}>
                      {narrow ? 'Sum 266.7 = 200 real + 66.7 twice' : `Sum of market values ${p.sum_market_values.toFixed(1)} = 200 real + ${(p.sum_market_values - 200).toFixed(1)} counted twice`}
                    </text>
                    <rect x={bx} y={y} width={200 * sc} height={barH + 4} className="fill-line-strong" />
                    <rect x={bx + 200 * sc} y={y} width={(p.sum_market_values - 200) * sc} height={barH + 4} className="fill-accent" />
                    <line x1={bx + 200 * sc} x2={bx + 200 * sc} y1={y - 6} y2={y + barH + 10} className="stroke-ink" strokeWidth={2} strokeDasharray="4 3" />
                    <text x={bx + 200 * sc} y={y + barH + 26} textAnchor="middle" className={NOTE}>
                      real businesses 200
                    </text>
                  </g>
                )
              })()}
              <text x={w - pad} y={h - 6} textAnchor="end" className={TICK}>
                Overstatement x/(1 − x) = 33.3% at x = 25%
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: boxSwatch('bg-line-strong'), label: 'Own business' },
          { swatch: boxSwatch('bg-accent'), label: 'Value of the stake in the other firm (counted twice)' },
          { swatch: lineSwatch('stroke-ink', '4 3'), label: 'Real businesses: 200' },
        ]}
      />
      <h4 className="label-mono mb-1 mt-6 text-ink-muted">Overstatement grows faster than the holding</h4>
      <OverstatementCurve
        marker={x}
        markerLabel="25% → 33.3%"
        ariaLabel="Overstatement of the summed market values, x divided by one minus x, against the fraction each firm holds of the other from 0% to 60%. At 25% it is 33.3%; at 50% it is 100%; at 60% it is 150%."
      />
      <SrTable
        caption="Cross-holding example"
        head={['Item', 'Value']}
        rows={[
          ['Own business of each firm', '100.0'],
          ['Value of each firm', p.v_A.toFixed(1)],
          ['Sum of market values', p.sum_market_values.toFixed(1)],
          ['Real businesses', p.real_assets.toFixed(1)],
          ['Overstatement', fmtPct(p.overstatement, 1)],
        ]}
      />
    </Figure>
  )
}

/* =========================================================== Figure 8 / I3: cross-shareholding calculator */

type KeiretsuPreset = 'custom' | 'mitsubishi' | 'sumitomo' | 'mitsui' | 'new3'
const KEIRETSU: Record<Exclude<KeiretsuPreset, 'custom'>, { x: number; label: string; short: string }> = {
  mitsubishi: { x: 0.35, label: 'Mitsubishi group avg 35%', short: '35%' },
  sumitomo: { x: 0.27, label: 'Sumitomo 27%', short: '27%' },
  mitsui: { x: 0.19, label: 'Mitsui 19%', short: '19%' },
  new3: { x: 0.14, label: 'New Three avg ~14%', short: '14%' },
}
const I3_DEFAULTS = { aA: 100, aB: 100, aC: 100, x: 0.25, ring: false, preset: 'custom' as KeiretsuPreset }

function CrossShareholdingCalculator() {
  const [s, setS] = useState(I3_DEFAULTS)
  const set = (k: 'aA' | 'aB' | 'aC') => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const xMax = s.ring ? 0.49 : 0.6
  const own = s.ring ? [s.aA, s.aB, s.aC] : [s.aA, s.aB]
  const firms = s.ring ? ['A', 'B', 'C'] : ['A', 'B']
  let values: number[]
  let sum: number
  let real: number
  let outside: number
  let overstatement: number | null
  let inside: number
  if (s.ring) {
    const C = [
      [0, s.x, s.x],
      [s.x, 0, s.x],
      [s.x, s.x, 0],
    ]
    const r = crossHoldings(own, C)
    values = r.values ?? own
    sum = r.sum_market_values ?? 0
    real = r.real_assets
    outside = (r.values ?? []).reduce((acc, v, j) => acc + r.outside_shares[j] * v, 0)
    overstatement = r.overstatement
    inside = 2 * s.x
  } else {
    const p = mutualPair(s.aA, s.aB, s.x)
    values = [p.v_A, p.v_B]
    sum = p.sum_market_values
    real = p.real_assets
    outside = p.outside_value
    overstatement = real > 0 ? p.overstatement : null
    inside = s.x
  }
  const identity = Math.abs(outside - real) <= 1e-9 * Math.max(1, real)
  const presetOver = s.preset !== 'custom' && !s.ring ? symmetricRingOverstatement(s.x) : null
  const aria = `Market values of ${firms.map((f, i) => `firm ${f} ${values[i].toFixed(1)}`).join(', ')}; their sum ${sum.toFixed(1)} against real business ${real.toFixed(1)}. ${overstatement === null ? 'Overstatement not defined: no real business.' : `Overstatement ${fmtPct(overstatement, 1)}.`}`
  const bars = [
    ...values.map((v, i) => ({ name: `Firm ${firms[i]}`, own: own[i], stakes: v - own[i] })),
    { name: 'Sum', own: real, stakes: sum - real },
  ]
  return (
    <Figure
      idPrefix="ctoc-cross"
      number={NUM['cross-shareholding-calculator']}
      kind="Interactive"
      title="Counting the same value twice"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Equation 5: v = (I − C)<sup>−1</sup>a. Outsiders own exactly the real business; the sum of market values exceeds it by x/(1 − x) for a pair (s/(1 − s) for a symmetric ring, s the inside-held
          fraction). Values and stakes are illustrative; equity values are net of debt; no control or liquidity premia. The keiretsu presets are the group averages in
          Miyashita and Russell, read as a symmetric ring, which real groups are not: an approximation.
        </>
      }
    >
      <KindBadge>{ILLUSTRATIVE}</KindBadge>
      <Toolbar>
        <Toggle
          label="Three-firm ring"
          value={s.ring ? 'on' : 'off'}
          onChange={(v) => setS((o) => ({ ...o, ring: v === 'on', preset: 'custom', x: v === 'on' ? Math.min(o.x, 0.49) : o.x }))}
          options={[
            { value: 'off', label: 'Two firms' },
            { value: 'on', label: 'Three-firm ring' },
          ]}
        />
        <ResetButton onClick={() => setS(I3_DEFAULTS)} />
      </Toolbar>
      {s.ring ? null : (
        <div className="mb-5">
          <p className="mb-2 text-sm text-ink-muted">Keiretsu presets, the group’s average cross-shareholding ratio: 35% Mitsubishi group avg · 27% Sumitomo · 19% Mitsui · 14% New Three avg (~).</p>
          <Toggle
            label="Keiretsu presets: Mitsubishi group avg 35%, Sumitomo 27%, Mitsui 19%, New Three avg about 14%"
            value={s.preset}
            onChange={(v) => setS((o) => ({ ...o, preset: v as KeiretsuPreset, x: v === 'custom' ? o.x : KEIRETSU[v as Exclude<KeiretsuPreset, 'custom'>].x }))}
            options={[
              { value: 'custom', label: 'Custom' },
              ...(Object.keys(KEIRETSU) as Exclude<KeiretsuPreset, 'custom'>[]).map((k) => ({ value: k, label: KEIRETSU[k].short })),
            ]}
          />
        </div>
      )}
      <ControlGrid max={3}>
        <SliderField label="Firm A’s own business (a_A)" value={s.aA} min={0} max={1000} step={10} onChange={set('aA')} format={(v) => `${fmtInt(v)} units`} unit="units" />
        <SliderField label="Firm B’s own business (a_B)" value={s.aB} min={0} max={1000} step={10} onChange={set('aB')} format={(v) => `${fmtInt(v)} units`} unit="units" />
        {s.ring ? <SliderField label="Firm C’s own business (a_C)" value={s.aC} min={0} max={1000} step={10} onChange={set('aC')} format={(v) => `${fmtInt(v)} units`} unit="units" /> : null}
        <SliderField
          label={s.ring ? 'Cross-holding x (each firm holds x of each other firm)' : 'Cross-holding x (each owns x of the other)'}
          value={Math.min(s.x, xMax)}
          min={0}
          max={xMax}
          step={0.01}
          onChange={(v) => setS((o) => ({ ...o, x: v, preset: 'custom' }))}
          format={(v) => fmtPct(v, 0)}
          inputScale={100}
          unit="%"
          hint={s.ring ? 'Maximum 49% in a ring: each firm’s column of holdings (2x) must stay below 100%.' : undefined}
        />
      </ControlGrid>
      {presetOver !== null ? (
        <p className="mt-3 text-sm text-ink-muted" data-testid="i3-preset">
          {KEIRETSU[s.preset as Exclude<KeiretsuPreset, 'custom'>].label}: overstatement x/(1 − x) = {fmtPct(presetOver, 1)}. Group averages read as a symmetric ring — an approximation.
        </p>
      ) : null}
      <StatGrid cols={3} className="mt-5">
        {values.map((v, i) => (
          <Stat key={i} label={`Market value V_${firms[i]}`} value={fmt1(v)} sub={`own business ${fmt1(own[i])}`} />
        ))}
        <Stat label="Sum of market values" value={fmt1(sum)} />
        <Stat label="Real business value" value={fmt1(real)} />
        <Stat
          label="Overstatement"
          value={overstatement === null ? 'Undefined' : fmtPct(overstatement, 1)}
          sub={overstatement === null ? 'Undefined: no real business' : 'sum of market values ÷ real business − 1'}
          emphasis
        />
        <Stat label="Outside shareholders’ value" value={fmt1(outside)} sub={identity ? '✓ identity holds: equal to the real business' : '✗ identity check failed'} />
      </StatGrid>
      <ChartFrame label={aria} height={(w) => (w < 420 ? 240 : 270)}>
        {(w, h) => {
          const m = { l: 44, r: 12, t: 22, b: 34 }
          const top = Math.max(sum, ...values, 1)
          const y = linear(0, top * 1.08, h - m.b, m.t)
          const slot = (w - m.l - m.r) / bars.length
          const bw = Math.min(70, slot * 0.6)
          return (
            <>
              {niceTicks(0, top, 4).map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fmtInt(t)}
                  </text>
                </g>
              ))}
              {bars.map((b, i) => {
                const cx = m.l + slot * (i + 0.5)
                return (
                  <g key={i}>
                    <rect x={cx - bw / 2} y={y(b.own)} width={bw} height={Math.max(0, y(0) - y(b.own))} className="fill-line-strong" />
                    <rect x={cx - bw / 2} y={y(b.own + b.stakes)} width={bw} height={Math.max(0, y(b.own) - y(b.own + b.stakes))} className="fill-accent" />
                    <text x={cx} y={y(b.own + b.stakes) - 5} textAnchor="middle" className={NOTE}>
                      {fmt1(b.own + b.stakes)}
                    </text>
                    <text x={cx} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                      {b.name}
                    </text>
                  </g>
                )
              })}
              {(() => {
                const cx = m.l + slot * (bars.length - 0.5)
                return <line x1={cx - bw / 2 - 8} x2={cx + bw / 2 + 8} y1={y(real)} y2={y(real)} className="stroke-ink" strokeWidth={2} strokeDasharray="5 3" />
              })()}
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: boxSwatch('bg-line-strong'), label: 'Own business' },
          { swatch: boxSwatch('bg-accent'), label: 'Value of stakes in the other firms' },
          { swatch: lineSwatch('stroke-ink', '5 3'), label: `Real business: ${fmt1(real)}` },
        ]}
      />
      <h4 className="label-mono mb-1 mt-6 text-ink-muted">Overstatement against the share held inside the group</h4>
      <OverstatementCurve
        marker={inside}
        markerLabel={`${fmtPct(inside, 0)} → ${overstatement === null ? 'n/a (no real business)' : fmtPct(symmetricRingOverstatement(inside), 1)}`}
        ariaLabel={`Overstatement s over one minus s against the inside-held fraction s from 0% to 60%. Current s ${fmtPct(inside, 0)}, overstatement ${fmtPct(symmetricRingOverstatement(inside), 1)}.`}
      />
      <SrTable caption="Cross-shareholding results" head={['Firm', 'Own business', 'Market value']} rows={values.map((v, i) => [`Firm ${firms[i]}`, fmt1(own[i]), fmt1(v)])} />
    </Figure>
  )
}

/* =========================================================== Figure 9: Berkshire capital flow (static, source data) */

const FLOAT = (graphData.berkshire_float_SOURCE_DATA as unknown as { float_usd_bn: [number, number][]; deferred_taxes_usd_bn_approx: number })
const fmtBn = (v: number) => (v < 1 ? `$${v.toFixed(3)}bn` : `$${v}bn`)

function BerkshireCapitalFlowDiagram() {
  const hubLabel = 'Hub and spokes: five subsidiaries send cash up to headquarters, which has 17 staff and 6 officers per the authors’ chart, and headquarters sends it on to the subsidiaries with the highest returns.'
  const floatLabel = `Berkshire float on a log scale: ${FLOAT.float_usd_bn.map(([y, v]) => `${y} ${fmtBn(v)}`).join(', ')}. Deferred taxes about $${FLOAT.deferred_taxes_usd_bn_approx}bn.`
  return (
    <Figure
      idPrefix="ctoc-berkshire"
      number={NUM['berkshire-capital-flow-diagram']}
      title="The holding company as an internal bank"
      evidence={['EMPIRICAL', 'CONCEPTUAL']}
      note={
        <>
          Cash moves inside the group without passing through banks or shareholders. Float and deferred taxes fund it, and both are liabilities. Source data: float and deferred taxes from
          Cunningham and Cuba (2020); “17 staff, 6 officers” from the authors’ chart. The flow diagram is conceptual.
        </>
      }
    >
      <KindBadge>Source data + conceptual</KindBadge>
      <div className="@container">
        <div className="grid grid-cols-1 gap-8 @min-[44rem]:grid-cols-2">
          <div>
            <h4 className="label-mono mb-2 text-ink-muted">Cash flows (conceptual)</h4>
            <ChartFrame label={hubLabel} height={() => 300}>
              {(w, h) => {
                const cx = w / 2
                const cy = h / 2
                const subs = [
                  [0.16, 0.14],
                  [0.84, 0.14],
                  [0.1, 0.55],
                  [0.9, 0.55],
                  [0.5, 0.9],
                ]
                return (
                  <>
                    {subs.map(([fx, fy], i) => {
                      const sx = fx * w
                      const sy = fy * h
                      const hot = i === 1 || i === 4
                      const dx = cx - sx
                      const dy = cy - sy
                      const len = Math.hypot(dx, dy) || 1
                      const ux = dx / len
                      const uy = dy / len
                      const nx = -uy * 5
                      const ny = ux * 5
                      const tHub = Math.min(52 / (Math.abs(ux) || 1e-6), 28 / (Math.abs(uy) || 1e-6)) + 6
                      const tSub = Math.min(28 / (Math.abs(ux) || 1e-6), 17 / (Math.abs(uy) || 1e-6)) + 6
                      const upFrom = [sx + ux * tSub + nx, sy + uy * tSub + ny]
                      const upTo = [cx - ux * tHub + nx, cy - uy * tHub + ny]
                      const dnFrom = [cx - ux * tHub - nx, cy - uy * tHub - ny]
                      const dnTo = [sx + ux * tSub - nx, sy + uy * tSub - ny]
                      const head = (to: number[], dirx: number, diry: number) =>
                        `${to[0]},${to[1]} ${to[0] - dirx * 9 - diry * 4.5},${to[1] - diry * 9 + dirx * 4.5} ${to[0] - dirx * 9 + diry * 4.5},${to[1] - diry * 9 - dirx * 4.5}`
                      return (
                        <g key={i}>
                          <line x1={upFrom[0]} y1={upFrom[1]} x2={upTo[0]} y2={upTo[1]} className="stroke-ink-muted" strokeWidth={1.5} />
                          <polygon points={head(upTo, ux, uy)} className="fill-ink-muted" />
                          {hot ? (
                            <>
                              <line x1={dnFrom[0]} y1={dnFrom[1]} x2={dnTo[0]} y2={dnTo[1]} className="stroke-accent" strokeWidth={2.5} />
                              <polygon points={head(dnTo, -ux, -uy)} className="fill-accent" />
                            </>
                          ) : null}
                          <rect x={sx - 28} y={sy - 17} width={56} height={34} rx={3} className="fill-paper stroke-ink" strokeWidth={1.25} />
                          <text x={sx} y={sy + 4} textAnchor="middle" className={TICK}>
                            Sub {i + 1}
                          </text>
                        </g>
                      )
                    })}
                    <rect x={cx - 52} y={cy - 28} width={104} height={56} rx={4} className="fill-accent-soft stroke-accent" strokeWidth={1.75} />
                    <text x={cx} y={cy - 6} textAnchor="middle" className={KEY_CLASS}>
                      Headquarters
                    </text>
                    <text x={cx} y={cy + 12} textAnchor="middle" className={TICK}>
                      17 staff, 6 officers
                    </text>
                  </>
                )
              }}
            </ChartFrame>
            <Legend
              items={[
                { swatch: lineSwatch('stroke-ink-muted'), label: 'Cash sent up by the subsidiaries' },
                { swatch: lineSwatch('stroke-accent'), label: 'Reallocated to the highest-return subsidiaries' },
              ]}
            />
          </div>
          <div>
            <h4 className="label-mono mb-2 text-ink-muted">Float, log scale (US$ billion)</h4>
            <ChartFrame label={floatLabel} height={() => 300}>
              {(w, h) => {
                const m = { l: 12, r: 12, t: 12, b: 70 }
                const lo = Math.log10(0.01)
                const hi = Math.log10(100)
                const y = linear(lo, hi, h - m.b, m.t)
                const data = [...FLOAT.float_usd_bn.map(([yr, v]) => ({ name: String(yr), v, cls: 'fill-accent' })), { name: 'Deferred taxes ≈', v: FLOAT.deferred_taxes_usd_bn_approx, cls: 'fill-ink-muted' }]
                const slot = (w - m.l - m.r) / data.length
                const bw = Math.min(46, slot * 0.62)
                return (
                  <>
                    {[0.01, 0.1, 1, 10, 100].map((t) => (
                      <g key={t}>
                        <line x1={m.l} x2={w - m.r} y1={y(Math.log10(t))} y2={y(Math.log10(t))} className="stroke-line" strokeWidth={1} />
                        <text x={m.l + 2} y={y(Math.log10(t)) - 3} className={TICK}>
                          ${t}bn
                        </text>
                      </g>
                    ))}
                    {data.map((d, i) => {
                      const cx = m.l + slot * (i + 0.5)
                      const top = y(Math.log10(d.v))
                      return (
                        <g key={i}>
                          <rect x={cx - bw / 2} y={top} width={bw} height={h - m.b - top} className={d.cls} />
                          <text x={cx} y={top - 5} textAnchor="middle" className={TICK}>
                            {fmtBn(d.v)}
                          </text>
                          <text x={cx} y={h - m.b + 15} textAnchor="middle" className={TICK}>
                            {d.name}
                          </text>
                        </g>
                      )
                    })}
                    <text x={w / 2} y={h - 30} textAnchor="middle" className={NOTE}>
                      Float and deferred taxes are
                    </text>
                    <text x={w / 2} y={h - 14} textAnchor="middle" className={NOTE}>
                      real liabilities that fund investment
                    </text>
                  </>
                )
              }}
            </ChartFrame>
            <Legend
              items={[
                { swatch: boxSwatch('bg-accent'), label: 'Insurance float by year' },
                { swatch: boxSwatch('bg-ink-muted'), label: 'Deferred taxes, approximate' },
              ]}
            />
          </div>
        </div>
      </div>
      <SrTable
        caption="Berkshire float and deferred taxes (US$ billion, source data)"
        head={['Item', 'US$ billion']}
        rows={[...FLOAT.float_usd_bn.map(([y, v]) => [`Float ${y}`, v]), ['Deferred taxes, approximate', FLOAT.deferred_taxes_usd_bn_approx]]}
      />
    </Figure>
  )
}
const KEY_CLASS = 'fill-ink text-[14px] font-semibold'

/* =========================================================== Figure 10 / I5: reinvest or pay out */

type Regime = 'A' | 'B' | 'C' | 'D' | 'E'
interface RegimeDef {
  name: string
  assumption: string
  principalTaxedOnPayout: boolean
  corpTaxAnnual: number
  corpTaxLiquidation: number
  stepUp: boolean
}
const REGIMES: Record<Regime, RegimeDef> = {
  A: {
    name: 'A · this model',
    assumption: 'One flat rate τ on the yearly return when paid out and on the final gain when retained; no company-level tax.',
    principalTaxedOnPayout: false,
    corpTaxAnnual: 0,
    corpTaxLiquidation: 0,
    stepUp: false,
  },
  B: {
    name: 'B · untaxed company profit',
    assumption: 'The unit is profit that has not yet been taxed: paying it out taxes the principal at τ, retaining it defers all of that.',
    principalTaxedOnPayout: true,
    corpTaxAnnual: 0,
    corpTaxLiquidation: 0,
    stepUp: false,
  },
  C: {
    name: 'C · US C corporation taxed 21% a year',
    assumption: 'The company pays 21% on each year’s return and the owner then pays τ (preset 23.8%) on the gain. Illustrative US federal rates, checked 2026-12-21; other countries differ.',
    principalTaxedOnPayout: false,
    corpTaxAnnual: 0.21,
    corpTaxLiquidation: 0,
    stepUp: false,
  },
  D: {
    name: 'D · 21% corporate tax at liquidation',
    assumption: 'No yearly company tax; 21% is charged on the gain when the company is wound up, then the owner pays τ (preset 23.8%). Illustrative US federal rates, checked 2026-12-21.',
    principalTaxedOnPayout: false,
    corpTaxAnnual: 0,
    corpTaxLiquidation: 0.21,
    stepUp: false,
  },
  E: {
    name: 'E · held until death, basis steps up',
    assumption: 'The shares are held until death and the owner’s deferred tax lapses (US: 26 U.S.C. §1014, checked 2026-12-21); company-level tax is not modelled.',
    principalTaxedOnPayout: false,
    corpTaxAnnual: 0,
    corpTaxLiquidation: 0,
    stepUp: true,
  },
}
const I5_DEFAULTS = { r: 0.1, tau: 0.2, T: 20, k: 0, altOn: false, rAlt: 0.15, regime: 'A' as Regime }
const VERDICT_WORD: Record<DeferralState, string> = { RETAIN_BETTER: 'Retaining wins', PAYOUT_BETTER: 'Paying out wins', EQUAL: 'Equal' }
const VERDICT_TEXT: Record<DeferralState, string> = {
  RETAIN_BETTER: 'Leaving the money inside the group leaves the owner with more at the end, after the deferred tax is paid.',
  PAYOUT_BETTER: 'Paying out and reinvesting personally leaves the owner with more at the end.',
  EQUAL: 'No difference at this setting (no tax to defer, or no time for deferral to matter).',
}

function ReinvestOrPayoutCalculator() {
  const [s, setS] = useState(I5_DEFAULTS)
  const set = (k: 'r' | 'tau' | 'T' | 'k' | 'rAlt') => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const reg = REGIMES[s.regime]
  const isA = s.regime === 'A'
  const rAlt = isA && s.altOn ? s.rAlt : null
  const gen = (t: number, k: number) => deferralAdvantage(s.r, s.tau, t, k, reg.principalTaxedOnPayout, reg.corpTaxAnnual, reg.corpTaxLiquidation, reg.stepUp)
  const pointAt = (t: number, k: number) => {
    if (isA) {
      const m = reinvestVsPayout(s.r, s.tau, t, k, rAlt)
      return { pay: m.payout_wealth, ret: m.retain_wealth, adv: m.deferral_advantage, dtl: m.deferred_tax_liability }
    }
    const m = gen(t, k)
    return { pay: m.w_pay, ret: m.w_retain, adv: m.advantage, dtl: 0 }
  }
  const A = isA ? reinvestVsPayout(s.r, s.tau, s.T, s.k, rAlt) : null
  const G = isA ? null : gen(s.T, s.k)
  const pay = A ? A.payout_wealth : G!.w_pay
  const ret = A ? A.retain_wealth : G!.w_retain
  const adv = A ? A.deferral_advantage : G!.advantage
  const state: DeferralState = A ? A.state : G!.state
  const years = deferralBreakEvenYears(s.r, s.tau, 200, s.k, reg.principalTaxedOnPayout, reg.corpTaxAnnual, reg.corpTaxLiquidation, reg.stepUp)
  const be = A ? A.breakeven_overhead : null
  const beReason = s.tau === 0 ? 'no tax to defer' : s.T === 0 ? 'no time passes' : state === 'PAYOUT_BETTER' ? 'retaining loses even with no overhead' : 'no overhead below 100% cancels it'
  const pickRegime = (v: string) =>
    setS((o) => ({ ...o, regime: v as Regime, tau: v === 'C' || v === 'D' ? 0.238 : o.tau }))
  const curve = Array.from({ length: s.T + 1 }, (_, t) => ({ t, ...pointAt(t, s.k) }))
  const inset = Array.from({ length: 51 }, (_, i) => ({ k: i / 1000, adv: pointAt(s.T, i / 1000).adv }))
  const aria = `Wealth per unit over ${s.T} years: paying out ends at ${fmtX(pay)}, retaining at ${fmtX(ret)}. ${VERDICT_WORD[state]}. Regime ${reg.name}.`
  return (
    <Figure
      idPrefix="ctoc-deferral"
      number={NUM['reinvest-or-payout-calculator']}
      kind="Interactive"
      title="The arithmetic of waiting: deferral, overhead and returns"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Equation 6: W<sub>pay</sub> = (1 + r<sub>out</sub>(1 − τ))<sup>T</sup>; W<sub>retain</sub> = 1 + ((1 + r − k)<sup>T</sup> − 1)(1 − τ); deferred tax = τ((1 + r − k)<sup>T</sup> − 1).
          Regime A uses one flat rate and no company-level tax; regimes C and D show that company-level tax can reverse the verdict. Everything is certain: no inflation, exit
          costs, accumulated-earnings or personal-holding-company tax. The Berkshire float and deferred-tax figures in the article are source data; the inputs here are illustrative.
          Not legal or tax advice.
        </>
      }
    >
      <KindBadge>{ILLUSTRATIVE}</KindBadge>
      <Toolbar>
        <Toggle
          label="Tax regime"
          value={s.regime}
          onChange={pickRegime}
          options={(['A', 'B', 'C', 'D', 'E'] as Regime[]).map((k) => ({ value: k, label: k }))}
        />
        <ResetButton onClick={() => setS(I5_DEFAULTS)} />
      </Toolbar>
      <p className="mb-5 text-sm leading-relaxed text-ink" data-testid="i5-regime" data-regime={s.regime}>
        <span className="font-medium">Regime {reg.name}.</span> {reg.assumption}
      </p>
      <ControlGrid max={3}>
        <SliderField label="Return inside the group (r)" value={s.r} min={-0.1} max={0.3} step={0.005} onChange={set('r')} format={(v) => fmtPct(v, 1)} inputScale={100} unit="%/yr" />
        <SliderField label="Owner’s tax rate on returns and gains (τ)" value={s.tau} min={0} max={0.6} step={0.01} onChange={set('tau')} format={(v) => fmtPct(v, 1)} inputScale={100} unit="%" hint={s.regime === 'C' || s.regime === 'D' ? 'Preset to 23.8% for this regime; change it freely.' : undefined} />
        <SliderField label="Years (T)" value={s.T} min={0} max={50} step={1} onChange={set('T')} format={(v) => `${v} years`} unit="years" />
        <SliderField label="Holding overhead (k)" value={s.k} min={0} max={0.05} step={0.0005} onChange={set('k')} format={(v) => `${fmtPct(v, 2)} of assets a year`} inputScale={100} unit="%/yr" />
        {isA && s.altOn ? <SliderField label="Return outside the group (r_out)" value={s.rAlt} min={-0.1} max={0.3} step={0.005} onChange={set('rAlt')} format={(v) => fmtPct(v, 1)} inputScale={100} unit="%/yr" /> : null}
      </ControlGrid>
      <div className="mt-4">
        {isA ? (
          <Toggle
            label="Owner can earn a different return outside"
            value={s.altOn ? 'on' : 'off'}
            onChange={(v) => setS((o) => ({ ...o, altOn: v === 'on' }))}
            options={[
              { value: 'off', label: 'Same return outside' },
              { value: 'on', label: 'Different return outside' },
            ]}
          />
        ) : (
          <p className="text-sm text-ink-muted" data-testid="i5-alt-disabled">
            A different return outside the group belongs to regime A only; in regimes B to E the owner’s own return equals r.
          </p>
        )}
      </div>
      <p className="mt-4 text-sm text-ink" data-testid="i5-verdict" data-state={state}>
        <span className="font-medium">{VERDICT_WORD[state]}.</span> {VERDICT_TEXT[state]}
      </p>
      <StatGrid cols={3} className="mt-5">
        <Stat label="Pay-out path, wealth per unit" value={fmtX(pay)} sub="owner taxed each year on the return" />
        <Stat label="Retain path, wealth per unit" value={fmtX(ret)} sub={isA ? 'group compounds; owner taxed once at the end' : 'regime assumptions above'} />
        <Stat label="Deferral advantage" value={fmtSigned2(adv)} sub="retain − pay out, per unit" emphasis />
        {A ? <Stat label="Deferred tax owed at the end" value={fmt2(A.deferred_tax_liability)} sub="a real liability, payable on realisation" /> : null}
        {A ? (
          <Stat
            label="Overhead that cancels the advantage"
            value={be === null ? 'None' : fmtPct(be, 2)}
            sub={be === null ? beReason : 'a year, as a share of assets'}
          />
        ) : null}
        <Stat
          label="Years until retaining wins"
          value={years === null ? 'Not within 200 years' : `${years} ${years === 1 ? 'year' : 'years'}`}
          sub={
            years === null
              ? 'Retaining never becomes strictly better at these settings.'
              : years > 1
                ? `Retaining is equal or behind for the first ${years - 1} ${years - 1 === 1 ? 'year' : 'years'}.${isA && s.altOn ? ' Same return outside assumed.' : ''}`
                : `${isA && s.altOn ? 'Same return outside assumed. ' : ''}Retaining wins from the first year.`
          }
        />
      </StatGrid>
      <ChartFrame label={aria} height={(w) => (w < 480 ? 230 : 260)}>
        {(w, h) => {
          const m = { l: 44, r: 14, t: 14, b: 36 }
          const hiV = Math.max(...curve.map((c) => Math.max(c.pay, c.ret + c.dtl)), 1.01)
          const loV = Math.min(...curve.map((c) => Math.min(c.pay, c.ret)), 1)
          const x = linear(0, Math.max(s.T, 1), m.l, w - m.r)
          const y = linear(Math.min(loV, 1) - 0.02 * (hiV - loV), hiV * 1.04, h - m.b, m.t)
          const path = (f: (c: (typeof curve)[number]) => number) => curve.map((c, i) => `${i ? 'L' : 'M'}${x(c.t)},${y(f(c))}`).join(' ')
          return (
            <>
              {niceTicks(loV, hiV, 4).map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className="stroke-line" strokeWidth={1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {t.toFixed(t < 10 ? 1 : 0)}×
                  </text>
                </g>
              ))}
              {niceTicks(0, Math.max(s.T, 1), w < 480 ? 3 : 5).map((t) => (
                <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {t}
                </text>
              ))}
              {isA && curve.length > 1 ? (
                <path d={`${path((c) => c.ret + c.dtl)} ${[...curve].reverse().map((c) => `L${x(c.t)},${y(c.ret)}`).join(' ')} Z`} className="fill-accent-soft" />
              ) : null}
              <path d={path((c) => c.pay)} fill="none" className="stroke-ink-muted" strokeWidth={2.25} strokeDasharray="6 4" />
              <path d={path((c) => c.ret)} fill="none" className="stroke-accent" strokeWidth={2.5} />
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                years
              </text>
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: lineSwatch('stroke-accent'), label: 'Retain (after the final tax)' },
          { swatch: lineSwatch('stroke-ink-muted', '6 4'), label: 'Pay out and reinvest personally' },
          ...(isA ? [{ swatch: boxSwatch('bg-accent-soft'), label: 'Tax owed, not yet paid' }] : []),
        ]}
      />
      <h4 className="label-mono mb-1 mt-6 text-ink-muted">Deferral advantage against holding overhead (at {s.T} years)</h4>
      <ChartFrame
        label={`Deferral advantage against holding overhead from 0% to 5% a year at ${s.T} years. ${be === null ? 'No zero crossing.' : `The advantage reaches zero at an overhead of ${fmtPct(be, 2)}.`}`}
        height={(w) => (w < 480 ? 180 : 200)}
      >
        {(w, h) => {
          const m = { l: 48, r: 14, t: 14, b: 36 }
          const lo = Math.min(0, ...inset.map((p) => p.adv))
          const hi = Math.max(0, ...inset.map((p) => p.adv), 1e-9)
          const x = linear(0, 0.05, m.l, w - m.r)
          const y = linear(lo - (hi - lo) * 0.05, hi + (hi - lo) * 0.05, h - m.b, m.t)
          return (
            <>
              {niceTicks(lo, hi, 3).map((t) => (
                <g key={t}>
                  <line x1={m.l} x2={w - m.r} y1={y(t)} y2={y(t)} className={t === 0 ? 'stroke-ink-muted' : 'stroke-line'} strokeWidth={t === 0 ? 1.5 : 1} />
                  <text x={m.l - 6} y={y(t)} textAnchor="end" dominantBaseline="middle" className={TICK}>
                    {fmt2(t)}
                  </text>
                </g>
              ))}
              {[0, 0.01, 0.02, 0.03, 0.04, 0.05].map((t) => (
                <text key={t} x={x(t)} y={h - m.b + 16} textAnchor="middle" className={TICK}>
                  {Math.round(t * 100)}%
                </text>
              ))}
              <polyline points={inset.map((p) => `${x(p.k)},${y(p.adv)}`).join(' ')} fill="none" className="stroke-accent" strokeWidth={2.5} />
              <circle cx={x(s.k)} cy={y(pointAt(s.T, s.k).adv)} r={4.5} className="fill-accent stroke-paper" strokeWidth={1.5} />
              {be !== null && be <= 0.05 ? (
                <>
                  <circle cx={x(be)} cy={y(0)} r={5} className="fill-paper stroke-ink" strokeWidth={2} />
                  <text x={x(be) + 8} y={y(0) - 8} className={NOTE}>
                    zero at {fmtPct(be, 2)}
                  </text>
                </>
              ) : null}
              <text x={w - m.r} y={h - 4} textAnchor="end" className={AXIS_LABEL}>
                holding overhead k, a year
              </text>
            </>
          )
        }}
      </ChartFrame>
      <SrTable
        caption="Wealth per unit by year"
        head={['Year', 'Pay out', 'Retain']}
        rows={curve.filter((c) => c.t % 5 === 0 || c.t === s.T).map((c) => [c.t, fmt2(c.pay), fmt2(c.ret)])}
      />
    </Figure>
  )
}

/* =========================================================== Figure 11 / I6: liability separation */

const I6_DEFAULTS = { p: 0.05, L: 500, E: 100, G: 0, D: 400 }
const LIAB_TEXT: Record<string, { word: string; text: string }> = {
  PROTECTS: { word: 'Protects', text: 'The wall moves part of the loss to the subsidiary’s creditors, who charge for it in the interest rate.' },
  NEUTRALISED: { word: 'Neutralised', text: 'Equity plus guarantee covers the whole loss, so the separation protects nothing.' },
  NO_RISK: { word: 'No risk', text: 'With a zero failure probability or a zero loss there is nothing to bear and nobody to pay for it.' },
}

function LiabilitySeparationCalculator() {
  const [s, setS] = useState(I6_DEFAULTS)
  const set = (k: keyof typeof I6_DEFAULTS) => (v: number) => setS((o) => ({ ...o, [k]: v }))
  const r = liabilitySeparation(s.p, s.L, s.E, s.G, s.D)
  const cap = s.E + s.G
  const partLoss = Math.min(s.L, cap)
  const spreadPp = r.creditor_required_spread === null ? null : r.creditor_required_spread * 100
  const aria = `If the subsidiary fails with a loss of ${fmtInt(s.L)}, the parent bears ${fmtInt(partLoss)} and creditors ${fmtInt(s.L - partLoss)}. Expected loss: parent ${fmt2(r.expected_parent_loss_separate)} and creditors ${fmt2(r.creditor_expected_loss)} with a separate subsidiary; ${fmt2(r.expected_parent_loss_merged)} for the parent if the activity sits inside it.`
  return (
    <Figure
      idPrefix="ctoc-liability"
      number={NUM['liability-separation-calculator']}
      kind="Interactive"
      title="What the wall between companies is worth, and who pays for it"
      evidence={['FORMAL MODEL']}
      note={
        <>
          Equation 7: parent’s expected loss p·min(L, E + G); creditors’ expected loss p·max(0, L − E − G); spread = creditors’ expected loss ÷ debt. One period, risk-neutral creditors; veil-piercing, cross-guarantees, regulation and reputation
          are not modelled, and limited-liability rules vary by jurisdiction. Not legal or tax advice.
        </>
      }
    >
      <KindBadge>{ILLUSTRATIVE}</KindBadge>
      <Toolbar>
        <ResetButton onClick={() => setS(I6_DEFAULTS)} />
      </Toolbar>
      <ControlGrid max={3}>
        <SliderField label="Probability the subsidiary fails (p)" value={s.p} min={0} max={0.5} step={0.005} onChange={set('p')} format={(v) => fmtPct(v, 1)} inputScale={100} unit="%" />
        <SliderField label="Loss if it fails (L)" value={s.L} min={0} max={2000} step={10} onChange={set('L')} format={(v) => `${fmtInt(v)} units`} unit="units" />
        <SliderField label="Parent’s equity in the subsidiary (E)" value={s.E} min={0} max={1000} step={10} onChange={set('E')} format={(v) => `${fmtInt(v)} units`} unit="units" />
        <SliderField label="Parent guarantee (G)" value={s.G} min={0} max={1000} step={10} onChange={set('G')} format={(v) => `${fmtInt(v)} units`} unit="units" />
        <SliderField label="Subsidiary’s debt (D)" value={s.D} min={10} max={2000} step={10} onChange={set('D')} format={(v) => `${fmtInt(v)} units`} unit="units" />
      </ControlGrid>
      <p className="mt-4 text-sm text-ink" data-testid="i6-state" data-state={r.state}>
        <span className="font-medium">{LIAB_TEXT[r.state].word}.</span> {LIAB_TEXT[r.state].text}
      </p>
      <StatGrid cols={3} className="mt-5">
        <Stat label="Parent’s expected loss, separate subsidiary" value={fmt2(r.expected_parent_loss_separate)} emphasis />
        <Stat label="Same activity inside the parent" value={fmt2(r.expected_parent_loss_merged)} />
        <Stat label="Protection value" value={fmt2(r.protection_value)} sub="what the wall saves the parent" />
        <Stat label="Creditors’ expected loss" value={fmt2(r.creditor_expected_loss)} sub="equal to the protection value" />
        <Stat label="Creditors’ required spread" value={spreadPp === null ? '—' : `${fmt2(spreadPp)} pp`} sub="percentage points of extra yield on the debt" />
      </StatGrid>
      <ChartFrame label={aria} height={(w) => (w < 420 ? 250 : 230)}>
        {(w, h) => {
          const lm = 10
          const full = w - 2 * lm
          const bh = 22
          const row = (title: string, y: number, parts: [number, string][], scaleTo: number, marker?: number) => {
            let x = lm
            return (
              <g>
                <text x={lm} y={y - 6} className={NOTE}>
                  {title}
                </text>
                <rect x={lm} y={y} width={full} height={bh} className="fill-paper stroke-line-strong" strokeWidth={1} />
                {parts.map(([v, cls], i) => {
                  const ww = scaleTo > 0 ? (v / scaleTo) * full : 0
                  const x0 = x
                  x += ww
                  return ww > 0.0001 ? <rect key={i} x={x0} y={y} width={ww} height={bh} className={cls} /> : null
                })}
                {marker !== undefined && scaleTo > 0 ? (
                  <>
                    <line x1={lm + (marker / scaleTo) * full} x2={lm + (marker / scaleTo) * full} y1={y - 4} y2={y + bh + 4} className="stroke-ink" strokeWidth={2} strokeDasharray="4 3" />
                    <text x={Math.min(w - lm, lm + (marker / scaleTo) * full + 5)} y={y + bh + 16} textAnchor={lm + (marker / scaleTo) * full > w - 90 ? 'end' : 'start'} className={TICK}>
                      E + G = {fmtInt(cap)}
                    </text>
                  </>
                ) : null}
              </g>
            )
          }
          const scale1 = Math.max(s.L, cap, 1)
          const pL = s.p * s.L
          return (
            <>
              {row(`If it fails, loss L = ${fmtInt(s.L)}: parent ${fmtInt(partLoss)}, creditors ${fmtInt(s.L - partLoss)}`, 26, [[partLoss, 'fill-accent'], [s.L - partLoss, 'fill-ink-muted']], scale1, cap)}
              {row(`Expected loss, separate subsidiary: parent ${fmt2(r.expected_parent_loss_separate)}, creditors ${fmt2(r.creditor_expected_loss)}`, 104, [[r.expected_parent_loss_separate, 'fill-accent'], [r.creditor_expected_loss, 'fill-ink-muted']], pL)}
              {row(`Expected loss, same activity inside the parent: parent ${fmt2(r.expected_parent_loss_merged)}`, 172, [[r.expected_parent_loss_merged, 'fill-accent']], pL)}
              <text x={w - lm} y={h - 4} textAnchor="end" className={TICK} />
            </>
          )
        }}
      </ChartFrame>
      <Legend
        items={[
          { swatch: boxSwatch('bg-accent'), label: 'Borne by the parent' },
          { swatch: boxSwatch('bg-ink-muted'), label: 'Borne by the creditors' },
          { swatch: lineSwatch('stroke-ink', '4 3'), label: 'Equity plus guarantee, E + G' },
        ]}
      />
    </Figure>
  )
}

/* =========================================================== cover */

export function CompaniesThatOwnCompaniesCover() {
  const W = 960
  const H = 400
  const boxes: [number, number][] = [
    [480, 0], [524, 0], [568, 0], [612, 0],
    [502, 1], [546, 1], [590, 1],
    [524, 2], [568, 2],
    [546, 3],
  ]
  return (
    <figure className="mb-10">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="ctoc-cover-desc" className="block h-auto w-full rounded-sm border border-line bg-paper">
        <desc id="ctoc-cover-desc">A small block on a lever lifting a stack of boxes.</desc>
        <line x1={40} x2={920} y1={352} y2={352} className="stroke-line-strong" strokeWidth={2} />
        {/* fulcrum */}
        <polygon points="230,262 196,352 264,352" className="fill-paper stroke-ink" strokeWidth={2.5} />
        {/* beam, pivoting on the fulcrum: short end down, long end up */}
        <g transform="translate(230 258) rotate(-7)">
          <rect x={-140} y={-6} width={800} height={12} rx={2} className="fill-ink" />
          {/* the small block pressing the short end */}
          <rect x={-128} y={-40} width={34} height={34} className="fill-accent" />
          {/* the stack of companies on the long end */}
          {boxes.map(([x, row], i) => (
            <rect key={i} x={x} y={-6 - 42 * (row + 1)} width={40} height={40} className={row === 3 ? 'fill-accent-soft stroke-accent' : 'fill-paper stroke-ink'} strokeWidth={2} />
          ))}
        </g>
      </svg>
      <figcaption className="mt-2 text-sm text-ink-faint">Cover: a small block on a lever lifts a stack of boxes. Control multiplied, ownership divided.</figcaption>
    </figure>
  )
}

/* =========================================================== dispatch */

export function CompaniesThatOwnCompaniesVisual({ id }: { id: string }) {
  switch (id) {
    case 'holding-pyramid-diagram':
      return <HoldingPyramidDiagram />
    case 'kokudo-seibu-chain':
      return <KokudoSeibuChain />
    case 'ownership-chain-explorer':
      return <OwnershipChainExplorer />
    case 'dividend-flow-simulator':
      return <DividendFlowSimulator />
    case 'tunneling-incentive-calculator':
      return <TunnelingIncentiveCalculator />
    case 'control-premium-chart':
      return <ControlPremiumChart />
    case 'cross-holding-diagram':
      return <CrossHoldingDiagram />
    case 'cross-shareholding-calculator':
      return <CrossShareholdingCalculator />
    case 'berkshire-capital-flow-diagram':
      return <BerkshireCapitalFlowDiagram />
    case 'reinvest-or-payout-calculator':
      return <ReinvestOrPayoutCalculator />
    case 'liability-separation-calculator':
      return <LiabilitySeparationCalculator />
    default:
      return null
  }
}
