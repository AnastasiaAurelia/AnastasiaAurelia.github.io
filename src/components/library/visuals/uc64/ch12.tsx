import { useId, useMemo, useState, type ReactNode } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, useContainerWidth } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { Fig, Key, Lbl, Reading, Trace, VRule, f, thousands } from './shared'
import { Card, DownArrow, HBarRow, Tag } from './blocks'
import { ActionButton, StatusLine, Swatch, tint } from './marks'
import { mixedGroup } from './math-ch11'
import {
  BASE_MODEL,
  LEGO_COUNTS,
  ORCHARD,
  ORCHARD_COLUMNS,
  ORCHARD_ROWS,
  agreement,
  judgeAudit,
  lego,
  peakMixed,
  ramp,
  rowMean,
  rowSpread,
} from './math-ch12'

/* ───────────────────────── f12-1 ───────────────────────── */

const STAGES: { label: string; w: number; section?: string; tag?: { text: string; role: 'c1' | 'c2' | 'c3' } }[] = [
  { label: 'Candidate tasks', w: 400, section: 'Sections 12.2 and 12.3: which tasks are valid?', tag: { text: 'Wrong signal', role: 'c1' } },
  { label: 'Valid tasks', w: 340, section: 'Section 12.4: learnable?', tag: { text: 'Wrong signal', role: 'c1' } },
  { label: 'Learnable tasks', w: 280, tag: { text: 'No signal', role: 'c2' } },
  { label: 'Rollouts', w: 220, section: 'Section 12.5: which trajectories?' },
  { label: 'Kept trajectories', w: 170, section: 'Section 12.6: more or better?' },
  { label: 'Training mix', w: 120, tag: { text: 'Redundant signal', role: 'c3' } },
]
const LEGO_LABELS = ['Candidates', 'Rule-based screening', 'Build + verifier check', 'Difficulty screen']

function F121() {
  const L = useMemo(() => lego(), [])
  const pct = (v: number) => f(v * 100, 1)
  return (
    <Fig
      id="f12-1"
      number="12.1"
      title="The data-selection funnel: every stage throws data away, and each stage removes a different kind of badness."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Left: the pipeline stages; right: the real task counts in the LEGO-RL pool, drawn to scale. The widest drop is the difficulty screen, which removes tasks the model always or never solves."
    >
      <div className="@container">
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 @min-[40rem]:grid-cols-2">
          <div className="min-w-0">
            <p className="label-mono mb-2 text-ink-muted">Pipeline stages (schematic)</p>
            <div className="space-y-2">
              {STAGES.map((s) => (
                <div key={s.label}>
                  {s.section ? <p className="mb-1 text-xs leading-snug text-ink-muted">{s.section}</p> : null}
                  <HBarRow label={s.label} pct={(s.w / 400) * 100} role={s.tag?.role ?? 'muted'} value={s.tag ? <Tag role={s.tag.role}>{s.tag.text}</Tag> : undefined} />
                </div>
              ))}
            </div>
          </div>
          <div className="min-w-0">
            <p className="label-mono mb-2 text-ink-muted">LEGO-RL pool (to scale)</p>
            <div>
              {LEGO_COUNTS.map((c, i) => (
                <div key={c}>
                  <HBarRow label={`${LEGO_LABELS[i]} ${thousands(c)}`} pct={(L.widths[i] / 400) * 100} role={i === 3 ? 'c2' : 'muted'} />
                  {i < 3 ? <DownArrow>{pct(L.steps[i])}% of the previous stage</DownArrow> : null}
                </div>
              ))}
            </div>
            <p className="mt-3 text-sm font-semibold text-ink">
              {pct(L.survive)}% of candidates survive ({thousands(LEGO_COUNTS[3])} / {thousands(LEGO_COUNTS[0])})
            </p>
          </div>
        </div>
      </div>
      <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <Swatch role="c1">wrong signal: validity stages</Swatch>
        <Swatch role="c2">no signal: difficulty screen</Swatch>
        <Swatch role="c3">redundant signal: training mix</Swatch>
      </p>
    </Fig>
  )
}

/* ───────────────────────── f12-2 ───────────────────────── */

const P_GRID = Array.from({ length: 101 }, (_, i) => i / 100)
const F122_CURVES: { G: number; series: 'lib-c1' | 'lib-c2' | 'lib-c3' }[] = [
  { G: 4, series: 'lib-c1' },
  { G: 8, series: 'lib-c2' },
  { G: 16, series: 'lib-c3' },
]
const F122_DOTS: { G: number; p: number; side: 'l' | 'r' }[] = [
  { G: 8, p: 0.5, side: 'r' },
  { G: 8, p: 0.9, side: 'r' },
  { G: 8, p: 0.95, side: 'r' },
  { G: 8, p: 0.99, side: 'l' },
  { G: 4, p: 0.5, side: 'l' },
  { G: 4, p: 0.9, side: 'l' },
  { G: 16, p: 0.9, side: 'l' },
]
const SER_OF: Record<number, 'lib-c1' | 'lib-c2' | 'lib-c3'> = { 4: 'lib-c1', 8: 'lib-c2', 16: 'lib-c3' }

function F122() {
  const curves = useMemo(() => F122_CURVES.map((g) => ({ ...g, pts: P_GRID.map((p) => [p, mixedGroup(p, g.G)] as [number, number]) })), [])
  return (
    <Fig
      id="f12-2"
      number="12.2"
      title="The chance that a group of rollouts carries a learning signal, as a function of the model's success rate."
      note="Horizontal: the probability the model solves a prompt on one rollout. Vertical: the probability that a group of G independent rollouts contains both passes and fails. All-pass and all-fail groups have zero advantage and contribute no gradient."
    >
      <ChartPlot
        x={[0, 1]}
        y={[0, 1]}
        xTicks={(w) => (w < 430 ? [0, 0.2, 0.4, 0.6, 0.8, 1] : [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1])}
        yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
        xFormat={(v) => f(v, 1)}
        yFormat={(v) => f(v, 1)}
        xLabel="single-rollout success probability p"
        yLabel="m(p, G)"
        height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.7)))}
        label={`Mixed-group probability m of p and G for G 4, 8 and 16 against p. G 8: ${[0.5, 0.9, 0.95, 0.99].map((p) => `p ${p} gives ${f(mixedGroup(p, 8), 4)}`).join(', ')}. G 4: p 0.5 gives ${f(mixedGroup(0.5, 4), 4)}, p 0.9 gives ${f(mixedGroup(0.9, 4), 4)}. G 16: p 0.9 gives ${f(mixedGroup(0.9, 16), 4)}. Curves are symmetric about p 0.5.`}
      >
        {(c: ChartCtx) => (
          <g>
            <rect x={c.sx(0.9)} y={c.box.t} width={c.sx(1) - c.sx(0.9)} height={c.box.b - c.box.t} style={{ fill: 'var(--lib-c4)' }} fillOpacity={0.15} />
            <VRule c={c} x={0.5} series="lib-ink" />
            {curves.map((g) => (
              <Trace key={g.G} pts={g.pts} c={c} series={g.series} width={g.G === 8 ? 3 : 2.25} />
            ))}
            {F122_DOTS.map((d) => (
              <g key={`${d.G}-${d.p}`}>
                <circle cx={c.sx(d.p)} cy={c.sy(mixedGroup(d.p, d.G))} r={4.5} style={{ fill: `var(--${SER_OF[d.G]})`, stroke: 'var(--color-paper)' }} strokeWidth={1.5} />
                <Lbl c={c} at={[d.p, mixedGroup(d.p, d.G)]} dx={d.side === 'r' ? 8 : -8} dy={d.p === 0.5 ? (d.G === 8 ? 15 : 16) : 4} anchor={d.side === 'r' ? 'start' : 'end'} series={SER_OF[d.G]} bold size={11}>
                  {f(mixedGroup(d.p, d.G), 4)}
                </Lbl>
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'G = 4 rollouts' },
          { series: 'lib-c2', text: 'G = 8' },
          { series: 'lib-c3', text: 'G = 16' },
          { series: 'lib-c4', text: 'shaded p from 0.9 to 1: stale pool, the model solves most prompts' },
        ]}
      />
      <Reading items={['Dashed vertical line: p = 0.5, where m peaks at 1 − 2^(1 − G) (0.8750, 0.9922, 1.0000 for G = 4, 8, 16).']} />
    </Fig>
  )
}

/* ───────────────────────── i12-1 ───────────────────────── */

function I121() {
  const [p, setP] = useState(0.9)
  const [G, setG] = useState(8)
  const [n, setN] = useState(4)
  const reset = () => {
    setP(0.9)
    setG(8)
    setN(4)
  }
  const mG = Math.max(0, mixedGroup(p, G))
  const mN = Math.max(0, mixedGroup(p, n))
  const none = mG <= 1e-12
  const curves = useMemo(
    () => ({
      g: P_GRID.map((x) => [x, Math.max(0, mixedGroup(x, G))] as [number, number]),
      n: P_GRID.map((x) => [x, Math.max(0, mixedGroup(x, n))] as [number, number]),
    }),
    [G, n],
  )
  return (
    <Fig
      id="i12-1"
      number="12.3"
      kind="Interactive"
      title="How many of your rollouts teach anything? Vary the success rate, group size and screen length."
      note="Raise p toward 1 to simulate a model that has outgrown its task pool and watch the useful fraction collapse; raise G to recover signal at the price of more rollouts per prompt. The dashed curve shows how noisy a short screen is."
    >
      <ControlGrid max={3}>
        <SliderField label="p, success probability per rollout" value={p} min={0} max={1} step={0.01} format={(v) => f(v, 2)} onChange={setP} />
        <SliderField label="G, rollouts per group" value={G} min={2} max={32} step={1} format={(v) => String(v)} onChange={setG} />
        <SliderField label="n, tries in the keep-screen" value={n} min={2} max={16} step={1} format={(v) => String(v)} onChange={setN} />
      </ControlGrid>
      <div className="mt-3">
        <ResetButton onClick={reset} />
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[0, 1]}
          y={[0, 1]}
          xTicks={(w) => (w < 430 ? [0, 0.2, 0.4, 0.6, 0.8, 1] : [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1])}
          yTicks={[0, 0.2, 0.4, 0.6, 0.8, 1]}
          xFormat={(v) => f(v, 1)}
          yFormat={(v) => f(v, 1)}
          xLabel="success probability p"
          yLabel="mixed-group probability"
          height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.7)))}
          label={`Mixed-group probability against p for a group of ${G} rollouts and for a screen of ${n} tries. At p ${f(p, 2)} the group value is ${f(mG, 4)} and the screen value is ${f(mN, 4)}.`}
        >
          {(c: ChartCtx) => (
            <g>
              <Trace pts={curves.n} c={c} series="lib-c2" width={2.5} dashed />
              <Trace pts={curves.g} c={c} series="lib-c1" width={3} />
              <VRule c={c} x={p} series="lib-ink" />
              <circle cx={c.sx(p)} cy={c.sy(mG)} r={5.5} style={{ fill: 'var(--lib-c1)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
              <circle cx={c.sx(p)} cy={c.sy(mN)} r={5.5} style={{ fill: 'var(--lib-c2)', stroke: 'var(--color-paper)' }} strokeWidth={2} />
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: `group of ${G} rollouts` },
          { series: 'lib-c2', text: `screen of ${n} tries (dashed)` },
          { series: 'lib-ink', text: 'chosen p' },
        ]}
      />
      {none ? <StatusLine tone="warn">No useful groups: every group is uniform</StatusLine> : null}
      <div className="mt-4">
        <StatGrid cols={2}>
          <Stat label="Useful-group fraction m(p, G)" value={f(mG, 4)} />
          <Stat label="Groups to sample per useful group 1/m" value={none ? 'none' : f(1 / mG, 2)} />
          <Stat label="Probability the n-try screen keeps this task m(p, n)" value={f(mN, 4)} />
          <Stat label="Peak possible 1 − 2^(1 − G)" value={f(peakMixed(G), 4)} />
        </StatGrid>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f12-3 ───────────────────────── */

const SHORTCUTS = ['solution-artifact retrieval', 'external fix lookup', 'harness tampering', 'test-oracle tampering', 'visible-test overfitting', 'evaluator-aware patching', 'git-history mining']

function F123() {
  return (
    <Fig
      id="f12-3"
      number="12.4"
      title="Passing the tests is not the same as being a good demonstration: four things to do with four kinds of trajectory."
      evidence={['SYNTHESIS']}
      note="The four methods are the lecture's answers to the question which trajectories are worth imitating. A pass is evidence only if you know how it was obtained."
    >
      <div
        role="img"
        aria-label={`Rollouts split into two branches. Passed the tests: some are cheats, so check how the agent got there (Verification Horizon; 4.32% use solution retrieval and 72.34% of those resolve; the seven shortcuts are ${SHORTCUTS.join(', ')}); some are sloppy, so select by process quality (SWE-Prime). Failed the tests: labeled failures are kept and marked as failed (NAT); good steps are salvaged from failed expert runs (EEF).`}
        className="@container"
      >
        <Card role="muted" title="Rollouts" className="mx-auto max-w-xs text-center" />
        <div className="mt-1 grid grid-cols-1 gap-x-6 gap-y-2 @min-[40rem]:grid-cols-2">
          <div className="min-w-0">
            <DownArrow />
            <Card role="c1" title="Passed the tests" />
            <DownArrow />
            <div className="grid gap-3">
              <Card role="c1" dashed>
                <p>Some are cheats: check how the agent got there</p>
                <p className="mt-1">
                  <Tag role="c3">Verification Horizon</Tag>
                </p>
                <p className="mt-1 text-ink-muted">4.32% use solution retrieval; 72.34% of those resolve</p>
                <ul className="mt-2 list-disc space-y-0.5 pl-5 text-ink-muted">
                  {SHORTCUTS.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </Card>
              <Card role="c1" dashed>
                <p>Some are sloppy: select by process quality</p>
                <p className="mt-1">
                  <Tag role="c3">SWE-Prime</Tag>
                </p>
              </Card>
            </div>
          </div>
          <div className="min-w-0">
            <DownArrow />
            <Card role="c2" title="Failed the tests" />
            <DownArrow />
            <div className="grid gap-3">
              <Card role="c2" dashed>
                <p>Labeled failures: keep them, marked as failed</p>
                <p className="mt-1">
                  <Tag role="c3">NAT</Tag>
                </p>
              </Card>
              <Card role="c2" dashed>
                <p>Good steps: salvage from failed expert runs</p>
                <p className="mt-1">
                  <Tag role="c3">EEF</Tag>
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Fig>
  )
}

/* ───────────────────────── f12-4 ───────────────────────── */

const cellBg = (v: number): string => `color-mix(in srgb, var(--lib-c1) ${Math.round(12 + 50 * ramp(v))}%, var(--color-paper))`
const fmtSize = (n: number): string => thousands(n)

function F124() {
  const [ref, width] = useContainerWidth(560)
  const wide = width >= 560
  const means = ORCHARD.map(rowMean)
  const spreads = ORCHARD.map(rowSpread)
  const gain = ORCHARD[2][1] - ORCHARD[0][1]
  const mark = (ri: number, ci: number): boolean => ci === 1 && (ri === 0 || ri === 2)
  const cell = (v: number, ri: number, ci: number) => (
    <td key={`${ri}-${ci}`} className="border border-line px-1.5 py-1.5 text-center font-mono text-sm text-ink" style={{ background: cellBg(v), outline: mark(ri, ci) ? '2px solid var(--lib-c4)' : undefined, outlineOffset: -2 }}>
      {f(v, 1)}
    </td>
  )
  return (
    <Fig
      id="f12-4"
      number="12.5"
      title="Orchard: SFT resolve rate by selection strategy and data size."
      note="Each cell is one SFT run with the base model, recipe and harness fixed (Orchard Table 10, SWE-bench Verified). Reading down shows the effect of scale, reading across the effect of selection."
    >
      <div ref={ref} className="min-w-0">
        <table className="w-full border-collapse text-sm text-ink">
          <caption className="label-mono pb-1 text-left text-ink-muted">Resolve rate (%), darker = higher</caption>
          {wide ? (
            <>
              <thead>
                <tr className="text-ink-muted">
                  <th className="p-1 text-left font-normal">Trajectories</th>
                  {ORCHARD_COLUMNS.map((c) => (
                    <th key={c} className="p-1 font-normal">
                      {c}
                    </th>
                  ))}
                  <th className="p-1 font-normal">Row mean</th>
                  <th className="p-1 font-normal">Spread</th>
                </tr>
              </thead>
              <tbody>
                {ORCHARD.map((row, ri) => (
                  <tr key={ri}>
                    <th className="p-1 text-left font-semibold">{fmtSize(ORCHARD_ROWS[ri])}</th>
                    {row.map((v, ci) => cell(v, ri, ci))}
                    <td className="px-1.5 py-1.5 text-center font-mono">{f(means[ri], 2)}</td>
                    <td className="px-1.5 py-1.5 text-center font-mono">{f(spreads[ri], 1)}</td>
                  </tr>
                ))}
              </tbody>
            </>
          ) : (
            <>
              <thead>
                <tr className="text-ink-muted">
                  <th className="p-1 text-left font-normal">Strategy</th>
                  {ORCHARD_ROWS.map((r) => (
                    <th key={r} className="p-1 font-normal">
                      {fmtSize(r)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ORCHARD_COLUMNS.map((name, ci) => (
                  <tr key={name}>
                    <th className="p-1 text-left font-normal leading-tight">{name}</th>
                    {ORCHARD.map((row, ri) => cell(row[ci], ri, ci))}
                  </tr>
                ))}
                <tr className="border-t border-line-strong">
                  <th className="p-1 text-left font-semibold leading-tight">Row mean</th>
                  {means.map((m, i) => (
                    <td key={i} className="p-1 text-center font-mono">
                      {f(m, 2)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th className="p-1 text-left font-semibold">Spread</th>
                  {spreads.map((m, i) => (
                    <td key={i} className="p-1 text-center font-mono">
                      {f(m, 1)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </>
          )}
        </table>
      </div>
      <p className="mt-2 text-sm leading-snug text-ink">
        Diverse repo, 512 → 2,048 trajectories (outlined cells): <span className="font-semibold">+{f(gain, 1)} points</span>. The worst strategy at 2,048 ({f(Math.min(...ORCHARD[2]), 1)}) beats the best at 512 ({f(Math.max(...ORCHARD[0]), 1)}).
      </p>
      <div className="mt-3 max-w-md">
        <HBarRow label="base model" pct={(BASE_MODEL / 60) * 100} role="muted" value={f(BASE_MODEL, 1)} />
        <p className="mt-1 text-xs text-ink-muted">Bar scale 0 to 60 (percent resolved), same unit as the grid.</p>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i12-2 ───────────────────────── */

const clampCount = (v: number): number => (Number.isFinite(v) ? Math.min(1000, Math.max(0, Math.round(v))) : 0)

function CountField({ label, value, onChange, role }: { label: string; value: number; onChange: (v: number) => void; role: 'c1' | 'c2' }) {
  const id = useId()
  return (
    <div className="min-w-0 p-2" style={{ background: tint(role, 20) }}>
      <label htmlFor={id} className="block text-xs leading-snug text-ink">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={0}
        max={1000}
        step={1}
        value={value}
        onChange={(e) => onChange(clampCount(Number(e.target.value)))}
        className="calc-field-input mt-1 w-full min-w-0 rounded-sm border border-line-strong bg-paper px-2 py-1 font-mono text-sm text-ink"
      />
    </div>
  )
}

const A_DEFAULT = { a: 70, b: 10, c: 5, d: 15 }
const B_DEFAULT = { tp: 108, fn: 12, fp: 16, tn: 64 }

function I122() {
  const [A, setA] = useState(A_DEFAULT)
  const [B, setB] = useState(B_DEFAULT)
  const ag = agreement(A.a, A.b, A.c, A.d)
  const au = judgeAudit(B.tp, B.fn, B.fp, B.tn)
  const reset = () => {
    setA(A_DEFAULT)
    setB(B_DEFAULT)
  }
  const rateBar = (label: string, v: number | null, role: 'c1' | 'c2' | 'c3') => (
    <HBarRow key={label} label={label} pct={v === null ? 0 : v * 100} role={role} value={v === null ? '—' : f(v, 4)} />
  )
  return (
    <Fig
      id="i12-2"
      number="12.6"
      kind="Interactive"
      title="Agreement and judge audit: how much do two raters, or a judge and humans, really agree?"
      note="Panel A compares two annotators; Panel B compares a judge with human labels. Try the preset: 82% raw agreement but kappa of exactly 0."
    >
      <div className="flex flex-wrap gap-2">
        <ResetButton onClick={reset} />
        <ActionButton onClick={() => setA({ a: 81, b: 9, c: 9, d: 1 })}>Load 82% agreement, kappa 0</ActionButton>
      </div>
      <div className="@container mt-4">
        <div className="grid grid-cols-1 gap-x-8 gap-y-8 @min-[44rem]:grid-cols-2">
          <section className="min-w-0" aria-label="Panel A: two annotators">
            <p className="label-mono mb-2 text-ink-muted">Panel A: two annotators (keep / drop)</p>
            <div className="grid grid-cols-2 gap-1">
              <CountField label="a: both keep" value={A.a} role="c1" onChange={(v) => setA({ ...A, a: v })} />
              <CountField label="b: A keeps, B drops" value={A.b} role="c2" onChange={(v) => setA({ ...A, b: v })} />
              <CountField label="c: A drops, B keeps" value={A.c} role="c2" onChange={(v) => setA({ ...A, c: v })} />
              <CountField label="d: both drop" value={A.d} role="c1" onChange={(v) => setA({ ...A, d: v })} />
            </div>
            {ag.status === 'empty' ? <StatusLine tone="warn">Enter at least one item</StatusLine> : null}
            {ag.status === 'degenerate' ? <StatusLine tone="warn">kappa undefined: both raters always give the same single label</StatusLine> : null}
            <div className="mt-3">
              <StatGrid cols={2}>
                <Stat label="Observed agreement p_o" value={ag.po === null ? '—' : f(ag.po, 4)} />
                <Stat label="Chance agreement p_e" value={ag.pe === null ? '—' : f(ag.pe, 4)} />
                <Stat label="Cohen's kappa" value={ag.kappa === null ? '—' : f(Math.abs(ag.kappa) < 5e-5 ? 0 : ag.kappa, 4)} emphasis />
              </StatGrid>
            </div>
          </section>
          <section className="min-w-0" aria-label="Panel B: judge audit">
            <p className="label-mono mb-2 text-ink-muted">Panel B: judge audit (good / bad)</p>
            <div className="grid grid-cols-2 gap-1">
              <CountField label="TP: judge good, human good" value={B.tp} role="c1" onChange={(v) => setB({ ...B, tp: v })} />
              <CountField label="FN: judge bad, human good" value={B.fn} role="c2" onChange={(v) => setB({ ...B, fn: v })} />
              <CountField label="FP: judge good, human bad" value={B.fp} role="c2" onChange={(v) => setB({ ...B, fp: v })} />
              <CountField label="TN: judge bad, human bad" value={B.tn} role="c1" onChange={(v) => setB({ ...B, tn: v })} />
            </div>
            {au.status === 'empty' ? <StatusLine tone="warn">Enter at least one item</StatusLine> : null}
            {au.status === 'needsBoth' ? <StatusLine tone="warn">Needs both good and bad human labels</StatusLine> : null}
            {au.status === 'noBetterThanChance' ? <StatusLine tone="warn">Correction undefined: the judge is no better than chance</StatusLine> : null}
            <div className="mt-3">
              <StatGrid cols={2}>
                <Stat label="Agreement (TP + TN)/N" value={au.agreement === null ? '—' : f(au.agreement, 4)} />
                <Stat label="Sensitivity s" value={au.s === null ? '—' : f(au.s, 4)} />
                <Stat label="Specificity t" value={au.t === null ? '—' : f(au.t, 4)} />
                <Stat label="Observed rate" value={au.observed === null ? '—' : f(au.observed, 4)} />
                <Stat label="True rate" value={au.truth === null ? '—' : f(au.truth, 4)} />
                <Stat label="Corrected rate" value={au.corrected === null ? '—' : f(au.corrected, 4)} emphasis />
              </StatGrid>
            </div>
            <div className="mt-3 space-y-2">
              {rateBar('Observed rate (judge)', au.observed, 'c2')}
              {rateBar('True rate (humans)', au.truth, 'c1')}
              {rateBar('Corrected rate', au.corrected, 'c3')}
            </div>
          </section>
        </div>
      </div>
      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink-muted">
        <Swatch role="c1">agreement cells</Swatch>
        <Swatch role="c2">disagreement cells</Swatch>
      </p>
    </Fig>
  )
}

export function Ch12Visual({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'f12-1':
      return <F121 />
    case 'f12-2':
      return <F122 />
    case 'i12-1':
      return <I121 />
    case 'f12-3':
      return <F123 />
    case 'f12-4':
      return <F124 />
    case 'i12-2':
      return <I122 />
    default:
      return null
  }
}
