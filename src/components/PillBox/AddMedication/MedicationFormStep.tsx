import { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { MedicationFormData } from "./types";
import { FORM_OPTIONS } from "./types";

interface MedicationFormStepProps {
  form: UseFormReturn<MedicationFormData>;
}

export function MedicationFormStep({ form }: MedicationFormStepProps) {
  const formType = form.watch("form");
  const isOther = formType === "Other";

  return (
    <div className="space-y-4">
      <Label>Form</Label>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {FORM_OPTIONS.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => form.setValue("form", opt)}
            className={cn(
              "py-2.5 px-3 rounded-xl border-2 text-sm font-medium transition-all",
              formType === opt ? "border-primary bg-primary-light" : "border-border bg-card"
            )}
          >
            {opt}
          </button>
        ))}
      </div>
      {isOther && (
        <div className="mt-4">
          <Label htmlFor="customForm">Custom form name</Label>
          <Input
            id="customForm"
            placeholder="e.g. Sublingual"
            className="mt-2"
            {...form.register("customForm")}
          />
        </div>
      )}
    </div>
  );
}
