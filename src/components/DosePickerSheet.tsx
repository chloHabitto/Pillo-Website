import { Drawer } from "vaul";
import { Button } from "@/components/ui/button";
import type { MedicineItem } from "@/components/MedicineCard";

interface DosePickerSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  medicine: MedicineItem | null;
  onSelectDosage: (dosage: string) => void;
}

export function DosePickerSheet({
  open,
  onOpenChange,
  medicine,
  onSelectDosage,
}: DosePickerSheetProps) {
  if (!medicine) return null;

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 z-50" />
        <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 flex flex-col rounded-t-2xl bg-card border-t shadow-elevated max-h-[85vh]">
          <div className="p-4 border-b">
            <div className="w-12 h-1 rounded-full bg-muted mx-auto mb-4" />
            <h3 className="text-lg font-bold text-center">Select dosage</h3>
            <p className="text-sm text-muted-foreground text-center mt-1">
              {medicine.name}
            </p>
          </div>
          <div className="p-4 flex flex-col gap-2 overflow-auto">
            {medicine.dosages.map((dose) => (
              <Button
                key={dose}
                variant="outline"
                size="lg"
                className="w-full rounded-xl justify-center"
                onClick={() => {
                  onSelectDosage(dose);
                  onOpenChange(false);
                }}
              >
                {dose}
              </Button>
            ))}
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
