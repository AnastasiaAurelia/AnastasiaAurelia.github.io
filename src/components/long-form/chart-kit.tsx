import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { EvidenceLabel } from "@/content/articles/parse-article-markdown";
import { EvidenceTag } from "./article-blocks";
import { cn } from "@/lib/utils";

/**
 * Shared building blocks for native, theme-aware article figures and
 * calculators (finance series). Charts are drawn in CSS pixels at the width
 * of their container so text stays legible on phones; titles and captions live
 * in HTML so nothing is clipped; colours come only from design tokens so light
 * and dark themes both work.
 */

export function useContainerWidth(initial = 640) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(initial);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = () => {
      const next = Math.round(node.getBoundingClientRect().width);
      if (next > 0) setWidth(next);
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}

export function Figure({
  idPrefix,
  number,
  kind = "Figure",
  title,
  evidence,
  note,
  children,
}: {
  idPrefix: string;
  number: number | string;
  kind?: "Figure" | "Interactive";
  title: string;
  evidence: EvidenceLabel[];
  note: ReactNode;
  children: ReactNode;
}) {
  const titleId = `${idPrefix}-title`;
  return (
    <figure
      className="article-figure my-12"
      aria-labelledby={titleId}
      data-figure-number={number}
    >
      <figcaption className="mb-5">
        <span className="label-mono text-accent">
          {kind} {number}
        </span>
        <span
          id={titleId}
          className="mt-2 block font-serif text-lg leading-snug text-ink"
        >
          {title}
        </span>
      </figcaption>
      {children}
      <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-2 border-t border-line pt-3 text-sm leading-relaxed text-ink-muted">
        <span className="flex flex-wrap gap-x-3 gap-y-1">
          {evidence.map((label) => (
            <EvidenceTag key={label} label={label} />
          ))}
        </span>
        <span className="min-w-0 flex-1 basis-64">{note}</span>
      </div>
    </figure>
  );
}

export function ChartFrame({
  label,
  height,
  children,
}: {
  label: string;
  height: (width: number) => number;
  children: (width: number, height: number) => ReactNode;
}) {
  const [ref, width] = useContainerWidth();
  const h = Math.round(height(width));
  return (
    <div ref={ref} className="w-full">
      <svg
        width={width}
        height={h}
        viewBox={`0 0 ${width} ${h}`}
        role="img"
        aria-label={label}
        className="block max-w-full"
      >
        {children(width, h)}
      </svg>
    </div>
  );
}

export function linear(d0: number, d1: number, r0: number, r1: number) {
  return (v: number) => r0 + ((v - d0) / (d1 - d0 || 1)) * (r1 - r0);
}

/** "Nice" axis ticks covering [lo, hi]. */
export function niceTicks(lo: number, hi: number, target = 5): number[] {
  if (!Number.isFinite(lo) || !Number.isFinite(hi) || hi <= lo) return [lo];
  const raw = (hi - lo) / target;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step =
    [1, 2, 2.5, 5, 10].map((k) => k * mag).find((s) => s >= raw) ?? 10 * mag;
  const out: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + step * 1e-9; v += step)
    out.push(Number(v.toFixed(10)));
  return out;
}

export const TICK = "fill-ink-muted text-[12px]";
export const AXIS_LABEL = "fill-ink-muted text-[12px]";
export const NOTE = "fill-ink text-[13px]";
export const KEY = "fill-ink text-[14px] font-semibold";

export function Legend({
  items,
}: {
  items: { swatch: ReactNode; label: ReactNode }[];
}) {
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-ink-muted">
      {items.map((item, index) => (
        <li key={index} className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="inline-flex h-3 w-6 shrink-0 items-center justify-center"
          >
            {item.swatch}
          </span>
          <span>{item.label}</span>
        </li>
      ))}
    </ul>
  );
}

export const lineSwatch = (className: string, dash?: string) => (
  <svg width="24" height="10" aria-hidden="true">
    <line
      x1="1"
      y1="5"
      x2="23"
      y2="5"
      className={className}
      strokeWidth={2.5}
      strokeDasharray={dash}
    />
  </svg>
);
export const boxSwatch = (className: string) => (
  <span className={cn("block h-3 w-5 rounded-[2px]", className)} />
);

const usd0 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function fmtUsd(v: number): string {
  if (!Number.isFinite(v)) return "—";
  return usd0.format(Math.round(v));
}

/** Compact money for axes and tight spaces: $950k, $1.25M. */
export function fmtUsdShort(v: number): string {
  if (!Number.isFinite(v)) return "—";
  const a = Math.abs(v);
  const sign = v < 0 ? "−" : "";
  if (a >= 1e6)
    return `${sign}$${(a / 1e6).toFixed(a >= 1e7 ? 1 : 2).replace(/\.?0+$/, "")}M`;
  if (a >= 1e3) return `${sign}$${Math.round(a / 1e3)}k`;
  return `${sign}$${Math.round(a)}`;
}

export function fmtPct(v: number, digits = 1): string {
  if (!Number.isFinite(v)) return "—";
  return `${(v * 100).toFixed(digits)}%`;
}

/** Typed-field text: integers ≥ 1,000 get thousands separators; others plain. */
function fieldText(v: number, inputScale: number): string {
  const x = Number((v * inputScale).toFixed(6));
  return Number.isInteger(x) && Math.abs(x) >= 1000
    ? x.toLocaleString("en-US")
    : String(x);
}

/** Decimal places implied by a step (0.0025 × 100 → 2). */
function stepDecimals(step: number, inputScale: number): number {
  const s = String(Number((step * inputScale).toFixed(6)));
  return s.includes(".") ? s.split(".")[1].length : 0;
}

/**
 * A labelled slider with a synced, editable numeric field.
 *
 * Layout contract (shared by every finance calculator):
 * - The control is one column: label (wraps freely) above a row of
 *   [slider | number field + unit]; below a 17rem control width (very narrow
 *   phones, 150% zoom) the slider and field stack instead of squeezing. The slider column is minmax(0, 1fr), so
 *   the native range input's ~129px intrinsic width can never push the field
 *   wider than its grid cell (the cause of the original collisions).
 * - The number field is sized in `ch` from the widest value the range can
 *   produce, so long currency values fit; the unit sits inside the same
 *   bordered group so it is visually bound to its number.
 * - There is no separate read-only value badge: the editable field is the
 *   single source of the displayed number; `aria-valuetext` gives screen
 *   readers the formatted value.
 * Place several fields inside <ControlGrid>, which chooses 1/2/3 columns from
 * the width of the figure itself (CSS container queries), not the viewport.
 */
export function SliderField({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format,
  unit,
  hint,
  inputScale = 1,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
  /** Unit shown inside the field group, e.g. "%" or "years". */
  unit?: string;
  hint?: string;
  /** Multiplier between stored value and the typed field (100 for percentages). */
  inputScale?: number;
}) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const commit = (raw: string) => {
    const parsed = Number(raw.replace(/[,$\s]/g, ""));
    if (raw.trim() !== "" && Number.isFinite(parsed)) {
      const v = Math.min(max, Math.max(min, parsed / inputScale));
      onChange(Number((Math.round(v / step) * step).toFixed(10)));
    }
    setDraft(null);
  };
  const shown = draft ?? fieldText(value, inputScale);
  const dec = stepDecimals(step, inputScale);
  const widest = Math.max(
    fieldText(min, inputScale).length,
    fieldText(max, inputScale).length,
    String(Math.trunc(max * inputScale)).length + (dec ? dec + 1 : 0),
  );
  return (
    <div className="slider-field @container grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-2">
      <label
        htmlFor={`${id}-range`}
        className="text-sm leading-snug text-ink [overflow-wrap:anywhere]"
      >
        {label}
      </label>
      {/* Slider and field side by side when the control is at least 17rem wide
          (slider keeps >= ~6.5rem); stacked below that (very narrow phones, high zoom). */}
      <div className="grid grid-cols-1 items-center gap-x-4 gap-y-2 @min-[17rem]:grid-cols-[minmax(0,1fr)_auto]">
        <input
          id={`${id}-range`}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-valuetext={format(value)}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className="calc-range"
        />
        <span className="calc-field justify-self-start @min-[17rem]:justify-self-auto">
          <input
            type="text"
            inputMode="decimal"
            aria-label={`${label}${unit ? ` (${unit})` : ""}`}
            value={shown}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={(e) => commit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter")
                commit((e.target as HTMLInputElement).value);
              if (e.key === "Escape") setDraft(null);
            }}
            style={{ minWidth: `${widest + 1}ch`, width: `${widest + 1}ch` }}
            className="calc-field-input"
          />
          {unit ? (
            <span className="calc-field-unit" aria-hidden="true">
              {unit}
            </span>
          ) : null}
        </span>
      </div>
      {hint ? (
        <p id={`${id}-hint`} className="text-xs leading-snug text-ink-faint">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Responsive grid for SliderFields. Columns follow the figure's own width
 * (container queries): 1 column below 36rem, 2 from 36rem, 3 only from 60rem
 * (each column then keeps ≥ ~18rem). Use `max` to cap the column count.
 */
export function ControlGrid({
  children,
  max = 3,
}: {
  children: ReactNode;
  max?: 1 | 2 | 3;
}) {
  return (
    <div className="@container">
      <div
        className={cn(
          "grid grid-cols-1 gap-x-10 gap-y-6",
          max >= 2 && "@min-[36rem]:grid-cols-2",
          max >= 3 && "@min-[60rem]:grid-cols-3",
        )}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Responsive grid for result <Stat> cards, also container-aware so large
 * currency figures never get squeezed: 1 → 2 (from 30rem) → `cols` (from 46rem).
 */
export function StatGrid({
  children,
  cols = 3,
  className,
}: {
  children: ReactNode;
  cols?: 2 | 3 | 4;
  className?: string;
}) {
  return (
    <div className={cn("@container", className)}>
      <div
        className={cn(
          "grid grid-cols-1 gap-3 @min-[30rem]:grid-cols-2",
          cols === 3 && "@min-[46rem]:grid-cols-3",
          cols === 4 && "@min-[46rem]:grid-cols-4",
        )}
        aria-live="polite"
      >
        {children}
      </div>
    </div>
  );
}

export function Stat({
  label,
  value,
  sub,
  emphasis,
}: {
  label: string;
  value: ReactNode;
  sub?: ReactNode;
  emphasis?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-sm border px-4 py-3",
        emphasis
          ? "border-accent/60 bg-accent-soft"
          : "border-line-strong bg-paper",
      )}
    >
      <p className="label-mono text-ink-muted">{label}</p>
      <p className="mt-1 font-serif text-2xl leading-tight text-ink">{value}</p>
      {sub ? (
        <p className="mt-1 text-xs leading-snug text-ink-muted">{sub}</p>
      ) : null}
    </div>
  );
}

export function Toggle({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex rounded-sm border border-line-strong p-0.5"
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            "label-mono rounded-[2px] px-3 py-1.5 transition-colors",
            value === o.value
              ? "bg-ink text-paper"
              : "text-ink-muted hover:text-ink",
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function ResetButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="label-mono rounded-sm border border-line-strong px-3 py-1.5 text-ink-muted transition-colors hover:text-ink"
    >
      Reset to defaults
    </button>
  );
}
