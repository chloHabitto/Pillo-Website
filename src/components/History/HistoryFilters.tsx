import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const TIME_OPTIONS = ["Morning", "Afternoon", "Evening", "Night"] as const;

interface HistoryFiltersProps {
  date?: string;
  onDateChange?: (date: string) => void;
  medication?: string;
  onMedicationChange?: (med: string) => void;
  timeOfDay?: string;
  onTimeOfDayChange?: (time: string) => void;
  medicationOptions?: string[];
  className?: string;
}

export function HistoryFilters({
  date,
  onDateChange,
  medication,
  onMedicationChange,
  timeOfDay,
  onTimeOfDayChange,
  medicationOptions = [],
  className,
}: HistoryFiltersProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {onDateChange && (
        <div>
          <Label htmlFor="filter-date">Date</Label>
          <Input
            id="filter-date"
            type="date"
            value={date ?? ""}
            onChange={(e) => onDateChange(e.target.value)}
            className="mt-2"
          />
        </div>
      )}
      {onMedicationChange && medicationOptions.length > 0 && (
        <div>
          <Label>Medication</Label>
          <Select value={medication ?? "all"} onValueChange={onMedicationChange}>
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="All medications" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All medications</SelectItem>
              {medicationOptions.map((m) => (
                <SelectItem key={m} value={m}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
      {onTimeOfDayChange && (
        <div>
          <Label>Time of day</Label>
          <Select value={timeOfDay ?? "all"} onValueChange={onTimeOfDayChange}>
            <SelectTrigger className="mt-2">
              <SelectValue placeholder="All times" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All times</SelectItem>
              {TIME_OPTIONS.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}
    </div>
  );
}
