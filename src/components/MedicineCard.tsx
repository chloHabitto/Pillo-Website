import { useState } from "react";
import { MoreVertical, Check, ChevronsRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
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

export type MedicineStatus = "pending" | "taken" | "skipped";

export interface MedicineItem {
  id: string;
  name: string;
  dosages: string[];
  color: string;
  timeOfDay: string;
  status?: MedicineStatus;
  loggedDosage?: string;
}

interface MedicineCardProps {
  medicine: MedicineItem;
  onLogTaken: (dosage: string) => void;
  onSkip: () => void;
  onOpenDosePicker?: () => void;
}

export function MedicineCard({
  medicine,
  onLogTaken,
  onSkip,
  onOpenDosePicker,
}: MedicineCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const status = medicine.status ?? "pending";
  const colorHex = PILL_COLORS[medicine.color] ?? medicine.color ?? "#6B7280";

  const handleLogClick = () => {
    if (medicine.dosages.length === 1) {
      onLogTaken(medicine.dosages[0]);
    } else {
      onOpenDosePicker?.();
    }
  };

  return (
    <div className="flex items-center gap-3 p-4 rounded-2xl bg-card border shadow-soft animate-fade-in">
      <div
        className="w-12 h-12 rounded-xl shrink-0 border-2 border-white shadow-soft"
        style={{ backgroundColor: colorHex }}
        aria-hidden
      />
      <div className="flex-1 min-w-0">
        <p className="font-bold text-foreground truncate">{medicine.name}</p>
        {status === "pending" && (
          <div className="flex flex-wrap gap-2 mt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogClick}
              className="rounded-full h-8 text-xs"
            >
              Log as Taken
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={onSkip}
              className="rounded-full h-8 text-xs"
            >
              Skip
            </Button>
          </div>
        )}
        {status === "taken" && medicine.loggedDosage && (
          <span className="inline-flex items-center gap-1.5 mt-1.5 px-2.5 py-1 rounded-full bg-success/15 text-success text-xs font-medium">
            <Check className="h-3.5 w-3.5" />
            Logged: {medicine.loggedDosage}
          </span>
        )}
        {status === "skipped" && (
          <span className="inline-flex items-center gap-1.5 mt-1.5 px-2.5 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium">
            <ChevronsRight className="h-3.5 w-3.5" />
            Skipped
          </span>
        )}
      </div>
      <DropdownMenu open={menuOpen} onOpenChange={setMenuOpen}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm" className="shrink-0">
            <MoreVertical className="h-5 w-5" />
            <span className="sr-only">More options</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setMenuOpen(false)}>
            Edit medication
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setMenuOpen(false)}>
            View history
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
