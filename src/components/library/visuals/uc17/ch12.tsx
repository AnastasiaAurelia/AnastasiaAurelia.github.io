import { useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { OnOff } from '../uc12/shared'
import { NoteBox } from '../uc11/draw'
import { Area, ChartMarker, ClipBox, DArr, Fig, HRule, HatchArea, Key, Lbl, Panel, PanelGrid, Reading, Seg, Trace, narrow, thin, ticks } from './shared'
import { fixed } from './math-ch02'
import { sampleFn } from './math-ch04'
import { niceMax, niceTicks0 } from './math-ch11'
import {
  F124,
  F125,
  F126,
  I121_DEFAULT,
  I122_DEFAULT,
  VIABLE_CAP,
  acF,
  acW,
  capOutcome,
  demandF,
  mcF,
  monopoly,
  singlePriceProfit,
  type CapStatus,
} from './math-ch12'

const fmtN = (v: number) => String(Number(v.toFixed(4)))
const tall = (w: number) => Math.round(Math.min(430, Math.max(280, w * 0.75)))
const half = (w: number) => Math.round(Math.min(340, Math.max(250, w * 0.9)))
const q18 = ticks(0, 18, 2)
const p36 = ticks(0, 36, 4)

/* ───────────────────────── f12-1 ───────────────────────── */

function F121Fig() {
  return (
    <Fig
      id="f12-1"
      number="12.1"
      title="To sell a seventh hundred tickets the ferry must cut its fare from $24 to $22, gaining $22 on the new unit but losing $2 on each of the six it already sold."
      note="Lowering the fare from $24 to $22 sells one more hundred tickets (tall rectangle) but lowers the price on the six hundred already sold (wide rectangle). Revenue rises by only 10, so marginal revenue is below the $22 price, and the MR line lies below demand everywhere except at Q = 0."
    >
      <ChartPlot
        x={[0, 18]}
        y={[0, 36]}
        xTicks={(w) => thin(q18, w, 330)}
        yTicks={p36}
        xLabel="Tickets Q (hundreds per day)"
        yLabel="Fare P ($)"
        height={tall}
        label="Demand P = 36 − 2Q from (0, 36) to (18, 0) and marginal revenue P = 36 − 4Q from (0, 36) to (9, 0). Points on demand (6, 24) and (7, 22). Gain rectangle from Q = 6 to 7 up to the price 22, area 22. Loss rectangle from Q = 0 to 6 between the prices 22 and 24, area 12 (the poisoning effect). Revenue R(6) = 144, R(7) = 154, so the marginal revenue of the seventh unit is 22 − 12 = 10."
      >
        {(c: ChartCtx) => (
          <g>
            <Area pts={[[6, 0], [7, 0], [7, 22], [6, 22]]} c={c} series="lib-c2" opacity={0.45} />
            <HatchArea c={c} series="lib-c3" pts={[[0, 22], [6, 22], [6, 24], [0, 24]]} />
            <ClipBox c={c}>
              <Trace pts={[[0, 36], [18, 0]]} c={c} series="lib-c1" width={2.75} />
              <Trace pts={[[0, 36], [9, 0]]} c={c} series="lib-c3" width={2.75} />
            </ClipBox>
            <Seg c={c} a={[0, 24]} b={[6, 24]} series="muted" width={1.25} dashed />
            <Seg c={c} a={[0, 22]} b={[7, 22]} series="muted" width={1.25} dashed />
            <Seg c={c} a={[6, 0]} b={[6, 24]} series="muted" width={1.25} dashed />
            <ChartMarker c={c} at={[6, 24]} series="lib-c4" size={5} />
            <ChartMarker c={c} at={[7, 22]} series="lib-c4" size={5} />
            <Lbl c={c} at={[6, 24]} dx={8} dy={-8} series="lib-c4" bold size={11}>
              (6, 24)
            </Lbl>
            <Lbl c={c} at={[7, 22]} dx={9} dy={-5} series="lib-c4" bold size={11}>
              (7, 22)
            </Lbl>
            <Lbl c={c} at={[3, 23]} dy={4} anchor="middle" series="lib-c3" bold size={11}>
              12
            </Lbl>
            <Lbl c={c} at={[6.5, 10]} dy={4} anchor="middle" series="lib-c2" bold size={11}>
              22
            </Lbl>
            <Lbl c={c} at={[0, 24]} dx={4} dy={-17} series="muted" bold size={11}>
              24
            </Lbl>
            <Lbl c={c} at={[0, 22]} dx={4} dy={16} series="muted" bold size={11}>
              22
            </Lbl>
            <Lbl c={c} at={[13, 10]} dx={6} dy={-6} series="lib-c1" bold size={11}>
              D
            </Lbl>
            <Lbl c={c} at={[7, 8]} dx={4} dy={22} series="lib-c3" bold size={11}>
              MR
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand P = 36 − 2Q' },
          { series: 'lib-c3', text: 'MR = 36 − 4Q; hatched wide rectangle: poisoning effect 2 × 6 = 12' },
          { series: 'lib-c2', text: 'Tall rectangle: gain 22 × 1 = 22' },
          { series: 'lib-c4', text: 'Points (6, 24) and (7, 22) on demand; dashed guides at the fares 24 and 22' },
        ]}
      />
      <NoteBox>MR of the 7th unit = 22 − 12 = 10 (revenue R(6) = 144, R(7) = 154). The calculus values are MR(6) = 12 and MR(7) = 8.</NoteBox>
    </Fig>
  )
}

/* ───────────────────────── f12-2 ───────────────────────── */

function F122Fig() {
  return (
    <Fig
      id="f12-2"
      number="12.2"
      title="The ferry chooses the quantity where marginal revenue meets marginal cost (6) and then charges the price the demand curve gives for that quantity ($24)."
      note="Follow the dashed line up from the MR = MC crossing at Q = 6 to the demand curve: the ferry charges $24, not $12. The shaded rectangle between the price and average cost ($14.33) over 6 units is the profit of 58."
    >
      <ChartPlot
        x={[0, 18]}
        y={[0, 36]}
        xTicks={(w) => thin(q18, w, 330)}
        yTicks={p36}
        xLabel="Tickets Q (hundreds per day)"
        yLabel="Fare / cost ($)"
        height={tall}
        label="Ferry: demand P = 36 − 2Q, marginal revenue 36 − 4Q, marginal cost 2Q, average cost 50/Q + Q (minimum 14.14 at Q = 7.07) and average variable cost Q. Marginal revenue meets marginal cost at (6, 12). The dashed line rises from there to the demand curve at the monopoly point (6, 24), so the price is 24. Average cost at Q = 6 is 14.33; the profit rectangle (0, 14.33) to (6, 24) has area 58. The competitive point is (9, 18)."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <Area pts={[[0, 86 / 6], [6, 86 / 6], [6, 24], [0, 24]]} c={c} series="lib-c4" opacity={0.3} />
              <ClipBox c={c}>
                <Trace pts={[[0, 36], [18, 0]]} c={c} series="lib-c1" width={2.75} />
                <Trace pts={[[0, 36], [9, 0]]} c={c} series="lib-c3" width={2.5} />
                <Trace pts={[[0, 0], [18, 36]]} c={c} series="lib-c2" width={2.75} />
                <Trace pts={sampleFn(acF, 1.5, 18, 100)} c={c} series="lib-c4" width={2.5} />
                <Trace pts={[[0, 0], [18, 18]]} c={c} series="lib-c4" width={2} dashed />
              </ClipBox>
              <Seg c={c} a={[6, 0]} b={[6, 24]} series="muted" width={1.5} dashed />
              <Seg c={c} a={[0, 24]} b={[6, 24]} series="muted" width={1.5} dashed />
              <ChartMarker c={c} at={[6, 12]} series="lib-c3" size={5.5} />
              <ChartMarker c={c} at={[6, 24]} series="lib-c4" size={6} />
              <ChartMarker c={c} at={[9, 18]} shape="ring" series="lib-ink" size={5.5} />
              <Lbl c={c} at={[0, 24]} dx={4} dy={-6} series="muted" bold size={11}>
                P_m = 24
              </Lbl>
              <Lbl c={c} at={[3, 19]} dy={4} anchor="middle" series="lib-c4" bold size={11}>
                {short ? 'profit 58' : 'profit = (24 − 14.33) × 6 = 58'}
              </Lbl>
              <Lbl c={c} at={[6, 12]} dx={-9} dy={14} anchor="end" series="lib-c3" bold size={11}>
                {short ? 'MR = MC' : 'MR = MC = 12 (not the price)'}
              </Lbl>
              <Lbl c={c} at={[9, 18]} dx={10} dy={26} series="lib-ink" bold size={11}>
                e_c
              </Lbl>
              <Lbl c={c} at={[6, 24]} dx={8} dy={-8} series="lib-c4" bold size={11}>
                e_m
              </Lbl>
              <Lbl c={c} at={[2, 32]} dx={-4} dy={0} anchor="end" series="lib-c1" bold size={11}>
                D
              </Lbl>
              <Lbl c={c} at={[3, 24]} dx={-16} dy={30} anchor="end" series="lib-c3" bold size={11}>
                MR
              </Lbl>
              <Lbl c={c} at={[16, 32]} dx={-6} dy={4} anchor="end" series="lib-c2" bold size={11}>
                MC
              </Lbl>
              <Lbl c={c} at={[18, acF(18)]} dx={-4} dy={-8} anchor="end" series="lib-c4" bold size={11}>
                AC
              </Lbl>
              <Lbl c={c} at={[18, 18]} dx={-4} dy={14} anchor="end" series="lib-c4" bold size={11}>
                AVC
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand P = 36 − 2Q' },
          { series: 'lib-c3', text: 'Marginal revenue 36 − 4Q (to Q = 9)' },
          { series: 'lib-c2', text: 'Marginal cost 2Q' },
          { series: 'lib-c4', text: 'Average cost 50/Q + Q (solid) and average variable cost Q (dashed); shaded: profit rectangle' },
          { series: 'lib-ink', text: 'e_m = (6, 24) monopoly point; hollow dot e_c = (9, 18) competitive outcome' },
        ]}
      />
      <Reading items={['The crossing at (6, 12) fixes the quantity; the fare is read up the dashed line to the demand curve, 24.']} />
    </Fig>
  )
}

/* ───────────────────────── f12-3 ───────────────────────── */

function F123Fig() {
  return (
    <Fig
      id="f12-3"
      number="12.3"
      title="Monopoly shrinks consumer surplus from 81 to 36: 36 is transferred to the ferry and 18 (C + E) is lost to everyone."
      note="Lettering follows Lecture 14's deadweight-loss figure; the numbers are the ferry's. Consumers lose B + C, the ferry gains B and loses E, and C + E disappears. Producer surplus excludes the fixed cost of 50."
    >
      <ChartPlot
        x={[0, 18]}
        y={[0, 36]}
        xTicks={(w) => thin(q18, w, 330)}
        yTicks={p36}
        xLabel="Tickets Q (hundreds per day)"
        yLabel="Fare / cost ($)"
        height={tall}
        label="Ferry with demand P = 36 − 2Q, marginal revenue 36 − 4Q and marginal cost 2Q. Dashed lines at the monopoly price 24 and the competitive price 18. A: triangle above 24, area 36. B: rectangle between 18 and 24 up to Q = 6, area 36, a transfer to the ferry. C: triangle (6, 24), (9, 18), (6, 18), area 9. D: area above marginal cost below 18 up to Q = 6, area 72. E: triangle (6, 12), (6, 18), (9, 18), area 9. Points e_m = (6, 24) and e_c = (9, 18)."
      >
        {(c: ChartCtx) => (
          <g>
            <Area pts={[[0, 24], [6, 24], [0, 36]]} c={c} series="lib-c1" opacity={0.3} />
            <Area pts={[[0, 18], [6, 18], [6, 24], [0, 24]]} c={c} series="lib-c4" opacity={0.35} />
            <Area pts={[[6, 24], [9, 18], [6, 18]]} c={c} series="lib-c3" opacity={0.5} />
            <Area pts={[[0, 0], [6, 12], [6, 18], [0, 18]]} c={c} series="lib-c2" opacity={0.3} />
            <Area pts={[[6, 12], [6, 18], [9, 18]]} c={c} series="lib-c3" opacity={0.5} />
            <ClipBox c={c}>
              <Trace pts={[[0, 36], [18, 0]]} c={c} series="lib-c1" width={2.75} />
              <Trace pts={[[0, 36], [9, 0]]} c={c} series="lib-c3" width={1.5} />
              <Trace pts={[[0, 0], [18, 36]]} c={c} series="lib-c2" width={2.75} />
            </ClipBox>
            <HRule c={c} y={24} series="muted" width={1.25} />
            <HRule c={c} y={18} series="muted" width={1.25} />
            <ChartMarker c={c} at={[6, 24]} series="lib-c4" size={5.5} />
            <ChartMarker c={c} at={[9, 18]} series="lib-c4" size={5.5} />
            <Lbl c={c} at={[0.3, 26]} dy={-2} series="lib-c1" bold size={11}>
              A 36
            </Lbl>
            <Lbl c={c} at={[1.5, 21]} dy={4} series="lib-c4" bold size={11}>
              B 36
            </Lbl>
            <Lbl c={c} at={[6.2, 20]} dy={4} series="lib-c3" bold size={11}>
              C 9
            </Lbl>
            <Lbl c={c} at={[1.5, 9]} series="lib-c2" bold size={11}>
              D 72
            </Lbl>
            <Lbl c={c} at={[6.3, 16]} dy={2} series="lib-c3" bold size={11}>
              E 9
            </Lbl>
            <Lbl c={c} at={[6, 24]} dx={8} dy={-8} series="lib-c4" bold size={11}>
              e_m
            </Lbl>
            <Lbl c={c} at={[9, 18]} dx={9} dy={20} series="lib-c4" bold size={11}>
              e_c
            </Lbl>
            <Lbl c={c} at={[18, 24]} dx={-4} dy={-6} anchor="end" series="muted" bold size={11}>
              P_m = 24
            </Lbl>
            <Lbl c={c} at={[18, 18]} dx={-4} dy={-6} anchor="end" series="muted" bold size={11}>
              P_c = 18
            </Lbl>
            <Lbl c={c} at={[13, 10]} dx={6} dy={-6} series="lib-c1" bold size={11}>
              D
            </Lbl>
            <Lbl c={c} at={[16, 32]} dx={-6} dy={4} anchor="end" series="lib-c2" bold size={11}>
              MC
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'A = 36: consumer surplus left under monopoly' },
          { series: 'lib-c4', text: 'B = 36: transfer from consumers to the ferry' },
          { series: 'lib-c3', text: 'C = 9 and E = 9: the deadweight loss (18)' },
          { series: 'lib-c2', text: 'D = 72: producer surplus kept from the units still sold (with B, 108)' },
        ]}
      />
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left text-sm text-ink-muted">
          <caption className="sr-only">Surplus under competition and under monopoly</caption>
          <thead>
            <tr>
              <th className="pr-3 font-medium text-ink" />
              <th className="pr-3 font-medium text-ink">CS</th>
              <th className="pr-3 font-medium text-ink">PS</th>
              <th className="pr-3 font-medium text-ink">W</th>
              <th className="pr-3 font-medium text-ink">DWL</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th className="pr-3 font-medium text-ink">Competition</th>
              <td className="pr-3">81</td>
              <td className="pr-3">81</td>
              <td className="pr-3">162</td>
              <td className="pr-3">—</td>
            </tr>
            <tr>
              <th className="pr-3 font-medium text-ink">Monopoly</th>
              <td className="pr-3">36</td>
              <td className="pr-3">108</td>
              <td className="pr-3">144</td>
              <td className="pr-3">18</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Fig>
  )
}

/* ───────────────────────── i12-1 ───────────────────────── */

function I121Fig() {
  const D = I121_DEFAULT
  const [s, setS] = useState({ ...D })
  const m = monopoly(s)
  const pd = s.discriminate
  const xMax = s.a / s.b
  const qTicks = niceTicks0(xMax, 6)
  const pMax = niceMax(s.a, 6)
  const pTicks = niceTicks0(pMax, 6)
  const mcEnd = s.m0 + s.m1 * xMax
  const lossy = !m.noTrade && (pd ? m.pd.profit : m.profit) < -1e-9
  const dec = (v: number, d: number) => (m.noTrade ? '—' : fixed(v, d))
  return (
    <Fig
      id="i12-1"
      number="12.4"
      kind="Interactive"
      title="Change demand and costs and watch the monopoly and competitive outcomes, the surplus areas and the inverse-elasticity rule move together."
      note="Demand is P = a − bQ and marginal cost MC = m0 + m1 Q; defaults reproduce the ferry. Blue is consumer surplus, green producer surplus, red the deadweight loss. Toggle perfect price discrimination to see the firm work down the demand curve to the competitive quantity."
    >
      <ControlGrid>
        <StrictSliderField name="Demand intercept a" label="Demand intercept a" value={s.a} min={10} max={60} step={1} unit="$" onChange={(v) => setS({ ...s, a: v })} format={fmtN} />
        <StrictSliderField name="Demand slope b" label="Demand slope b" value={s.b} min={0.5} max={5} step={0.5} unit="$ per unit" onChange={(v) => setS({ ...s, b: v })} format={fmtN} />
        <StrictSliderField name="MC intercept m0" label="MC intercept m0" value={s.m0} min={0} max={30} step={1} unit="$" onChange={(v) => setS({ ...s, m0: v })} format={fmtN} />
        <StrictSliderField name="MC slope m1" label="MC slope m1" value={s.m1} min={0} max={5} step={0.5} unit="$ per unit" onChange={(v) => setS({ ...s, m1: v })} format={fmtN} />
        <StrictSliderField name="Fixed cost F" label="Fixed cost F" value={s.F} min={0} max={200} step={10} unit="$" onChange={(v) => setS({ ...s, F: v })} format={fmtN} />
      </ControlGrid>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <OnOff label="Perfect price discrimination" value={pd} onChange={(v) => setS({ ...s, discriminate: v })} />
        <ResetButton onClick={() => setS({ ...D })} />
      </div>
      <div className="mt-5">
        <ChartPlot
          x={[0, xMax]}
          y={[0, pMax]}
          xTicks={(w) => thin(qTicks, w, 330)}
          yTicks={pTicks}
          xLabel="Quantity Q"
          yLabel="Price / cost ($)"
          height={tall}
          label={
            m.noTrade
              ? 'Demand and marginal cost: marginal cost is at or above every buyer’s willingness to pay, so there is no trade.'
              : `Demand P = ${fmtN(s.a)} − ${fmtN(s.b)}Q, marginal revenue, and marginal cost ${fmtN(s.m0)} + ${fmtN(s.m1)}Q. ${pd ? `Perfect price discrimination: the firm sells ${fixed(m.Qc, 1)} units and captures the whole region between demand and marginal cost.` : `Monopoly point (${fixed(m.Qm, 1)}, ${fixed(m.Pm, 2)}); competitive point (${fixed(m.Qc, 1)}, ${fixed(m.Pc, 2)}); deadweight loss ${fixed(m.DWL, 2)}.`}`
          }
        >
          {(c: ChartCtx) => {
            const short = narrow(c, 460)
            return (
              <g>
                {!m.noTrade && !pd ? (
                  <g>
                    <Area pts={[[0, s.a], [m.Qm, m.Pm], [0, m.Pm]]} c={c} series="lib-c1" opacity={0.3} />
                    <Area pts={[[0, m.Pm], [m.Qm, m.Pm], [m.Qm, m.MCm], [0, s.m0]]} c={c} series="lib-c2" opacity={0.3} />
                    {m.DWL > 1e-9 ? <Area pts={[[m.Qm, m.Pm], [m.Qm, m.MCm], [m.Qc, m.Pc]]} c={c} series="lib-c3" opacity={0.5} /> : null}
                  </g>
                ) : null}
                {!m.noTrade && pd ? <Area pts={[[0, s.a], [m.Qc, m.Pc], [m.Qc, m.pd.MC], [0, s.m0]]} c={c} series="lib-c2" opacity={0.3} /> : null}
                <ClipBox c={c}>
                  <Trace pts={[[0, s.a], [xMax, 0]]} c={c} series="lib-c1" width={2.75} />
                  {!pd ? <Trace pts={[[0, s.a], [s.a / (2 * s.b), 0]]} c={c} series="lib-c3" width={2} /> : null}
                  <Trace pts={[[0, s.m0], [xMax, mcEnd]]} c={c} series="lib-c2" width={2.75} />
                </ClipBox>
                {!m.noTrade && !pd ? (
                  <g>
                    <Seg c={c} a={[m.Qm, 0]} b={[m.Qm, m.Pm]} series="muted" width={1.25} dashed />
                    <ChartMarker c={c} at={[m.Qm, m.Pm]} series="lib-c4" size={6} />
                    <Lbl c={c} at={[m.Qm, m.Pm]} dx={8} dy={-8} series="lib-c4" bold size={11}>
                      e_m
                    </Lbl>
                  </g>
                ) : null}
                {!m.noTrade ? (
                  <g>
                    <ChartMarker c={c} at={[m.Qc, m.Pc]} series="lib-c4" size={6} />
                    <Lbl c={c} at={[m.Qc, m.Pc]} dx={8} dy={-8} series="lib-c4" bold size={11}>
                      e_c
                    </Lbl>
                  </g>
                ) : null}
                {!m.noTrade && pd ? (
                  <Lbl c={c} at={[m.Qc * 0.3, (s.a + s.m0) / 2 * 0.8]} series="lib-c2" bold size={11}>
                    {short ? 'firm gets it' : 'captured by the firm'}
                  </Lbl>
                ) : null}
                <Lbl c={c} at={[xMax, 0]} dx={-4} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                  D
                </Lbl>
                {!pd ? (
                  <Lbl c={c} at={[s.a / (2 * s.b), 0]} dx={5} dy={-8} series="lib-c3" bold size={11}>
                    MR
                  </Lbl>
                ) : null}
                <Lbl c={c} at={[0, s.m0]} dx={6} dy={-8} series="lib-c2" bold size={11}>
                  MC
                </Lbl>
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand; shaded: consumer surplus' },
          { series: 'lib-c3', text: 'Marginal revenue P = a − 2bQ; shaded triangle: deadweight loss' },
          { series: 'lib-c2', text: 'Marginal cost; shaded: producer surplus (everything between demand and MC when discriminating)' },
          { series: 'lib-c4', text: 'e_m monopoly point, e_c competitive point; dashed drop line from MR = MC' },
        ]}
      />
      {m.noTrade ? (
        <p aria-live="polite" className="mt-3 text-sm leading-relaxed text-ink-muted">
          No trade: marginal cost is at or above every buyer's willingness to pay.
        </p>
      ) : pd ? (
        <StatGrid cols={3}>
          <Stat label="Quantity Q (= Q_c)" value={fixed(m.pd.Q, 1)} />
          <Stat label="Consumer surplus" value={fixed(m.pd.CS, 2)} />
          <Stat label="Producer surplus" value={fixed(m.pd.PS, 2)} />
          <Stat label="Profit" value={fixed(m.pd.profit, 2)} emphasis />
          <Stat label="Maximum total surplus W_c" value={fixed(m.Wc, 2)} />
          <Stat label="Deadweight loss" value={fixed(m.pd.DWL, 2)} sub="0.0% of W_c" />
          <Stat label="MC at Q" value={fixed(m.pd.MC, 2)} />
          <Stat label="AC at Q" value={fixed(m.pd.AC, 2)} />
        </StatGrid>
      ) : (
        <StatGrid cols={3}>
          <Stat label="Monopoly quantity Q_m" value={fixed(m.Qm, 1)} />
          <Stat label="Monopoly price P_m" value={fixed(m.Pm, 2)} />
          <Stat label="MC at Q_m" value={fixed(m.MCm, 2)} />
          <Stat label="Competitive quantity Q_c" value={fixed(m.Qc, 1)} />
          <Stat label="Competitive price P_c" value={fixed(m.Pc, 2)} />
          <Stat label="Consumer surplus" value={fixed(m.CS, 2)} />
          <Stat label="Producer surplus" value={fixed(m.PS, 2)} />
          <Stat label="Profit" value={fixed(m.profit, 2)} emphasis />
          <Stat label="Maximum total surplus W_c" value={fixed(m.Wc, 2)} />
          <Stat label="Deadweight loss" value={fixed(m.DWL, 2)} sub={`${fixed(m.dwlPct, 1)}% of W_c`} />
          <Stat label="Elasticity at Q_m" value={fixed(m.eps, 2)} />
          <Stat label="Lerner index L" value={fixed(m.lerner, 3)} />
          <Stat label="−1/ε" value={fixed(m.invEps, 3)} />
          <Stat label="AC at Q_m" value={dec(m.AC, 2)} />
        </StatGrid>
      )}
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {!m.noTrade && m.zeroMC ? <p>Zero marginal cost: the monopolist maximizes revenue, at unit elasticity.</p> : null}
        {!m.noTrade && m.constMC ? <p>Constant MC: Q_m = Q_c / 2 and DWL = 25% of W_c.</p> : null}
        {lossy ? <p>Loss: price covers average variable cost, so the firm operates in the short run but would exit in the long run.</p> : null}
        {pd && !m.noTrade ? <p>Perfect price discrimination: the firm sells the competitive quantity, consumers keep nothing and no surplus is lost.</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f12-4 ───────────────────────── */

type Group = 'business' | 'tourist'

function GroupPanel({ g }: { g: Group }) {
  const d = F124[g]
  const biz = g === 'business'
  return (
    <Panel title={biz ? 'Business: less elastic' : 'Tourists: more elastic'}>
      <ChartPlot
        x={[0, 40]}
        y={[0, 40]}
        xTicks={(w) => thin(ticks(0, 40, 5), w, 360)}
        yTicks={ticks(0, 40, 5)}
        xLabel="Seats per day Q"
        yLabel="Fare P ($)"
        height={half}
        label={
          biz
            ? 'Business travellers: demand P = 40 − Q, marginal revenue 40 − 2Q, marginal cost 4. Marginal revenue meets marginal cost at Q = 18; the fare is 22 on demand, elasticity −1.22. Profit rectangle 18 × 18 = 324. A dashed line marks the single price 15.33, which would sell 24.67 seats.'
            : 'Tourists: demand P = 20 − Q/2, marginal revenue 20 − Q, marginal cost 4. Marginal revenue meets marginal cost at Q = 16; the fare is 12 on demand, elasticity −1.5. Profit rectangle 8 × 16 = 128. A dashed line marks the single price 15.33, which would sell 9.33 seats.'
        }
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 400)
          return (
            <g>
              <Area pts={[[0, 4], [d.q, 4], [d.q, d.p], [0, d.p]]} c={c} series="lib-c4" opacity={0.3} />
              <ClipBox c={c}>
                <Trace pts={[[0, biz ? 40 : 20], [40, 0]]} c={c} series="lib-c1" width={2.75} />
                <Trace pts={[[0, biz ? 40 : 20], [20, 0]]} c={c} series="lib-c3" width={2.5} />
                <HRule c={c} y={4} series="lib-c2" dashed={false} width={2.5} />
              </ClipBox>
              <Seg c={c} a={[d.q, 0]} b={[d.q, d.p]} series="muted" width={1.25} dashed />
              <HRule c={c} y={F124.singlePrice} series="lib-c3" width={1.5} />
              <ChartMarker c={c} at={[d.q, d.p]} series="lib-c4" size={6} />
              <Lbl c={c} at={[d.q, d.p]} dx={9} dy={-8} series="lib-c4" bold size={11}>
                {short ? `$${d.p}` : biz ? 'business fare $22' : 'tourist fare $12'}
              </Lbl>
              <Lbl c={c} at={[d.q / 2, 4]} dy={-26} anchor="middle" series="lib-c4" bold size={11}>
                {`${d.p - 4} × ${d.q} = ${d.profit}`}
              </Lbl>
              <Lbl c={c} at={[40, F124.singlePrice]} dx={-4} dy={-6} anchor="end" series="lib-c3" bold size={11}>
                {short ? '$15.33' : 'single price $15.33'}
              </Lbl>
              <Lbl c={c} at={[40, 4]} dx={-4} dy={14} anchor="end" series="lib-c2" bold size={11}>
                MC = 4
              </Lbl>
              <Lbl c={c} at={[20, 0]} dx={-4} dy={-8} anchor="end" series="lib-c3" bold size={11}>
                MR
              </Lbl>
              <Lbl c={c} at={[biz ? 32 : 34, biz ? 8 : 3]} dx={4} dy={-8} series="lib-c1" bold size={11}>
                D
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
    </Panel>
  )
}

function F124Fig() {
  return (
    <Fig
      id="f12-4"
      number="12.5"
      title="With separate markets, the airline sets marginal revenue equal to the same marginal cost in each, which gives business travellers a $22 fare and tourists a $12 fare."
      note="Each panel is one group of travellers; marginal cost is $4 per passenger in both. The firm sells in each market until marginal revenue falls to $4, then reads that market's fare off its own demand curve. The dashed line shows the single fare the airline would charge if it could not separate the groups."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <PanelGrid>
        <GroupPanel g="business" />
        <GroupPanel g="tourist" />
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand: business P = 40 − Q; tourists P = 20 − Q/2' },
          { series: 'lib-c3', text: 'Marginal revenue: business 40 − 2Q; tourists 20 − Q; dashed horizontal: the single price 46/3 = $15.33' },
          { series: 'lib-c2', text: 'Marginal cost $4 in both markets: MR_B = MR_T = MC = 4' },
          { series: 'lib-c4', text: 'Fare points (18, 22) and (16, 12); shaded profit rectangles 18 × 18 = 324 and 8 × 16 = 128' },
        ]}
      />
      <Reading
        items={[
          'Elasticity at the fares: business −11/9 = −1.22, tourists −1.5. The less elastic group pays more.',
          `Single price 15.33 sells 74/3 = 24.67 seats to business and 28/3 = 9.33 to tourists. Profit: 324 + 128 = 452 with discrimination, ${fixed(singlePriceProfit(46 / 3), 2)} (1156/3) at the single price.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f12-5 ───────────────────────── */

function F125Fig() {
  return (
    <Fig
      id="f12-5"
      number="12.6"
      title="Every gigabyte in the light user's package is worth $4 more to the heavy user, so shrinking the light package from 8 GB to 4 GB cuts the heavy user's information rent from 32 to 16."
      note="The two lines are the heavy and light users' demand for data; marginal cost is zero. The band between them over the light package is what the heavy user would gain by pretending to be light, so the firm must leave it to him. Cutting the light package to 4 GB trades $8 of the light user's surplus (which the firm could have charged for) against $16 less rent."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <ChartPlot
        x={[0, 12]}
        y={[0, 12]}
        xTicks={(w) => thin(ticks(0, 12, 1), w, 330)}
        yTicks={ticks(0, 12, 2)}
        xLabel="Data x (GB per month)"
        yLabel="Value per GB ($)"
        height={tall}
        label="Heavy user's demand P = 12 − x and light user's demand P = 8 − x, marginal cost zero. Light package 4 GB: the light fee is the area under the light demand from 0 to 4, 24. The parallelogram between the two demand curves from 0 to 4, area 16, is the heavy user's information rent. The triangle (4, 0), (8, 0), (4, 4) of area 8 is the light user's surplus given up by shrinking the package from 8 to 4. Heavy package 12 GB with fee 72 − 16 = 56; profit 24 + 56 = 80."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <Area pts={[[0, 0], [0, 8], [4, 4], [4, 0]]} c={c} series="lib-c2" opacity={0.35} />
              <Area pts={[[0, 8], [4, 4], [4, 8], [0, 12]]} c={c} series="lib-c3" opacity={0.4} />
              <HatchArea c={c} series="lib-c3" pts={[[4, 0], [8, 0], [4, 4]]} />
              <ClipBox c={c}>
                <Trace pts={[[0, 12], [12, 0]]} c={c} series="lib-c1" width={2.75} />
                <Trace pts={[[0, 8], [8, 0]]} c={c} series="lib-c1" width={2.5} dashed />
              </ClipBox>
              <Seg c={c} a={[4, 0]} b={[4, 12]} series="lib-c4" width={2} />
              <Seg c={c} a={[12, 0]} b={[12, 12]} series="lib-c4" width={1.5} dashed />
              <Lbl c={c} at={[1.2, 3]} series="lib-c2" bold size={11}>
                {short ? '24' : 'light fee 24'}
              </Lbl>
              <Lbl c={c} at={[0.4, 9.8]} dy={4} series="lib-c3" bold size={11}>
                {short ? '16' : 'rent 16'}
              </Lbl>
              <Lbl c={c} at={[4.6, 1.3]} series="lib-c3" bold size={11}>
                8
              </Lbl>
              <Lbl c={c} at={[4, 12]} dx={6} dy={14} series="lib-c4" bold size={11}>
                {short ? '4 GB' : 'light package 4 GB'}
              </Lbl>
              <Lbl c={c} at={[12, 12]} dx={-6} dy={28} anchor="end" series="lib-c4" bold size={11}>
                {short ? '12 GB' : 'heavy package 12 GB'}
              </Lbl>
              <Lbl c={c} at={[8, 4]} dx={4} dy={-8} series="lib-c1" bold size={11}>
                heavy
              </Lbl>
              <Lbl c={c} at={[7, 1]} dx={6} dy={-8} series="lib-c1" bold size={11}>
                light
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Heavy demand P = 12 − x (solid); light demand P = 8 − x (dashed)' },
          { series: 'lib-c2', text: 'Light fee 24: area under light demand from 0 to 4' },
          { series: 'lib-c3', text: "Band: the heavy user's information rent 16. Hatched triangle: the light user's surplus given up by shrinking the package, 8" },
          { series: 'lib-c4', text: 'Vertical lines: the light package (4 GB) and the heavy package (12 GB)' },
        ]}
      />
      <NoteBox>
        Heavy fee = 72 − 16 = 56; profit 24 + 56 = {F125.profit}. At x_L = 8 the rent is 32, the heavy fee 40 and profit 72. At x_L = 4 the light demand height 8 − 4 = 4 equals the rent per GB, 4.
      </NoteBox>
    </Fig>
  )
}

/* ───────────────────────── i12-2 ───────────────────────── */

function statusText(status: CapStatus, Qd: number, Q: number): string {
  switch (status) {
    case 'no-bind':
      return 'Cap does not bind: the ferry charges its monopoly fare of $24'
    case 'competitive':
      return 'Cap at the competitive price: no deadweight loss.'
    case 'binds':
      return 'Cap binds; no shortage.'
    case 'shortage':
      return `Shortage: buyers want ${fixed(Qd, 2)} but the ferry carries only ${fixed(Q, 2)} (surplus figures assume the tickets go to those who value them most).`
    case 'none':
      return 'No service: the cap is at marginal cost of the first ticket.'
  }
}

function I122Fig() {
  const [cap, setCap] = useState<number>(I122_DEFAULT.cap)
  const r = capOutcome(cap)
  const qdCap = Math.max((36 - cap) / 2, 0)
  return (
    <Fig
      id="i12-2"
      number="12.7"
      kind="Interactive"
      title="Set a price cap on the ferry and see how output, the shortage, profit and the deadweight loss respond."
      note="The cap turns the ferry's demand into a flat line at the capped price, removing the poisoning effect over that range. Total surplus is largest when the cap equals the competitive fare of $18; below it, the ferry carries fewer passengers and a shortage appears."
    >
      <ControlGrid max={1}>
        <StrictSliderField name="Price cap p" label="Price cap p" value={cap} min={0} max={36} step={0.5} unit="$ per ticket" onChange={setCap} format={fmtN} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={() => setCap(I122_DEFAULT.cap)} />
      </div>
      <div className="mt-5">
        <ChartPlot
          x={[0, 18]}
          y={[0, 36]}
          xTicks={(w) => thin(q18, w, 330)}
          yTicks={p36}
          xLabel="Tickets Q (hundreds per day)"
          yLabel="Fare / cost ($)"
          height={tall}
          label={`Ferry demand P = 36 − 2Q, marginal cost 2Q and marginal revenue, with a price cap at ${fmtN(cap)}. The effective demand is flat at the cap up to ${fixed(qdCap, 2)} and then follows demand. The ferry charges ${fixed(r.P, 2)} and sells ${fixed(r.Q, 2)}; consumer surplus ${fixed(r.CS, 2)}, producer surplus ${fixed(r.PS, 2)}, deadweight loss ${fixed(r.DWL, 2)}. Shortage ${fixed(r.shortage, 2)}.`}
        >
          {(c: ChartCtx) => {
            const short = narrow(c, 460)
            const Q = r.Q
            return (
              <g>
                {Q > 0 ? (
                  <g>
                    <Area pts={[[0, 36], [Q, demandF(Q)], [Q, r.P], [0, r.P]]} c={c} series="lib-c1" opacity={0.3} />
                    <Area pts={[[0, r.P], [Q, r.P], [Q, mcF(Q)], [0, 0]]} c={c} series="lib-c2" opacity={0.3} />
                  </g>
                ) : null}
                {Q < 9 ? <Area pts={[[Q, demandF(Q)], [Q, mcF(Q)], [9, 18]]} c={c} series="lib-c3" opacity={0.5} /> : null}
                <ClipBox c={c}>
                  <Trace pts={[[0, 36], [18, 0]]} c={c} series="lib-c1" width={2} opacity={0.8} />
                  <Trace pts={[[0, 36], [9, 0]]} c={c} series="lib-c3" width={1.5} />
                  <Trace pts={[[0, 0], [18, 36]]} c={c} series="lib-c2" width={2.75} />
                  {cap < 36 ? <Trace pts={[[0, cap], [qdCap, cap], [18, 0]]} c={c} series="lib-c1" width={4} /> : null}
                  {cap < 36 ? <HRule c={c} y={cap} x0={0} x1={qdCap} series="lib-c4" dashed={false} width={1.5} /> : null}
                </ClipBox>
                <ChartMarker c={c} at={[6, 24]} shape="ring" series="lib-ink" size={5} />
                <ChartMarker c={c} at={[9, 18]} shape="ring" series="lib-ink" size={5} />
                <ChartMarker c={c} at={[r.Q, r.P]} series="lib-c4" size={6.5} />
                {r.shortage > 1e-9 ? <DArr c={c} a={[r.Q, cap]} b={[qdCap, cap]} series="lib-c3" width={2} /> : null}
                {r.shortage > 1e-9 ? (
                  <Lbl c={c} at={[(r.Q + qdCap) / 2, cap]} dy={-8} anchor="middle" series="lib-c3" bold size={11}>
                    {short ? 'short' : 'shortage'}
                  </Lbl>
                ) : null}
                <Lbl c={c} at={[6, 24]} dx={8} dy={-8} series="lib-ink" bold size={11}>
                  {short ? '24' : 'monopoly'}
                </Lbl>
                <Lbl c={c} at={[9, 18]} dx={9} dy={-8} series="lib-ink" bold size={11}>
                  {short ? '18' : 'competitive'}
                </Lbl>
                <Lbl c={c} at={[16, 32]} dx={-6} dy={4} anchor="end" series="lib-c2" bold size={11}>
                  MC
                </Lbl>
                <Lbl c={c} at={[18, 0]} dx={-4} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                  D
                </Lbl>
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand (thin) and the ferry’s effective demand (bold): flat at the cap, then demand' },
          { series: 'lib-c2', text: 'Marginal cost; shaded: producer surplus' },
          { series: 'lib-c3', text: 'Marginal revenue (thin); shaded triangle: deadweight loss; double arrow: shortage' },
          { series: 'lib-c4', text: 'The ferry’s chosen point and the cap line. Hollow dots: monopoly (6, 24) and competitive (9, 18) points' },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Price charged" value={fixed(r.P, 2)} />
        <Stat label="Q sold" value={fixed(r.Q, 2)} />
        <Stat label="Q demanded at the price" value={fixed(r.Qd, 2)} />
        <Stat label="Shortage" value={fixed(r.shortage, 2)} />
        <Stat label="Consumer surplus" value={fixed(r.CS, 2)} />
        <Stat label="Producer surplus" value={fixed(r.PS, 2)} />
        <Stat label="Profit" value={fixed(r.profit, 2)} emphasis />
        <Stat label="Total surplus W" value={fixed(r.W, 2)} />
        <Stat label="Deadweight loss" value={fixed(r.DWL, 2)} emphasis />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        <p>{statusText(r.status, r.Qd, r.Q)}</p>
        {r.status === 'shortage' && cap < VIABLE_CAP ? <p>Profit is negative: the ferry covers variable cost in the short run but would leave the route in the long run.</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f12-6 ───────────────────────── */

function F126Fig() {
  const [M, A, E, O] = [F126.M, F126.A, F126.E, F126.other]
  return (
    <Fig
      id="f12-6"
      number="12.8"
      title="For a water utility with falling average cost, the monopoly price is $60, average-cost pricing gives $40 with zero profit, and marginal-cost pricing gives $20 with a loss of the whole fixed cost."
      note="Average cost (fixed cost 1200 spread over output, plus marginal cost 20) falls throughout and stays above marginal cost, the mark of a natural monopoly. Of the three regulated or unregulated prices, only marginal-cost pricing is efficient, and only average-cost pricing lets the firm break even without a subsidy."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
    >
      <ChartPlot
        x={[0, 100]}
        y={[0, 110]}
        xTicks={(w) => thin(ticks(0, 100, 10), w, 380)}
        yTicks={ticks(0, 110, 10)}
        xLabel="Water Q (thousand cubic metres per month)"
        yLabel="Price ($)"
        height={(w) => Math.round(Math.min(470, Math.max(300, w * 0.85)))}
        label="Water utility: demand P = 100 − Q, marginal revenue 100 − 2Q, marginal cost 20 and average cost 1200/Q + 20, falling from 110 at Q = 13.3 to 32 at Q = 100. Monopoly M = (40, 60) with profit rectangle 400. Average-cost pricing A = (60, 40), profit zero; the other root (20, 80) is a hollow dot. Marginal-cost pricing E = (80, 20), where the loss rectangle (0, 20) to (80, 35) of area 1200 equals the fixed cost. Deadweight loss triangles relative to E: 800 from M (outline) and 200 from A (filled)."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <Area pts={[[0, 50], [40, 50], [40, 60], [0, 60]]} c={c} series="lib-c4" opacity={0.3} />
              <HatchArea c={c} series="lib-c3" pts={[[0, 20], [80, 20], [80, 35], [0, 35]]} />
              <Area pts={[[60, 40], [60, 20], [80, 20]]} c={c} series="lib-c3" opacity={0.5} />
              <Trace pts={[[40, 60], [40, 20], [80, 20], [40, 60]]} c={c} series="lib-c3" width={1.5} />
              <ClipBox c={c}>
                <Trace pts={[[0, 100], [100, 0]]} c={c} series="lib-c1" width={2.75} />
                <Trace pts={[[0, 100], [50, 0]]} c={c} series="lib-c3" width={2.25} />
                <Trace pts={[[0, 20], [100, 20]]} c={c} series="lib-c2" width={2.75} />
                <Trace pts={sampleFn(acW, F126.acStart, 100, 120)} c={c} series="lib-c4" width={2.75} />
              </ClipBox>
              <ChartMarker c={c} at={M} series="lib-c4" size={6} />
              <ChartMarker c={c} at={A} series="lib-c4" size={6} />
              <ChartMarker c={c} at={E} series="lib-c4" size={6} />
              <ChartMarker c={c} at={O} shape="ring" series="lib-ink" size={5} />
              <Lbl c={c} at={M} dx={9} dy={-8} series="lib-c4" bold size={11}>
                M
              </Lbl>
              <Lbl c={c} at={A} dx={9} dy={-8} series="lib-c4" bold size={11}>
                A
              </Lbl>
              <Lbl c={c} at={E} dx={9} dy={-9} series="lib-c4" bold size={11}>
                E
              </Lbl>
              <Lbl c={c} at={O} dx={-8} dy={-8} anchor="end" series="lib-ink" bold size={11}>
                {short ? '' : 'other root'}
              </Lbl>
              <Lbl c={c} at={[20, 27]} dy={4} series="lib-c3" bold size={11}>
                {short ? 'loss 1200' : 'loss = fixed cost = 1200'}
              </Lbl>
              <Lbl c={c} at={[62, 25]} dx={-2} dy={4} series="lib-c3" bold size={11}>
                200
              </Lbl>
              <Lbl c={c} at={[40, 30]} dx={4} series="lib-c3" bold size={11}>
                800
              </Lbl>
              <Lbl c={c} at={[0, 55]} dx={4} dy={4} series="lib-c4" bold size={11}>
                400
              </Lbl>
              <Lbl c={c} at={[100, 0]} dx={-4} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                D
              </Lbl>
              <Lbl c={c} at={[50, 0]} dx={5} dy={-8} series="lib-c3" bold size={11}>
                MR
              </Lbl>
              <Lbl c={c} at={[100, 20]} dx={-4} dy={14} anchor="end" series="lib-c2" bold size={11}>
                MC = 20
              </Lbl>
              <Lbl c={c} at={[100, acW(100)]} dx={-4} dy={-8} anchor="end" series="lib-c4" bold size={11}>
                AC
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Demand P = 100 − Q' },
          { series: 'lib-c3', text: 'MR = 100 − 2Q; hatched: loss at E = fixed cost 1200; filled triangle: DWL 200 at A; outlined triangle: DWL 800 at M' },
          { series: 'lib-c2', text: 'Marginal cost 20' },
          { series: 'lib-c4', text: 'AC = 1200/Q + 20; shaded rectangle: monopoly profit 400. M, A, E: the three prices' },
        ]}
      />
      <Reading
        items={[
          'M, monopoly: Q 40, P 60, profit 400 (AC at 40 is 50).',
          'A, average-cost pricing: Q 60, P 40, profit 0. The hollow dot (20, 80) is the other root of demand = AC.',
          'E, marginal-cost pricing: Q 80, P 20, loss 1200 (AC at 80 is 35).',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch12Visual({ id }: { id: string }) {
  switch (id) {
    case 'f12-1':
      return <F121Fig />
    case 'f12-2':
      return <F122Fig />
    case 'f12-3':
      return <F123Fig />
    case 'i12-1':
      return <I121Fig />
    case 'f12-4':
      return <F124Fig />
    case 'f12-5':
      return <F125Fig />
    case 'i12-2':
      return <I122Fig />
    case 'f12-6':
      return <F126Fig />
    default:
      return null
  }
}
