"use client";

export function QuantityStepper({
  value,
  max,
  onChange,
  labels,
  id,
  name,
}: {
  value: number;
  max: number;
  onChange: (n: number) => void;
  labels: { quantity: string; decrease: string; increase: string };
  id: string;
  name?: string;
}) {
  const btn =
    "inline-flex h-11 w-11 items-center justify-center text-lg font-bold transition-colors hover:bg-fg hover:text-bg disabled:pointer-events-none disabled:opacity-30";
  return (
    <div className="inline-flex items-center border border-line">
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label={`${labels.decrease}${name ? `: ${name}` : ""}`}>
        −
      </button>
      <label htmlFor={id} className="sr-only">
        {labels.quantity}
        {name ? `: ${name}` : ""}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={1}
        max={max}
        value={value}
        onChange={(e) => {
          const n = Math.round(Number(e.target.value));
          if (Number.isFinite(n)) onChange(Math.max(1, Math.min(max, n)));
        }}
        className="h-11 w-12 border-x border-line bg-transparent text-center font-semibold [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={`${labels.increase}${name ? `: ${name}` : ""}`}>
        +
      </button>
    </div>
  );
}
