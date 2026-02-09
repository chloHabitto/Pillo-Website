import { UseFormReturn, useFieldArray } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { MedicationFormData } from "./types";
import { STRENGTH_UNITS } from "./types";

interface MedicationStrengthStepProps {
  form: UseFormReturn<MedicationFormData>;
}

export function MedicationStrengthStep({ form }: MedicationStrengthStepProps) {
  const { control, register } = form;
  const { fields, append, remove } = useFieldArray({ control, name: "strengths" });

  return (
    <div className="space-y-4">
      <Label>Strength(s)</Label>
      {fields.map((field, index) => (
        <div key={field.id} className="flex gap-2 items-end">
          <Input
            placeholder="e.g. 500"
            type="number"
            min={0}
            className="flex-1"
            {...register(`strengths.${index}.value`, { required: true })}
          />
          <Select
            value={form.watch(`strengths.${index}.unit`)}
            onValueChange={(v) => form.setValue(`strengths.${index}.unit`, v)}
          >
            <SelectTrigger className="w-24 shrink-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(STRENGTH_UNITS as readonly string[]).map((u) => (
                <SelectItem key={u} value={u}>
                  {u}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {fields.length > 1 && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => remove(index)}
              aria-label="Remove strength"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          )}
        </div>
      ))}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => append({ id: crypto.randomUUID(), value: "", unit: "mg" })}
      >
        <Plus className="h-4 w-4 mr-2" />
        Add strength
      </Button>
    </div>
  );
}
