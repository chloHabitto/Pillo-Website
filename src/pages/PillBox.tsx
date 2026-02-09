import { useState } from "react";
import { Plus, Pill } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BottomNav } from "@/components/BottomNav";
import { LowStockWarning } from "@/components/PillBox/LowStockWarning";
import { SwipeableCard } from "@/components/PillBox/SwipeableCard";
import { MedicationGroupCard } from "@/components/PillBox/MedicationGroupCard";
import type { MedicationGroupItem } from "@/components/PillBox/MedicationGroupCard";
import { AddMedicationFlow } from "@/components/PillBox/AddMedication/AddMedicationFlow";
import type { MedicationFormData } from "@/components/PillBox/AddMedication/types";

const SAMPLE_MEDICATIONS: MedicationGroupItem[] = [
  { id: "1", name: "Concerta", strength: "18mg", form: "Tablet", color: "blue", stock: 14, lowStock: false },
  { id: "2", name: "Bufrion", strength: "100mg", form: "Tablet", color: "pink", stock: 5, lowStock: true },
  { id: "3", name: "Vitamin D", strength: "1000IU", form: "Capsule", color: "green", stock: 30, lowStock: false },
];

export default function PillBox() {
  const [medications, setMedications] = useState<MedicationGroupItem[]>(SAMPLE_MEDICATIONS);
  const [addOpen, setAddOpen] = useState(false);

  const lowStock = medications.filter((m) => m.lowStock);

  const handleDelete = (id: string) => {
    setMedications((prev) => prev.filter((m) => m.id !== id));
  };

  const handleAddComplete = (data: MedicationFormData) => {
    const strengthStr = data.strengths
      .filter((s) => s.value)
      .map((s) => `${s.value}${s.unit}`)
      .join(", ");
    setMedications((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: data.name,
        strength: strengthStr || "—",
        form: data.form,
        color: data.colorLeft,
        stock: 0,
        lowStock: false,
      },
    ]);
    setAddOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b px-4 py-4 safe-area-inset-top">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-extrabold text-foreground">Pill Box</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              {medications.length} medication{medications.length !== 1 ? "s" : ""}
            </p>
          </div>
          <Button
            size="icon"
            className="rounded-xl"
            onClick={() => setAddOpen(true)}
            aria-label="Add medication"
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <main className="px-4 py-4 pb-40">
        <LowStockWarning
          medications={lowStock.map((m) => ({ id: m.id, name: m.name }))}
          className="mb-4"
        />

        {medications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mb-4">
              <Pill className="h-10 w-10 text-muted-foreground" />
            </div>
            <h2 className="text-lg font-bold text-foreground">No medications yet</h2>
            <p className="text-sm text-muted-foreground mt-2 max-w-xs">
              Add your first medication to start tracking your daily doses.
            </p>
            <Button
              className="mt-6 rounded-xl"
              onClick={() => setAddOpen(true)}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add medication
            </Button>
          </div>
        ) : (
          <ul className="space-y-3">
            {medications.map((med) => (
              <li key={med.id}>
                <SwipeableCard onDelete={() => handleDelete(med.id)}>
                  <MedicationGroupCard medication={med} />
                </SwipeableCard>
              </li>
            ))}
          </ul>
        )}
      </main>

      <AddMedicationFlow
        open={addOpen}
        onOpenChange={setAddOpen}
        onComplete={handleAddComplete}
      />

      <BottomNav />
    </div>
  );
}
