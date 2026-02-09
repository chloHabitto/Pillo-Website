import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MedicationNameStep } from "./MedicationNameStep";
import { MedicationStrengthStep } from "./MedicationStrengthStep";
import { DosingTypeStep } from "./DosingTypeStep";
import { ScheduleStep } from "./ScheduleStep";
import { MedicationFormStep } from "./MedicationFormStep";
import { ShapeSelectionStep } from "./ShapeSelectionStep";
import { ColorSelectionStep } from "./ColorSelectionStep";
import { ReviewStep } from "./ReviewStep";
import {
  DEFAULT_FORM_DATA,
  type MedicationFormData,
} from "./types";

const STEPS = [
  { title: "Name", component: MedicationNameStep },
  { title: "Strength", component: MedicationStrengthStep },
  { title: "Dosing", component: DosingTypeStep },
  { title: "Schedule", component: ScheduleStep },
  { title: "Form", component: MedicationFormStep },
  { title: "Shape", component: ShapeSelectionStep },
  { title: "Color", component: ColorSelectionStep },
  { title: "Review", component: ReviewStep },
] as const;

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  strengths: z.array(
    z.object({
      id: z.string(),
      value: z.string(),
      unit: z.string(),
    })
  ),
  dosingType: z.enum(["fixed", "flexible"]),
  selectedStrengths: z.array(z.string()),
  fixedQuantity: z.number(),
  schedule: z.object({
    type: z.string(),
    timeMode: z.string(),
    specificTimes: z.array(z.string()),
    timeFrames: z.array(z.object({ id: z.string(), type: z.string() })),
    startDate: z.string(),
    endDate: z.string().nullable(),
  }),
  form: z.string(),
  customForm: z.string(),
  shape: z.string(),
  showLine: z.boolean(),
  colorLeft: z.string(),
  colorRight: z.string().nullable(),
  colorBackground: z.string(),
});

interface AddMedicationFlowProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onComplete?: (data: MedicationFormData) => void;
}

export function AddMedicationFlow({
  open,
  onOpenChange,
  onComplete,
}: AddMedicationFlowProps) {
  const [step, setStep] = useState(0);
  const form = useForm<MedicationFormData>({
    defaultValues: DEFAULT_FORM_DATA,
    resolver: zodResolver(schema),
  });

  const StepComponent = STEPS[step].component;
  const isReview = step === 7;
  const isFirst = step === 0;

  const handleNext = async () => {
    if (isReview) {
      onComplete?.(form.getValues());
      onOpenChange(false);
      setStep(0);
      form.reset(DEFAULT_FORM_DATA);
      return;
    }
    const fields = ["name", "strengths", "dosingType", "schedule", "form", "shape", "colorLeft"];
    const field = fields[step];
    if (field) {
      const ok = await form.trigger(field as keyof MedicationFormData);
      if (!ok) return;
    }
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const handleBack = () => {
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleEditStep = (s: number) => setStep(s);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showClose={true} className="max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Add medication</DialogTitle>
        </DialogHeader>

        <div className="flex gap-1 mb-4">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                i <= step ? "bg-primary" : "bg-muted"
              }`}
              aria-hidden
            />
          ))}
        </div>

        <div className="flex-1 overflow-y-auto min-h-0">
          {step === 7 ? (
            <ReviewStep form={form} onEditStep={handleEditStep} />
          ) : (
            <StepComponent form={form} />
          )}
        </div>

        <div className="flex gap-2 pt-4 border-t mt-4">
          {!isFirst && (
            <Button variant="outline" onClick={handleBack} className="flex-1">
              <ChevronLeft className="h-4 w-4 mr-1" />
              Back
            </Button>
          )}
          <Button onClick={handleNext} className={isFirst ? "w-full" : "flex-1"}>
            {isReview ? "Add medication" : "Next"}
            {!isReview && <ChevronRight className="h-4 w-4 ml-1" />}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
