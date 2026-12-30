import { useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid } from '@/components/long-form/chart-kit'
import { ChartPlot, type ChartCtx } from '@/components/library/prob-kit'
import { StrictSliderField } from '@/components/library/viz-kit'
import { Area, ChartMarker, ClipBox, Fig, HRule, HatchArea, Key, Lbl, Panel, PanelGrid, Reading, SBar, Seg, Trace, VRule, YBracket, narrow, thin, ticks } from './shared'
import { fixed } from './math-ch02'
import { sampleFn } from './math-ch04'
import {
  BREAK_EVEN_SLACK,
  F101,
  F103,
  I101_DEFAULT,
  I102_DEFAULT,
  STRIKE,
  growthRate,
  i101Range,
  i102Range,
  loss101,
  longRunProfit,
  managerU,
  optionExpected,
  optionPayoff,
  optionVerdict,
  perkResult,
  shortRunProfit,
  stockExpected,
  stockGain,
  stockVerdict,
  threshold,
  welfare,
} from './math-ch10'

const fmtN = (v: number) => String(Number(v.toFixed(4)))
const sg = (v: number, d: number) => fixed(v, d, true)
const half = (w: number) => Math.round(Math.min(330, Math.max(250, w * 0.85)))
const tall = (w: number) => Math.round(Math.min(420, Math.max(270, w * 0.7)))

/* ───────────────────────── f10-1 ───────────────────────── */

function F101Fig() {
  const s10 = ticks(0, 1, 0.1)
  return (
    <Fig
      id="f10-1"
      number="10.1"
      title="The smaller the manager's stake, the more of the firm's money he spends on perks, and the agency loss falls with the square of the remaining gap."
      note="Left: perk spending chosen by a manager who owns a fraction s of the firm, compared with the level 2 that a full owner would choose. Right: the efficiency loss from the gap, half the square of 1 − s. The numbers a = 3 and π0 = 20 are author-chosen."
    >
      <PanelGrid>
        <Panel title="Perk spending x*(s)">
          <ChartPlot
            x={[0, 1]}
            y={[0, 3.5]}
            xTicks={(w) => thin(s10, w, 330)}
            yTicks={ticks(0, 3.5, 0.5)}
            xFormat={(v) => fixed(v, 1)}
            yFormat={(v) => fixed(v, 1)}
            xLabel="Manager's stake s"
            yLabel="Perk spending x"
            height={half}
            label="Perk spending x*(s) = 3 − s from (0, 3) to (1, 2), above a dashed horizontal line at the efficient level 2. The region between them, of height 1 − s, is shaded. Points: s = 0 gives 3, s = 0.01 gives 2.99, s = 0.5 gives 2.5, s = 1 gives 2."
          >
            {(c: ChartCtx) => (
              <g>
                <Area pts={[[0, 3], [1, 2], [0, 2]]} c={c} series="lib-c4" opacity={0.25} />
                <HRule c={c} y={F101.xe} series="lib-c2" width={1.75} />
                <Trace pts={[[0, 3], [1, 2]]} c={c} series="lib-c1" width={2.75} />
                {F101.stakes.map((s) => (
                  <ChartMarker key={s} c={c} at={[s, 3 - s]} series="lib-c4" size={4.5} />
                ))}
                <Lbl c={c} at={[0, 3]} dx={8} dy={-9} series="lib-c4" bold size={11}>
                  3.00
                </Lbl>
                <Lbl c={c} at={[0.5, 2.5]} dx={8} dy={-8} series="lib-c4" bold size={11}>
                  2.50
                </Lbl>
                <Lbl c={c} at={[1, 2]} dx={-6} dy={-9} anchor="end" series="lib-c4" bold size={11}>
                  2.00
                </Lbl>
                <Lbl c={c} at={[0, 2]} dx={6} dy={18} series="lib-c2" bold size={11}>
                  efficient
                </Lbl>
                <Lbl c={c} at={[0.2, 2.8]} dx={0} dy={-20} series="lib-c1" bold size={11}>
                  chosen
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="Agency loss L(s)">
          <ChartPlot
            x={[0, 1]}
            y={[0, 0.5]}
            xTicks={(w) => thin(s10, w, 330)}
            yTicks={ticks(0, 0.5, 0.1)}
            xFormat={(v) => fixed(v, 1)}
            yFormat={(v) => fixed(v, 1)}
            xLabel="Manager's stake s"
            yLabel="Agency loss L"
            height={half}
            label="Agency loss L(s) = (1 − s)²/2 from (0, 0.5) to (1, 0). Marked points: (0.01, 0.490), (0.293, 0.25) where the loss is half of its starting value, and (0.5, 0.125). At s = 1 there is no agency loss."
          >
            {(c: ChartCtx) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={sampleFn(loss101, 0, 1, 80)} c={c} series="lib-c1" width={2.75} />
                </ClipBox>
                {F101.lossPoints.map((s) => (
                  <ChartMarker key={s} c={c} at={[s, loss101(s)]} series="lib-c4" size={5} />
                ))}
                <Lbl c={c} at={[0.01, loss101(0.01)]} dx={8} dy={-8} series="lib-c4" bold size={11}>
                  1%: 0.490
                </Lbl>
                <Lbl c={c} at={[F101.lossPoints[1], 0.25]} dx={10} dy={-6} series="lib-c4" bold size={11}>
                  29%: half
                </Lbl>
                <Lbl c={c} at={[0.5, 0.125]} dx={10} dy={-8} series="lib-c4" bold size={11}>
                  50%: 0.125
                </Lbl>
                <ChartMarker c={c} at={[1, 0]} shape="ring" series="lib-ink" size={5} />
                <Lbl c={c} at={[1, 0]} dx={-8} dy={-10} anchor="end" bold size={11}>
                  none
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-c1', text: "Manager's choice x*(s) = 3 − s (left); agency loss (1 − s)²/2 (right)" },
          { series: 'lib-c2', text: 'Efficient level (full owner): x = 2' },
          { series: 'lib-c4', text: 'Shaded gap (height 1 − s) and marked points' },
        ]}
      />
      <Reading
        items={[
          'Left: s = 0 gives 3, a 1% stake gives 2.99, a 50% stake gives 2.5, and a 100% stake gives the efficient 2.',
          'Right: a 1% stake still loses 0.490; a 29% stake halves the loss to 0.25; a 50% stake leaves 0.125; at s = 1 there is no agency loss.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i10-1 ───────────────────────── */

function I101Fig() {
  const D = I101_DEFAULT
  const [st, setSt] = useState<{ a: number; s: number }>({ ...D })
  const r = perkResult(st.a, st.s)
  const rg = i101Range(st.a, st.s)
  return (
    <Fig
      id="i10-1"
      number="10.2"
      kind="Interactive"
      title="Change the manager's taste for perks and his ownership stake and watch profit and the agency loss respond."
      note="The horizontal axis is perk spending x in millions of dollars. The first curve is the manager's own utility, the second is the combined benefit of manager and firm. Moving s shifts the manager's peak towards the efficient level; the taste a moves both peaks."
    >
      <ControlGrid max={2}>
        <StrictSliderField name="Taste a" label="Taste for perks a ($ million per unit of perk)" value={st.a} min={0.5} max={5} step={0.1} unit="$M" onChange={(v) => setSt({ ...st, a: v })} format={fmtN} />
        <StrictSliderField name="Stake s" label="Ownership stake s (fraction of equity)" value={st.s} min={0} max={1} step={0.01} unit="" onChange={(v) => setSt({ ...st, s: v })} format={(v) => fixed(v, 2)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={() => setSt({ ...D })} />
      </div>
      <div className="mt-5">
        <ChartPlot
          x={[0, 6]}
          y={[rg.lo, rg.hi]}
          xTicks={(w) => thin(ticks(0, 6, 0.5), w, 380)}
          yTicks={ticks(rg.lo, rg.hi, rg.step)}
          xLabel="Perk spending x ($ million)"
          yLabel="Utility / welfare"
          height={tall}
          label={`Manager's utility U(x) and combined welfare W(x) against perk spending x. The manager's optimum is x* = ${fixed(r.x, 2)} and the efficient level is x_e = ${fixed(r.xe, 2)}. Agency loss ${fixed(r.loss, 3)}.`}
        >
          {(c: ChartCtx) => {
            const short = narrow(c, 440)
            const top = rg.hi
            const optRight = r.x < 4.2
            return (
              <g>
                {r.x > r.xe ? <Area pts={[[r.xe, rg.lo], [r.x, rg.lo], [r.x, top], [r.xe, top]]} c={c} series="lib-c4" opacity={0.15} /> : null}
                {rg.lo < 0 ? <Seg c={c} a={[0, 0]} b={[6, 0]} series="muted" width={1} /> : null}
                <ClipBox c={c}>
                  <Trace pts={sampleFn((x) => managerU(st.a, st.s, x), 0, 6, 120)} c={c} series="lib-c1" width={2.75} />
                  <Trace pts={sampleFn((x) => welfare(st.a, x), 0, 6, 120)} c={c} series="lib-c2" width={2.75} />
                </ClipBox>
                <VRule c={c} x={r.x} series="lib-c3" width={1.5} />
                <VRule c={c} x={r.xe} series="lib-c3" width={1.5} />
                <ChartMarker c={c} at={[r.x, managerU(st.a, st.s, r.x)]} series="lib-c1" size={6} />
                <ChartMarker c={c} at={[r.xe, welfare(st.a, r.xe)]} series="lib-c2" size={6} />
                <Lbl c={c} at={[r.x, top]} dx={optRight ? 5 : -5} dy={14} anchor={optRight ? 'start' : 'end'} series="lib-c1" bold size={11}>
                  {short ? 'optimum' : "manager's optimum"}
                </Lbl>
                <Lbl c={c} at={[r.xe, top]} dx={r.xe > 0.3 ? -5 : 5} dy={32} anchor={r.xe > 0.3 ? 'end' : 'start'} series="lib-c2" bold size={11}>
                  {short ? 'efficient' : 'efficient level'}
                </Lbl>
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c1', text: "Manager's utility U(x) = s(20 − x) + a x − x²/2" },
          { series: 'lib-c2', text: 'Combined benefit W(x) = (a − 1)x − x²/2' },
          { series: 'lib-c3', text: "Dashed lines: the manager's optimum x* and the efficient level x_e; the shaded band is the gap" },
        ]}
      />
      <div className="mt-4" aria-hidden="false">
        <p className="label-mono mb-1 text-ink-muted">Firm's 20: profit and perk spending</p>
        <div className="flex h-6 w-full overflow-hidden rounded-sm border border-line" role="img" aria-label={`Of the firm's 20 million, ${fixed(r.profit, 2)} is profit and ${fixed(r.x, 2)} is perk spending.`}>
          <div style={{ width: `${(r.profit / 20) * 100}%`, background: 'var(--lib-c2)', opacity: 0.8 }} />
          <div style={{ width: `${(r.x / 20) * 100}%`, background: 'var(--lib-c4)', opacity: 0.85 }} />
        </div>
        <p className="mt-1 text-sm text-ink-muted">
          Profit {fixed(r.profit, 2)} (green) + perk spending {fixed(r.x, 2)} (amber) = 20.
        </p>
      </div>
      <StatGrid cols={3}>
        <Stat label="Perk spending x*" value={fixed(r.x, 2)} />
        <Stat label="Firm profit 20 − x*" value={fixed(r.profit, 2)} />
        <Stat label="Efficient perk level x_e" value={fixed(r.xe, 2)} />
        <Stat label="Agency loss L" value={fixed(r.loss, 3)} emphasis />
        <Stat label="Manager's utility U(x*)" value={fixed(r.utility, 3)} />
        <Stat label="Profit to other shareholders (1 − s) × profit" value={fixed(r.others, 2)} />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        {r.tooWeak ? <p>Taste too weak: no perk spending.</p> : null}
        {r.weakEfficient ? <p>Perks not worth their cost to the firm: efficient level is zero.</p> : null}
        {r.fullOwner ? <p>Full owner: agency loss 0 when a is at least 1.</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f10-2 ───────────────────────── */

function F102Fig() {
  return (
    <Fig
      id="f10-2"
      number="10.3"
      title="A share loses value when the price falls, an option does not: its payoff is the share's payoff with the losses cut off."
      note="Horizontal: the share price at the end of the year. Vertical: what a holder gains. The stock holder bears every fall; the option holder bears none, which is the source of the extra appetite for risk."
    >
      <ChartPlot
        x={[0, 200]}
        y={[-100, 100]}
        xTicks={(w) => thin(ticks(0, 200, 20), w, 420)}
        yTicks={ticks(-100, 100, 20)}
        xLabel="End-of-year share price S ($)"
        yLabel="Payoff per share ($)"
        height={tall}
        label="Stock gain S − 100 from (0, −100) to (200, 100) and option payoff max(S − 100, 0), flat at 0 up to the strike S = 100 and then rising to (200, 100). The triangle between them below S = 100 is shaded: losses the option holder never bears. Gamble outcomes: S = 80 gives stock −20 and option 0; S = 200 gives +100 for both."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 440)
          return (
            <g>
              <Area pts={[[0, -100], [STRIKE, 0], [0, 0]]} c={c} series="lib-c4" opacity={0.15} />
              <Seg c={c} a={[0, 0]} b={[200, 0]} series="muted" width={1} />
              <Trace pts={[[0, stockGain(0)], [200, stockGain(200)]]} c={c} series="lib-c2" width={2.75} />
              <Trace pts={[[0, 0], [STRIKE, 0], [200, optionPayoff(200)]]} c={c} series="lib-c1" width={2.75} />
              <ChartMarker c={c} at={[STRIKE, 0]} shape="diamond" series="lib-c4" size={6} />
              <ChartMarker c={c} at={[80, stockGain(80)]} series="lib-c4" size={5} />
              <ChartMarker c={c} at={[80, optionPayoff(80)]} series="lib-c4" size={5} />
              <ChartMarker c={c} at={[200, 100]} series="lib-c4" size={6} />
              <Lbl c={c} at={[STRIKE, 0]} dx={8} dy={20} series="lib-c4" bold size={11}>
                {short ? 'K = 100' : 'strike = 100'}
              </Lbl>
              <Lbl c={c} at={[80, -20]} dx={-8} dy={18} anchor="end" series="lib-c4" bold size={11}>
                {short ? '−20' : 'stock −20'}
              </Lbl>
              <Lbl c={c} at={[80, 0]} dx={-8} dy={-8} anchor="end" series="lib-c4" bold size={11}>
                {short ? '0' : 'option 0'}
              </Lbl>
              <Lbl c={c} at={[200, 100]} dx={-10} dy={4} anchor="end" series="lib-c4" bold size={11}>
                {short ? '+100' : 'both +100'}
              </Lbl>
              <Lbl c={c} at={[150, 50]} dx={-6} dy={14} anchor="end" series="lib-c2" bold size={11}>
                stock
              </Lbl>
              <Lbl c={c} at={[150, 50]} dx={6} dy={-8} series="lib-c1" bold size={11}>
                option
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c2', text: 'Stock gain S − 100' },
          { series: 'lib-c1', text: 'Option payoff max(S − 100, 0), strike 100' },
          { series: 'lib-c4', text: 'Strike point (100, 0); shaded triangle: the losses the option holder never bears' },
        ]}
      />
      <Reading
        items={[
          'Gamble bad outcome (S = 80): the stock loses 20, the option pays 0.',
          'Gamble good outcome (S = 200): stock and option both gain 100.',
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── f10-3 ───────────────────────── */

function F103Fig() {
  const [b84, b92, b02] = F103.bars
  const ratioAll = b02.value / b84.value
  const ratioLate = b02.value / b92.value
  const rateAll = growthRate(ratioAll, 18)
  const rateLate = growthRate(ratioLate, 10)
  const W = 0.6
  return (
    <Fig
      id="f10-3"
      number="10.4"
      title="Typical CEO pay rose from about 0.5 million to about 3.5 million dollars between 1984 and 2002, and by 2002 most of it was options."
      note="Values are those the lecturer read from the course's Figure 12-1; the chapter does not read intermediate values from the printed figure. The lecture called these “mean” pay in one place and the figure label says “median”, so the figure uses the word typical."
      evidence="SYNTHESIS"
    >
      <ChartPlot
        x={[0.4, 4.1]}
        y={[0, 4]}
        xTicks={[1, 2, 3]}
        yTicks={ticks(0, 4, 0.5)}
        xFormat={(v) => String(F103.bars[Math.round(v) - 1]?.year ?? '')}
        yFormat={(v) => fixed(v, 1)}
        xLabel="Year"
        yLabel="Typical CEO pay ($ million)"
        height={tall}
        label="Three bars of typical CEO pay in millions of dollars: 1984 is 0.5, all salary and bonus; 1992 is 1.0, drawn hatched because the split is not given; 2002 is 3.5 with the options part at least half, above 1.75. Thin lines connect the tops: 7 times in 18 years, 11.4% a year, and 3.5 times in 10 years, 13.3% a year."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 460)
          return (
            <g>
              <SBar c={c} x={1} w={W} to={b84.value} series="lib-c1" />
              <HatchArea c={c} series="muted" pts={[[2 - W / 2, 0], [2 + W / 2, 0], [2 + W / 2, b92.value], [2 - W / 2, b92.value]]} />
              <SBar c={c} x={3} w={W} to={F103.split2002} series="lib-c1" opacity={0.55} />
              <SBar c={c} x={3} w={W} from={F103.split2002} to={b02.value} series="lib-c4" />
              <Seg c={c} a={[3 - W / 2, F103.split2002]} b={[3 + W / 2, F103.split2002]} series="lib-ink" width={1.25} dashed />
              <Trace pts={[[1, b84.value], [2, b92.value], [3, b02.value]]} c={c} series="lib-c3" width={1.25} />
              <YBracket c={c} at={3 + W / 2} dx={5} y1={F103.split2002} y2={b02.value} series="lib-c4" />
              <Lbl c={c} at={[3 + W / 2, 2.6]} dx={12} dy={4} series="lib-c4" bold size={11}>
                {short ? '> 1.75' : 'at least half'}
              </Lbl>
              <Lbl c={c} at={[1, b84.value]} dy={-8} anchor="middle" series="lib-c1" bold size={11}>
                0.5
              </Lbl>
              <Lbl c={c} at={[2, b92.value]} dy={-8} anchor="middle" bold size={11}>
                1.0
              </Lbl>
              <Lbl c={c} at={[3, b02.value]} dy={-8} anchor="middle" bold size={11}>
                3.5
              </Lbl>
              <Lbl c={c} at={[0.45, 3.8]} dx={2} series="lib-c3" bold size={11}>
                {short ? '1984–2002: 7×' : `1984–2002: 7× in 18 years (${fixed(rateAll * 100, 1)}% a year)`}
              </Lbl>
              <Lbl c={c} at={[0.45, 3.4]} dx={2} series="lib-c3" bold size={11}>
                {short ? '1992–2002: 3.5×' : `1992–2002: 3.5× in 10 years (${fixed(rateLate * 100, 1)}% a year)`}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Salary and bonus (cash): all of the 1984 bar; the lower part of the 2002 bar' },
          { series: 'lib-c4', text: 'Options: the part of the 2002 bar above 1.75 — at least half of the bar, not an exact boundary' },
          { series: 'lib-c3', text: 'Thin line joins the tops of the bars' },
          { series: 'lib-ink', text: 'Hatched grey, 1992: the split is not given — a decent share was options' },
        ]}
      />
      <Reading
        items={[
          `7 times in 18 years (${fixed(rateAll * 100, 1)}% a year), 1984 to 2002.`,
          `3.5 times in 10 years (${fixed(rateLate * 100, 1)}% a year), 1992 to 2002.`,
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── i10-2 ───────────────────────── */

function I102Fig() {
  const D = I102_DEFAULT
  const [st, setSt] = useState<{ p: number; W: number; L: number }>({ ...D })
  const es = stockExpected(st.p, st.W, st.L)
  const eo = optionExpected(st.p, st.W)
  const pStar = threshold(st.W, st.L)
  const rg = i102Range(st.W, st.L)
  const sv = stockVerdict(es)
  const ov = optionVerdict(eo, st.p)
  const noRegion = pStar >= 1
  return (
    <Fig
      id="i10-2"
      number="10.5"
      kind="Interactive"
      title="When does a gamble that destroys value still pay an option holder?"
      note="Horizontal axis: the probability that the gamble pays off. The lecture's example has p = 0.10, W = 100% and L = 20%. The option holder's payoff is never negative, which is why his line never falls below zero."
    >
      <ControlGrid>
        <StrictSliderField name="Probability p" label="Probability of the good outcome p" value={st.p} min={0} max={1} step={0.01} unit="probability" onChange={(v) => setSt({ ...st, p: v })} format={(v) => fixed(v, 2)} />
        <StrictSliderField name="Gain W" label="Gain W if it pays off (fraction; 1 = +100%)" value={st.W} min={0.05} max={2} step={0.05} unit="" onChange={(v) => setSt({ ...st, W: v })} format={(v) => fixed(v, 2)} />
        <StrictSliderField name="Loss L" label="Loss L if it fails (fraction; 0.2 = −20%)" value={st.L} min={0.05} max={0.95} step={0.05} unit="" onChange={(v) => setSt({ ...st, L: v })} format={(v) => fixed(v, 2)} />
      </ControlGrid>
      <div className="mt-4">
        <ResetButton onClick={() => setSt({ ...D })} />
      </div>
      <div className="mt-5">
        <ChartPlot
          x={[0, 1]}
          y={[rg.lo, rg.hi]}
          xTicks={(w) => thin(ticks(0, 1, 0.1), w, 380)}
          yTicks={ticks(rg.lo, rg.hi, rg.step)}
          xFormat={(v) => fixed(v, 1)}
          xLabel="Probability p that the gamble pays off"
          yLabel="Expected dollars"
          height={tall}
          label={`Expected result of the gamble on a 100 dollar holding. Stockholder line from ${fixed(stockExpected(0, st.W, st.L), 1)} at p = 0 to ${fixed(stockExpected(1, st.W, st.L), 1)} at p = 1; option holder line from 0 to ${fixed(optionExpected(1, st.W), 1)}. The stockholder's break-even probability is ${fixed(pStar, 3)}. The chosen p = ${fixed(st.p, 2)} gives ${fixed(es, 1)} for the stockholder and ${fixed(eo, 1)} for the option holder.`}
        >
          {(c: ChartCtx) => {
            const short = narrow(c, 440)
            return (
              <g>
                {!noRegion ? <Area pts={[[0, rg.lo], [pStar, rg.lo], [pStar, rg.hi], [0, rg.hi]]} c={c} series="lib-c4" opacity={0.2} /> : null}
                <Seg c={c} a={[0, 0]} b={[1, 0]} series="muted" width={1} />
                <ClipBox c={c}>
                  <Trace pts={[[0, stockExpected(0, st.W, st.L)], [1, stockExpected(1, st.W, st.L)]]} c={c} series="lib-c2" width={2.75} />
                  <Trace pts={[[0, 0], [1, optionExpected(1, st.W)]]} c={c} series="lib-c1" width={2.75} />
                </ClipBox>
                {!noRegion ? <VRule c={c} x={pStar} series="lib-c3" width={1.5} /> : null}
                <VRule c={c} x={st.p} dashed={false} series="lib-c4" width={2} />
                <ChartMarker c={c} at={[st.p, es]} series="lib-c2" size={5.5} />
                <ChartMarker c={c} at={[st.p, eo]} series="lib-c1" size={5.5} />
                {!noRegion ? (
                  <Lbl c={c} at={[pStar, rg.hi]} dx={6} dy={14} series="lib-c4" bold size={11}>
                    {short ? 'option gains' : 'option holder gains, company loses'}
                  </Lbl>
                ) : null}
                <Lbl c={c} at={[1, optionExpected(1, st.W)]} dx={-6} dy={-8} anchor="end" series="lib-c1" bold size={11}>
                  option
                </Lbl>
                <Lbl c={c} at={[1, stockExpected(1, st.W, st.L)]} dx={-6} dy={16} anchor="end" series="lib-c2" bold size={11}>
                  stock
                </Lbl>
              </g>
            )
          }}
        </ChartPlot>
      </div>
      <Key
        items={[
          { series: 'lib-c2', text: "Stockholder's expected change 100 (pW − (1 − p)L)" },
          { series: 'lib-c1', text: "Option holder's expected payoff 100 pW (never negative)" },
          { series: 'lib-c3', text: "Dashed: threshold p* = L/(W + L); solid amber line: the chosen p; shaded band 0 < p < p*: the option holder gains while the company loses" },
        ]}
      />
      <StatGrid cols={3}>
        <Stat label="Stockholder's expected change ($)" value={sg(es, 1)} />
        <Stat label="Option holder's expected payoff ($)" value={fixed(eo, 1)} />
        <Stat label="Threshold p*" value={fixed(pStar, 3)} />
        <Stat label="Stockholder" value={sv} emphasis />
        <Stat label="Option holder" value={ov} emphasis />
      </StatGrid>
      <div aria-live="polite" className="mt-3 space-y-1 text-sm leading-relaxed text-ink-muted">
        <p>
          Stockholder: {sv}. Option holder: {ov}.
        </p>
        {st.p === 0 ? <p>Option holder indifferent: the gamble can never win.</p> : null}
        {st.p === 1 ? <p>At p = 1 both expected values equal 100 W = {fixed(100 * st.W, 1)}.</p> : null}
        {noRegion ? <p>No acceptance region.</p> : null}
      </div>
    </Fig>
  )
}

/* ───────────────────────── f10-4 ───────────────────────── */

function F104Fig() {
  return (
    <Fig
      id="f10-4"
      number="10.6"
      title="A firm with slack can survive on short-run profit but not at the long-run competitive price."
      note="Each line shows the profit of a firm carrying extra cost k per year. In the short run economic profit of 11.25 lets slack through; after entry the price falls to the minimum of average cost and the profit line starts at zero. The cost function and market demand are author-chosen."
    >
      <ChartPlot
        x={[0, 15]}
        y={[-15, 12]}
        xTicks={(w) => thin(ticks(0, 15, 1), w, 420)}
        yTicks={ticks(-15, 12, 3)}
        xLabel="Slack k ($ million per year)"
        yLabel="Profit per firm ($ million)"
        height={tall}
        label="Profit of a firm carrying slack k. Short run, price 9: profit 11.25 − k from (0, 11.25) to (15, −3.75), crossing zero at k = 11.25. Long run, price 6: profit −k from (0, 0) to (15, −15). The survival region, profit at least zero, is the triangle under the short-run line above the axis."
      >
        {(c: ChartCtx) => {
          const short = narrow(c, 440)
          return (
            <g>
              <Area pts={[[0, 0], [0, shortRunProfit(0)], [BREAK_EVEN_SLACK, 0]]} c={c} series="lib-c4" opacity={0.2} />
              <Seg c={c} a={[0, 0]} b={[15, 0]} series="lib-c3" width={1.5} dashed />
              <ClipBox c={c}>
                <Trace pts={[[0, shortRunProfit(0)], [15, shortRunProfit(15)]]} c={c} series="lib-c1" width={2.75} />
                <Trace pts={[[0, 0], [15, longRunProfit(15)]]} c={c} series="lib-c2" width={2.75} />
              </ClipBox>
              <ChartMarker c={c} at={[BREAK_EVEN_SLACK, 0]} series="lib-c4" size={6} />
              <ChartMarker c={c} at={[0, 0]} series="lib-c4" size={5} />
              <Lbl c={c} at={[BREAK_EVEN_SLACK, 0]} dx={0} dy={-10} anchor="middle" series="lib-c4" bold size={11}>
                {short ? '11.25' : 'break-even slack 11.25'}
              </Lbl>
              <Lbl c={c} at={[0, 11.25]} dx={8} dy={4} series="lib-c1" bold size={11}>
                {short ? 'short run' : 'short run: 6 firms, price 9'}
              </Lbl>
              <Lbl c={c} at={[10, -10]} dx={-6} dy={16} anchor="end" series="lib-c2" bold size={11}>
                {short ? 'long run' : 'long run: 10 firms, price 6'}
              </Lbl>
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Short run: 6 firms, price 9, output 4.5 — profit 11.25 − k' },
          { series: 'lib-c2', text: 'Long run: 10 firms, price 6, output 3 — profit −k' },
          { series: 'lib-c4', text: 'Shaded: profit at least 0 (survival); marked points (11.25, 0) and (0, 0). Dashed: zero profit' },
        ]}
      />
    </Fig>
  )
}

/* ───────────────────────── dispatcher ───────────────────────── */

export function Ch10Visual({ id }: { id: string }) {
  switch (id) {
    case 'f10-1':
      return <F101Fig />
    case 'i10-1':
      return <I101Fig />
    case 'f10-2':
      return <F102Fig />
    case 'f10-3':
      return <F103Fig />
    case 'i10-2':
      return <I102Fig />
    case 'f10-4':
      return <F104Fig />
    default:
      return null
  }
}
