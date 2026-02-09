import { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { MedicationFormData } from "./types";

interface DosingTypeStepProps {
  form: UseFormReturn<MedicationFormData>;
}

export function DosingTypeStep({ form }: DosingTypeStepProps) {
  const dosingType = form.watch("dosingType");

  return (
    <div className="space-y-4">
      <Label>Dosing type</Label>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => form.setValue("dosingType", "fixed")}
          className={cn(
            "p-4 rounded-2xl border-2 text-left transition-all duration-200",
            dosingType === "fixed"
              ? "border-primary bg-primary-light text-primary"
              : "border-border bg-card hover:bg-muted"
          )}
        >
          <span className="font-bold block">Fixed dose</span>
          <span className="text-sm text-muted-foreground mt-1 block">
            Select strength(s) and quantity now
          </span>
        </button>
        <button
          type="button"
          onClick={() => form.setValue("dosingType", "flexible")}
          className={cn(
            "p-4 rounded-2xl border-2 text-left transition-all duration-200",
            dosingType === "flexible"
              ? "border-primary bg-primary-light text-primary"
              : "border-border bg-card hover:bg-muted"
          )}
        >
          <span className="font-bold block">Flexible dose</span>
          <span className="text-sm text-muted-foreground mt-1 block">
            Choose at logging time
          </span>
        </button>
      </div>
    </div>
  );
}
