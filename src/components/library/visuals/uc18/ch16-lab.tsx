import { useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, Toggle, niceTicks } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StackBars } from './bars'
import { ACCENT, BalanceColumns, ChartMarker, ClipBox, Fig, HRule, Key, Lbl, RectArea, Trace, VRule, narrow, pnum as num, ticks, type BCol } from './shared'
import { BANK_BASE, RUN_BASE, bankSolve, runSummary, type Bank, type Run } from './math-ch16'

/* ───────────────────────── i16-1: a run on a leveraged factory ───────────────────────── */

export function I161Fig() {
  const [s, setS] = useState<Run>(RUN_BASE)
  const set = (k: keyof Run) => (v: number) => setS((q) => ({ ...q, [k]: v }))
  const r = runSummary(s)
  const top = Math.ceil(Math.max(s.A - s.D, 100) / 50) * 50
  const E1 = (s.A - s.D) - s.D * (1 / s.q - 1)
  const inside = r.E >= -300 && r.E <= top
  const f1 = (v: number) => num(v, 1)
  const f2 = (v: number) => num(v, 2)
  const status =
    r.kind === 'insolvent-before'
      ? 'the factory is already insolvent before any run (E0 is not positive)'
      : r.onEdge && s.phi >= 1
        ? 'exactly on the edge: only a complete refusal exhausts equity'
        : r.onEdge
          ? 'exactly on the edge: equity is exactly used up'
          : r.E > 0
            ? 'solvent after the run'
            : 'insolvent after the run'
  const critical =
    r.kind === 'insolvent-before'
      ? '—'
      : r.kind === 'no-discount'
        ? 'not defined'
        : r.phiStar !== null && r.phiStar > 1
          ? `${f2(r.phiStar)} (above 1: no run can make the factory insolvent)`
          : f2(r.phiStar ?? 0)
  return (
    <Fig
      id="i16-1"
      number="16.4"
      kind="Interactive"
      title="How big a refusal to roll over commercial paper does a leveraged factory survive?"
      note="The horizontal axis is the fraction of three-month paper whose holders refuse to roll it over; each unit of cash raised costs 1/q − 1 units of equity. Moving q down moves the critical run φ* towards zero."
    >
      <ChartPlot
        x={[0, 1]}
        y={[-300, top]}
        xTicks={ticks(0, 1, 0.25)}
        yTicks={niceTicks(-300, top, 5)}
        xFormat={(v) => num(v, 2)}
        yFormat={(v) => num(v, 0)}
        xLabel="fraction not rolled over, φ"
        yLabel="equity E(φ)"
        height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.7)))}
        label={`Equity of the factory against the fraction of commercial paper not rolled over. It falls from ${f1(r.E0)} at φ = 0 to ${f1(E1)} at φ = 1. At φ = ${f2(s.phi)} equity is ${f1(r.E)}. ${r.phiStar !== null && r.phiStar <= 1 ? `The critical run is φ* = ${f2(r.phiStar)}.` : 'There is no critical run within 0 to 1.'}`}
      >
        {(c: ChartCtx) => {
          const small = narrow(c, 430)
          const star = r.phiStar !== null && r.phiStar <= 1 ? r.phiStar : null
          return (
            <g>
              <RectArea c={c} x0={0} y0={-300} x1={1} y1={0} series="lib-c4" opacity={0.1} />
              <HRule c={c} y={0} series="muted" dashed={false} width={1.5} />
              {star !== null ? <VRule c={c} x={star} series="lib-c3" width={2} /> : null}
              <ClipBox c={c}>
                <Trace
                  pts={[
                    [0, s.A - s.D],
                    [1, E1],
                  ]}
                  c={c}
                  series="lib-c1"
                  width={3}
                />
              </ClipBox>
              {inside ? <ChartMarker c={c} at={[s.phi, r.E]} series="lib-c2" size={6} /> : null}
              {star !== null ? (
                <Lbl c={c} at={[star, top]} dx={star > 0.7 ? -6 : 6} dy={15} anchor={star > 0.7 ? 'end' : 'start'} size={11} series="lib-c3" bold>
                  {small ? 'φ*' : `critical run φ* = ${f2(star)}`}
                </Lbl>
              ) : null}
              <Lbl c={c} at={[1, 0]} dx={-6} dy={-6} anchor="end" size={11} series="muted" bold>
                E = 0
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Equity E(φ)' },
          { series: 'lib-c2', text: 'Chosen φ' },
          { series: 'lib-c3', text: 'Critical run φ* (dashed, when at most 1)' },
          { series: 'lib-c4', text: 'Shaded: negative equity (insolvent)' },
        ]}
      />
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <SliderField label="Assets A" value={s.A} min={200} max={2000} step={50} format={(v) => num(v, 0)} onChange={set('A')} />
          <SliderField label="Commercial paper D" value={s.D} min={100} max={1900} step={50} format={(v) => num(v, 0)} onChange={set('D')} />
          <SliderField label="Fire-sale price q" value={s.q} min={0.5} max={1} step={0.01} format={f2} onChange={set('q')} hint="fraction of face value" />
          <SliderField label="Not rolled over φ" value={s.phi} min={0} max={1} step={0.01} format={f2} onChange={set('phi')} />
        </ControlGrid>
        <ResetButton onClick={() => setS(RUN_BASE)} />
      </div>
      <div className="mt-3 space-y-1 text-sm leading-snug" role="status" aria-live="polite">
        <p className="font-semibold" style={r.E > 0 && r.kind !== 'insolvent-before' ? undefined : { color: ACCENT }}>
          {status}
        </p>
        {r.kind === 'no-discount' ? <p>no fire-sale discount: the factory cannot fail from a run</p> : null}
        {r.shortOfAssets && r.kind !== 'insolvent-before' ? <p style={{ color: ACCENT }}>assets are not enough to pay the lenders who leave</p> : null}
        {!inside ? <p style={{ color: ACCENT }}>the chosen point is off the chart: E(φ) = {f1(r.E)}</p> : null}
      </div>
      <StatGrid cols={3}>
        <Stat label="Equity before the run E0 = A − D" value={f1(r.E0)} />
        <Stat label="Leverage A/E0" value={r.leverage === null ? '—' : f2(r.leverage)} />
        <Stat label="Value to sell φD/q" value={f1(r.sale)} />
        <Stat label="Equity after the run E(φ)" value={f1(r.E)} emphasis />
        <Stat label="Critical run φ*" value={critical} />
      </StatGrid>
    </Fig>
  )
}

/* ───────────────────────── i16-2: a forced sale after a loss ───────────────────────── */

export function I162Fig() {
  const [s, setS] = useState<Bank>(BANK_BASE)
  const set = (k: keyof Bank) => (v: number) => setS((q) => ({ ...q, [k]: v }))
  const r = bankSolve(s)
  const f1 = (v: number) => num(v, 1)
  const f2 = (v: number) => num(v, 2)
  const noCut = r.cut === null
  const tag = (v: number | null): string => (v === null ? '—' : `${f1(v)}%`)

  const split = (loans: number, secs: number, extra: { z?: number } = {}) => [
    { value: loans, series: 'lib-c1' as const, text: `loans ${f1(loans)}`, thin: 'left' as const },
    { value: secs, series: 'lib-c2' as const, text: `securities ${f1(secs)}`, thin: 'left' as const },
    ...(extra.z && extra.z > 0 ? [{ value: extra.z, series: 'lib-c2' as const, hatch: true, text: `new capital ${f1(extra.z)}`, thin: 'left' as const }] : []),
  ]
  const cols: BCol[] = [
    {
      title: 'start',
      foot: [`leverage = ${f2(s.lambda)}`],
      left: split((s.m / 100) * r.assets0, r.assets0 - (s.m / 100) * r.assets0),
      right: [
        { value: r.debt0, series: 'lib-c3', text: `debt ${f1(r.debt0)}` },
        { value: s.K, series: 'lib-c4', text: `capital ${f1(s.K)}` },
      ],
    },
    {
      title: 'after the loss',
      foot: [r.levAfter === null ? 'capital wiped out' : `leverage = ${f2(r.levAfter)}`],
      left: split(r.loansLoss, r.secLoss),
      right: [
        { value: r.debt0, series: 'lib-c3', text: `debt ${f1(r.debt0)}` },
        { value: Math.max(0, r.capAfter), series: 'lib-c4', text: `capital ${f1(r.capAfter)}` },
      ],
    },
    ...(r.wiped
      ? []
      : [
          {
            title: 'after the repair',
            foot: [`leverage = ${r.finalLev === null ? '—' : f2(r.finalLev)}`],
            left: split(r.loans, r.secs, { z: r.z }),
            right: [
              { value: r.finalDebt, series: 'lib-c3' as const, text: `debt ${f1(r.finalDebt)}` },
              { value: r.finalCap, series: 'lib-c4' as const, text: `capital ${f1(r.finalCap)}` },
            ],
          } satisfies BCol,
        ]),
  ]
  const loansMax = Math.max(r.loansLoss, 1) * 1.15
  const msgs: string[] = []
  if (r.wiped) msgs.push('capital wiped out: the bank is insolvent, no repair by selling is possible')
  else {
    if (r.noLoss) msgs.push('no loss, no forced sale')
    if (r.oneClass) msgs.push('only one asset class: the order of sale has no effect')
    if (r.exhausted) msgs.push('loan book exhausted: the sale is larger than the loans, so the rest falls on securities')
  }
  return (
    <Fig
      id="i16-2"
      number="16.6"
      kind="Interactive"
      title="A bank loses value and wants its leverage back: how much must it sell, and how much does lending fall?"
      note="Leverage λ multiplies the unreplaced part of the loss, so λ = 10 turns a loss of 5 into a forced sale of 45. New capital reduces the sale one-for-one on the loss it replaces."
    >
      <BalanceColumns
        cols={cols}
        y={[0, Math.max(r.assets0, 1) * 1.1]}
        yTicks={niceTicks(0, Math.max(r.assets0, 1) * 1.1, 5)}
        yLabel="value"
        leftTag="A"
        rightTag="L+K"
        rowHeight={320}
        maxPerRow={3}
        label={`Balance sheets of the bank at the start, after the loss and ${r.wiped ? '(not drawn: capital is wiped out)' : 'after the repair'}. Assets on the left of each pair are split into loans and securities; debt and capital are on the right. Start: assets ${f1(r.assets0)}, capital ${f1(s.K)}. After the loss: assets ${f1(r.assetsAfter)}, capital ${f2(r.capAfter)}.${r.wiped ? '' : ` After the repair: assets ${f1(r.finalAssets)}, capital ${f1(r.finalCap)}.`}`}
      />
      <Key
        items={[
          { series: 'lib-c1', text: 'Loans' },
          { series: 'lib-c2', text: 'Securities (hatched: new capital held as assets)' },
          { series: 'lib-c3', text: 'Debt' },
          { series: 'lib-c4', text: 'Capital' },
        ]}
      />
      {!r.wiped && r.loansLoss > 0 ? (
        <div className="mt-4">
          <p className="mb-1 text-sm font-semibold text-ink">Loans before and after the sale, by order of sale</p>
          <StackBars
            bars={[
              { x: 0, cat: 'after the loss', segs: [{ value: r.loansLoss, series: 'lib-c1', opacity: 0.5, text: f1(r.loansLoss) }] },
              { x: 1, cat: 'order A', segs: [{ value: r.loansA, series: 'lib-c1', outline: s.order === 'A', text: f1(r.loansA) }], top: f1(r.loansA) },
              { x: 2, cat: 'order B', segs: [{ value: r.loansB, series: 'lib-c1', outline: s.order === 'B', text: f1(r.loansB) }], top: f1(r.loansB) },
            ]}
            domain={[-0.5, 2.5]}
            y={[0, loansMax]}
            yTicks={niceTicks(0, loansMax, 4)}
            yLabel="loans"
            height={220}
            label={`Loans after the loss ${f1(r.loansLoss)}; after the sale under order A ${f1(r.loansA)} (cut ${tag(r.cutA)}); under order B ${f1(r.loansB)} (cut ${tag(r.cutB)}). The chosen order is ${s.order}.`}
          />
          <p className="text-sm leading-snug text-ink-muted">Outlined bar: the order chosen below. A sells securities first, B protects them.</p>
        </div>
      ) : null}
      <div className="mt-4 space-y-4">
        <ControlGrid>
          <SliderField label="Initial leverage λ" value={s.lambda} min={2} max={30} step={0.5} format={f1} onChange={set('lambda')} />
          <SliderField label="Initial capital K" value={s.K} min={1} max={100} step={1} format={(v) => num(v, 0)} onChange={set('K')} />
          <SliderField label="Fall in asset values s" unit="percent" value={s.s} min={0} max={20} step={0.5} format={f1} onChange={set('s')} />
          <SliderField label="Loss replaced by new capital f_z" unit="percent" value={s.fz} min={0} max={100} step={5} format={(v) => num(v, 0)} onChange={set('fz')} />
          <SliderField label="Loans as a share of assets m" unit="percent" value={s.m} min={0} max={100} step={5} format={(v) => num(v, 0)} onChange={set('m')} />
        </ControlGrid>
        <div className="flex flex-wrap items-center gap-3">
          <Toggle
            label="Order of sale"
            value={s.order}
            onChange={(v) => setS((q) => ({ ...q, order: v === 'B' ? 'B' : 'A' }))}
            options={[
              { value: 'A', label: 'A: sell securities first' },
              { value: 'B', label: 'B: protect securities' },
            ]}
          />
          <ResetButton onClick={() => setS(BANK_BASE)} />
        </div>
      </div>
      <div className="mt-3 space-y-1 text-sm leading-snug" role="status" aria-live="polite">
        {msgs.map((m) => (
          <p key={m} style={r.wiped || r.exhausted ? { color: ACCENT } : undefined}>
            {m}
          </p>
        ))}
      </div>
      <StatGrid cols={3}>
        <Stat label="Initial assets λK" value={f1(r.assets0)} />
        <Stat label="Loss l" value={f2(r.loss)} />
        <Stat label="Capital after the loss" value={r.wiped ? 'wiped out' : f2(r.capAfter)} />
        <Stat label="Leverage after the loss" value={r.levAfter === null ? '—' : f2(r.levAfter)} />
        <Stat label="New capital z" value={f2(r.z)} />
        {r.wiped ? null : (
          <>
            <Stat label="Forced sale S" value={f2(r.S)} emphasis />
            <Stat label="S as % of assets after the loss" value={`${f1(r.sPct)}%`} />
            <Stat label="Final assets" value={f2(r.finalAssets)} />
            <Stat label={`Loans after the sale (order ${s.order})`} value={r.loansLoss > 0 ? f2(r.loans) : 'no loans'} />
            <Stat label="Cut in loans" value={noCut ? '—' : r.exhausted ? '100.0%' : `${f1(r.cut as number)}%`} emphasis />
          </>
        )}
      </StatGrid>
    </Fig>
  )
}
