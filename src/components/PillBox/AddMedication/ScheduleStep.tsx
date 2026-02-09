import { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { MedicationFormData } from "./types";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TIME_FRAMES = [
  { id: "morning", label: "Morning" },
  { id: "afternoon", label: "Afternoon" },
  { id: "evening", label: "Evening" },
  { id: "night", label: "Night" },
] as const;

interface ScheduleStepProps {
  form: UseFormReturn<MedicationFormData>;
}

export function ScheduleStep({ form }: ScheduleStepProps) {
  const schedule = form.watch("schedule");
  const type = schedule.type;
  const timeMode = schedule.timeMode;

  return (
    <div className="space-y-6">
      <div>
        <Label>Frequency</Label>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {(["everyday", "specific_days", "cyclical", "as_needed"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => form.setValue("schedule.type", t)}
              className={cn(
                "py-2.5 px-3 rounded-xl border-2 text-sm font-medium transition-all",
                type === t ? "border-primary bg-primary-light" : "border-border bg-card"
              )}
            >
              {t === "everyday" && "Every day"}
              {t === "specific_days" && "Specific days"}
              {t === "cyclical" && "Cyclical"}
              {t === "as_needed" && "As needed"}
            </button>
          ))}
        </div>
      </div>

      {type === "specific_days" && (
        <div>
          <Label>Days</Label>
          <div className="flex flex-wrap gap-2 mt-2">
            {DAYS.map((day, i) => {
              const selected = schedule.specificDays?.includes(i) ?? false;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => {
                    const current = schedule.specificDays ?? [];
                    const next = selected ? current.filter((d) => d !== i) : [...current, i];
                    form.setValue("schedule.specificDays", next.sort((a, b) => a - b));
                  }}
                  className={cn(
                    "w-10 h-10 rounded-full border-2 text-sm font-medium",
                    selected ? "border-primary bg-primary-light" : "border-border"
                  )}
                >
                  {day.slice(0, 1)}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <Label>Time</Label>
        <div className="flex gap-2 mt-2">
          <button
            type="button"
            onClick={() => form.setValue("schedule.timeMode", "specific")}
            className={cn(
              "flex-1 py-2.5 rounded-xl border-2 text-sm font-medium",
              timeMode === "specific" ? "border-primary bg-primary-light" : "border-border"
            )}
          >
            Specific times
          </button>
          <button
            type="button"
            onClick={() => form.setValue("schedule.timeMode", "timeframe")}
            className={cn(
              "flex-1 py-2.5 rounded-xl border-2 text-sm font-medium",
              timeMode === "timeframe" ? "border-primary bg-primary-light" : "border-border"
            )}
          >
            Time frames
          </button>
        </div>
      </div>

      {timeMode === "timeframe" && (
        <div className="flex flex-wrap gap-2">
          {TIME_FRAMES.map(({ id, label }) => {
            const current = schedule.timeFrames ?? [];
            const exists = current.some((f) => f.type === id);
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  if (exists) {
                    form.setValue(
                      "schedule.timeFrames",
                      current.filter((f) => f.type !== id)
                    );
                  } else {
                    form.setValue("schedule.timeFrames", [
                      ...current,
                      { id: crypto.randomUUID(), type: id },
                    ]);
                  }
                }}
                className={cn(
                  "px-4 py-2 rounded-full border-2 text-sm font-medium",
                  exists ? "border-primary bg-primary-light" : "border-border"
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="startDate">Start date</Label>
          <Input
            id="startDate"
            type="date"
            className="mt-2"
            {...form.register("schedule.startDate")}
          />
        </div>
        <div>
          <Label htmlFor="endDate">End date (optional)</Label>
          <Input
            id="endDate"
            type="date"
            className="mt-2"
            {...form.register("schedule.endDate")}
          />
        </div>
      </div>
    </div>
  );
}
