import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { MedicationFormData } from "./types";

interface MedicationNameStepProps {
  form: UseFormReturn<MedicationFormData>;
}

export function MedicationNameStep({ form }: MedicationNameStepProps) {
  const { register, formState } = form;
  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="name">Medication name</Label>
        <Input
          id="name"
          placeholder="e.g. Ibuprofen"
          className="mt-2"
          {...register("name", { required: "Name is required" })}
        />
        {formState.errors.name && (
          <p className="text-sm text-destructive mt-1">{formState.errors.name.message}</p>
        )}
      </div>
    </div>
  );
}
