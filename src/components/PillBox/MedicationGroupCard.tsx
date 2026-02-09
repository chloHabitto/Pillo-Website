import { ChevronRight } from "lucide-react";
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

export interface MedicationGroupItem {
  id: string;
  name: string;
  strength: string;
  form: string;
  color: string;
  stock: number;
  lowStock?: boolean;
}

interface MedicationGroupCardProps {
  medication: MedicationGroupItem;
  className?: string;
}

export function MedicationGroupCard({ medication, className }: MedicationGroupCardProps) {
  const colorHex = PILL_COLORS[medication.color] ?? medication.color ?? "#6B7280";

  return (
    <div
      className={cn(
        "flex items-center gap-4 p-4 rounded-2xl bg-card border shadow-soft transition-all duration-200 active:scale-[0.99]",
        className
      )}
    >
      <div
        className="w-12 h-12 rounded-xl shrink-0 border-2 border-white shadow-soft"
        style={{ backgroundColor: colorHex }}
        aria-hidden
      />
      <div className="flex-1 min-w-0">
        <p className="font-bold text-foreground truncate">{medication.name}</p>
        <div className="flex flex-wrap gap-1.5 mt-1">
          <span className="inline-flex px-2 py-0.5 rounded-lg bg-muted text-xs font-medium">
            {medication.strength}
          </span>
          <span className="text-xs text-muted-foreground">{medication.form}</span>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Stock: {medication.stock}
          {medication.lowStock && (
            <span className="text-warning font-medium ml-1">(Low)</span>
          )}
        </p>
      </div>
      <ChevronRight className="h-5 w-5 text-muted-foreground shrink-0" />
    </div>
  );
}
