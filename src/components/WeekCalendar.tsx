import { useRef, useEffect } from "react";
import { format, addDays, subDays, isSameDay, startOfDay } from "date-fns";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface WeekCalendarProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  showJumpToToday?: boolean;
}

const DAYS_TO_SHOW = 14;
const BASE = new Date();

export function WeekCalendar({
  selectedDate,
  onSelectDate,
  showJumpToToday = false,
}: WeekCalendarProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const today = startOfDay(new Date());
  const start = subDays(today, 7);
  const dates = Array.from({ length: DAYS_TO_SHOW }, (_, i) => addDays(start, i));

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const selectedEl = el.querySelector("[data-selected=true]");
    selectedEl?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  }, [selectedDate]);

  return (
    <div className="flex items-center gap-2">
      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto scroll-smooth py-2 scrollbar-hide -mx-4 px-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {dates.map((date) => {
          const isSelected = isSameDay(date, selectedDate);
          const isToday = isSameDay(date, today);
          return (
            <button
              key={date.toISOString()}
              type="button"
              data-selected={isSelected}
              onClick={() => onSelectDate(date)}
              className={cn(
                "flex flex-col items-center justify-center min-w-[56px] py-2.5 px-3 rounded-xl border-2 transition-all duration-200 shrink-0",
                isSelected
                  ? "border-primary bg-primary-light text-primary"
                  : "border-transparent bg-card hover:bg-muted text-foreground",
                isToday && !isSelected && "border-primary/30"
              )}
            >
              <span className="text-xs font-medium text-muted-foreground uppercase">
                {format(date, "EEE")}
              </span>
              <span className="text-lg font-bold mt-0.5">{format(date, "d")}</span>
            </button>
          );
        })}
      </div>
      {showJumpToToday && !isSameDay(selectedDate, today) && (
        <Button
          variant="outline"
          size="sm"
          onClick={() => onSelectDate(today)}
          className="shrink-0"
        >
          Today
        </Button>
      )}
    </div>
  );
}
