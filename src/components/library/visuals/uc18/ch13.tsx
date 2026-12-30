import { ChartPlot, HaloText, type ChartCtx } from '@/components/library/prob-kit'
import { GroupedBars } from '../uc13/shared'
import { StackBars } from './bars'
import { I131Fig, I132Fig } from './ch13-lab'
import { ChartMarker, ClipBox, Fig, Key, Lbl, Ln, Panel, Reading, Seg, Trace, VRule, narrow, pnum as num, psnum as snum, sample, ticks, wrapWords } from './shared'
import { MF_BASE, f131Lines, f132, f133, isCurve, lmCurve, uipE } from './math-ch13'

export function Ch13Visual({ id }: { id: string }) {
  switch (id) {
    case 'f13-1':
      return <F131Fig />
    case 'f13-2':
      return <F132Fig />
    case 'i13-1':
      return <I131Fig />
    case 'f13-3':
      return <F133Fig />
    case 'f13-4':
      return <F134Fig />
    case 'i13-2':
      return <I132Fig />
    default:
      return null
  }
}

/* ───────────────────────── f13-1 ───────────────────────── */

function F131Fig() {
  const f = f131Lines()
  const Z = (y: number) => f.zA + f.zS * y
  const ZZ = (y: number) => f.zzA + f.zzS * y
  return (
    <Fig
      id="f13-1"
      number="13.1"
      title="Imports flatten the demand schedule: demand for domestic goods rises more slowly with income than domestic demand does."
      note="Z is domestic demand (consumption, investment, government spending); ZZ adds exports and subtracts imports, so it is demand for domestic goods. Because a fraction m1 of every extra unit of income is spent abroad, ZZ is flatter and the multiplier 1/(1 − 0.7 + 0.3) = 1.67 is smaller than the closed-economy value. At the equilibrium the gap between Z and the 45-degree line is the trade deficit."
    >
      <ChartPlot
        x={[0, 1000]}
        y={[0, 1000]}
        xTicks={(w) => (w < 380 ? [0, 500, 1000] : ticks(0, 1000, 200))}
        yTicks={ticks(0, 1000, 200)}
        xLabel="output Y"
        yLabel="demand"
        height={(w) => Math.round(Math.min(460, Math.max(300, w * 0.85)))}
        label="Demand against output, both from 0 to 1000. The 45-degree line Z = Y, domestic demand Z = 280 + 0.7Y with slope 0.7 and demand for domestic goods ZZ = 390 + 0.4Y with slope 0.4. ZZ meets the 45-degree line at the equilibrium (650, 650). At Y = 650 domestic demand is 735, so the gap of 85 is the trade deficit, imports 185 minus exports 100. Z and ZZ cross at Y = 366.7, where exports equal imports."
      >
        {(c: ChartCtx) => {
          const wide = !narrow(c, 430)
          const lines = wrapWords('trade deficit = IM − X = 185 − 100', Math.max(10, Math.floor((c.sx(700) - c.box.l - 6) / 6.4)))
          return (
            <g>
              <Ln c={c} f={(y) => y} x0={0} x1={1000} series="muted" width={1.75} />
              <Ln c={c} f={Z} x0={0} x1={1000} series="lib-c1" width={2.5} />
              <Ln c={c} f={ZZ} x0={0} x1={1000} series="lib-c2" width={2.5} />
              <VRule c={c} x={650} y0={0} y1={735} dotted series="muted" width={1.5} />
              <Seg c={c} a={[650, 650]} b={[650, 735]} series="lib-c4" width={4} />
              <ChartMarker c={c} at={[650, 650]} series="lib-c2" size={6} />
              <ChartMarker c={c} at={[650, 735]} series="lib-c1" shape="ring" size={6} />
              <ChartMarker c={c} at={[f.yCross, Z(f.yCross)]} series="lib-ink" shape="ring" size={5} />
              <Lbl c={c} at={[40, Z(40)]} dx={0} dy={18} size={11} series="lib-c1" bold>
                {wide ? 'Z, slope 0.7' : 'Z'}
              </Lbl>
              <Lbl c={c} at={[40, ZZ(40)]} dx={0} dy={-9} size={11} series="lib-c2" bold>
                {wide ? 'ZZ, slope 0.4' : 'ZZ'}
              </Lbl>
              <Lbl c={c} at={[850, 850]} dx={6} dy={18} size={11} bold>
                {wide ? '45° line' : '45°'}
              </Lbl>
              <Lbl c={c} at={[650, 650]} dx={10} dy={20} size={11} series="lib-c2" bold>
                {wide ? 'E0 (650, 650)' : 'E0'}
              </Lbl>
              <Lbl c={c} at={[650, 735]} dx={-10} dy={4} anchor="end" size={11} series="lib-c1" bold>
                {wide ? 'Z = 735' : '735'}
              </Lbl>
              <Lbl c={c} at={[f.yCross, Z(f.yCross)]} dx={-9} dy={-9} anchor="end" size={11} bold>
                {wide ? 'exports = imports' : 'X = IM'}
              </Lbl>
              {lines.map((ln, k) => (
                <HaloText key={k} x={c.sx(690)} y={c.sy(840) - 13 * (lines.length - 1 - k)} anchor="end" size={11} series="lib-c4">
                  {ln}
                </HaloText>
              ))}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'Z = 280 + 0.7 Y: domestic demand (slope c1 + d1)' },
          { series: 'lib-c2', text: 'ZZ = 390 + 0.4 Y: demand for domestic goods (slope c1 + d1 − m1)' },
          { series: 'lib-c4', text: 'The 85 gap at Y = 650 (bracket)' },
        ]}
      />
      <Reading items={['The dotted vertical line at Y = 650 runs up to the hollow dot on Z (735). The ring at Y = 366.7 is where Z and ZZ cross: exports equal imports (0.3 Y − 10 = 100).']} />
    </Fig>
  )
}

/* ───────────────────────── f13-2 ───────────────────────── */

function F132Fig() {
  const f = f132()
  const { before, after, d } = f
  const iBefore = (Y: number) => isCurve('float', MF_BASE, Y)
  const iAfter = (Y: number) => isCurve('float', { ...MF_BASE, G: 250 }, Y)
  const lm = (Y: number) => lmCurve(MF_BASE.M, Y)
  const fixedB = (Y: number) => f.isFixedE(200, Y)
  const fixedA = (Y: number) => f.isFixedE(250, Y)
  const pctAxis = (v: number) => `${num(v * 100, 0)}%`
  const dI = Number(d.I.toFixed(2))
  return (
    <Fig
      id="f13-2"
      number="13.2"
      title="A fiscal expansion under a floating exchange rate raises the interest rate, which appreciates the currency and takes back part of the demand the government created."
      note="Panel A: IS-LM in the (Y, i) plane. Panel B: uncovered interest parity, E rising with i. Panel C: changes in the components of demand after G rises from 200 to 250. Under a float the exchange rate acts against fiscal policy; with E held fixed the same shift would give a larger output gain."
    >
      <div className="space-y-8">
        <Panel title="A · IS-LM in the (Y, i) plane">
          <ChartPlot
            x={[900, 1150]}
            y={[0, 0.12]}
            xTicks={(w) => (w < 380 ? [900, 1000, 1100] : [900, 950, 1000, 1050, 1100, 1150])}
            yTicks={ticks(0, 0.12, 0.02)}
            yFormat={pctAxis}
            xLabel="output Y"
            yLabel="interest rate i"
            height={(w) => Math.round(Math.min(420, Math.max(300, w * 0.72)))}
            label={`IS-LM. LM: i = 0.0005 Y − 0.4375. Floating IS before (G = 200) and after (G = 250, dashed). Fixed-exchange-rate IS before and after in thin grey. Point A = (975, 5.00%), point C = (${num(f.C.Y, 2)}, ${num(f.C.i * 100, 2)}%) is the first round with E held at 1, point B = (${num(after.Y, 2)}, ${num(after.i * 100, 2)}%) is the new equilibrium. Arrows run from A to C and from C to B.`}
          >
            {(c: ChartCtx) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={sample(fixedB, 900, 1150, 2)} c={c} series="muted" width={1.25} />
                  <Trace pts={sample(fixedA, 900, 1150, 2)} c={c} series="muted" width={1.25} dashed />
                  <Trace pts={sample(lm, 900, 1150, 2)} c={c} series="lib-c3" width={2.5} />
                  <Trace pts={sample(iBefore, 900, 1150, 2)} c={c} series="lib-c1" width={2.5} />
                  <Trace pts={sample(iAfter, 900, 1150, 2)} c={c} series="lib-c2" width={2.5} dashed />
                </ClipBox>
                <Lbl c={c} at={[1115, lm(1115)]} dx={-4} dy={16} anchor="end" size={11} series="lib-c3" bold>
                  LM
                </Lbl>
                <Lbl c={c} at={[905, iBefore(905)]} dx={0} dy={-8} size={11} series="lib-c1" bold>
                  IS
                </Lbl>
                <Lbl c={c} at={[905, iAfter(905)]} dx={0} dy={-8} size={11} series="lib-c2" bold>
                  IS′
                </Lbl>
                <Arr2 c={c} from={[975, 0.05]} to={[f.C.Y, f.C.i]} />
                <Arr2 c={c} from={[f.C.Y, f.C.i]} to={[after.Y, after.i]} />
                <ChartMarker c={c} at={[975, 0.05]} series="lib-c1" size={5} />
                <ChartMarker c={c} at={[f.C.Y, f.C.i]} series="lib-c4" shape="diamond" size={4.5} />
                <ChartMarker c={c} at={[after.Y, after.i]} series="lib-c2" size={5} />
                <Lbl c={c} at={[975, 0.05]} dx={-8} dy={16} anchor="end" size={11} bold>
                  A
                </Lbl>
                <Lbl c={c} at={[f.C.Y, f.C.i]} dx={-9} dy={-9} anchor="end" size={11} series="lib-c4" bold>
                  C
                </Lbl>
                <Lbl c={c} at={[after.Y, after.i]} dx={10} dy={17} size={11} series="lib-c2" bold>
                  B
                </Lbl>
              </g>
            )}
          </ChartPlot>
          <Key
            items={[
              { series: 'lib-c1', text: 'IS, G = 200 (floating)' },
              { series: 'lib-c2', text: 'IS, G = 250 (dashed)' },
              { series: 'lib-c3', text: 'LM, M = 175' },
              { series: 'lib-c4', text: 'C: first round, E held at 1 (grey: IS with E held at 1)' },
            ]}
          />
        </Panel>
        <Panel title="B · Uncovered interest parity in the (i, E) plane">
          <ChartPlot
            x={[0, 0.12]}
            y={[0.95, 1.05]}
            xTicks={ticks(0, 0.12, 0.04)}
            yTicks={ticks(0.95, 1.05, 0.02)}
            xFormat={pctAxis}
            yFormat={(v) => num(v, 2)}
            xLabel="interest rate i"
            yLabel="exchange rate E"
            height={(w) => Math.round(Math.min(380, Math.max(280, w * 0.62)))}
            label={`Uncovered interest parity E = (1 + i)/1.05. The curve passes the points (5.00%, 1.0000) and (${num(after.i * 100, 2)}%, ${num(after.E, 4)}); dotted guides run to both axes.`}
          >
            {(c: ChartCtx) => (
              <g>
                <ClipBox c={c}>
                  <Trace pts={sample((i) => uipE(1, 0.05, i), 0, 0.12, 2)} c={c} series="lib-c4" width={2.5} />
                </ClipBox>
                {[
                  [before.i, before.E, 'lib-c1'],
                  [after.i, after.E, 'lib-c2'],
                ].map(([i, E, s], k) => (
                  <g key={k}>
                    <Seg c={c} a={[i as number, 0.95]} b={[i as number, E as number]} dotted />
                    <Seg c={c} a={[0, E as number]} b={[i as number, E as number]} dotted />
                    <ChartMarker c={c} at={[i as number, E as number]} series={s as 'lib-c1'} size={5} />
                  </g>
                ))}
                <Lbl c={c} at={[before.i, before.E]} dx={10} dy={16} size={11} series="lib-c1" bold>
                  {narrow(c, 400) ? '1.0000' : 'E = 1.0000'}
                </Lbl>
                <Lbl c={c} at={[after.i, after.E]} dx={-10} dy={-9} anchor="end" size={11} series="lib-c2" bold>
                  {narrow(c, 400) ? num(after.E, 4) : `E = ${num(after.E, 4)}`}
                </Lbl>
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="C · Change in the components of demand">
          <StackBars
            bars={[
              { x: 0, cat: 'C', segs: [{ value: d.C, series: 'lib-c1' }], top: `+${num(d.C, 2)}` },
              { x: 1, cat: 'I', segs: [{ value: dI, series: 'lib-c1' }], top: `−${num(-dI, 2)}` },
              { x: 2, cat: 'G', segs: [{ value: d.G, series: 'lib-c1' }], top: `+${num(d.G, 2)}` },
              { x: 3, cat: 'NX', segs: [{ value: d.NX, series: 'lib-c1' }], top: `−${num(-d.NX, 2)}` },
              { x: 4, cat: 'Total ΔY', segs: [{ value: d.Y, series: 'lib-c4' }], top: `+${num(d.Y, 2)}` },
            ]}
            domain={[-0.6, 4.6]}
            y={[-40, 70]}
            yTicks={[-40, -20, 0, 20, 40, 60]}
            yLabel="change in demand"
            height={300}
            barW={0.7}
            label={`Changes in the components of demand after G rises from 200 to 250: consumption +${num(d.C, 2)}, investment ${snum(dI, 2)}, government spending +50.00, net exports ${snum(d.NX, 2)}, total output +${num(d.Y, 2)}.`}
          />
          <p className="mt-2 text-sm leading-snug text-ink-muted" aria-live="polite">
            Sum check: {snum(d.C, 2)} {snum(dI, 2)} {snum(d.G, 2)} {snum(d.NX, 2)} = {snum(d.C + dI + d.G + d.NX, 2)}
            {' '}(exact ΔY = {num(d.Y, 2)}).
          </p>
        </Panel>
      </div>
      <Reading items={[`Y: 975 to ${num(after.Y, 2)}; i: 5.00% to ${num(after.i * 100, 2)}%; E: 1.0000 to ${num(after.E, 4)}.`]} />
    </Fig>
  )
}

/** Arrow between two data points (thin, ink). */
function Arr2({ c, from, to }: { c: ChartCtx; from: [number, number]; to: [number, number] }) {
  return <Seg c={c} a={from} b={to} series="lib-ink" width={1.75} />
}

/* ───────────────────────── f13-3 ───────────────────────── */

function F133Fig() {
  const rows = f133()
  const short = ['G +50', 'M +20', 'Y* −100']
  const fmt0 = (v: number) => (Math.abs(v) < 0.005 ? '0' : snum(v, 2))
  return (
    <Fig
      id="f13-3"
      number="13.4"
      title="The same three shocks under a float and under a peg: fiscal policy gains power, monetary policy loses it, and foreign recessions hurt more."
      note="Changes in equilibrium output relative to the baseline Y = 975 for three shocks, floating versus pegged rate. The peg fixes i at 5 per cent and E at 1, and the central bank adjusts M to hold E."
    >
      <GroupedBars
        groups={rows.map((r, k) => ({ label: short[k], values: [r.dFloat, r.dPeg] }))}
        series={['lib-c1', 'lib-c2']}
        yDomain={[-60, 140]}
        yTicks={[-60, -20, 20, 60, 100, 140]}
        yLabel="change in output ΔY"
        label={`Grouped bars of the change in output. G up by 50: floating ${num(rows[0].dFloat, 2)}, fixed ${num(rows[0].dPeg, 2)}. M up by 20: floating ${num(rows[1].dFloat, 2)}, fixed 0. Y* down by 100: floating ${snum(rows[2].dFloat, 2)}, fixed ${snum(rows[2].dPeg, 2)}.`}
        format={fmt0}
        height={(w) => Math.round(Math.min(420, Math.max(320, w * 0.72)))}
        extra={(c, barX) => (
          <g>
            <line x1={c.box.l} x2={c.box.r} y1={c.sy(0)} y2={c.sy(0)} className="stroke-ink" strokeWidth={1.5} />
            <line x1={barX(1, 1) - 12} x2={barX(1, 1) + 12} y1={c.sy(0)} y2={c.sy(0)} style={{ stroke: 'var(--lib-c2)' }} strokeWidth={4} />
            <HaloText x={barX(1, 1) - 4} y={c.sy(0) - 36} size={11} series="lib-c2">
              reserves
            </HaloText>
            <HaloText x={barX(1, 1) - 4} y={c.sy(0) - 24} size={11} series="lib-c2">
              fall by 20
            </HaloText>
          </g>
        )}
      />
      <Key
        items={[
          { series: 'lib-c1', text: 'floating rate' },
          { series: 'lib-c2', text: 'fixed rate' },
        ]}
      />
      <ul className="mt-3 space-y-2 text-sm leading-snug text-ink">
        {rows.map((r) => (
          <li key={r.key}>
            <span className="font-semibold">{r.label}.</span> Floating: ΔY {snum(r.dFloat, 2)}, i = {num(r.iFloat * 100, 2)}%, E = {num(r.eFloat, 4)}. Fixed: ΔY {snum(r.dPeg, 2)}, money supply change under a peg {Math.abs(r.mPegChange) < 0.005 ? '0 (reserves fall by 20; the attempted M +20 reverses)' : snum(r.mPegChange, 0)}.
          </li>
        ))}
      </ul>
      <Reading items={[`Output after each shock under a float: ${rows.map((r) => num(975 + r.dFloat, 2)).join(', ')}; under a peg: ${rows.map((r) => num(975 + r.dPeg, 2)).join(', ')}. Fiscal multiplier: ${num(rows[0].dPeg / 50, 2)} under the peg against ${num(rows[0].dFloat / 50, 2)} under the float.`]} />
    </Fig>
  )
}

/* ───────────────────────── f13-4 ───────────────────────── */

const TRI = { T: [0.5, 0.9], L: [0.1, 0.2], R: [0.9, 0.2] } as const
/** x of the left edge T–L at height y (data units); the right edge is its mirror image about x = 0.5. */
const leftEdgeX = (y: number): number => 0.5 - (0.4 * (0.9 - y)) / 0.7

function F134Fig() {
  return (
    <Fig
      id="f13-4"
      number="13.5"
      title="The trilemma: each regime keeps two of the three goals and gives up the third."
      evidence={['FORMAL MODEL', 'SYNTHESIS']}
      note="Each edge is a pair of goals a government can have together. The goal at the opposite vertex is the one given up. Under UIP with a credible peg, i = i*, which is why monetary independence drops out on the right edge."
    >
      <ChartPlot
        x={[0, 1]}
        y={[0, 1]}
        xTicks={[]}
        yTicks={[]}
        height={(w) => Math.round(Math.min(520, Math.max(400, w * 0.95)))}
        label="Triangle with vertices: fixed exchange rate (top, E = E^e), independent monetary policy (bottom left, M changes i) and free capital movements (bottom right, UIP holds). The bottom edge is a floating rate with open capital, which gives up the fixed rate. The left edge is a peg with capital controls, which gives up capital mobility. The right edge is a currency board, currency union or credible peg with open capital, which gives up monetary independence."
      >
        {(c: ChartCtx) => {
          const { T, L, R } = TRI
          const W = c.box.r - c.box.l
          const toY = (px: number): number => 1 - (px - c.box.t) / (c.box.b - c.box.t)
          // characters that fit beside a side edge (measured at the lower end of the label block)
          const sideChars = Math.floor((leftEdgeX(0.5) * W - 10) / 6.4)
          const tags = sideChars < 11
          const side = (text: string, dir: -1 | 1, series: 'lib-c1' | 'lib-c2') =>
            wrapWords(text, Math.max(11, sideChars)).map((ln, k) => {
              const py = c.sy(0.72) + 13 * k
              const ex = leftEdgeX(toY(py))
              return (
                <HaloText key={k} x={dir < 0 ? c.sx(ex) - 10 : c.sx(1 - ex) + 10} y={py} anchor={dir < 0 ? 'end' : 'start'} size={11} series={series}>
                  {ln}
                </HaloText>
              )
            })
          const lines = (ls: string[], x: number, y: number, anchor: 'start' | 'middle' | 'end', bold = false, series?: 'lib-c4') =>
            ls.map((ln, k) => (
              <HaloText key={k} x={x} y={y + 13 * k} anchor={anchor} size={11} bold={bold} series={series}>
                {ln}
              </HaloText>
            ))
          const cx = c.sx(0.5)
          const vchars = Math.max(11, Math.floor((cx - c.box.l) / 6.4))
          const bottom = wrapWords('Floating rate with open capital: gives up the fixed rate', Math.max(14, Math.floor((W * 0.7) / 6.4)))
          const centre = tags ? ['i = i*', 'if all three', 'were held'] : wrapWords('i = i* if all three vertices were held', 22)
          return (
            <g>
              <Seg c={c} a={[T[0], T[1]]} b={[L[0], L[1]]} series="lib-c1" width={3} />
              <Seg c={c} a={[T[0], T[1]]} b={[R[0], R[1]]} series="lib-c2" width={3} />
              <Seg c={c} a={[L[0], L[1]]} b={[R[0], R[1]]} series="lib-c4" width={3} />
              {[T, L, R].map((p, k) => (
                <ChartMarker key={k} c={c} at={[p[0], p[1]]} series="lib-ink" size={5} />
              ))}
              {lines(['Fixed exchange rate', 'E = E^e'], cx, c.sy(T[1]) - 24, 'middle', true)}
              {lines(wrapWords('Independent monetary policy', vchars).concat(['M changes i']), c.box.l + 2, c.sy(L[1]) + 22, 'start', true)}
              {lines(wrapWords('Free capital movements', vchars).concat(['UIP holds']), c.box.r - 2, c.sy(R[1]) + 22, 'end', true)}
              {tags ? (
                <g>
                  <HaloText x={c.sx(leftEdgeX(0.55)) - 10} y={c.sy(0.55) + 4} anchor="end" size={11} series="lib-c1" bold>
                    1
                  </HaloText>
                  <HaloText x={c.sx(1 - leftEdgeX(0.55)) + 10} y={c.sy(0.55) + 4} size={11} series="lib-c2" bold>
                    2
                  </HaloText>
                  <HaloText x={cx} y={c.sy(0.2) - 8} anchor="middle" size={11} series="lib-c4" bold>
                    3
                  </HaloText>
                </g>
              ) : (
                <g>
                  {side('Peg with capital controls: gives up capital mobility', -1, 'lib-c1')}
                  {side('Currency board, union, credible peg: gives up monetary independence', 1, 'lib-c2')}
                  {lines(bottom, cx, c.sy(0.2) - 10 - 13 * (bottom.length - 1), 'middle', false, 'lib-c4')}
                </g>
              )}
              {lines(centre, cx, c.sy(0.52), 'middle')}
            </g>
          )
        }}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: '1 · Left edge: peg with capital controls (gives up free capital movements)' },
          { series: 'lib-c2', text: '2 · Right edge: currency board, currency union, credible peg with open capital (gives up independent monetary policy)' },
          { series: 'lib-c4', text: '3 · Bottom edge: floating rate with open capital (gives up the fixed exchange rate)' },
        ]}
      />
      <Reading items={['Vertex algebra: top, E = E^e; bottom right, UIP holds (1 + i = (1 + i*) E/E^e); bottom left, the central bank changes M to move i. Holding all three would force i = i*.']} />
    </Fig>
  )
}
