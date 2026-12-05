import { Check } from "lucide-react";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-5 rounded-6 bg-fill-raised p-5 sm:p-6">
      <h3 className="text-xl">{title}</h3>
      {children}
    </section>
  );
}

function Value({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      key={String(children)}
      className={cn(
        "fb-pop rounded-2 bg-brand px-2.5 py-1 font-bold text-brand-ink tabular-nums",
        className
      )}
    >
      {children}
    </span>
  );
}

const pct = (value: number, min: number, max: number) => (value - min) / (max - min);

export function Range({
  label,
  value,
  unit,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="flex flex-col gap-2">
      <span className="flex items-center justify-between font-semibold">
        {label}
        <Value>
          {value} {unit}
        </Value>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="fb-range"
        style={{ "--pct": pct(value, min, max) } as CSSProperties}
      />
    </label>
  );
}

export function DualRange({
  low,
  high,
  min,
  max,
  unit,
  labels,
  onChange,
}: {
  low: number;
  high: number;
  min: number;
  max: number;
  unit: string;
  labels: [string, string];
  onChange: (low: number, high: number) => void;
}) {
  const lowOnTop = low > (min + max) / 2;
  return (
    <div
      className="fb-dual flex flex-col gap-2"
      style={{ "--lo": pct(low, min, max), "--hi": pct(high, min, max) } as CSSProperties}
    >
      <div className="relative h-8" aria-hidden="true">
        <Value className="fb-dual-lo absolute w-(--chip) text-center">
          {low} {unit}
        </Value>
        <Value className="fb-dual-hi absolute w-(--chip) text-center">
          {high} {unit}
        </Value>
      </div>
      <div className="fb-dual-track relative h-8">
        <input
          type="range"
          aria-label={labels[0]}
          aria-valuetext={`${low} ${unit}`}
          min={min}
          max={max}
          value={low}
          onChange={(e) => {
            const v = Number(e.target.value);
            onChange(v, Math.max(v, high));
          }}
          className={cn("fb-range fb-range-dual", lowOnTop && "z-10")}
        />
        <input
          type="range"
          aria-label={labels[1]}
          aria-valuetext={`${high} ${unit}`}
          min={min}
          max={max}
          value={high}
          onChange={(e) => {
            const v = Number(e.target.value);
            onChange(Math.min(v, low), v);
          }}
          className="fb-range fb-range-dual"
        />
      </div>
    </div>
  );
}

const pop =
  "transition-[background-color,border-color,transform] duration-300 ease-spring-bounce peer-active:scale-90 peer-focus-visible:outline-2 peer-focus-visible:outline-brand peer-focus-visible:outline-offset-2";

export function Tick({
  type = "checkbox",
  className,
  children,
  ...props
}: ComponentProps<"input"> & { type?: "checkbox" | "radio" }) {
  return (
    <label className={cn("flex cursor-pointer gap-3.5", className)}>
      <input type={type} className="peer sr-only" {...props} />
      <span
        aria-hidden="true"
        className={cn(
          "grid size-7 shrink-0 place-items-center border-2 border-border bg-fill-raised text-brand-ink peer-checked:border-brand peer-checked:bg-brand [&>*]:scale-0 [&>*]:transition-transform [&>*]:duration-300 [&>*]:ease-spring-bounce peer-checked:[&>*]:scale-100",
          pop,
          type === "radio" ? "rounded-3" : "rounded-2"
        )}
      >
        {type === "radio" ? (
          <span className="size-2.5 rounded-1 bg-current" />
        ) : (
          <Check className="icon-4 icon-bold" />
        )}
      </span>
      {children}
    </label>
  );
}

export function Switch({
  label,
  help,
  checked,
  onChange,
}: {
  label: string;
  help: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-4 border-border border-t-2 py-4 first:border-t-0 first:pt-0 last:pb-0">
      <span className="flex-1">
        <span className="block font-bold text-lg">{label}</span>
        <span className="block text-ink-dim">{help}</span>
      </span>
      <input
        type="checkbox"
        role="switch"
        aria-checked={checked}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={cn(
          "mt-1 flex h-8 w-14 shrink-0 rounded-3 bg-border p-1 peer-checked:bg-brand peer-checked:[&>span]:translate-x-6 peer-checked:[&_svg]:scale-100",
          pop
        )}
      >
        <span className="grid size-6 place-items-center rounded-2 bg-fill-raised text-brand shadow-sm transition-transform duration-300 ease-spring-bounce">
          <Check className="icon-3.5 icon-bold scale-0 transition-transform duration-300 ease-spring-bounce" />
        </span>
      </span>
    </label>
  );
}

export function Chip({
  active,
  className,
  ...props
}: ComponentProps<"button"> & { active: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "h-11 shrink-0 rounded-4 border-2 px-4 font-semibold text-[15px] transition-[background-color,border-color,transform] duration-300 ease-spring-bounce active:scale-95",
        active
          ? "border-brand bg-brand text-brand-ink"
          : "border-border bg-fill-raised hover:bg-fill",
        className
      )}
      {...props}
    />
  );
}
