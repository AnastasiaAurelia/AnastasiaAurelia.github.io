import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText, seriesColour, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { ClipBox, Dot, Fig, HistBars, Key, Lines, Reading, Trace, VRule, HRule, fixed, num, ticks } from './shared'
import {
  BAYES_N,
  F11_ROWS,
  F12_AGES,
  F12_MEAN_MEN,
  F12_MEAN_WOMEN,
  F12_MEN,
  F12_WOMEN,
  GEOM_HORIZON,
  I12_DEFAULT,
  bayes,
  countText,
  f12Gaps,
  geomCdf,
  geomMedian,
  geomPmf,
  geomSummary,
  mosaic,
} from './math-ch01'

export function Ch01Visual({ id }: { id: string }) {
  switch (id) {
    case 'f1-1':
      return <F11Fig />
    case 'i1-1':
      return <I11Fig />
    case 'f1-2':
      return <F12Fig />
    case 'f1-3':
      return <F13Fig />
    case 'i1-2':
      return <I12Fig />
    default:
      return null
  }
}

/** y ticks for a probability axis from 0 to `top`: a round step giving at most five ticks. */
function probTicks(top: number): number[] {
  const step = [0.01, 0.02, 0.025, 0.05, 0.1, 0.2, 0.25, 0.5].find((s) => top / s <= 5) ?? 0.5
  return ticks(0, top, step)
}
const rect = (c: ChartCtx, x0: number, x1: number, y0: number, y1: number) => ({ x: c.sx(x0), y: c.sy(y1), w: c.sx(x1) - c.sx(x0), h: c.sy(y0) - c.sy(y1) })

/* ───────────────────────── f1-1 ───────────────────────── */

function F11Fig() {
  const cols = mosaic(F11_ROWS)
  const joint = cols.flatMap((c) => [`${c.race} men ${fixed(c.jointMen, 3)}`, `${c.race} women ${fixed(c.jointWomen, 3)}`])
  return (
    <Fig
      id="f1-1"
      number="1.1"
      title="One thousand workers as a mosaic: race group by sex."
      note="Width shows how common each race group is; height within a column shows the share of men and women in that group. The area of each box is the joint probability. All counts are invented for teaching."
    >
      <ChartPlot
        x={[0, 1]}
        y={[0, 1]}
        xTicks={[]}
        yTicks={[]}
        yLabel="Share within the race group"
        padRight={46}
        padBottom={44}
        height={(w) => Math.round(Math.min(380, Math.max(300, w * 0.6)))}
        label={`Mosaic of 1000 invented workers. Column widths are race shares: ${cols.map((c) => `${c.race} ${fixed(c.width, 2)}`).join(', ')}. Within each column the men's share is ${cols.map((c) => `${c.race} ${fixed(c.pMan, 3)}`).join(', ')}. Joint probabilities: ${joint.join(', ')}.`}
      >
        {(c) => {
          const narrow = c.width < 430
          return (
            <g>
              {cols.map((col, i) => {
                const m = rect(c, col.x0, col.x0 + col.width, 0, col.pMan)
                const w = rect(c, col.x0, col.x0 + col.width, col.pMan, 1)
                const cx = c.sx(col.x0 + col.width / 2)
                const stagger = narrow && i === 1 ? 28 : 0
                return (
                  <g key={col.race}>
                    {[
                      { r: m, s: 'lib-c1' as const, v: col.jointMen },
                      { r: w, s: 'lib-c2' as const, v: col.jointWomen },
                    ].map((b, k) => (
                      <g key={k}>
                        <rect x={b.r.x} y={b.r.y} width={Math.max(0, b.r.w)} height={Math.max(0, b.r.h)} style={{ fill: seriesColour(b.s), fillOpacity: 0.8, stroke: 'var(--color-paper)' }} strokeWidth={2} />
                        {b.r.w >= 38 && b.r.h >= 15 ? (
                          <HaloText x={b.r.x + b.r.w / 2} y={b.r.y + b.r.h / 2 + 4} anchor="middle" size={11} bold>
                            {fixed(b.v, 3)}
                          </HaloText>
                        ) : null}
                      </g>
                    ))}
                    <text x={cx} y={c.box.b + 15 + stagger} textAnchor="middle" fontSize={11} className="fill-ink">
                      {col.race}
                    </text>
                    <text x={cx} y={c.box.b + 28 + stagger} textAnchor="middle" fontSize={11} className="fill-ink-muted">
                      {fixed(col.width, 2)}
                    </text>
                  </g>
                )
              })}
              <g className="fill-ink-muted text-[11px]">
                {[0, 0.25, 0.5, 0.75, 1].map((t) => (
                  <g key={t}>
                    <line x1={c.box.r} x2={c.box.r + 4} y1={c.sy(t)} y2={c.sy(t)} className="stroke-ink-muted" strokeWidth={1} />
                    <text x={c.box.r + 6} y={c.sy(t) + 4}>
                      {Math.round(t * 100)}%
                    </text>
                  </g>
                ))}
              </g>
              <line x1={c.box.r} x2={c.box.r} y1={c.box.t} y2={c.box.b} className="stroke-ink-muted" strokeWidth={1.25} />
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Men' },
          { series: 'lib-c2', text: 'Women' },
        ]}
      />
      <Reading
        items={[
          `Column widths (race shares): ${cols.map((c) => `${c.race} ${fixed(c.width, 2)}`).join(', ')}.`,
          `Men's share within each column (right axis, men at the bottom): ${cols.map((c) => `${c.race} ${fixed(100 * c.pMan, 1)}%`).join(', ')}.`,
          `Joint probabilities (box areas): ${joint.join('; ')}.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i1-1 ───────────────────────── */

const I11_DEFAULT = { prior: 0.2, sens: 0.9, fpr: 0.1 }

function I11Fig() {
  const [prior, setPrior] = useState(I11_DEFAULT.prior)
  const [sens, setSens] = useState(I11_DEFAULT.sens)
  const [fpr, setFpr] = useState(I11_DEFAULT.fpr)
  const b = useMemo(() => bayes(prior, sens, fpr), [prior, sens, fpr])
  const label = `1000 imagined people: ${countText(b.TP)} true positives, ${countText(b.FN)} false negatives, ${countText(b.FP)} false positives, ${countText(b.TN)} true negatives. ${b.posterior === null ? 'No positive results are possible.' : `Of those who test positive, ${fixed(100 * b.posterior, 1)} percent are users.`}`
  const blocks = [
    { name: 'TP', series: 'lib-c1' as const, x0: 0, x1: prior, y0: 0, y1: sens, v: b.TP, pos: true },
    { name: 'FN', series: 'lib-c3' as const, x0: 0, x1: prior, y0: sens, y1: 1, v: b.FN, pos: false },
    { name: 'FP', series: 'lib-c2' as const, x0: prior, x1: 1, y0: 0, y1: fpr, v: b.FP, pos: true },
    { name: 'TN', series: 'lib-c4' as const, x0: prior, x1: 1, y0: fpr, y1: 1, v: b.TN, pos: false },
  ]
  return (
    <Fig
      id="i1-1"
      number="1.2"
      kind="Interactive"
      title="Bayes' rule with 1000 imagined people."
      note="Of everyone who tests positive, the highlighted share is truly a user. Lower the base rate and watch the false positives (c2) swamp the true positives (c1)."
    >
      <ControlGrid>
        <StrictSliderField name="Prior (base rate)" label="Prior P(user)" value={prior} min={0.001} max={0.99} step={0.001} onChange={setPrior} format={(v) => fixed(v, 3)} hint="probability" />
        <StrictSliderField name="Sensitivity" label="Sensitivity P(positive | user)" value={sens} min={0.01} max={1} step={0.01} onChange={setSens} format={(v) => fixed(v, 2)} />
        <StrictSliderField name="False-positive rate" label="False-positive rate P(positive | non-user)" value={fpr} min={0} max={0.99} step={0.01} onChange={setFpr} format={(v) => fixed(v, 2)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setPrior(I11_DEFAULT.prior)
            setSens(I11_DEFAULT.sens)
            setFpr(I11_DEFAULT.fpr)
          }}
        />
      </div>
      <div className="mt-6">
        <ChartPlot
          x={[0, 1]}
          y={[0, 1]}
          xTicks={[0, 0.25, 0.5, 0.75, 1]}
          yTicks={[0, 0.25, 0.5, 0.75, 1]}
          xFormat={(v) => fixed(v, 2)}
          yFormat={(v) => fixed(v, 2)}
          xLabel="Share of the 1000 people (left: users, right: non-users)"
          yLabel="Rate within group"
          height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.5)))}
          label={label}
        >
          {(c) => (
            <g>
              {blocks.map((k) => {
                const r = rect(c, k.x0, k.x1, k.y0, k.y1)
                return (
                  <g key={k.name}>
                    <rect x={r.x} y={r.y} width={Math.max(0, r.w)} height={Math.max(0, r.h)} style={{ fill: seriesColour(k.series), fillOpacity: k.pos ? 0.9 : 0.55, stroke: k.pos ? 'var(--color-ink)' : 'var(--color-paper)' }} strokeWidth={k.pos ? 2.5 : 1.5} />
                    {r.w >= 56 && r.h >= 16 ? (
                      <HaloText x={r.x + r.w / 2} y={r.y + r.h / 2 + 4} anchor="middle" size={11} bold>
                        {k.name} {countText(k.v)}
                      </HaloText>
                    ) : null}
                  </g>
                )
              })}
            </g>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c1', text: 'TP: users who test positive' },
            { series: 'lib-c3', text: 'FN: users who test negative' },
            { series: 'lib-c2', text: 'FP: non-users who test positive' },
            { series: 'lib-c4', text: 'TN: non-users who test negative' },
          ]}
        />
        <p className="mt-2 text-sm leading-snug text-ink-muted">The two outlined boxes at the bottom are the positives: the bracket below compares their sizes.</p>
        <div className="mt-2">
          <ChartPlot
            x={[0, 1]}
            y={[0, 1]}
            xTicks={[0, 0.25, 0.5, 0.75, 1]}
            yTicks={[]}
            xFormat={(v) => fixed(v, 2)}
            xLabel="Share of those who test positive"
            height={() => 96}
            label={b.posterior === null ? 'No positive results are possible, so there is no split of positives.' : `Among the ${countText(b.TP + b.FP)} positives, ${countText(b.TP)} are users (${fixed(100 * b.posterior, 1)} percent) and ${countText(b.FP)} are not.`}
          >
            {(c) =>
              b.posterior === null ? null : (
                <g>
                  {[
                    { name: 'TP', series: 'lib-c1' as const, x0: 0, x1: b.posterior, v: b.TP },
                    { name: 'FP', series: 'lib-c2' as const, x0: b.posterior, x1: 1, v: b.FP },
                  ].map((k) => {
                    const r = rect(c, k.x0, k.x1, 0, 1)
                    return (
                      <g key={k.name}>
                        <rect x={r.x} y={r.y} width={Math.max(0, r.w)} height={r.h} style={{ fill: seriesColour(k.series), fillOpacity: 0.9, stroke: 'var(--color-ink)' }} strokeWidth={2} />
                        {r.w >= 56 ? (
                          <HaloText x={r.x + r.w / 2} y={r.y + r.h / 2 + 4} anchor="middle" size={11} bold>
                            {k.name} {countText(k.v)}
                          </HaloText>
                        ) : null}
                      </g>
                    )
                  })}
                </g>
              )
            }
          </ChartPlot>
        </div>
      </div>
      <StatGrid cols={3} className="mt-4">
        <Stat label="True positives TP" value={countText(b.TP)} />
        <Stat label="False negatives FN" value={countText(b.FN)} />
        <Stat label="False positives FP" value={countText(b.FP)} />
        <Stat label="True negatives TN" value={countText(b.TN)} />
        <Stat label="P(positive)" value={fixed(b.pPositive, 4)} sub={`(TP + FP) / ${BAYES_N}`} />
        <Stat label="P(user | positive)" value={b.posterior === null ? '—' : `${fixed(100 * b.posterior, 1)} %`} emphasis />
      </StatGrid>
      {b.posterior === null ? (
        <p role="status" className="mt-3 text-sm text-accent">
          No positive results are possible, so the posterior is undefined.
        </p>
      ) : null}
    </Fig>
  )
}

/* ───────────────────────── f1-2 ───────────────────────── */

function F12Fig() {
  const gaps = f12Gaps()
  const pts = (v: number[]): [number, number][] => v.map((y, i) => [i, y])
  return (
    <Fig
      id="f1-2"
      number="1.3"
      title="Conditional expectation function of weekly earnings given age group, by sex."
      note="Each point is the average earnings of one sex within one age group, that is a value of E[earnings | age group, sex]. All numbers are invented."
    >
      <ChartPlot
        x={[-0.5, 4.5]}
        y={[400, 1100]}
        xTicks={[0, 1, 2, 3, 4]}
        yTicks={ticks(400, 1100, 100)}
        xFormat={(v) => F12_AGES[v] ?? ''}
        xLabel="Age group"
        yLabel="Mean weekly earnings (dollars)"
        height={(w) => Math.round(Math.min(400, Math.max(280, w * 0.65)))}
        label={`Mean weekly earnings by age group (${F12_AGES.join(', ')}). Men: ${F12_MEN.join(', ')} dollars. Women: ${F12_WOMEN.join(', ')} dollars. The gap grows from ${gaps[0]} to ${gaps[4]} dollars. Dashed lines mark the overall means, ${F12_MEAN_MEN.toFixed(1)} for men and ${F12_MEAN_WOMEN.toFixed(1)} for women.`}
      >
        {(c) => (
          <g>
            <HRule c={c} y={F12_MEAN_MEN} series="lib-c1" dashed width={1.25} />
            <HRule c={c} y={F12_MEAN_WOMEN} series="lib-c2" dashed width={1.25} />
            <Trace pts={pts(F12_MEN)} c={c} series="lib-c1" width={2.25} />
            <Trace pts={pts(F12_WOMEN)} c={c} series="lib-c2" width={2.25} />
            {F12_MEN.map((v, i) => (
              <g key={i}>
                <Dot c={c} at={[i, v]} r={4.5} series="lib-c1" />
                <Dot c={c} at={[i, F12_WOMEN[i]]} r={4.5} series="lib-c2" />
                <HaloText x={c.sx(i)} y={c.sy(v) - 9} anchor="middle" size={11} series="lib-c1">
                  {v}
                </HaloText>
                <HaloText x={c.sx(i)} y={c.sy(F12_WOMEN[i]) + 19} anchor="middle" size={11} series="lib-c2">
                  {F12_WOMEN[i]}
                </HaloText>
              </g>
            ))}
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Men' },
          { series: 'lib-c2', text: 'Women' },
          { series: 'lib-ink', text: `Dashed: overall means, men ${F12_MEAN_MEN.toFixed(1)}, women ${F12_MEAN_WOMEN.toFixed(1)}` },
        ]}
      />
      <Reading items={[`Male–female gap by age group: ${gaps.map((g, i) => `${F12_AGES[i]} ${g}`).join(', ')} dollars.`]} />
    </Fig>
  )
}

/* ───────────────────────── f1-3 ───────────────────────── */

function F13Fig() {
  const P = 0.2
  const T = 20
  const bars = Array.from({ length: T }, (_, i) => ({ x0: i + 0.5, x1: i + 1.5, d: geomPmf(P, i + 1) }))
  const cum: [number, number][] = Array.from({ length: T }, (_, i) => [i + 1, (geomCdf(P, i + 1) * 0.25)])
  const median = geomMedian(P)
  return (
    <Fig
      id="f1-3"
      number="1.4"
      title="Waiting time to the first success when the monthly chance is 0.20."
      note="Bars show the probability that the first success occurs in month t. Each bar is 0.8 times the previous one."
    >
      <ChartPlot
        x={[0.5, T + 0.5]}
        y={[0, 0.25]}
        xTicks={(w) => (w < 400 ? [1, 5, 10, 15, 20] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20])}
        yTicks={[0, 0.05, 0.1, 0.15, 0.2, 0.25]}
        yFormat={(v) => fixed(v, 2)}
        xLabel="Month t of the first success"
        yLabel="P(T = t)"
        padRight={46}
        height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.6)))}
        label={`Geometric distribution with success chance 0.20 per month, months 1 to 20: bars fall from 0.200 at month 1 by a factor of 0.8 each month. The median is month ${median}, where the cumulative probability first exceeds one half (0.5904); the mean is month 5. A cumulative curve rises on the right-hand axis from 0.20 to 0.99.`}
      >
        {(c) => (
          <g>
            <HistBars c={c} bars={bars} series="lib-c1" opacity={0.85} gap={1} />
            <Trace pts={cum} c={c} series="lib-c3" width={2.25} />
            {cum.map((p) => (
              <Dot key={p[0]} c={c} at={p} r={2.5} series="lib-c3" />
            ))}
            <VRule c={c} x={median} series="muted" dashed={false} width={1.5} />
            <VRule c={c} x={5} series="lib-c2" dashed width={1.75} />
            <HaloText x={c.sx(median) - 4} y={c.box.t + 12} anchor="end" size={11} bold>
              median {median}
            </HaloText>
            <HaloText x={c.sx(5) + 4} y={c.box.t + 12} anchor="start" size={11} series="lib-c2">
              mean 5
            </HaloText>
            <g className="fill-ink-muted text-[11px]">
              {[0, 0.25, 0.5, 0.75, 1].map((t) => (
                <text key={t} x={c.box.r + 6} y={c.sy(t * 0.25) + 4}>
                  {fixed(t, 2)}
                </text>
              ))}
            </g>
            <line x1={c.box.r} x2={c.box.r} y1={c.box.t} y2={c.box.b} className="stroke-ink-muted" strokeWidth={1.25} />
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'P(T = t), left axis' },
          { series: 'lib-c3', text: 'P(T ≤ t), right axis' },
          { series: 'lib-c2', text: 'Mean 5 (dashed)' },
          { series: 'lib-ink', text: `Median ${median} (solid line)` },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i1-2 ───────────────────────── */

function I12Fig() {
  const [p, setP] = useState(I12_DEFAULT.p)
  const [s, setS] = useState(I12_DEFAULT.s)
  const g = useMemo(() => geomSummary(p, s), [p, s])
  const bars = useMemo(() => Array.from({ length: GEOM_HORIZON }, (_, i) => ({ x0: i + 0.5, x1: i + 1.5, d: geomPmf(p, i + 1) })), [p])
  const top = Math.min(1, p * 1.12)
  const meanShown = g.mean <= GEOM_HORIZON + 0.5
  return (
    <Fig
      id="i1-2"
      number="1.5"
      kind="Interactive"
      title="How the success chance sets the expected wait."
      note="Slide p to see that halving the chance doubles the mean but more than doubles the spread."
    >
      <ControlGrid max={2}>
        <StrictSliderField name="Success chance p" label="Success chance p" value={p} min={0.01} max={1} step={0.01} onChange={setP} format={(v) => fixed(v, 2)} hint="probability per period" />
        <StrictSliderField name="Horizon s" label="Horizon s for the tail check" value={s} min={1} max={GEOM_HORIZON} step={1} onChange={setS} format={(v) => String(v)} unit="periods" />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setP(I12_DEFAULT.p)
            setS(I12_DEFAULT.s)
          }}
        />
      </div>
      <div className="mt-6">
        <ChartPlot
          x={[0.5, GEOM_HORIZON + 0.5]}
          y={[0, top]}
          xTicks={(w) => (w < 400 ? [1, 10, 20, 30, 40] : [1, 5, 10, 15, 20, 25, 30, 35, 40])}
          yTicks={probTicks(top)}
          yFormat={(v) => fixed(v, 2)}
          xLabel="Period t of the first success"
          yLabel="P(T = t)"
          height={(w) => Math.round(Math.min(360, Math.max(260, w * 0.55)))}
          label={`Probability of the first success in period t, for t from 1 to ${GEOM_HORIZON}, with p = ${fixed(p, 2)}. Mean ${fixed(g.mean, 2)}${meanShown ? '' : ' (beyond the displayed periods)'}, median ${g.median}. Bars after period ${s} are drawn lighter; together they hold ${fixed(g.tail, 4)} of the probability.`}
        >
          {(c) => (
            <ClipBox c={c}>
              <HistBars c={c} bars={bars.filter((b) => b.x1 - 0.5 <= s)} series="lib-c1" opacity={0.85} gap={0.75} />
              <HistBars c={c} bars={bars.filter((b) => b.x1 - 0.5 > s)} series="lib-c1" opacity={0.3} gap={0.75} />
              <VRule c={c} x={g.median} series="lib-c3" dashed={false} width={2} />
              {meanShown ? <VRule c={c} x={g.mean} series="lib-c2" dashed width={2} /> : null}
              {g.mean - g.median > 3 || !meanShown ? (
                <>
                  <HaloText x={c.sx(g.median) - 5} y={c.box.t + 13} anchor="end" size={11} series="lib-c3">
                    median {g.median}
                  </HaloText>
                  {meanShown ? (
                    <HaloText x={c.sx(g.mean) + 5} y={c.box.t + 13} anchor="start" size={11} series="lib-c2">
                      mean {fixed(g.mean, 2)}
                    </HaloText>
                  ) : null}
                </>
              ) : null}
            </ClipBox>
          )}
        </ChartPlot>
        <Key
          items={[
            { series: 'lib-c1', text: `P(T = t); lighter bars: t > ${s}` },
            { series: 'lib-c2', text: 'Mean 1/p (dashed)' },
            { series: 'lib-c3', text: 'Median' },
          ]}
        />
      </div>
      <Lines>
        {g.certain ? <p>Success is certain in the first period.</p> : null}
        {!meanShown ? <p>The mean ({num(g.mean, 2)}) lies beyond the {GEOM_HORIZON} periods shown, so its line is not drawn.</p> : null}
        {p < 0.05 ? <p>Probability mass beyond period {GEOM_HORIZON}: {fixed(100 * g.beyond, 1)} % (not drawn).</p> : null}
      </Lines>
      <StatGrid cols={3} className="mt-4">
        <Stat label="Mean 1/p" value={fixed(g.mean, 2)} />
        <Stat label="Variance (1 − p)/p²" value={fixed(g.variance, 2)} />
        <Stat label="Standard deviation" value={fixed(g.sd, 2)} />
        <Stat label="Median" value={String(g.median)} />
        <Stat label={`P(T > ${s})`} value={fixed(g.tail, 4)} sub="(1 − p)^s" emphasis />
        <Stat label={`Mass beyond ${GEOM_HORIZON} periods`} value={p < 0.05 ? `${fixed(100 * g.beyond, 1)} %` : '—'} sub={p < 0.05 ? undefined : 'reported when p < 0.05'} />
      </StatGrid>
    </Fig>
  )
}
