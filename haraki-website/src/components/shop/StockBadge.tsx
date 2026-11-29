import type { Dictionary } from "@/i18n/dictionaries";

export function stockLabel(stock: number, dict: Dictionary) {
  if (stock <= 0) return dict.shop.outOfStock;
  if (stock <= 3) return dict.shop.lowStock.replace("{n}", String(stock));
  return dict.shop.inStock;
}

export function StockBadge({ stock, dict, className = "" }: { stock: number; dict: Dictionary; className?: string }) {
  const out = stock <= 0;
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${out ? "text-muted line-through decoration-1" : ""} ${className}`}
    >
      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${out ? "border border-muted" : stock <= 3 ? "bg-muted" : "bg-fg"}`} />
      {stockLabel(stock, dict)}
    </span>
  );
}
