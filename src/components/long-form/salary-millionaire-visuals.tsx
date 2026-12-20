import { useMemo, useState } from "react";
import returns from "@/content/articles/data/us-returns-1928-2025.json";
import {
  clamp,
  feeDragShare,
  firstYearReaching,
  fvGrowingAnnuity,
  historicalReplay,
  monteCarloReal,
  quantile,
  realRate,
  simulatePath,
  stanleyExpectedNetWorth,
  yearsToIndependence,
} from "@/lib/wealth-math";
import {
  AXIS_LABEL,
  ChartFrame,
  Figure,
  KEY,
  Legend,
  NOTE,
  ResetButton,
  SliderField,
  ControlGrid,
  StatGrid,
  Stat,
  TICK,
  Toggle,
  useContainerWidth,
  boxSwatch,
  fmtPct,
  fmtUsd,
  fmtUsdShort,
  lineSwatch,
  linear,
  niceTicks,
} from "./chart-kit";
import { SALARY_MILLIONAIRE_FIGURE_NUMBERS as NUM } from "./salary-millionaire-visual-ids";
import { cn } from "@/lib/utils";

/**
 * Native figures and calculators for “You Will Earn Millions. Will You Keep One?”.
 *
 * Every number is computed live from src/lib/wealth-math.ts, which is checked
 * against the private Python reference model (parity tests). Historical data:
 * Damodaran (NYU Stern) annual US returns and CPI, 1928-2025. All other inputs
 * are hypothetical and labelled as such; nothing here is a forecast.
 */

/** The article's running example (hypothetical): see "Maya" in the text. */
export const BASELINE = {
  salary0: 64064,
  years: 40,
  saveRate: 0.15,
  rNominal: 0.07,
  raiseNominal: 0.03,
  inflation: 0.025,
  fee: 0.001,
  matchRate: 0,
  matchCap: 0.06,
  target: 1_000_000,
};

const P = "sm"; // id prefix

/* ------------------------------------------- Figure: where the salary goes */

function LifetimeFlow() {
  const rows = useMemo(() => simulatePath(BASELINE), []);
  const last = rows[rows.length - 1];
  const earned = last.cumSalary;
  const saved = last.cumContrib;
  const spent = earned - saved;
  const growth = last.balance - saved;
  const real = last.balanceReal;
  const bars = [
    {
      label: "Salary earned over 40 years",
      value: earned,
      parts: [
        { v: saved, c: "fill-accent" },
        { v: spent, c: "fill-line-strong" },
      ],
    },
    {
      label: "Balance at 65 (nominal)",
      value: last.balance,
      parts: [
        { v: saved, c: "fill-accent" },
        { v: growth, c: "fill-ink" },
      ],
    },
    {
      label: "Same balance in today's dollars",
      value: real,
      parts: [{ v: real, c: "fill-ink-muted" }],
    },
  ];
  return (
    <Figure
      idPrefix={`${P}-flow`}
      number={NUM.flow}
      title="Forty years of a median salary: what passes through, what is kept, and what it becomes"
      evidence={["FORMAL MODEL", "SYNTHESIS"]}
      note={
        <>
          Hypothetical saver. Starting pay $64,064 (BLS median full-time weekly
          earnings, Q3 2026, × 52), raises 3% a year, 15% of pay invested at the
          end of each year at 7% a year before a 0.10% fee, inflation 2.5%. No
          taxes modelled. Computed in wealth-math.ts; checked against the Python
          reference model.
        </>
      }
    >
      <ChartFrame
        label={`Three bars. Salary earned over 40 years: ${fmtUsd(earned)}, of which ${fmtUsd(saved)} was saved. Balance at 65: ${fmtUsd(last.balance)}, of which ${fmtUsd(growth)} is investment growth. In today's dollars that balance is ${fmtUsd(real)}.`}
        height={(w) => (w < 520 ? 300 : 250)}
      >
        {(w, h) => {
          const narrow = w < 520;
          const labelW = narrow ? 0 : 210;
          const m = { l: labelW + 8, r: 70, t: 8, b: 26 };
          const x = linear(0, earned, m.l, w - m.r);
          const rowH = (h - m.t - m.b) / bars.length;
          return (
            <>
              {bars.map((b, i) => {
                const y0 = m.t + i * rowH + (narrow ? 22 : 10);
                const bh = rowH - (narrow ? 34 : 20);
                let acc = 0;
                return (
                  <g key={b.label}>
                    <text
                      x={narrow ? m.l : labelW}
                      y={narrow ? y0 - 6 : y0 + bh / 2 + 4}
                      textAnchor={narrow ? "start" : "end"}
                      className={NOTE}
                    >
                      {b.label}
                    </text>
                    {b.parts.map((p, j) => {
                      const xs = x(acc);
                      acc += p.v;
                      return (
                        <rect
                          key={j}
                          x={xs}
                          y={y0}
                          width={Math.max(0, x(acc) - xs)}
                          height={bh}
                          className={p.c}
                        />
                      );
                    })}
                    <text
                      x={x(b.value) + 6}
                      y={y0 + bh / 2 + 4}
                      className={KEY}
                    >
                      {fmtUsdShort(b.value)}
                    </text>
                  </g>
                );
              })}
              <line
                x1={m.l}
                x2={m.l}
                y1={m.t}
                y2={h - m.b}
                className="stroke-line-strong"
              />
            </>
          );
        }}
      </ChartFrame>
      <Legend
        items={[
          {
            swatch: boxSwatch("bg-accent"),
            label: `Saved: ${fmtUsd(saved)} (15% of pay)`,
          },
          {
            swatch: boxSwatch("bg-line-strong"),
            label: `Spent, or paid in tax: ${fmtUsd(spent)}`,
          },
          {
            swatch: boxSwatch("bg-ink"),
            label: `Investment growth: ${fmtUsd(growth)}`,
          },
          {
            swatch: boxSwatch("bg-ink-muted"),
            label: `Balance in today's dollars: ${fmtUsd(real)}`,
          },
        ]}
      />
    </Figure>
  );
}

/* ------------------------------------------ Interactive: the salary lab */

type LabState = typeof BASELINE;

function SalaryLab() {
  const [s, setS] = useState<LabState>(BASELINE);
  const [view, setView] = useState<"nominal" | "real">("nominal");
  const set = (k: keyof LabState) => (v: number) =>
    setS((prev) => ({ ...prev, [k]: v }));
  const rows = useMemo(() => simulatePath(s), [s]);
  const last = rows[rows.length - 1];
  const yNom = firstYearReaching(rows, s.target, false);
  const yReal = firstYearReaching(rows, s.target, true);
  const real = view === "real";
  const defl = (t: number) => (real ? (1 + s.inflation) ** t : 1);
  const maxV = Math.max(
    s.target * 1.1,
    ...rows.map((r) => r.balance / defl(r.t)),
  );
  const netGrowth = s.rNominal - s.fee;
  const growthShare =
    last.balance > 0 ? Math.max(0, last.growth / last.balance) : 0;
  const negative = netGrowth < 0;

  return (
    <Figure
      idPrefix={`${P}-lab`}
      number={NUM.lab}
      kind="Interactive"
      title="The salary lab: from a paycheck to a balance, year by year"
      evidence={["FORMAL MODEL"]}
      note={
        <>
          A deterministic model, not a forecast: every year earns exactly the
          return you set. Contributions are made at year end; the fee is
          subtracted from the return each year; taxes are not modelled (think of
          a tax-deferred account before withdrawal tax). "Today's dollars"
          divides by (1 + inflation) for each year elapsed.
        </>
      }
    >
      <ControlGrid max={2}>
        <SliderField
          label="Starting salary"
          value={s.salary0}
          min={10000}
          max={300000}
          step={1000}
          onChange={set("salary0")}
          format={fmtUsd}
          unit="USD/yr"
        />
        <SliderField
          label="Share of pay you invest"
          value={s.saveRate}
          min={0}
          max={0.6}
          step={0.005}
          onChange={set("saveRate")}
          format={(v) => fmtPct(v)}
          unit="%"
          inputScale={100}
        />
        <SliderField
          label="Annual raise (nominal)"
          value={s.raiseNominal}
          min={-0.02}
          max={0.08}
          step={0.0025}
          onChange={set("raiseNominal")}
          format={(v) => fmtPct(v, 2)}
          unit="%"
          inputScale={100}
        />
        <SliderField
          label="Investment return before fees (nominal)"
          value={s.rNominal}
          min={0}
          max={0.12}
          step={0.0025}
          onChange={set("rNominal")}
          format={(v) => fmtPct(v, 2)}
          unit="%"
          inputScale={100}
        />
        <SliderField
          label="Inflation"
          value={s.inflation}
          min={0}
          max={0.08}
          step={0.0025}
          onChange={set("inflation")}
          format={(v) => fmtPct(v, 2)}
          unit="%"
          inputScale={100}
        />
        <SliderField
          label="Annual fees (expense ratio + advice)"
          value={s.fee}
          min={0}
          max={0.025}
          step={0.0005}
          onChange={set("fee")}
          format={(v) => fmtPct(v, 2)}
          unit="%"
          inputScale={100}
        />
        <SliderField
          label="Years of saving"
          value={s.years}
          min={1}
          max={50}
          step={1}
          onChange={(v) => set("years")(Math.round(clamp(v, 1, 50)))}
          format={(v) => `${v} years`}
          unit="years"
        />
        <SliderField
          label="Employer match (per dollar you save)"
          value={s.matchRate}
          min={0}
          max={1}
          step={0.05}
          onChange={set("matchRate")}
          format={(v) =>
            v === 0
              ? "none"
              : `${Math.round(v * 100)}¢ up to ${fmtPct(s.matchCap, 0)} of pay`
          }
          unit="¢"
          inputScale={100}
          hint="Hypothetical plan design: the employer adds this many cents per dollar you save, on savings up to 6% of pay."
        />
      </ControlGrid>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <Toggle
          label="Show balances in"
          value={view}
          onChange={(v) => setView(v as "nominal" | "real")}
          options={[
            { value: "nominal", label: "Future dollars" },
            { value: "real", label: "Today's dollars" },
          ]}
        />
        <ResetButton onClick={() => setS(BASELINE)} />
      </div>

      <div className="mt-5" aria-live="polite">
        <ChartFrame
          label={`Balance over ${s.years} years in ${real ? "today's" : "future"} dollars. Final balance ${fmtUsd(last.balance / defl(last.t))}. The $1 million line is ${
            (real ? yReal : yNom)
              ? `crossed in year ${real ? yReal : yNom}`
              : "not reached"
          }.`}
          height={(w) => Math.min(380, Math.max(250, w * 0.55))}
        >
          {(w, h) => {
            const m = { l: 58, r: 14, t: 14, b: 40 };
            const x = linear(0, s.years, m.l, w - m.r);
            const y = linear(0, maxV, h - m.b, m.t);
            const yt = niceTicks(0, maxV, 5);
            const xt = niceTicks(0, s.years, w < 480 ? 4 : 8).filter((v) =>
              Number.isInteger(v),
            );
            const contribPts = [
              `${x(0)},${y(0)}`,
              ...rows.map((r) => `${x(r.t)},${y(r.cumContrib / defl(r.t))}`),
            ];
            const balPts = [
              `${x(0)},${y(0)}`,
              ...rows.map((r) => `${x(r.t)},${y(r.balance / defl(r.t))}`),
            ];
            const area = (pts: string[]) =>
              `M${pts.join(" L")} L${x(s.years)},${y(0)} Z`;
            const cross = real ? yReal : yNom;
            return (
              <>
                {yt.map((t) => (
                  <g key={t}>
                    <line
                      x1={m.l}
                      x2={w - m.r}
                      y1={y(t)}
                      y2={y(t)}
                      className="stroke-line"
                    />
                    <text
                      x={m.l - 6}
                      y={y(t) + 4}
                      textAnchor="end"
                      className={TICK}
                    >
                      {fmtUsdShort(t)}
                    </text>
                  </g>
                ))}
                {xt.map((t) => (
                  <text
                    key={t}
                    x={x(t)}
                    y={h - m.b + 18}
                    textAnchor="middle"
                    className={TICK}
                  >
                    {t}
                  </text>
                ))}
                <text
                  x={(m.l + w - m.r) / 2}
                  y={h - 6}
                  textAnchor="middle"
                  className={AXIS_LABEL}
                >
                  Years of saving
                </text>
                <path d={area(balPts)} className="fill-ink/15" />
                <path d={area(contribPts)} className="fill-accent/35" />
                <polyline
                  points={balPts.join(" ")}
                  fill="none"
                  className="stroke-ink"
                  strokeWidth={2.25}
                />
                <line
                  x1={m.l}
                  x2={w - m.r}
                  y1={y(s.target)}
                  y2={y(s.target)}
                  className="stroke-accent"
                  strokeWidth={1.5}
                  strokeDasharray="6 4"
                />
                <text
                  x={m.l + 6}
                  y={y(s.target) - 6}
                  className="fill-accent text-[12px] font-semibold"
                >
                  {w < 520
                    ? "$1M"
                    : `$1 million ${real ? "(today's dollars)" : "(future dollars)"}`}
                </text>
                {cross ? (
                  <g>
                    <circle
                      cx={x(cross)}
                      cy={y(rows[cross - 1].balance / defl(cross))}
                      r={4.5}
                      className="fill-accent"
                    />
                    <text
                      x={Math.min(x(cross), w - m.r - 4)}
                      y={y(rows[cross - 1].balance / defl(cross)) - 10}
                      textAnchor={x(cross) > w * 0.7 ? "end" : "middle"}
                      className={KEY}
                    >
                      Year {cross}
                    </text>
                  </g>
                ) : null}
              </>
            );
          }}
        </ChartFrame>
        <Legend
          items={[
            {
              swatch: boxSwatch("bg-accent/35"),
              label: "Money you (and any match) put in",
            },
            { swatch: boxSwatch("bg-ink/15"), label: "Growth on that money" },
            { swatch: lineSwatch("stroke-ink"), label: "Total balance" },
          ]}
        />

        <StatGrid cols={4} className="mt-6">
          <Stat
            emphasis
            label="First $1M (future $)"
            value={yNom ? `Year ${yNom}` : "Not reached"}
            sub={
              yNom
                ? `Worth ${fmtUsd(1e6 / (1 + s.inflation) ** yNom)} in today's money`
                : `Final: ${fmtUsd(last.balance)}`
            }
          />
          <Stat
            label="First $1M (today's $)"
            value={yReal ? `Year ${yReal}` : "Not reached"}
            sub={`Final: ${fmtUsd(last.balanceReal)}`}
          />
          <Stat
            label="Salary earned in total"
            value={fmtUsdShort(last.cumSalary)}
            sub={`You invested ${fmtUsd(last.cumContrib)} of it (with match)`}
          />
          <Stat
            label="Share of final balance that is growth"
            value={fmtPct(growthShare, 0)}
            sub={`Net return after fees ${fmtPct(netGrowth, 2)}; real ${fmtPct(realRate(netGrowth, s.inflation), 2)}`}
          />
        </StatGrid>
        {negative ? (
          <p className="mt-3 text-sm text-accent">
            Fees exceed the return you set, so the balance shrinks each year
            apart from new savings.
          </p>
        ) : null}
        {s.saveRate === 0 ? (
          <p className="mt-3 text-sm text-ink-muted">
            With nothing saved, nothing compounds: the balance stays at zero.
          </p>
        ) : null}
      </div>
    </Figure>
  );
}

/* ------------------------------------------ Figure: what a million buys */

function PurchasingPower() {
  const rates = [0.02, 0.025, 0.03, 0.04];
  const N = 50;
  return (
    <Figure
      idPrefix={`${P}-pp`}
      number={NUM.pp}
      title="What $1 million received in the future buys in today's money"
      evidence={["FORMAL MODEL"]}
      note={
        <>
          Purchasing power = $1,000,000 ÷ (1 + inflation)ⁿ. Constant inflation
          rates are illustrative; actual US CPI inflation averaged 3.04% a year
          from 1928 to 2025 (Damodaran/FRED data), with large swings between
          decades.
        </>
      }
    >
      <ChartFrame
        label={`Four falling curves. After 40 years, $1 million buys what ${rates.map((r) => `${fmtUsd(1e6 / (1 + r) ** 40)} at ${fmtPct(r)}`).join(", ")} buys today.`}
        height={(w) => Math.min(340, Math.max(240, w * 0.5))}
      >
        {(w, h) => {
          const m = { l: 58, r: w < 480 ? 46 : 92, t: 12, b: 40 };
          const x = linear(0, N, m.l, w - m.r);
          const y = linear(0, 1e6, h - m.b, m.t);
          return (
            <>
              {niceTicks(0, 1e6, 4).map((t) => (
                <g key={t}>
                  <line
                    x1={m.l}
                    x2={w - m.r}
                    y1={y(t)}
                    y2={y(t)}
                    className="stroke-line"
                  />
                  <text
                    x={m.l - 6}
                    y={y(t) + 4}
                    textAnchor="end"
                    className={TICK}
                  >
                    {fmtUsdShort(t)}
                  </text>
                </g>
              ))}
              {[0, 10, 20, 30, 40, 50].map((t) => (
                <text
                  key={t}
                  x={x(t)}
                  y={h - m.b + 18}
                  textAnchor="middle"
                  className={TICK}
                >
                  {t}
                </text>
              ))}
              <text
                x={(m.l + w - m.r) / 2}
                y={h - 6}
                textAnchor="middle"
                className={AXIS_LABEL}
              >
                Years until the $1 million is received
              </text>
              <line
                x1={x(40)}
                x2={x(40)}
                y1={m.t}
                y2={h - m.b}
                className="stroke-line-strong"
                strokeDasharray="3 4"
              />
              {rates.map((r, i) => {
                const pts = Array.from(
                  { length: N + 1 },
                  (_, t) => `${x(t)},${y(1e6 / (1 + r) ** t)}`,
                );
                const end = 1e6 / (1 + r) ** N;
                return (
                  <g key={r}>
                    <polyline
                      points={pts.join(" ")}
                      fill="none"
                      className={i === 1 ? "stroke-accent" : "stroke-ink-muted"}
                      strokeWidth={i === 1 ? 2.5 : 1.5}
                    />
                    <text
                      x={x(N) + 6}
                      y={y(end) + 4 + (i === 3 ? 6 : i === 0 ? -4 : 0)}
                      className={cn(
                        "text-[12px]",
                        i === 1
                          ? "fill-accent font-semibold"
                          : "fill-ink-muted",
                      )}
                    >
                      {fmtPct(r)}
                    </text>
                  </g>
                );
              })}
              <text x={x(40) + 6} y={y(1e6 / 1.025 ** 40) - 8} className={NOTE}>
                {fmtUsdShort(1e6 / 1.025 ** 40)} at 2.5%
              </text>
            </>
          );
        }}
      </ChartFrame>
    </Figure>
  );
}

/* ------------------------------------ Interactive: savings rate → freedom */

function SavingsRate() {
  const [s, setS] = useState(0.15);
  const [r, setR] = useState(0.045);
  const [wr, setWr] = useState(0.04);
  const n = yearsToIndependence(s, r, wr);
  const curve = useMemo(() => {
    const pts: { s: number; n: number }[] = [];
    for (let k = 2; k <= 80; k++)
      pts.push({ s: k / 100, n: yearsToIndependence(k / 100, r, wr) });
    return pts;
  }, [r, wr]);
  return (
    <Figure
      idPrefix={`${P}-fi`}
      number={NUM.fi}
      kind="Interactive"
      title="The savings rate works twice: years of saving until the portfolio could replace your spending"
      evidence={["FORMAL MODEL"]}
      note={
        <>
          Assumes income is constant in real terms, you spend everything you do
          not save, the portfolio earns a constant real return, and "enough"
          means spending ÷ portfolio = the withdrawal rate. Ignores taxes,
          pensions and Social Security, which shorten the answer, and fees and
          bad sequences, which lengthen it. A sketch of the mechanism, not a
          retirement plan.
        </>
      }
    >
      <ControlGrid>
        <SliderField
          label="Savings rate"
          value={s}
          min={0.01}
          max={0.8}
          step={0.01}
          onChange={setS}
          format={(v) => fmtPct(v, 0)}
          unit="%"
          inputScale={100}
        />
        <SliderField
          label="Real return"
          value={r}
          min={0}
          max={0.08}
          step={0.0025}
          onChange={setR}
          format={(v) => fmtPct(v, 2)}
          unit="%"
          inputScale={100}
        />
        <SliderField
          label="Withdrawal rate"
          value={wr}
          min={0.025}
          max={0.06}
          step={0.0025}
          onChange={setWr}
          format={(v) => fmtPct(v, 2)}
          unit="%"
          inputScale={100}
        />
      </ControlGrid>
      <StatGrid className="mt-5">
        <Stat
          emphasis
          label="Years of saving needed"
          value={Number.isFinite(n) ? n.toFixed(1) : "Never"}
        />
        <Stat
          label="Portfolio needed"
          value={`${((1 - s) / wr).toFixed(1)}× pay`}
          sub="Spending ÷ withdrawal rate"
        />
        <Stat
          label="Saved each year"
          value={`${(s * 100).toFixed(0)}% of pay`}
          sub={`${(s / (1 - s)).toFixed(2)} years of spending per year`}
        />
      </StatGrid>
      <div className="mt-5">
        <ChartFrame
          label={`Curve of years needed against savings rate. At ${fmtPct(s, 0)} it is ${Number.isFinite(n) ? n.toFixed(1) : "infinite"} years.`}
          height={(w) => Math.min(320, Math.max(230, w * 0.48))}
        >
          {(w, h) => {
            const m = { l: 44, r: 14, t: 12, b: 40 };
            const x = linear(0, 0.8, m.l, w - m.r);
            const yMax = 80;
            const y = linear(0, yMax, h - m.b, m.t);
            const pts = curve
              .filter((p) => p.n <= yMax)
              .map((p) => `${x(p.s)},${y(p.n)}`);
            return (
              <>
                {[0, 20, 40, 60, 80].map((t) => (
                  <g key={t}>
                    <line
                      x1={m.l}
                      x2={w - m.r}
                      y1={y(t)}
                      y2={y(t)}
                      className="stroke-line"
                    />
                    <text
                      x={m.l - 6}
                      y={y(t) + 4}
                      textAnchor="end"
                      className={TICK}
                    >
                      {t}
                    </text>
                  </g>
                ))}
                {[0, 0.2, 0.4, 0.6, 0.8].map((t) => (
                  <text
                    key={t}
                    x={x(t)}
                    y={h - m.b + 18}
                    textAnchor="middle"
                    className={TICK}
                  >
                    {Math.round(t * 100)}%
                  </text>
                ))}
                <text
                  x={(m.l + w - m.r) / 2}
                  y={h - 6}
                  textAnchor="middle"
                  className={AXIS_LABEL}
                >
                  Savings rate (share of take-home pay)
                </text>
                <text x={m.l + 4} y={m.t + 10} className={AXIS_LABEL}>
                  Years
                </text>
                <polyline
                  points={pts.join(" ")}
                  fill="none"
                  className="stroke-ink"
                  strokeWidth={2.25}
                />
                {Number.isFinite(n) && n <= yMax ? (
                  <g>
                    <line
                      x1={x(s)}
                      x2={x(s)}
                      y1={y(0)}
                      y2={y(n)}
                      className="stroke-accent"
                      strokeDasharray="4 4"
                    />
                    <circle cx={x(s)} cy={y(n)} r={5} className="fill-accent" />
                    <text
                      x={x(s) + (x(s) > w * 0.7 ? -8 : 8)}
                      y={y(n) - 8}
                      textAnchor={x(s) > w * 0.7 ? "end" : "start"}
                      className={KEY}
                    >
                      {n.toFixed(1)} years
                    </text>
                  </g>
                ) : null}
              </>
            );
          }}
        </ChartFrame>
      </div>
    </Figure>
  );
}

/* ----------------------------------------- Interactive: history replay */

const DATA = returns as {
  years: number[];
  stocks: number[];
  bonds: number[];
  cpi: number[];
};
const LAST_YEAR = DATA.years[DATA.years.length - 1];

function HistoryReplay() {
  const [save, setSave] = useState(0.15);
  const [stock, setStock] = useState(1);
  const [horizon, setHorizon] = useState(40);
  const starts = DATA.years.filter((y) => y + horizon - 1 <= LAST_YEAR);
  const [start, setStart] = useState(1966);
  const startYear = clamp(start, starts[0], starts[starts.length - 1]);
  const finals = useMemo(
    () =>
      starts.map((y) => ({
        y,
        w: historicalReplay(DATA, y, horizon, save, stock).at(-1)!.wealth,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [save, stock, horizon],
  );
  const sorted = [...finals].sort((a, b) => a.w - b.w);
  const worst = sorted[0];
  const best = sorted[sorted.length - 1];
  const med = quantile(
    finals.map((f) => f.w),
    0.5,
  );
  const chosen = finals.find((f) => f.y === startYear)!;
  const path = historicalReplay(DATA, startYear, horizon, save, stock);
  return (
    <Figure
      idPrefix={`${P}-hist`}
      number={NUM.history}
      kind="Interactive"
      title="Every US career since 1928: what steady saving became, by the year you started"
      evidence={["EMPIRICAL", "FORMAL MODEL"]}
      note={
        <>
          Actual annual US returns, 1928–{LAST_YEAR}: S&P 500 with dividends and
          10-year Treasury bonds, deflated by CPI-U (A. Damodaran, NYU Stern,
          histretSP; CPI from FRED). Salary constant in real terms;
          contributions at year end; rebalanced yearly; no fees, taxes or missed
          contributions. Windows overlap, so they are not independent trials,
          and the US was one of history's best-performing markets.
        </>
      }
    >
      <ControlGrid max={2}>
        <SliderField
          label="Share of pay invested"
          value={save}
          min={0.01}
          max={0.4}
          step={0.01}
          onChange={setSave}
          format={(v) => fmtPct(v, 0)}
          unit="%"
          inputScale={100}
        />
        <SliderField
          label="Stocks in the portfolio (rest in bonds)"
          value={stock}
          min={0}
          max={1}
          step={0.1}
          onChange={setStock}
          format={(v) => fmtPct(v, 0)}
          unit="%"
          inputScale={100}
        />
        <SliderField
          label="Career length"
          value={horizon}
          min={20}
          max={50}
          step={1}
          onChange={(v) => setHorizon(Math.round(v))}
          format={(v) => `${v} years`}
          unit="years"
        />
        <SliderField
          label="Highlight the career starting in"
          value={startYear}
          min={starts[0]}
          max={starts[starts.length - 1]}
          step={1}
          onChange={(v) => setStart(Math.round(v))}
          format={(v) => `${v}–${v + horizon - 1}`}
          unit="year"
        />
      </ControlGrid>
      <StatGrid cols={4} className="mt-5">
        <Stat
          emphasis
          label={`Started ${startYear}`}
          value={`${chosen.w.toFixed(1)}× salary`}
          sub={`Ended ${startYear + horizon - 1}, in real terms`}
        />
        <Stat
          label="Worst start"
          value={`${worst.w.toFixed(1)}×`}
          sub={`${worst.y}–${worst.y + horizon - 1}`}
        />
        <Stat
          label="Median start"
          value={`${med.toFixed(1)}×`}
          sub={`${finals.length} overlapping careers`}
        />
        <Stat
          label="Best start"
          value={`${best.w.toFixed(1)}×`}
          sub={`${best.y}–${best.y + horizon - 1}`}
        />
      </StatGrid>
      <p className="mt-3 text-sm text-ink-muted">
        You paid in {(save * horizon).toFixed(1)}× salary in total. On a $64,064
        salary, {chosen.w.toFixed(1)}× is {fmtUsd(chosen.w * 64064)} in today's
        money.
      </p>
      <div className="mt-5">
        <ChartFrame
          label={`Bar for each start year from ${starts[0]} to ${starts[starts.length - 1]}: final real wealth in multiples of salary. Worst ${worst.y} at ${worst.w.toFixed(1)}, best ${best.y} at ${best.w.toFixed(1)}, median ${med.toFixed(1)}.`}
          height={(w) => Math.min(320, Math.max(230, w * 0.45))}
        >
          {(w, h) => {
            const m = { l: 40, r: 10, t: 14, b: 40 };
            const maxW = Math.max(...finals.map((f) => f.w)) * 1.08;
            const bw = (w - m.l - m.r) / finals.length;
            const y = linear(0, maxW, h - m.b, m.t);
            return (
              <>
                {niceTicks(0, maxW, 4).map((t) => (
                  <g key={t}>
                    <line
                      x1={m.l}
                      x2={w - m.r}
                      y1={y(t)}
                      y2={y(t)}
                      className="stroke-line"
                    />
                    <text
                      x={m.l - 6}
                      y={y(t) + 4}
                      textAnchor="end"
                      className={TICK}
                    >
                      {t}×
                    </text>
                  </g>
                ))}
                {finals.map((f, i) => (
                  <rect
                    key={f.y}
                    x={m.l + i * bw + 0.5}
                    y={y(f.w)}
                    width={Math.max(1, bw - 1)}
                    height={y(0) - y(f.w)}
                    className={
                      f.y === startYear ? "fill-accent" : "fill-ink-muted/55"
                    }
                  />
                ))}
                <line
                  x1={m.l}
                  x2={w - m.r}
                  y1={y(save * horizon)}
                  y2={y(save * horizon)}
                  className="stroke-ink"
                  strokeDasharray="5 4"
                />
                <text
                  x={w - m.r - 4}
                  y={y(save * horizon) - 6}
                  textAnchor="end"
                  className="fill-ink stroke-paper text-[13px]"
                  strokeWidth={5}
                  style={{ paintOrder: "stroke" }}
                >
                  Money paid in: {(save * horizon).toFixed(1)}× salary
                </text>
                {finals
                  .filter((f) => f.y % 10 === 0)
                  .map((f) => (
                    <text
                      key={f.y}
                      x={m.l + finals.indexOf(f) * bw + bw / 2}
                      y={h - m.b + 18}
                      textAnchor="middle"
                      className={TICK}
                    >
                      {f.y}
                    </text>
                  ))}
                <text
                  x={(m.l + w - m.r) / 2}
                  y={h - 6}
                  textAnchor="middle"
                  className={AXIS_LABEL}
                >
                  First year of the career
                </text>
              </>
            );
          }}
        </ChartFrame>
        <ChartFrame
          label={`Path of the career that started in ${startYear}: real wealth in multiples of salary, year by year.`}
          height={() => 170}
        >
          {(w, h) => {
            const m = { l: 40, r: 10, t: 22, b: 28 };
            const x = linear(
              path[0].year - 1,
              path[path.length - 1].year,
              m.l,
              w - m.r,
            );
            const maxW = Math.max(1, ...path.map((p) => p.wealth)) * 1.1;
            const y = linear(0, maxW, h - m.b, m.t);
            const pts = [
              `${x(path[0].year - 1)},${y(0)}`,
              ...path.map((p) => `${x(p.year)},${y(p.wealth)}`),
            ];
            return (
              <>
                <text x={m.l} y={12} className="fill-ink-muted text-[12px]">
                  The {startYear} career, year by year (real wealth ÷ salary)
                </text>
                {niceTicks(0, maxW, 3).map((t) => (
                  <g key={t}>
                    <line
                      x1={m.l}
                      x2={w - m.r}
                      y1={y(t)}
                      y2={y(t)}
                      className="stroke-line"
                    />
                    <text
                      x={m.l - 6}
                      y={y(t) + 4}
                      textAnchor="end"
                      className={TICK}
                    >
                      {t}×
                    </text>
                  </g>
                ))}
                <polyline
                  points={pts.join(" ")}
                  fill="none"
                  className="stroke-accent"
                  strokeWidth={2.25}
                />
                {[
                  path[0].year,
                  path[Math.floor(path.length / 2)].year,
                  path[path.length - 1].year,
                ].map((yr, i) => (
                  <text
                    key={yr}
                    x={x(yr)}
                    y={h - 8}
                    textAnchor={i === 0 ? "start" : i === 2 ? "end" : "middle"}
                    className={TICK}
                  >
                    {yr}
                  </text>
                ))}
              </>
            );
          }}
        </ChartFrame>
      </div>
    </Figure>
  );
}

/* ------------------------------------------- Interactive: the fee leak */

function FeeLeak() {
  const [feeA, setFeeA] = useState(0.0005);
  const [feeB, setFeeB] = useState(0.01);
  const [r, setR] = useState(0.07);
  const n = 40;
  const g = 0.03;
  const lossA = feeDragShare(r, feeA, n, g);
  const lossB = feeDragShare(r, feeB, n, g);
  const base = 0.15 * 64064;
  const gross = fvGrowingAnnuity(base, r, g, n);
  return (
    <Figure
      idPrefix={`${P}-fee`}
      number={NUM.fees}
      kind="Interactive"
      title="The leak you never see on a statement: the share of a 40-year balance consumed by annual fees"
      evidence={["FORMAL MODEL"]}
      note={
        <>
          Contributions start at $9,610 a year (15% of $64,064) and rise 3% a
          year; the fee is subtracted from the return every year. Share lost = 1
          − FV(after fees) ÷ FV(before fees). Hypothetical; the fee levels are
          illustrative, not quotes for any product.
        </>
      }
    >
      <ControlGrid>
        <SliderField
          label="Low-cost option: annual fee"
          value={feeA}
          min={0}
          max={0.03}
          step={0.0005}
          onChange={setFeeA}
          format={(v) => fmtPct(v, 2)}
          unit="%"
          inputScale={100}
        />
        <SliderField
          label="Higher-cost option: annual fee"
          value={feeB}
          min={0}
          max={0.03}
          step={0.0005}
          onChange={setFeeB}
          format={(v) => fmtPct(v, 2)}
          unit="%"
          inputScale={100}
        />
        <SliderField
          label="Return before fees"
          value={r}
          min={0.01}
          max={0.12}
          step={0.0025}
          onChange={setR}
          format={(v) => fmtPct(v, 2)}
          unit="%"
          inputScale={100}
        />
      </ControlGrid>
      <StatGrid className="mt-5">
        <Stat
          label={`Lost at ${fmtPct(feeA, 2)}`}
          value={fmtPct(lossA, 1)}
          sub={`${fmtUsd(gross * lossA)} of ${fmtUsd(gross)}`}
        />
        <Stat
          emphasis
          label={`Lost at ${fmtPct(feeB, 2)}`}
          value={fmtPct(lossB, 1)}
          sub={`${fmtUsd(gross * lossB)} of ${fmtUsd(gross)}`}
        />
        <Stat
          label="Difference after 40 years"
          value={fmtUsd(gross * Math.abs(lossB - lossA))}
          sub="In future dollars"
        />
      </StatGrid>
      <div className="mt-5">
        <ChartFrame
          label={`Share of the balance lost to fees grows with time: after ${n} years, ${fmtPct(lossA)} at the low fee and ${fmtPct(lossB)} at the high fee.`}
          height={(w) => Math.min(300, Math.max(220, w * 0.42))}
        >
          {(w, h) => {
            const m = { l: 44, r: 16, t: 12, b: 40 };
            const x = linear(0, n, m.l, w - m.r);
            const maxL = Math.max(
              0.05,
              feeDragShare(r, Math.max(feeA, feeB), n, g) * 1.15,
            );
            const y = linear(0, maxL, h - m.b, m.t);
            const series = (f: number) =>
              Array.from(
                { length: n },
                (_, k) => `${x(k + 1)},${y(feeDragShare(r, f, k + 1, g))}`,
              ).join(" ");
            return (
              <>
                {niceTicks(0, maxL, 4).map((t) => (
                  <g key={t}>
                    <line
                      x1={m.l}
                      x2={w - m.r}
                      y1={y(t)}
                      y2={y(t)}
                      className="stroke-line"
                    />
                    <text
                      x={m.l - 6}
                      y={y(t) + 4}
                      textAnchor="end"
                      className={TICK}
                    >
                      {Math.round(t * 100)}%
                    </text>
                  </g>
                ))}
                {[0, 10, 20, 30, 40].map((t) => (
                  <text
                    key={t}
                    x={x(t)}
                    y={h - m.b + 18}
                    textAnchor="middle"
                    className={TICK}
                  >
                    {t}
                  </text>
                ))}
                <text
                  x={(m.l + w - m.r) / 2}
                  y={h - 6}
                  textAnchor="middle"
                  className={AXIS_LABEL}
                >
                  Years invested
                </text>
                <polyline
                  points={series(feeB)}
                  fill="none"
                  className="stroke-accent"
                  strokeWidth={2.5}
                />
                <polyline
                  points={series(feeA)}
                  fill="none"
                  className="stroke-ink-muted"
                  strokeWidth={2}
                />
              </>
            );
          }}
        </ChartFrame>
        <Legend
          items={[
            {
              swatch: lineSwatch("stroke-ink-muted"),
              label: `${fmtPct(feeA, 2)} a year`,
            },
            {
              swatch: lineSwatch("stroke-accent"),
              label: `${fmtPct(feeB, 2)} a year`,
            },
          ]}
        />
      </div>
    </Figure>
  );
}

/* --------------------------------------- Interactive: range of outcomes */

function Uncertainty() {
  const [mu, setMu] = useState(0.06);
  const [sigma, setSigma] = useState(0.17);
  const [save, setSave] = useState(0.15);
  const years = 40;
  const trials = 2000;
  const paths = useMemo(
    () =>
      monteCarloReal({
        salary0Real: 64064,
        years,
        saveRate: save,
        realRaise: 0.0049,
        muReal: mu,
        sigma,
        fee: 0.001,
        trials,
        seed: 7,
      }),
    [mu, sigma, save],
  );
  const bands = useMemo(() => {
    const out: { t: number; p10: number; p50: number; p90: number }[] = [];
    for (let t = 1; t <= years; t++) {
      const col = paths.map((p) => p[t - 1]);
      out.push({
        t,
        p10: quantile(col, 0.1),
        p50: quantile(col, 0.5),
        p90: quantile(col, 0.9),
      });
    }
    return out;
  }, [paths]);
  const finals = paths.map((p) => p[years - 1]);
  const pMillion = finals.filter((v) => v >= 1e6).length / trials;
  const last = bands[bands.length - 1];
  return (
    <Figure
      idPrefix={`${P}-mc`}
      number={NUM.uncertainty}
      kind="Interactive"
      title="Same saver, same average return, different luck: the spread of 2,000 simulated careers"
      evidence={["FORMAL MODEL"]}
      note={
        <>
          Monte Carlo with a fixed seed (reproducible). Real returns drawn
          independently each year from a lognormal distribution with the
          arithmetic mean and standard deviation you set, minus a 0.10% fee;
          real pay rises 0.49% a year (3% raises, 2.5% inflation). Independence
          understates the real-world clustering of bad years, and no
          distribution here is a forecast.
        </>
      }
    >
      <ControlGrid>
        <SliderField
          label="Average real return (arithmetic)"
          value={mu}
          min={0}
          max={0.09}
          step={0.0025}
          onChange={setMu}
          format={(v) => fmtPct(v, 2)}
          unit="%"
          inputScale={100}
        />
        <SliderField
          label="Volatility (s.d. of yearly returns)"
          value={sigma}
          min={0}
          max={0.3}
          step={0.01}
          onChange={setSigma}
          format={(v) => fmtPct(v, 0)}
          unit="%"
          inputScale={100}
        />
        <SliderField
          label="Share of pay invested"
          value={save}
          min={0.01}
          max={0.4}
          step={0.01}
          onChange={setSave}
          format={(v) => fmtPct(v, 0)}
          unit="%"
          inputScale={100}
        />
      </ControlGrid>
      <StatGrid cols={4} className="mt-5">
        <Stat
          emphasis
          label="Reach $1M (today's $)"
          value={fmtPct(pMillion, 0)}
          sub="Share of simulated careers"
        />
        <Stat label="Unlucky (10th pct.)" value={fmtUsdShort(last.p10)} />
        <Stat label="Median" value={fmtUsdShort(last.p50)} />
        <Stat label="Lucky (90th pct.)" value={fmtUsdShort(last.p90)} />
      </StatGrid>
      <div className="mt-5">
        <ChartFrame
          label={`Fan chart over 40 years. Final real balance: 10th percentile ${fmtUsd(last.p10)}, median ${fmtUsd(last.p50)}, 90th percentile ${fmtUsd(last.p90)}.`}
          height={(w) => Math.min(340, Math.max(240, w * 0.5))}
        >
          {(w, h) => {
            const m = { l: 58, r: 14, t: 12, b: 40 };
            const x = linear(0, years, m.l, w - m.r);
            const maxV = Math.max(1.1e6, last.p90 * 1.05);
            const y = linear(0, maxV, h - m.b, m.t);
            const up = bands.map((b) => `${x(b.t)},${y(b.p90)}`);
            const dn = [...bands].reverse().map((b) => `${x(b.t)},${y(b.p10)}`);
            return (
              <>
                {niceTicks(0, maxV, 5).map((t) => (
                  <g key={t}>
                    <line
                      x1={m.l}
                      x2={w - m.r}
                      y1={y(t)}
                      y2={y(t)}
                      className="stroke-line"
                    />
                    <text
                      x={m.l - 6}
                      y={y(t) + 4}
                      textAnchor="end"
                      className={TICK}
                    >
                      {fmtUsdShort(t)}
                    </text>
                  </g>
                ))}
                {[0, 10, 20, 30, 40].map((t) => (
                  <text
                    key={t}
                    x={x(t)}
                    y={h - m.b + 18}
                    textAnchor="middle"
                    className={TICK}
                  >
                    {t}
                  </text>
                ))}
                <text
                  x={(m.l + w - m.r) / 2}
                  y={h - 6}
                  textAnchor="middle"
                  className={AXIS_LABEL}
                >
                  Years of saving
                </text>
                <path
                  d={`M${x(0)},${y(0)} L${up.join(" L")} L${dn.join(" L")} Z`}
                  className="fill-accent/20"
                />
                <polyline
                  points={[
                    `${x(0)},${y(0)}`,
                    ...bands.map((b) => `${x(b.t)},${y(b.p50)}`),
                  ].join(" ")}
                  fill="none"
                  className="stroke-ink"
                  strokeWidth={2.25}
                />
                <line
                  x1={m.l}
                  x2={w - m.r}
                  y1={y(1e6)}
                  y2={y(1e6)}
                  className="stroke-accent"
                  strokeDasharray="6 4"
                  strokeWidth={1.5}
                />
                <text
                  x={m.l + 6}
                  y={y(1e6) - 6}
                  className="fill-accent text-[12px] font-semibold"
                >
                  $1 million in today's dollars
                </text>
              </>
            );
          }}
        </ChartFrame>
        <Legend
          items={[
            {
              swatch: boxSwatch("bg-accent/20"),
              label: "Middle 80% of outcomes (10th to 90th percentile)",
            },
            { swatch: lineSwatch("stroke-ink"), label: "Median outcome" },
          ]}
        />
      </div>
    </Figure>
  );
}

/* ----------------------------- Interactive: Stanley's wealth benchmark */

function WealthBenchmark() {
  const [age, setAge] = useState(45);
  const [income, setIncome] = useState(82200);
  const [nw, setNw] = useState(250000);
  const enw = stanleyExpectedNetWorth(age, income);
  const ratio = enw > 0 ? nw / enw : 0;
  const verdict =
    ratio >= 2
      ? "Prodigious accumulator (PAW)"
      : ratio <= 0.5
        ? "Under accumulator (UAW)"
        : "Average accumulator (AAW)";
  return (
    <Figure
      idPrefix={`${P}-enw`}
      number={NUM.benchmark}
      kind="Interactive"
      title="Stanley and Danko's yardstick: net worth judged against age and income, not against a round number"
      evidence={["PRACTITIONER", "FORMAL MODEL"]}
      note={
        <>
          Rule from The Millionaire Next Door (1996): expected net worth = age ×
          realized pretax annual household income ÷ 10, excluding inheritances;
          a PAW holds at least twice the expected figure, a UAW half or less. A
          rule of thumb fitted to 1990s US survey respondents, not a validated
          benchmark for any individual. Default income: SCF 2025 real median
          family income.
        </>
      }
    >
      <ControlGrid>
        <SliderField
          label="Age"
          value={age}
          min={20}
          max={80}
          step={1}
          onChange={(v) => setAge(Math.round(v))}
          format={(v) => `${v}`}
          unit="years"
        />
        <SliderField
          label="Pretax household income"
          value={income}
          min={10000}
          max={500000}
          step={1000}
          onChange={setIncome}
          format={fmtUsd}
          unit="USD/yr"
        />
        <SliderField
          label="Your net worth"
          value={nw}
          min={-200000}
          max={5000000}
          step={5000}
          onChange={setNw}
          format={fmtUsd}
          unit="USD"
        />
      </ControlGrid>
      <StatGrid className="mt-5">
        <Stat
          label="Expected net worth"
          value={fmtUsd(enw)}
          sub={`${age} × ${fmtUsd(income)} ÷ 10`}
        />
        <Stat
          label="Your ratio"
          value={`${ratio.toFixed(2)}×`}
          sub="Net worth ÷ expected"
        />
        <Stat
          emphasis
          label="Stanley & Danko's label"
          value={<span className="text-xl">{verdict}</span>}
        />
      </StatGrid>
    </Figure>
  );
}

/* ----------------------------------------------- Figure: the sequence */

const STEPS = [
  {
    k: "1",
    t: "Stop the bleeding",
    d: "A cash buffer for emergencies; no new high-interest consumer debt. A 20% card rate outruns any plausible portfolio.",
  },
  {
    k: "2",
    t: "Take the free money",
    d: "Contribute at least enough to collect any employer match: an immediate return no market offers.",
  },
  {
    k: "3",
    t: "Fix the rate, not the amount",
    d: "Choose a savings percentage and automate it on payday, so raises raise saving without a decision.",
  },
  {
    k: "4",
    t: "Own, cheaply and broadly",
    d: "Diversified, low-cost funds in the most tax-favoured accounts available; costs are the one return you control.",
  },
  {
    k: "5",
    t: "Protect the plan from yourself",
    d: "Decide in advance what you will do in a crash; rebalance by rule; check yearly, not daily.",
  },
  {
    k: "6",
    t: "Measure in real terms",
    d: "Track net worth against your own spending and Stanley’s age-and-income yardstick, in today’s dollars.",
  },
];

function Sequence() {
  return (
    <Figure
      idPrefix={`${P}-seq`}
      number={NUM.sequence}
      title="An order of operations for a salaried saver"
      evidence={["SYNTHESIS", "PRACTITIONER"]}
      note="Synthesis of the sources' recommendations ordered by this article's own logic (largest certain return first). General education, not personal advice; tax-account rules differ by country."
    >
      <div className="@container">
        <ol className="grid gap-3 @min-[30rem]:grid-cols-2 @min-[46rem]:grid-cols-3">
          {STEPS.map((s) => (
            <li
              key={s.k}
              className="rounded-sm border border-line-strong bg-paper px-4 py-3"
            >
              <p className="text-[0.95rem] font-medium text-ink">
                <span className="label-mono mr-2 text-accent">{s.k}</span>
                {s.t}
              </p>
              <p className="mt-1 text-sm leading-snug text-ink-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------- dispatch */

export function SalaryMillionaireVisual({ id }: { id: string }) {
  switch (id) {
    case "flow":
      return <LifetimeFlow />;
    case "lab":
      return <SalaryLab />;
    case "pp":
      return <PurchasingPower />;
    case "fi":
      return <SavingsRate />;
    case "history":
      return <HistoryReplay />;
    case "fees":
      return <FeeLeak />;
    case "uncertainty":
      return <Uncertainty />;
    case "benchmark":
      return <WealthBenchmark />;
    case "sequence":
      return <Sequence />;
    default:
      return null;
  }
}

/* ------------------------------------------------------- Cover illustration */

/**
 * Original cover for the article, drawn from the baseline model (hypothetical
 * Maya: 40 years of pay as a stream of bars, the 15% kept highlighted, and
 * the real balance it becomes, against $1M in today's dollars). Theme-aware:
 * colours come only from design tokens. Decorative summary of Figure 1/3, so
 * it carries an accessible description rather than a caption.
 */
export function SalaryMillionaireCover() {
  const rows = useMemo(() => simulatePath(BASELINE), []);
  const [ref, cw] = useContainerWidth(1200);
  // Labels keep ~11px on screen at phone widths (the SVG scales with its container).
  const fs = Math.max(18, Math.min(40, (11 * 1200) / Math.max(cw, 1)));
  const W = 1200, H = 520, padX = 48;
  const n = rows.length;
  const slot = (W - 2 * padX) / n;
  const maxSal = Math.max(...rows.map((r) => r.salary));
  const barTop = Math.max(40, fs + 16), barH = 180;
  const baseY = H - 40, areaH = 230;
  const yBal = (v: number) => baseY - (v / 1_200_000) * areaH;
  const x = (i: number) => padX + i * slot;
  const area =
    `M ${x(0)} ${baseY} ` +
    rows.map((r, i) => `L ${x(i) + slot / 2} ${yBal(r.balanceReal)}`).join(" ") +
    ` L ${x(n - 1) + slot} ${yBal(rows[n - 1].balanceReal)} L ${x(n - 1) + slot} ${baseY} Z`;
  const last = rows[n - 1];
  return (
    <figure className="mt-10" ref={ref}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-labelledby="sm-cover-desc"
        className="block h-auto w-full rounded-sm border border-line bg-paper"
      >
        <desc id="sm-cover-desc">
          Illustration of a hypothetical 40-year career: forty bars of yearly pay, totalling
          {` ${fmtUsd(last.cumSalary)}`}, with the 15% saved each year highlighted; below,
          the savings grow into a balance worth {fmtUsd(last.balanceReal)} in today's dollars,
          reaching the $1 million line only in the final year.
        </desc>
        {rows.map((r, i) => {
          const h = (r.salary / maxSal) * barH;
          const kept = h * BASELINE.saveRate;
          return (
            <g key={r.t}>
              <rect x={x(i) + 2} y={barTop + barH - h} width={slot - 4} height={h - kept} className="fill-line-strong" opacity={0.55} />
              <rect x={x(i) + 2} y={barTop + barH - kept} width={slot - 4} height={kept} className="fill-accent" />
              <line
                x1={x(i) + slot / 2}
                x2={x(i) + slot / 2}
                y1={barTop + barH + 4}
                y2={yBal(r.balanceReal) - 2}
                className="stroke-accent"
                strokeWidth={1}
                opacity={0.25}
              />
            </g>
          );
        })}
        <path d={area} className="fill-accent-soft stroke-accent" strokeWidth={2.5} />
        <line x1={padX} x2={W - padX} y1={yBal(1_000_000)} y2={yBal(1_000_000)} className="stroke-ink" strokeDasharray="6 6" strokeWidth={1.25} />
        <text x={padX} y={yBal(1_000_000) + fs * 1.15} className="fill-ink font-mono" fontSize={fs}>
          $1M in today's dollars
        </text>
        <text x={padX} y={barTop - 14} className="fill-ink-muted font-mono" fontSize={fs}>
          40 years of pay · {fmtUsdShort(last.cumSalary)}
        </text>
        <text x={W - padX} y={barTop - 14} textAnchor="end" className="fill-accent font-mono" fontSize={fs}>
          15% kept
        </text>
        <line x1={padX} x2={W - padX} y1={baseY} y2={baseY} className="stroke-line-strong" strokeWidth={1} />
      </svg>
      <figcaption className="mt-2 text-sm text-ink-faint">
        Cover: a hypothetical median-salary career, drawn from the article's baseline model. Illustrative, not a forecast.
      </figcaption>
    </figure>
  );
}
