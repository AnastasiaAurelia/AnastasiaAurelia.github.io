import { useState } from 'react'
import { ControlGrid, ResetButton, SliderField, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { HBracket } from '../uc11/draw'
import { Area, ChartMarker, ClipBox, Fig, HRule, HatchArea, Key, Lbl, Panel, PanelGrid, Reading, SBar, Seg, Trace, VRule, YBracket, narrow, thin, ticks } from './shared'
import { fixed } from './math-ch02'
import { niceTicks0 } from './math-ch11'
import {
  CLAIMS_19,
  F191,
  F192,
  F193,
  F194,
  F195,
  I191_DEFAULT,
  I192_DEFAULT,
  autoRange,
  avgCost19,
  avgLoss,
  bandShares,
  demand19,
  demand194,
  demand195,
  dwl194,
  dwl195,
  dwlFrom19,
  euCurve,
  margCost19,
  market191,
  model192,
  msb195,
  privateCutoff,
  qMarket195,
  qOptimum195,
  qPrivate194,
  qStar194,
  revenue19,
  shareNone19,
  shortfall19,
  yMax191,
  subsidy195,
  type Policy19,
  type Pt,
} from './math-ch19'

const tall = (w: number) => Math.round(Math.min(400, Math.max(290, w * 0.78)))
const int = (v: number) => v.toLocaleString('en-US')
const usd = (v: number) => `$${fixed(v, 2)}`
const pct = (v: number) => `${fixed(v * 100, 1)}%`
const fmtN = (v: number) => String(Number(v.toFixed(4)))
const line2 = (a: Pt, b: Pt): Pt[] => [a, b]

/* ───────────────────────── f19-1 ───────────────────────── */

const Y12 = ticks(0, 12000, 2000)

function BarPanel({ title, buyers, premiums, withLoss }: { title: string; buyers: number; premiums: number[]; withLoss: boolean }) {
  const n = premiums.length
  return (
    <Panel title={title}>
      <ChartPlot
        x={[0.4, n + 0.6]}
        y={[0, 12000]}
        xTicks={premiums.map((_, i) => i + 1)}
        yTicks={Y12}
        xFormat={(t) => `$${premiums[t - 1]}`}
        yFormat={int}
        xLabel="Premium charged per buyer"
        yLabel="dollars per year"
        padBottom={20}
        height={(w) => tall(w) + 20}
        label={`${title}. ${buyers} buyers. Revenue = ${buyers} × premium: ${premiums.map((p) => `${int(revenue19(buyers, p))} at premium ${p}`).join(', ')}. Claims are ${int(CLAIMS_19)} at every premium (dashed line).${withLoss ? ` At premium 110 the shortfall is ${int(shortfall19(buyers, 110))}; at premium 210 revenue covers claims only if no one else leaves.` : ''}`}
      >
        {(c: ChartCtx) => {
          const nar = narrow(c, 330)
          return (
            <g>
              {withLoss ? <Area pts={[[0.66, revenue19(buyers, 110)], [1.34, revenue19(buyers, 110)], [1.34, CLAIMS_19], [0.66, CLAIMS_19]]} c={c} series="lib-c3" opacity={0.4} /> : null}
              {premiums.map((p, i) => (
                <g key={p}>
                  <SBar c={c} x={i + 1 - 0.17} w={0.3} to={revenue19(buyers, p)} series="lib-c1" title={`Premium ${p}: revenue ${int(revenue19(buyers, p))}`} />
                  <SBar c={c} x={i + 1 + 0.17} w={0.3} to={CLAIMS_19} series="lib-c2" title={`Claims ${int(CLAIMS_19)}`} />
                  <text x={c.sx(i + 1)} y={c.box.b + 32} textAnchor="middle" fontSize={11} style={{ fill: 'var(--color-ink-muted)' }}>
                    {buyers} buyers
                  </text>
                </g>
              ))}
              <HRule c={c} y={CLAIMS_19} series="lib-ink" width={1.5} />
              {nar ? (
                <Lbl c={c} at={[0.4, CLAIMS_19]} dx={4} dy={-7} series="lib-ink" size={11}>
                  claims 10 × 1,000
                </Lbl>
              ) : (
                <>
                  <Lbl c={c} at={[0.4, CLAIMS_19]} dx={4} dy={-20} series="lib-ink" size={11}>
                    claims:
                  </Lbl>
                  <Lbl c={c} at={[0.4, CLAIMS_19]} dx={4} dy={-7} series="lib-ink" size={11}>
                    10 sick × 1,000
                  </Lbl>
                </>
              )}
              {withLoss ? (
                <>
                  <Lbl c={c} at={[1, 7750]} dy={4} anchor="middle" series="lib-ink" bold size={11}>
                    loss 4,500
                  </Lbl>
                  <Lbl c={c} at={[n + 0.6, revenue19(buyers, 210)]} dx={-4} dy={-20} anchor="end" series="lib-ink" size={11}>
                    only if no one
                  </Lbl>
                  <Lbl c={c} at={[n + 0.6, revenue19(buyers, 210)]} dx={-4} dy={-7} anchor="end" series="lib-ink" size={11}>
                    else leaves
                  </Lbl>
                </>
              ) : null}
            </g>
          )
        }}
      </ChartPlot>
    </Panel>
  )
}

function F191Fig() {
  return (
    <Fig
      id="f19-1"
      number="19.1"
      title="Revenue against claims for the MIT-graduates insurer, with and without informed healthy buyers."
      note="Each bar pair compares premiums collected with claims paid at one premium. The 10 graduates who will be sick always buy, so claims never move; what moves is how many healthy graduates share the cost."
    >
      <PanelGrid>
        <BarPanel title="(a) Nobody knows who will be sick" buyers={F191.a.buyers} premiums={F191.a.premiums} withLoss={false} />
        <BarPanel title="(b) 50 of the 90 healthy know they are healthy" buyers={F191.b.buyers} premiums={F191.b.premiums} withLoss />
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Premium revenue = buyers × premium' },
          { series: 'lib-c2', text: 'Claims: 10 sick × 1,000 = 10,000 at every premium' },
          { series: 'lib-c3', text: 'Panel (b), premium 110: shortfall of 4,500 (5,500 collected against 10,000 paid)' },
        ]}
      />
      <Reading items={['At premium 210 in panel (b) revenue is 10,500, which covers claims only if no one else leaves.']} />
    </Fig>
  )
}

/* ───────────────────────── f19-2 ───────────────────────── */

const XT10 = ticks(0, 1, 0.1)
const YT260 = ticks(0, 260, 20)
const xFmt1 = (v: number) => (v === 0 ? '0' : v === 1 ? '1' : v.toFixed(1))

function F192Fig() {
  const m = F192
  const xe = shareNone19(m.rho)
  const pe = avgCost19(m, xe)
  const dwl = dwlFrom19(m, xe)
  return (
    <Fig
      id="f19-2"
      number="19.2"
      title="Adverse selection as a picture: willingness to pay, average cost and marginal cost against the share insured."
      note="x counts buyers from the riskiest downward. The marginal buyer's willingness to pay falls faster than the pool's average cost, so at every share above the equilibrium the pool loses money at what the marginal buyer will pay."
    >
      <ChartPlot
        x={[0, 1]}
        y={[0, 260]}
        xTicks={(w) => thin(XT10, w, 360)}
        yTicks={YT260}
        xFormat={xFmt1}
        xLabel="Share of the population insured, x (riskiest first)"
        yLabel="dollars per policy"
        height={(w) => tall(w) + 20}
        label={`Willingness to pay D(x) = 240(1 − x) from (0, 240) to (1, 0); average cost AC(x) = 200 − 100x from (0, 200) to (1, 100); marginal cost MC(x) = 200(1 − x) from (0, 200) to (1, 0). The market equilibrium is where D meets AC: share ${fixed(xe, 4)}, price ${fixed(pe, 2)}. The mandate point is (1, 100). The shaded triangle between D and MC from the equilibrium to x = 1 is the deadweight loss, ${fixed(dwl, 2)} dollars per person.`}
      >
        {(c: ChartCtx) => {
          const nar = narrow(c)
          return (
            <g>
              <Area pts={[[xe, demand19(m, xe)], [xe, margCost19(m, xe)], [1, 0]]} c={c} series="lib-c1" opacity={0.25} />
              <ClipBox c={c}>
                <Trace pts={line2([0, demand19(m, 0)], [1, demand19(m, 1)])} c={c} series="lib-c1" width={3} />
                <Trace pts={line2([0, avgCost19(m, 0)], [1, avgCost19(m, 1)])} c={c} series="lib-c2" width={3} />
                <Trace pts={line2([0, margCost19(m, 0)], [1, margCost19(m, 1)])} c={c} series="lib-c3" width={3} />
              </ClipBox>
              <Seg c={c} a={[xe, 0]} b={[xe, pe]} series="muted" dashed />
              <Seg c={c} a={[0, pe]} b={[xe, pe]} series="muted" dashed />
              <ChartMarker c={c} at={[xe, pe]} series="lib-ink" size={5.5} />
              <ChartMarker c={c} at={[1, avgCost19(m, 1)]} series="lib-c2" size={5} />
              <Lbl c={c} at={[xe, pe]} dx={9} dy={-9} series="lib-ink" size={11}>
                {nar ? '(0.286, 171.43)' : 'equilibrium (0.286, 171.43)'}
              </Lbl>
              <Lbl c={c} at={[1, avgCost19(m, 1)]} dx={-5} dy={nar ? 28 : 20} anchor="end" series="lib-c2" bold size={11}>
                {nar ? 'mandate' : 'mandate premium 100'}
              </Lbl>
              {nar ? (
                <Lbl c={c} at={[1, avgCost19(m, 1)]} dx={-5} dy={41} anchor="end" series="lib-c2" bold size={11}>
                  premium 100
                </Lbl>
              ) : null}
              <Lbl c={c} at={[0.5, 62]} anchor="middle" series="lib-c1" bold size={11}>
                deadweight loss
              </Lbl>
              <Lbl c={c} at={[0.5, 62]} dy={13} anchor="middle" series="lib-c1" bold size={11}>
                10.20 per person
              </Lbl>
              {nar ? null : (
                <>
                  <Lbl c={c} at={[0.42, 232]} size={11} series="muted">
                    healthiest buyers leave first,
                  </Lbl>
                  <Lbl c={c} at={[0.42, 232]} dy={13} size={11} series="muted">
                    so the average falls slowly
                  </Lbl>
                </>
              )}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'D: willingness to pay of the marginal buyer, 240(1 − x)' },
          { series: 'lib-c2', text: 'AC: average cost of the pool, 200 − 100x' },
          { series: 'lib-c3', text: 'MC: cost of insuring the next person, 200(1 − x)' },
        ]}
      />
      <Reading
        items={[
          'Equilibrium: x = 2/7 ≈ 0.286 insured at a price of 171.43, where D meets AC. Dashed lines drop to both axes.',
          'Mandate premium 100 is the average cost when everyone is insured, point (1, 100) on AC.',
          'The shaded triangle between D and MC from x = 0.286 to 1 has area 20(1 − 0.286)² = 10.20 dollars per person: the deadweight loss.',
          'Healthiest buyers leave first, so the average cost of the pool falls slowly as x rises.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i19-1 ───────────────────────── */

function I191Fig() {
  const D = I191_DEFAULT
  const [rho, setRho] = useState<number>(D.rho)
  const [qmax, setQmax] = useState<number>(D.qmax)
  const [L, setL] = useState<number>(D.L)
  const [policy, setPolicy] = useState<Policy19>(D.policy)
  const [s, setS] = useState<number>(D.s)
  const m = { rho, qmax, L }
  const o = market191(rho, qmax, L, policy, s)
  const yMax = yMax191(rho, qmax, L)
  const yT = niceTicks0(yMax, 6)
  const showTri = policy !== 'mandate' && rho > 0 && o.share < 1 - 1e-9
  const dot: Pt = policy === 'mandate' ? [1, (L * qmax) / 2] : [o.share, o.premium]
  const D0 = demand19(m, 0)
  return (
    <Fig
      id="i19-1"
      number="19.3"
      kind="Interactive"
      title="Unraveling and its cures: premium, share insured and who gains."
      note="Share insured is counted from the riskiest type downward. Without a policy the market stops where the pool's average cost meets what the marginal buyer will pay. The mandate and subsidy options show the lecture's two cures and their prices: unhappy low-risk people, or a taxpayer bill."
    >
      <ControlGrid>
        <SliderField label="Risk premium ρ (proportional)" value={rho} min={0} max={1} step={0.01} unit="" onChange={setRho} format={(v) => v.toFixed(2)} />
        <SliderField label="Highest loss probability q_max" value={qmax} min={0.05} max={0.5} step={0.01} unit="probability" onChange={setQmax} format={(v) => v.toFixed(2)} />
        <SliderField label="Loss L" value={L} min={500} max={5000} step={100} unit="dollars" onChange={setL} format={(v) => `$${int(v)}`} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Toggle
          label="Policy"
          value={policy}
          onChange={(v) => setPolicy(v as Policy19)}
          options={[
            { value: 'none', label: 'None' },
            { value: 'mandate', label: 'Mandate' },
            { value: 'subsidy', label: 'Subsidy' },
          ]}
        />
        <ResetButton
          onClick={() => {
            setRho(D.rho)
            setQmax(D.qmax)
            setL(D.L)
            setPolicy(D.policy)
            setS(D.s)
          }}
        />
      </div>
      <fieldset className="mt-4 min-w-0 border-0 p-0">
        <legend className="sr-only">Subsidy (takes effect only when Policy is Subsidy)</legend>
        <ControlGrid>
          <SliderField label="Subsidy s ($ per policy)" value={s} min={0} max={500} step={5} unit="$" onChange={setS} format={(v) => `$${int(v)}`} />
        </ControlGrid>
        {policy !== 'subsidy' ? (
          <p className="mt-2 text-xs leading-snug text-ink-muted">Subsidy ${int(s)} per policy is set; it takes effect when Policy is Subsidy.</p>
        ) : null}
      </fieldset>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink">
        {policy === 'none' && o.unraveled ? <p>Complete unraveling: only the very highest-risk type would buy; share insured 0.0 percent</p> : null}
        {policy === 'subsidy' && o.capped ? (
          <p>
            Subsidy above the average claim is wasted: customers already pay nothing, so it is capped at L qmax/2 = {fixed(o.sEff, 2)}
          </p>
        ) : null}
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[0, 1]}
          y={[0, yMax]}
          xTicks={(w) => thin(XT10, w, 360)}
          yTicks={yT}
          xFormat={xFmt1}
          xLabel="Share of the population insured, x (riskiest first)"
          yLabel="dollars per policy"
          height={(w) => tall(w) + 20}
          label={`Willingness to pay D(x) = ${fixed(D0, 2)}(1 − x), average cost AC(x) = ${fixed(qmax * L, 2)}(1 − x/2) and marginal cost MC(x) = ${fixed(qmax * L, 2)}(1 − x) against the share insured.${policy === 'mandate' ? ` Mandate: everyone is insured at premium ${fixed(o.premium, 2)}.` : ` Equilibrium: share ${pct(o.share)} insured at premium ${fixed(o.premium, 2)}.`}${policy === 'subsidy' ? ` The dashed curve is D plus a subsidy of ${fixed(o.sEff, 2)}.` : ''} Deadweight loss ${fixed(o.dwl, 2)}.`}
        >
          {(c: ChartCtx) => (
            <g>
              {showTri ? <Area pts={[[o.share, demand19(m, o.share)], [o.share, margCost19(m, o.share)], [1, 0]]} c={c} series="lib-c1" opacity={0.25} /> : null}
              <ClipBox c={c}>
                <Trace pts={line2([0, D0], [1, 0])} c={c} series="lib-c1" width={3} />
                <Trace pts={line2([0, avgCost19(m, 0)], [1, avgCost19(m, 1)])} c={c} series="lib-c2" width={3} />
                <Trace pts={line2([0, margCost19(m, 0)], [1, 0])} c={c} series="lib-c3" width={3} />
                {policy === 'subsidy' ? <Trace pts={line2([0, D0 + o.sEff], [1, o.sEff])} c={c} series="lib-c1" width={2} dashed /> : null}
              </ClipBox>
              {policy === 'mandate' ? <VRule c={c} x={1} series="muted" /> : null}
              <Seg c={c} a={[dot[0], 0]} b={dot} series="muted" dashed />
              <ChartMarker c={c} at={dot} series="lib-ink" size={5.5} />
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: policy === 'subsidy' ? 'D: willingness to pay (solid); dashed: D plus subsidy' : 'D: willingness to pay of the marginal buyer' },
          { series: 'lib-c2', text: 'AC: average cost of the pool' },
          { series: 'lib-c3', text: 'MC: cost of insuring the next person' },
        ]}
      />
      <Reading items={['Black dot: where the relevant willingness-to-pay curve meets average cost (with the mandate, the point at x = 1). Shaded: deadweight loss between D and MC from the dot to x = 1.']} />
      {policy === 'none' ? (
        <StatGrid cols={3}>
          <Stat label="Premium P" value={usd(o.premium)} />
          <Stat label="Lowest buying type q*" value={fixed(o.qStar, 4)} />
          <Stat label="Share insured" value={pct(o.share)} emphasis />
          <Stat label="Maximum surplus S_max" value={usd(o.Smax)} />
          <Stat label="Market surplus S" value={usd(o.surplus)} />
          <Stat label="Deadweight loss" value={usd(o.dwl)} />
        </StatGrid>
      ) : null}
      {policy === 'mandate' ? (
        <StatGrid cols={2}>
          <Stat label="Premium" value={usd(o.premium)} />
          <Stat label="Share insured" value={pct(o.share)} emphasis />
          <Stat label="Share worse off" value={pct(o.worseOff)} />
          <Stat label="Average gain" value={usd(o.avgGain)} />
        </StatGrid>
      ) : null}
      {policy === 'subsidy' ? (
        <StatGrid cols={3}>
          <Stat label="Effective subsidy s_eff" value={usd(o.sEff)} />
          <Stat label="Premium P" value={usd(o.premium)} />
          <Stat label="Customer pays" value={usd(o.customerPays)} />
          <Stat label="Lowest buying type q*" value={fixed(o.qStar, 4)} />
          <Stat label="Share insured" value={pct(o.share)} emphasis />
          <Stat label="Taxpayer cost per person" value={usd(o.taxpayer)} />
          <Stat label="Gross surplus" value={usd(o.surplus)} />
        </StatGrid>
      ) : null}
    </Fig>
  )
}

/* ───────────────────────── f19-3 ───────────────────────── */

const k = (v: number) => (v === 0 ? '0' : `${v / 1000}k`)

function F193Fig() {
  const { w, r, vMax } = F193
  const lo = privateCutoff(w, r)
  const sh = bandShares(w, r, vMax)
  const dens = 1 / vMax
  const avg = avgLoss(w, r, vMax)
  const toY = (loss: number) => (loss / (r * w)) * 0.04
  const rTicks = [0, 2, 4, 6, 8, 10]
  return (
    <Fig
      id="f19-3"
      number="19.4"
      title="A replacement rate of 50 percent keeps workers at home whose time is worth more at work."
      note="Each worker has her own value of leisure v. The benefit removes workers between the two cutoffs from the labour force. The triangle shows the surplus they lose, on the right-hand dollar scale; averaged over everyone it is 1.25 dollars per person per hour."
    >
      <ChartPlot
        x={[0, vMax]}
        y={[0, 0.04]}
        xTicks={(wd) => thin(ticks(0, 40, 5), wd, 400)}
        yTicks={[0, 0.01, 0.02, 0.03, 0.04]}
        yFormat={(v) => v.toFixed(2)}
        xLabel="v: value of an hour of leisure (dollars)"
        yLabel="density of workers"
        padRight={58}
        height={(wd) => tall(wd) + 30}
        label={`Uniform density 1/40 = 0.025 of leisure values v from 0 to 40. Wage w = 20, replacement rate 0.5, benefit 10. Workers with v below the private cutoff (1 − r)w = 10 work (25 percent). Workers between 10 and the efficient cutoff w = 20 stay home although they would produce more than their leisure is worth (25 percent). Workers above 20 stay home efficiently (50 percent). The loss per worker 20 − v, on the right-hand axis from 0 to 10 dollars, slopes from (10, 10) down to (20, 0); the shaded triangle under it averages to ${fixed(avg, 2)} dollars per person.`}
      >
        {(c: ChartCtx) => {
          const nar = narrow(c, 470)
          const rx = c.box.r + 6
          return (
            <g>
              <Area pts={[[0, 0], [lo, 0], [lo, dens], [0, dens]]} c={c} series="lib-c1" opacity={0.28} />
              <Area pts={[[lo, 0], [w, 0], [w, dens], [lo, dens]]} c={c} series="lib-c3" opacity={0.4} />
              <Area pts={[[w, 0], [vMax, 0], [vMax, dens], [w, dens]]} c={c} series="muted" opacity={0.16} />
              <HatchArea pts={[[lo, 0], [w, 0], [lo, toY(r * w)]]} c={c} series="lib-c2" />
              <Trace pts={[[0, dens], [vMax, dens]]} c={c} series="lib-ink" width={1.5} />
              <Seg c={c} a={[lo, toY(r * w)]} b={[w, 0]} series="lib-c2" width={2.5} dashed />
              <VRule c={c} x={w} series="lib-ink" width={1.75} />
              <VRule c={c} x={lo} series="lib-c3" width={1.75} />
              {/* secondary axis */}
              <line x1={c.box.r} x2={c.box.r} y1={c.box.t} y2={c.box.b} style={{ stroke: 'var(--color-ink-muted)' }} strokeWidth={1.25} />
              {rTicks.map((t) => (
                <g key={t}>
                  <line x1={c.box.r} x2={c.box.r + 4} y1={c.sy(toY((t / 10) * r * w))} y2={c.sy(toY((t / 10) * r * w))} style={{ stroke: 'var(--color-ink-muted)' }} />
                  <text x={rx + 2} y={c.sy(toY((t / 10) * r * w)) + 4} fontSize={11} style={{ fill: 'var(--color-ink-muted)' }}>
                    {t}
                  </text>
                </g>
              ))}
              <text transform={`translate(${c.box.r + 50} ${(c.box.t + c.box.b) / 2}) rotate(-90)`} textAnchor="middle" fontSize={11} style={{ fill: 'var(--color-ink-muted)' }}>
                loss per worker, dollars
              </text>
              {/* labels */}
              <Lbl c={c} at={[lo / 2, dens / 2]} anchor="middle" series="lib-c1" bold size={11}>
                {nar ? '25%' : 'work (25%)'}
              </Lbl>
              {nar ? (
                <Lbl c={c} at={[(lo + w) / 2, 0]} dy={-8} anchor="middle" series="muted" bold size={11}>
                  25%
                </Lbl>
              ) : (
                <>
                  <Lbl c={c} at={[(lo + w) / 2, 0]} dy={-34} anchor="middle" series="muted" bold size={11}>
                    stay home,
                  </Lbl>
                  <Lbl c={c} at={[(lo + w) / 2, 0]} dy={-21} anchor="middle" series="muted" bold size={11}>
                    but should work
                  </Lbl>
                  <Lbl c={c} at={[(lo + w) / 2, 0]} dy={-8} anchor="middle" series="muted" bold size={11}>
                    (25%)
                  </Lbl>
                </>
              )}
              <Lbl c={c} at={[(w + vMax) / 2, dens / 2]} anchor="middle" series="muted" bold size={11}>
                {nar ? '50%' : 'stay home, efficiently (50%)'}
              </Lbl>
              <Lbl c={c} at={[lo, 0.04]} dx={-5} dy={14} anchor="end" series="lib-c3" bold size={11}>
                {nar ? 'v = 10' : 'private cutoff:'}
              </Lbl>
              {nar ? null : (
                <Lbl c={c} at={[lo, 0.04]} dx={-5} dy={27} anchor="end" series="lib-c3" bold size={11}>
                  (1 − r)w = 10
                </Lbl>
              )}
              <Lbl c={c} at={[w, 0.04]} dx={5} dy={14} series="lib-ink" bold size={11}>
                {nar ? 'v = 20' : 'efficient cutoff:'}
              </Lbl>
              {nar ? null : (
                <>
                  <Lbl c={c} at={[w, 0.04]} dx={5} dy={27} series="lib-ink" bold size={11}>
                    w = 20
                  </Lbl>
                  <Lbl c={c} at={[vMax, 0.04]} dx={-2} dy={52} anchor="end" series="lib-c2" bold size={11}>
                    average loss per person
                  </Lbl>
                  <Lbl c={c} at={[vMax, 0.04]} dx={-2} dy={65} anchor="end" series="lib-c2" bold size={11}>
                    = {fixed(avg, 2)}
                  </Lbl>
                </>
              )}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: `Work: v below the private cutoff (1 − r)w = ${lo} (${pct(sh.work).replace('.0', '')} of workers)` },
          { series: 'lib-c3', text: `Stay home, but should work: v between ${lo} and ${w} (${pct(sh.wrong).replace('.0', '')})` },
          { series: 'lib-c2', text: `Loss per worker w − v (dashed, right-hand scale); shaded triangle; average loss per person = ${fixed(avg, 2)}` },
        ]}
      />
      <Reading items={[`Stay home, efficiently: v above the efficient cutoff w = ${w} (${pct(sh.efficient).replace('.0', '')}), in grey.`]} />
    </Fig>
  )
}

/* ───────────────────────── i19-2 ───────────────────────── */

function I192Fig() {
  const D = I192_DEFAULT
  const [kappa, setKappa] = useState<number>(D.kappa)
  const [pi0, setPi0] = useState<number>(D.pi0)
  const [r, setR] = useState<number>(D.r)
  const o = model192(kappa, pi0, r)
  const solid = euCurve(pi0, kappa)
  const flat = euCurve(pi0, 0)
  const all = [...solid, ...flat].map(([, y]) => y)
  const rng = autoRange(Math.min(...all), Math.max(...all))
  const bestPt: Pt = [o.best.r * 100, o.best.EU]
  const youPt: Pt | null = o.chosen ? [r * 100, o.chosen.EU] : null
  const bestRight = youPt ? bestPt[0] >= youPt[0] : true
  return (
    <Fig
      id="i19-2"
      number="19.5"
      kind="Interactive"
      title="How generous should unemployment insurance be?"
      note="Utility is the square root of consumption. A higher replacement rate insures workers against unemployment but raises the unemployment probability, and therefore the tax that pays for it. The best rate is where those two effects balance."
    >
      <ControlGrid>
        <SliderField label="Response κ (extra unemployment probability per unit of replacement rate)" value={kappa} min={0} max={0.2} step={0.005} unit="" onChange={setKappa} format={(v) => v.toFixed(3)} />
        <SliderField label="Baseline unemployment π₀" value={pi0} min={0.02} max={0.3} step={0.01} unit="probability" onChange={setPi0} format={(v) => v.toFixed(2)} />
        <SliderField label="Your replacement rate r" value={r} min={0} max={0.99} step={0.01} onChange={setR} format={(v) => v.toFixed(2)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton
          onClick={() => {
            setKappa(D.kappa)
            setPi0(D.pi0)
            setR(D.r)
          }}
        />
      </div>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink">
        {o.chosen ? null : <p>Budget infeasible at this r</p>}
        {o.capped ? <p>With κ = 0 the best rate would exceed 0.99; it is capped at 0.99</p> : null}
      </div>
      <div className="mt-4">
        <ChartPlot
          x={[0, 99]}
          y={[rng.lo, rng.hi]}
          xTicks={(w) => thin(ticks(0, 90, 10), w, 400)}
          yTicks={rng.ticks}
          yFormat={(v) => v.toFixed(2)}
          xLabel="Replacement rate r (percent)"
          yLabel="expected utility"
          height={(w) => tall(w) + 10}
          label={`Expected utility EU(r) for replacement rates 0 to 99 percent with κ = ${fmtN(kappa)} and π₀ = ${fmtN(pi0)}, and the dashed comparison curve for κ = 0. ${o.chosen ? `Your rate ${fixed(r, 2)} gives EU ${fixed(o.chosen.EU, 4)}. ` : ''}The best rate on the grid is ${fixed(o.best.r, 2)} with EU ${fixed(o.best.EU, 4)}.`}
        >
          {(c: ChartCtx) => (
            <g>
              <ClipBox c={c}>
                <Trace pts={flat} c={c} series="muted" width={2} dashed />
                <Trace pts={solid} c={c} series="lib-c1" width={3} />
              </ClipBox>
              <Seg c={c} a={[bestPt[0], rng.lo]} b={bestPt} series="lib-c3" dashed />
              {youPt ? <Seg c={c} a={[youPt[0], rng.lo]} b={youPt} series="lib-c2" dashed /> : null}
              <Lbl c={c} at={[bestPt[0], rng.lo]} dx={bestRight ? 4 : -4} dy={-6} anchor={bestRight ? 'start' : 'end'} series="lib-c3" bold size={11}>
                best {fixed(o.best.r, 2)}
              </Lbl>
              {youPt ? (
                <Lbl c={c} at={[youPt[0], rng.lo]} dx={bestRight ? -4 : 4} dy={-6} anchor={bestRight ? 'end' : 'start'} series="lib-c2" bold size={11}>
                  you {fixed(r, 2)}
                </Lbl>
              ) : null}
              {youPt ? <ChartMarker c={c} at={youPt} series="lib-c2" size={5.5} /> : null}
              <ChartMarker c={c} at={bestPt} series="lib-c3" shape="diamond" size={5} />
            </g>
          )}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: `EU(r) for κ = ${fmtN(kappa)}` },
          { series: 'lib-c2', text: 'Your replacement rate (dot)' },
          { series: 'lib-c3', text: 'Best rate on the grid 0.00, 0.01, …, 0.99 (diamond)' },
        ]}
      />
      <Reading items={['Dashed grey curve: the same economy with κ = 0 (benefits do not change unemployment); its peak is at r = 1 − π₀.']} />
      {o.chosen ? (
        <StatGrid cols={3}>
          <Stat label="Unemployment π" value={fixed(o.chosen.pi, 4)} />
          <Stat label="Benefit b" value={usd(o.chosen.b)} />
          <Stat label="Tax τ" value={usd(o.chosen.tau)} />
          <Stat label="Employed consumption" value={usd(o.chosen.cEmployed)} />
          <Stat label="Expected utility EU" value={fixed(o.chosen.EU, 4)} emphasis />
          <Stat label="EU at r = 0" value={fixed(o.euZero, 4)} />
          <Stat label="Best rate r_best" value={fixed(o.best.r, 2)} />
          <Stat label="EU(r_best)" value={fixed(o.best.EU, 4)} />
          <Stat label="Gap to best" value={fixed(o.gap, 4)} />
        </StatGrid>
      ) : (
        <StatGrid cols={3}>
          <Stat label="Best rate r_best" value={fixed(o.best.r, 2)} />
          <Stat label="EU(r_best)" value={fixed(o.best.EU, 4)} />
          <Stat label="EU at r = 0" value={fixed(o.euZero, 4)} />
        </StatGrid>
      )}
    </Fig>
  )
}

/* ───────────────────────── f19-4 ───────────────────────── */

function F194Fig() {
  const qs = qStar194()
  const qp = qPrivate194()
  const dwl = dwl194()
  const { mc, copay } = F194
  return (
    <Fig
      id="f19-4"
      number="19.6"
      title="A $10 copayment pulls doctor visits past the efficient quantity and creates a deadweight loss."
      note="Quantity is in thousands of visits and price in dollars. The patient faces the dashed copayment line, society faces the marginal cost. The triangle is the loss from visits worth less than they cost."
    >
      <ChartPlot
        x={[0, 32]}
        y={[0, 160]}
        xTicks={(w) => thin(ticks(0, 32, 4), w, 300)}
        yTicks={ticks(0, 160, 20)}
        xLabel="Q: thousands of visits"
        yLabel="dollars"
        height={(w) => tall(w) + 10}
        label={`Demand P = 150 − 5Q from (0, 150) to (30, 0); marginal cost 100; copayment 10 (dashed). The efficient quantity is Q* = ${qs} thousand visits at price 100; insured patients use Q private = ${qp} thousand at price 10. The shaded triangle with vertices (10, 100), (28, 100) and (28, 10) is the deadweight loss, ${dwl} thousand dollars; the gap is ${qp - qs} thousand over-used visits.`}
      >
        {(c: ChartCtx) => {
          const nar = narrow(c, 400)
          const by = c.sy(mc) - 22
          return (
            <g>
              <Area pts={[[qs, mc], [qp, mc], [qp, copay]]} c={c} series="lib-c3" opacity={0.3} />
              <ClipBox c={c}>
                <Trace pts={line2([0, demand194(0)], [30, 0])} c={c} series="lib-c1" width={3} />
              </ClipBox>
              <HRule c={c} y={mc} series="lib-c2" dashed={false} width={3} />
              <HRule c={c} y={copay} series="lib-c3" width={2.5} />
              <ChartMarker c={c} at={[qs, mc]} series="lib-ink" size={5.5} />
              <ChartMarker c={c} at={[qp, copay]} series="lib-ink" size={5.5} />
              <Lbl c={c} at={[qs, mc]} dx={-8} dy={17} anchor="end" series="lib-ink" bold size={11}>
                {nar ? 'Q* = 10' : 'Q star = 10'}
              </Lbl>
              <Lbl c={c} at={[qp, copay]} dx={-9} dy={-7} anchor="end" series="lib-ink" bold size={11}>
                {nar ? 'Q priv. = 28' : 'Q private = 28'}
              </Lbl>
              <HBracket x1={c.sx(qs)} x2={c.sx(qp)} y={by} dir={1} series="lib-ink" />
              <Lbl c={c} at={[(qs + qp) / 2, mc]} dy={-28} anchor="middle" series="lib-ink" bold size={11}>
                {nar ? '18 over-used' : '18 over-used visits'}
              </Lbl>
              <Lbl c={c} at={[(qs + qp) / 2 + 3, 55]} anchor="middle" series="lib-c3" bold size={11}>
                deadweight
              </Lbl>
              <Lbl c={c} at={[(qs + qp) / 2 + 3, 55]} dy={13} anchor="middle" series="lib-c3" bold size={11}>
                loss {dwl}
              </Lbl>
              <Lbl c={c} at={[0, mc]} dx={5} dy={-7} series="lib-c2" bold size={11}>
                {nar ? 'MC 100' : 'marginal cost 100'}
              </Lbl>
              <Lbl c={c} at={[0, copay]} dx={5} dy={-7} series="lib-c3" bold size={11}>
                {nar ? 'copay 10' : 'copayment 10'}
              </Lbl>
              <Lbl c={c} at={[1, demand194(1)]} dx={8} dy={-6} series="lib-c1" bold size={11}>
                demand
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand: P = 150 − 5Q' },
          { series: 'lib-c2', text: 'Marginal cost: 100' },
          { series: 'lib-c3', text: 'Copayment: 10 (dashed); shaded triangle: deadweight loss ½ × 18 × 90 = 810' },
        ]}
      />
      <Reading items={['Efficient point (10, 100); insured point (28, 10). The bracket shows the 18 thousand visits between them, each worth less than it costs.']} />
    </Fig>
  )
}

/* ───────────────────────── f19-5 ───────────────────────── */

const XT26 = ticks(0, 26000, 2000)

function F195Fig() {
  const qm = qMarket195()
  const qo = qOptimum195()
  const dwl = dwl195()
  const sub = subsidy195()
  const mc = F195.mc
  return (
    <Fig
      id="f19-5"
      number="19.7"
      title="Flu shots: the market stops at 10,000 shots, the efficient quantity is 20,000."
      note="Demand is what buyers are willing to pay; MSB adds the benefit to others, which grows by 0.00025 dollars per additional shot in this problem. A $5 subsidy moves buyers from 10,000 to 20,000 shots."
    >
      <ChartPlot
        x={[0, 26000]}
        y={[0, 14]}
        xTicks={(w) => thin(XT26, w, 520)}
        yTicks={ticks(0, 14, 2)}
        xFormat={k}
        xLabel="Q: number of shots (k = 1,000)"
        yLabel="dollars"
        height={(w) => tall(w) + 10}
        label={`Demand P = 13 − 0.0005Q; marginal social benefit MSB = 13 − 0.00025Q; marginal cost 8. The market quantity is ${int(qm)} shots; the social optimum is ${int(qo)}. Demand at ${int(qo)} is ${demand195(qo)}, so a subsidy of ${sub} dollars moves buyers to the optimum. The shaded triangle with vertices (10,000, 8), (10,000, 10.5) and (20,000, 8) is the deadweight loss, ${int(dwl)} dollars.`}
      >
        {(c: ChartCtx) => {
          const nar = narrow(c, 420)
          return (
            <g>
              <Area pts={[[qm, mc], [qm, msb195(qm)], [qo, mc]]} c={c} series="lib-c3" opacity={0.35} />
              <ClipBox c={c}>
                <Trace pts={line2([0, demand195(0)], [26000, demand195(26000)])} c={c} series="lib-c1" width={3} />
                <Trace pts={line2([0, msb195(0)], [26000, msb195(26000)])} c={c} series="lib-c2" width={3} />
              </ClipBox>
              <HRule c={c} y={mc} series="lib-c3" dashed={false} width={3} />
              <Seg c={c} a={[qm, 0]} b={[qm, mc]} series="muted" dashed />
              <Seg c={c} a={[qo, 0]} b={[qo, mc]} series="muted" dashed />
              <ChartMarker c={c} at={[qm, mc]} series="lib-ink" size={5.5} />
              <ChartMarker c={c} at={[qo, mc]} series="lib-ink" size={5.5} />
              <ChartMarker c={c} at={[qo, demand195(qo)]} series="lib-c1" size={5} />
              <YBracket c={c} at={qo} dx={10} y1={demand195(qo)} y2={mc} series="lib-ink" />
              <Lbl c={c} at={[qo, (demand195(qo) + mc) / 2]} dx={22} dy={4} series="lib-ink" bold size={11}>
                subsidy {sub}
              </Lbl>
              <Lbl c={c} at={[qm, mc]} dx={-8} dy={17} anchor="end" series="lib-ink" bold size={11}>
                {nar ? '10k' : 'market 10,000'}
              </Lbl>
              <Lbl c={c} at={[qo, mc]} dx={-9} dy={nar ? 30 : 17} anchor="end" series="lib-ink" bold size={11}>
                {nar ? '20k' : 'optimum 20,000'}
              </Lbl>
              <Lbl c={c} at={[qo, demand195(qo)]} dx={-9} dy={15} anchor="end" series="lib-c1" bold size={11}>
                {nar ? '3' : 'demand = 3'}
              </Lbl>
              <Lbl c={c} at={[qm + 800, msb195(qm)]} dy={-24} series="lib-c3" bold size={11}>
                deadweight
              </Lbl>
              <Lbl c={c} at={[qm + 800, msb195(qm)]} dy={-11} series="lib-c3" bold size={11}>
                loss {int(dwl)}
              </Lbl>
              <Lbl c={c} at={[24000, demand195(24000)]} dy={-9} anchor="middle" series="lib-c1" bold size={11}>
                demand
              </Lbl>
              <Lbl c={c} at={[24000, msb195(24000)]} dy={-9} anchor="middle" series="lib-c2" bold size={11}>
                MSB
              </Lbl>
              <Lbl c={c} at={[500, mc]} dy={-7} series="lib-c3" bold size={11}>
                {nar ? 'MC 8' : 'marginal cost 8'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand (private marginal benefit): 13 − 0.0005Q' },
          { series: 'lib-c2', text: 'Marginal social benefit: 13 − 0.00025Q' },
          { series: 'lib-c3', text: 'Marginal cost: 8; shaded triangle: deadweight loss ½ × 10,000 × 2.5 = 12,500' },
        ]}
      />
      <Reading items={['Market point (10,000, 8); social optimum (20,000, 8); demand at 20,000 is 3. The bracket at Q = 20,000 spans the subsidy of 5 between demand and marginal cost.']} />
    </Fig>
  )
}

export function Ch19Visual({ id }: { id: string }) {
  switch (id) {
    case 'f19-1':
      return <F191Fig />
    case 'f19-2':
      return <F192Fig />
    case 'i19-1':
      return <I191Fig />
    case 'f19-3':
      return <F193Fig />
    case 'i19-2':
      return <I192Fig />
    case 'f19-4':
      return <F194Fig />
    case 'f19-5':
      return <F195Fig />
    default:
      return null
  }
}
