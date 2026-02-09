import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

interface LowStockWarningProps {
  medications: { name: string; id: string }[];
  className?: string;
}

export function LowStockWarning({ medications, className }: LowStockWarningProps) {
  if (medications.length === 0) return null;

  return (
    <div
      className={cn(
        "flex items-start gap-3 p-4 rounded-2xl bg-warning/15 border border-warning/40",
        className
      )}
    >
      <AlertTriangle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
      <div>
        <p className="font-semibold text-foreground text-sm">Low stock</p>
        <p className="text-sm text-muted-foreground mt-1">
          {medications.length === 1
            ? `${medications[0].name} is running low.`
            : `The following are running low: ${medications.map((m) => m.name).join(", ")}`}
        </p>
      </div>
    </div>
  );
}
