import { formatPKR } from "@/lib/format";
import { rent } from "@/lib/site";

/** Rent price + editable rent duration label (lib/site.ts -> rent.rentUnitLabel) */
export function RentPrice({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <span className={className}>
      <strong className={dark ? "text-brand" : "text-ink"}>{formatPKR(rent.price)}</strong>{" "}
      <span className={`text-sm ${dark ? "text-ink-100" : "text-ink-600"}`}>{rent.rentUnitLabel}</span>
    </span>
  );
}
