import { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { MedicationFormData } from "./types";
import { PILL_COLORS, BACKGROUND_COLORS } from "./types";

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

const BG_HEX: Record<string, string> = {
  white: "#FFFFFF",
  "light-blue": "#DBEAFE",
  "light-pink": "#FCE7F3",
  "light-yellow": "#FEF3C7",
  "light-green": "#D1FAE5",
  "light-purple": "#EDE9FE",
};

interface ColorSelectionStepProps {
  form: UseFormReturn<MedicationFormData>;
}

export function ColorSelectionStep({ form }: ColorSelectionStepProps) {
  const colorLeft = form.watch("colorLeft");
  const colorRight = form.watch("colorRight");
  const colorBackground = form.watch("colorBackground");
  const shape = form.watch("shape");
  const isTwoTone = shape === "capsule" || shape === "oval";

  return (
    <div className="space-y-6">
      <div>
        <Label>Pill color(s)</Label>
        <div className="flex flex-wrap gap-2 mt-2">
          {PILL_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => form.setValue("colorLeft", c)}
              className={cn(
                "w-10 h-10 rounded-xl border-2 transition-all",
                colorLeft === c ? "border-foreground ring-2 ring-primary" : "border-transparent"
              )}
              style={{ backgroundColor: COLOR_HEX[c] ?? c }}
              aria-pressed={colorLeft === c}
            />
          ))}
        </div>
      </div>
      {isTwoTone && (
        <div>
          <Label>Second color (optional)</Label>
          <div className="flex flex-wrap gap-2 mt-2">
            {PILL_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() =>
                  form.setValue("colorRight", colorRight === c ? null : c)
                }
                className={cn(
                  "w-10 h-10 rounded-xl border-2 transition-all",
                  colorRight === c ? "border-foreground ring-2 ring-primary" : "border-transparent"
                )}
                style={{ backgroundColor: COLOR_HEX[c] ?? c }}
              />
            ))}
          </div>
        </div>
      )}
      <div>
        <Label>Background color</Label>
        <div className="flex flex-wrap gap-2 mt-2">
          {BACKGROUND_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => form.setValue("colorBackground", c)}
              className={cn(
                "w-10 h-10 rounded-xl border-2 transition-all",
                colorBackground === c ? "border-foreground ring-2 ring-primary" : "border-transparent"
              )}
              style={{ backgroundColor: BG_HEX[c] ?? c }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
