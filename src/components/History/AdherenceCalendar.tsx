import { format, subDays, startOfDay, isSameDay } from "date-fns";
import { cn } from "@/lib/utils";

export type DayStatus = "complete" | "partial" | "missed" | "none";

interface DayCell {
  date: Date;
  status: DayStatus;
}

interface AdherenceCalendarProps {
  days?: DayCell[];
  className?: string;
}

const STATUS_COLORS: Record<DayStatus, string> = {
  complete: "bg-success",
  partial: "bg-warning",
  missed: "bg-destructive/60",
  none: "bg-muted",
};

const DAYS = 60;

export function AdherenceCalendar({ days: propDays, className }: AdherenceCalendarProps) {
  const today = startOfDay(new Date());
  const defaultDays: DayCell[] = Array.from({ length: DAYS }, (_, i) => {
    const date = subDays(today, DAYS - 1 - i);
    const status: DayStatus =
      Math.random() > 0.3 ? "complete" : Math.random() > 0.5 ? "partial" : "missed";
    return { date, status };
  });
  const days = propDays ?? defaultDays;

  const weekDays = ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex gap-0.5 text-xs text-muted-foreground font-medium mb-2">
        {weekDays.map((d, i) => (
          <span key={i} className="flex-1 text-center w-8">
            {d}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map(({ date, status }) => (
          <div
            key={date.toISOString()}
            className={cn(
              "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium transition-colors",
              STATUS_COLORS[status],
              status === "none" && "text-muted-foreground",
              (status === "complete" || status === "partial" || status === "missed") &&
                "text-white"
            )}
            title={format(date, "MMM d")}
          >
            {format(date, "d")}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-4 mt-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-success" /> Complete
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-warning" /> Partial
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-destructive/60" /> Missed
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-muted" /> None
        </span>
      </div>
    </div>
  );
}
