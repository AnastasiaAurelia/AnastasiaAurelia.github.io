import { useMemo, useState } from 'react'
import { ControlGrid, ResetButton, Stat, StatGrid, Toggle } from '@/components/long-form/chart-kit'
import { ChartPlot, HaloText } from '@/components/library/prob-kit'
import { ButtonRow, StrictSliderField } from '@/components/library/viz-kit'
import { Dot, Fig, HBars, HRule, Key, Lbl, Lines, Panel, PanelGrid, Reading, Trace, ClipBox, Area, VRule, fixed, sample, thin, ticks } from './shared'
import { F71_DATA, I71_DEFAULT, I71_N_RANGE, f73P, f73Var, foodFits, slopeSds, usualVerdict, type SdPattern } from './math-ch07'

export function Ch07Visual({ id }: { id: string }) {
  switch (id) {
    case 'f7-1':
      return <F71Fig />
    case 'i7-1':
      return <I71Fig />
    case 'f7-2':
      return <F72Fig />
    case 'f7-3':
      return <F73Fig />
    default:
      return null
  }
}

const incomeTicks = (w: number) => thin(ticks(0, 13, 1), w, 460)
const plotHeight = (w: number) => Math.round(Math.min(380, Math.max(290, w * 0.8)))

/* ───────── f7-1 ───────── */

function F71Fig() {
  const fits = useMemo(() => foodFits(), [])
  const { olsFit, fgls, resid, expVar } = fits
  const line = (f: { alpha: number; beta: number }): [number, number][] => [[0, f.alpha], [13, f.alpha + 13 * f.beta]]
  return (
    <Fig
      id="f7-1"
      number="7.1"
      evidence="SYNTHESIS"
      title="Food spending against income for 12 households: the scatter fans out, and so do the residuals."
      note="Left: income and food spending (invented data) with the OLS line and the FGLS line. Right: OLS residuals against income; the widening band is heteroskedasticity."
    >
      <PanelGrid>
        <Panel title="Food spending against income">
          <ChartPlot
            x={[0, 13]}
            y={[0, 13]}
            xTicks={incomeTicks}
            yTicks={ticks(0, 13, 1).filter((v) => v % 2 === 0 || v === 13)}
            xLabel="Income x (thousands)"
            yLabel="Food spending y"
            height={plotHeight}
            label={`Twelve households' food spending against income. OLS line y = ${fixed(olsFit.alpha, 4)} + ${fixed(olsFit.beta, 4)} x; FGLS line y = ${fixed(fgls.alpha, 4)} + ${fixed(fgls.beta, 4)} x. The points scatter more widely at high income.`}
          >
            {(c) => (
              <g>
                <Trace pts={line(olsFit)} c={c} series="lib-c1" width={2.5} />
                <Trace pts={line(fgls)} c={c} series="lib-c2" width={2.5} dashed />
                {F71_DATA.map((p) => (
                  <Dot key={p.x} c={c} at={[p.x, p.y]} r={4} series="lib-ink" />
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
        <Panel title="OLS residuals against income">
          <ChartPlot
            x={[0, 13]}
            y={[-2.5, 2.5]}
            xTicks={incomeTicks}
            yTicks={ticks(-2.5, 2.5, 0.5)}
            yFormat={(v) => fixed(v, 1)}
            xLabel="Income x (thousands)"
            yLabel="OLS residual"
            height={plotHeight}
            label={`OLS residuals against income: ${resid.map((e) => fixed(e, 2)).join(', ')}. The spread grows from about 0.2 at income 1 to about 1.6–2.0 at income 11 and 12.`}
          >
            {(c) => (
              <g>
                <Trace pts={[[0, 0], [13, 0]]} c={c} series="muted" width={1.5} />
                <Trace pts={[[0, 0], [13, 1.56]]} c={c} series="muted" dotted width={1.5} opacity={0.7} />
                <Trace pts={[[0, 0], [13, -1.56]]} c={c} series="muted" dotted width={1.5} opacity={0.7} />
                {F71_DATA.map((p, i) => (
                  <Dot key={p.x} c={c} at={[p.x, resid[i]]} r={4} series="lib-ink" />
                ))}
              </g>
            )}
          </ChartPlot>
        </Panel>
      </PanelGrid>
      <Key
        items={[
          { series: 'lib-ink', text: 'Data (dots)' },
          { series: 'lib-c1', text: 'OLS (solid)' },
          { series: 'lib-c2', text: `FGLS (dashed; weights from exp(${fixed(expVar.alpha, 4)} + ${fixed(expVar.beta, 4)} x))` },
        ]}
      />
      <Reading items={['The faint dotted funnel in the right panel (y = ±0.12 x) only guides the eye.']} />
    </Fig>
  )
}

/* ───────── i7-1 ───────── */

function I71Fig() {
  const D = I71_DEFAULT
  const [n, setN] = useState<number>(D.n)
  const [gamma, setGamma] = useState<number>(D.gamma)
  const [pattern, setPattern] = useState<SdPattern>(D.pattern)
  const s = useMemo(() => slopeSds(n, gamma, pattern), [n, gamma, pattern])
  const verdict = usualVerdict(s.ratio)
  const flat = gamma === 0
  const sdMax = Math.max(...s.sd)
  const top = Math.max(1, Math.ceil(sdMax * 1.1))
  const step = top <= 6 ? 1 : top <= 12 ? 2 : top <= 30 ? 5 : top <= 60 ? 10 : 20
  const barMax = Math.max(s.trueSd, s.usualSd, s.wlsSd) * 1.05
  const reset = () => {
    setN(D.n)
    setGamma(D.gamma)
    setPattern(D.pattern)
  }
  return (
    <Fig
      id="i7-1"
      number="7.2"
      kind="Interactive"
      title="How wrong is the usual slope standard error, and how much does weighting gain?"
      note="Each bar is the standard deviation of the estimated slope. The horizontal axis variable is irrelevant; what matters is how the noise level in the left panel lines up with distance from the middle of x."
    >
      <ControlGrid max={3}>
        <StrictSliderField name="Number of observations n" label="Number of observations n" value={n} min={I71_N_RANGE[0]} max={I71_N_RANGE[1]} step={1} unit="observations" onChange={setN} format={(v) => String(v)} />
        <StrictSliderField name="Exponent γ" label="Exponent γ" value={gamma} min={0} max={2} step={0.1} onChange={setGamma} format={(v) => fixed(v, 1)} />
        <div className="grid content-start gap-2">
          <span className="text-sm leading-snug text-ink">Pattern of the noise level</span>
          <Toggle
            label="Pattern of the noise level"
            value={pattern}
            onChange={(v) => setPattern(v as SdPattern)}
            options={[
              { value: 'rises', label: 'Rises with x' },
              { value: 'ends', label: 'Largest at the ends' },
            ]}
          />
        </div>
      </ControlGrid>
      <ButtonRow label="Reset">
        <ResetButton onClick={reset} />
      </ButtonRow>
      <div className="mt-6">
        <PanelGrid>
          <Panel title="Noise level sd(e) at each x">
            <ChartPlot
              x={[0, n + 1]}
              y={[0, top]}
              xTicks={(w) => thin(ticks(0, n + 1, n <= 12 ? 1 : n <= 24 ? 4 : 10).filter((v) => v >= 1 || v === 0), w, 420)}
              yTicks={ticks(0, top, step)}
              yFormat={(v) => fixed(v, 0)}
              xLabel="x (observation number)"
              yLabel="Noise level sd"
              height={(w) => Math.round(Math.min(340, Math.max(260, w * 0.7)))}
              label={`Noise level of the ${n} observations, pattern "${pattern === 'rises' ? 'rises with x' : 'largest at the ends'}", exponent ${fixed(gamma, 1)}: from ${fixed(s.sd[0], 2)} at x = 1 to ${fixed(s.sd[n - 1], 2)} at x = ${n}, largest ${fixed(sdMax, 2)}.`}
            >
              {(c) => (
                <g>
                  {s.sd.map((v, i) => (
                    <g key={i}>
                      <VRule c={c} x={i + 1} y0={0} y1={v} series="lib-c1" dashed={false} width={1.5} />
                      <Dot c={c} at={[i + 1, v]} r={n > 28 ? 3 : 4} series="lib-c1" />
                    </g>
                  ))}
                </g>
              )}
            </ChartPlot>
          </Panel>
          <Panel title="Standard deviation of the slope">
            <HBars
              label={`True SD of OLS slope ${fixed(s.trueSd, 4)}; SD the usual formula reports ${fixed(s.usualSd, 4)}; SD of WLS slope ${fixed(s.wlsSd, 4)}.`}
              max={barMax}
              items={[
                { label: 'True SD of OLS slope', value: s.trueSd, text: fixed(s.trueSd, 4), series: 'lib-c1' },
                { label: 'SD the usual formula reports (on average)', value: s.usualSd, text: fixed(s.usualSd, 4), series: 'lib-c2' },
                { label: 'SD of WLS slope', value: s.wlsSd, text: fixed(s.wlsSd, 4), series: 'lib-c3' },
              ]}
            />
          </Panel>
        </PanelGrid>
      </div>
      <Lines>
        <p className={flat ? '' : verdict === 'right' ? '' : 'text-accent'}>
          {flat ? 'Homoskedastic: all three agree.' : verdict === 'right' ? 'Usual formula is right on average.' : verdict === 'small' ? 'Usual standard error is too small.' : 'Usual standard error is too large.'}
        </p>
      </Lines>
      <StatGrid cols={3} className="mt-4">
        <Stat label="True SD of OLS slope" value={fixed(s.trueSd, 4)} />
        <Stat label="Expected usual SD" value={fixed(s.usualSd, 4)} />
        <Stat label="WLS SD" value={fixed(s.wlsSd, 4)} />
        <Stat label="Ratio true / usual" value={fixed(s.ratio, 3)} emphasis />
        <Stat label="Variance ratio OLS / WLS" value={fixed(s.varRatio, 2)} emphasis />
      </StatGrid>
    </Fig>
  )
}

/* ───────── f7-2 ───────── */

function F72Fig() {
  const fits = useMemo(() => foodFits(), [])
  const { resid, linVar, expVar, zeroCrossing } = fits
  const lin = (x: number) => linVar.alpha + linVar.beta * x
  const ex = (x: number) => Math.exp(expVar.alpha + expVar.beta * x)
  return (
    <Fig
      id="f7-2"
      number="7.3"
      evidence="SYNTHESIS"
      title="Squared residuals against income, with a straight-line and an exponential variance fit."
      note="Each dot is one household's squared OLS residual. The curve is fitted by regressing the log of the squared residuals on income; the straight line is fitted to the squared residuals directly."
    >
      <ChartPlot
        x={[0, 13]}
        y={[-1, 8]}
        xTicks={incomeTicks}
        yTicks={ticks(-1, 8, 1)}
        xLabel="Income x (thousands)"
        yLabel="Squared OLS residual"
        height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.8)))}
        label={`Squared OLS residuals against income, rising from near 0 at low income to about ${fixed(Math.max(...resid.map((e) => e * e)), 1)} at income 11. The straight-line fit ${fixed(linVar.alpha, 3)} + ${fixed(linVar.beta, 4)} x is negative below income ${fixed(zeroCrossing, 2)}; the exponential fit exp(${fixed(expVar.alpha, 4)} + ${fixed(expVar.beta, 4)} x) is always positive.`}
      >
        {(c) => (
          <g>
            <Area pts={[[0, 0], [13, 0], [13, -1], [0, -1]]} c={c} series="muted" opacity={0.14} />
            <HRule c={c} y={0} series="muted" dashed={false} width={1.5} />
            <ClipBox c={c}>
              <Trace pts={sample(ex, 0, 13)} c={c} series="lib-c1" width={2.75} />
              <Trace pts={[[0, lin(0)], [13, lin(13)]]} c={c} series="lib-c2" width={2.5} dashed />
            </ClipBox>
            {resid.map((e, i) => (
              <Dot key={i} c={c} at={[i + 1, e * e]} r={4} series="lib-ink" />
            ))}
            <Lbl c={c} at={[0, -0.5]} dx={6} dy={4} size={11}>
              negative variance: impossible
            </Lbl>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-ink', text: 'Squared residuals' },
          { series: 'lib-c2', text: 'Linear fit (goes negative)' },
          { series: 'lib-c1', text: 'Exponential fit (always positive)' },
        ]}
      />
      <Reading items={[`The straight line crosses zero at income ${fixed(zeroCrossing, 3)}; every household below that income would be assigned a negative variance. The shaded band under the zero line marks negative variance.`]} />
    </Fig>
  )
}

/* ───────── f7-3 ───────── */

const R_LO = -0.2
const R_HI = 1.2
const VAR_MAX = 0.3
const varToAxis = (v: number): number => R_LO + (v / VAR_MAX) * (R_HI - R_LO)

function F73Fig() {
  const marks = [0, 1, 2, 3, 4]
  return (
    <Fig
      id="f7-3"
      number="7.4"
      title="In a linear probability model the error variance p(1 - p) is largest where the probability is one half."
      note="The line is the probability of a yes outcome (left axis); the curve is the error variance (right axis). The variance peaks at x = 2, where p = 0.5, and is not a monotone function of x."
    >
      <ChartPlot
        x={[-1, 5]}
        y={[R_LO, R_HI]}
        xTicks={ticks(-1, 5, 1)}
        xFormat={(v) => fixed(v, 0)}
        yTicks={ticks(0, 1, 0.2)}
        yFormat={(v) => fixed(v, 1)}
        xLabel="x"
        yLabel="Probability p(x)"
        padRight={62}
        height={(w) => Math.round(Math.min(400, Math.max(300, w * 0.8)))}
        label="Linear probability model p(x) = 0.1 + 0.2 x on x from −1 to 5, and its error variance p(1 − p), which is 0.09, 0.21, 0.25, 0.21, 0.09 at x = 0 to 4 and peaks at x = 2. p is outside the interval from 0 to 1 for x below −0.5 and above 4.5."
      >
        {(c) => (
          <g>
            <Area pts={[[-1, R_LO], [-0.5, R_LO], [-0.5, R_HI], [-1, R_HI]]} c={c} series="muted" opacity={0.14} />
            <Area pts={[[4.5, R_LO], [5, R_LO], [5, R_HI], [4.5, R_HI]]} c={c} series="muted" opacity={0.14} />
            <HRule c={c} y={0} series="muted" width={1.25} />
            <HRule c={c} y={1} series="muted" width={1.25} />
            <Trace pts={[[-1, f73P(-1)], [5, f73P(5)]]} c={c} series="lib-c1" width={2.75} />
            <Trace pts={sample((x) => varToAxis(f73Var(x)), -0.5, 4.5)} c={c} series="lib-c2" width={2.75} />
            {marks.map((x) => (
              <g key={x}>
                <Dot c={c} at={[x, varToAxis(f73Var(x))]} r={4.5} series="lib-c2" />
                <Lbl c={c} at={[x, varToAxis(f73Var(x))]} dy={-9} anchor="middle" size={11} series="lib-c2" bold>
                  {fixed(f73Var(x), 2)}
                </Lbl>
              </g>
            ))}
            <g className="fill-ink-muted text-[11px]">
              {[0, 0.1, 0.2, 0.3].map((v) => (
                <text key={v} x={c.box.r + 6} y={c.sy(varToAxis(v)) + 4}>
                  {fixed(v, 1)}
                </text>
              ))}
            </g>
            <text transform={`translate(${c.box.r + 52} ${(c.box.t + c.box.b) / 2}) rotate(-90)`} textAnchor="middle" className="fill-ink-muted text-[12px]">
              Variance p(1 − p)
            </text>
            <HaloText x={c.sx(-1) + 4} y={c.sy(1.15)} size={11}>
              p outside (0, 1)
            </HaloText>
            <HaloText x={c.sx(5) - 4} y={c.sy(1.15)} anchor="end" size={11}>
              p outside (0, 1)
            </HaloText>
          </g>
        )}
      </ChartPlot>
      <Key
        items={[
          { series: 'lib-c1', text: 'p(x) (left axis)' },
          { series: 'lib-c2', text: 'Var = p(1 − p) (right axis)' },
        ]}
      />
      <Reading items={['Shaded strips: x below −0.5 and above 4.5, where the straight line gives a "probability" below 0 or above 1.']} />
    </Fig>
  )
}
