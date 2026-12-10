import type { CSSProperties } from "react";
import { SERVICES } from "@/lib/shop";
import { cn } from "@/lib/utils";

/** The price list, set like the board on a barbershop wall. */
export function PriceBoard({
  showNotes = false,
  className,
}: {
  showNotes?: boolean;
  className?: string;
}) {
  return (
    <div data-reveal className={cn("price-board px-6 py-10 sm:px-10 md:px-14 md:py-14", className)}>
      <ul className="grid gap-x-16 gap-y-7 md:grid-cols-2">
        {SERVICES.map((s, i) => (
          <li key={s.name} className="board-row" style={{ "--i": i } as CSSProperties}>
            <div className="flex items-baseline justify-between gap-6">
              <span className="font-display text-2xl leading-tight md:text-[1.7rem]">{s.name}</span>
              <span className="price shrink-0 font-display text-3xl leading-none md:text-4xl">
                {s.from ? <span className="mr-1.5 font-sans text-xs opacity-70">from</span> : null}
                {s.price}
              </span>
            </div>
            {showNotes ? <p className="mt-1.5 text-sm opacity-70">{s.note}</p> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
