import { useEffect, useState } from "react";
import { HOURS_SUMMARY, getOpenStatus } from "@/lib/shop";
import { cn } from "@/lib/utils";

/** Opening hours. Today's row is set in bold (Burnley time). */
export function HoursTable({ className }: { className?: string }) {
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    setToday(getOpenStatus().weekday);
  }, []);

  return (
    <dl className={cn("max-w-sm space-y-3", className)}>
      {HOURS_SUMMARY.map((h) => {
        const isToday = today !== null && (h.dayIndexes as readonly number[]).includes(today);
        return (
          <div
            key={h.days}
            className={cn(
              "flex items-baseline justify-between gap-6",
              isToday ? "font-semibold text-foreground" : "text-muted-foreground",
            )}
          >
            <dt>{h.days}</dt>
            <dd className="tabular-nums">{h.time}</dd>
          </div>
        );
      })}
    </dl>
  );
}
