import { format } from "date-fns";
import { Check, ChevronsRight, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

const PILL_COLORS: Record<string, string> = {
  white: "#FFFFFF",
  blue: "#3B82F6",
  pink: "#EC4899",
  yellow: "#F59E0B",
  green: "#10B981",
  purple: "#8B5CF6",
  red: "#EF4444",
  orange: "#F97316",
  teal: "#14B8A6",
  gray: "#6B7280",
  brown: "#92400E",
  beige: "#D4C5A9",
};

export type LogStatus = "taken" | "skipped" | "missed";

export interface IntakeLogEntry {
  id: string;
  medicationName: string;
  dosage: string;
  color: string;
  timeOfDay: string;
  timestamp: string;
  status: LogStatus;
  notes?: string;
  stockDeducted?: number;
}

interface IntakeLogCardProps {
  log: IntakeLogEntry;
  className?: string;
}

export function IntakeLogCard({ log, className }: IntakeLogCardProps) {
  const colorHex = PILL_COLORS[log.color] ?? log.color ?? "#6B7280";
  const Icon =
    log.status === "taken" ? Check : log.status === "skipped" ? ChevronsRight : Minus;

  return (
    <div
      className={cn(
        "flex items-start gap-3 p-4 rounded-2xl bg-card border shadow-soft",
        className
      )}
    >
      <div
        className="w-10 h-10 rounded-xl shrink-0 border-2 border-white shadow-soft"
        style={{ backgroundColor: colorHex }}
        aria-hidden
      />
      <div className="flex-1 min-w-0">
        <p className="font-bold text-foreground truncate">{log.medicationName}</p>
        <p className="text-sm text-muted-foreground">
          {log.dosage} · {log.timeOfDay}
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          {format(new Date(log.timestamp), "MMM d, h:mm a")}
        </p>
        {log.notes && (
          <p className="text-sm text-muted-foreground mt-2 italic">{log.notes}</p>
        )}
        {log.stockDeducted != null && (
          <p className="text-xs text-muted-foreground mt-1">
            Stock: −{log.stockDeducted}
          </p>
        )}
      </div>
      <span
        className={cn(
          "inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium shrink-0",
          log.status === "taken" && "bg-success/15 text-success",
          log.status === "skipped" && "bg-muted text-muted-foreground",
          log.status === "missed" && "bg-destructive/15 text-destructive"
        )}
      >
        <Icon className="h-3.5 w-3.5" />
        {log.status}
      </span>
    </div>
  );
}
