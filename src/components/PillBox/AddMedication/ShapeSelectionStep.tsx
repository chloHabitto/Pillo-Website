import { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import type { MedicationFormData } from "./types";
import { PILL_SHAPES } from "./types";

interface ShapeSelectionStepProps {
  form: UseFormReturn<MedicationFormData>;
}

const SCORE_LINE_SHAPES = ["round", "oval", "oblong", "capsule"];

export function ShapeSelectionStep({ form }: ShapeSelectionStepProps) {
  const shape = form.watch("shape");
  const showLine = form.watch("showLine");
  const canShowLine = SCORE_LINE_SHAPES.includes(shape);

  return (
    <div className="space-y-6">
      <div>
        <Label>Pill shape</Label>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mt-2">
          {PILL_SHAPES.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => form.setValue("shape", id)}
              className={cn(
                "py-3 px-2 rounded-xl border-2 text-xs font-medium transition-all",
                shape === id ? "border-primary bg-primary-light" : "border-border bg-card"
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {canShowLine && (
        <div className="flex items-center justify-between rounded-xl border p-4">
          <Label htmlFor="showLine">Score line</Label>
          <Switch
            id="showLine"
            checked={showLine}
            onCheckedChange={(v) => form.setValue("showLine", v)}
          />
        </div>
      )}
    </div>
  );
}
