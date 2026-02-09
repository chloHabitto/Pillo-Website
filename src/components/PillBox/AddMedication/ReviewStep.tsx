import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import type { MedicationFormData } from "./types";

const COLOR_HEX: Record<string, string> = {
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

interface ReviewStepProps {
  form: UseFormReturn<MedicationFormData>;
  onEditStep: (step: number) => void;
}

export function ReviewStep({ form, onEditStep }: ReviewStepProps) {
  const data = form.getValues();
  const leftHex = COLOR_HEX[data.colorLeft] ?? data.colorLeft;
  const rightHex = data.colorRight ? COLOR_HEX[data.colorRight] : null;

  const strengthStr =
    data.strengths
      .filter((s) => s.value)
      .map((s) => `${s.value}${s.unit}`)
      .join(", ") || "—";

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 p-4 rounded-2xl bg-muted/50">
        <div
          className="w-16 h-16 rounded-2xl border-2 border-white shadow-soft flex items-center justify-center overflow-hidden"
          style={{
            background: rightHex
              ? `linear-gradient(90deg, ${leftHex} 50%, ${rightHex} 50%)`
              : leftHex,
          }}
        />
        <div>
          <p className="font-bold text-lg">{data.name || "—"}</p>
          <p className="text-sm text-muted-foreground">{strengthStr}</p>
          <p className="text-sm text-muted-foreground">{data.form}</p>
        </div>
      </div>

      <div className="space-y-3">
        <ReviewRow label="Name" value={data.name} onEdit={() => onEditStep(0)} />
        <ReviewRow label="Strength(s)" value={strengthStr} onEdit={() => onEditStep(1)} />
        <ReviewRow
          label="Dosing"
          value={data.dosingType === "fixed" ? "Fixed" : "Flexible"}
          onEdit={() => onEditStep(2)}
        />
        <ReviewRow
          label="Schedule"
          value={`${data.schedule.type}, ${data.schedule.timeMode}`}
          onEdit={() => onEditStep(3)}
        />
        <ReviewRow label="Form" value={data.form} onEdit={() => onEditStep(4)} />
        <ReviewRow label="Shape" value={data.shape} onEdit={() => onEditStep(5)} />
        <ReviewRow
          label="Colors"
          value={`${data.colorLeft}${data.colorRight ? ` / ${data.colorRight}` : ""}`}
          onEdit={() => onEditStep(6)}
        />
      </div>

      {data.schedule.startDate && (
        <p className="text-sm text-muted-foreground">
          Start: {format(new Date(data.schedule.startDate), "MMM d, yyyy")}
          {data.schedule.endDate &&
            ` — End: ${format(new Date(data.schedule.endDate), "MMM d, yyyy")}`}
        </p>
      )}
    </div>
  );
}

function ReviewRow({
  label,
  value,
  onEdit,
}: {
  label: string;
  value: string;
  onEdit: () => void;
}) {
  return (
    <div className="flex items-center justify-between py-2 border-b">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium">{value || "—"}</span>
        <Button type="button" variant="ghost" size="icon-sm" onClick={onEdit} aria-label={`Edit ${label}`}>
          Edit
        </Button>
      </div>
    </div>
  );
}
