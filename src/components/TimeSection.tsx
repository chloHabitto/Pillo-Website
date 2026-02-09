import type { MedicineItem } from "@/components/MedicineCard";
import { MedicineCard } from "@/components/MedicineCard";
import { cn } from "@/lib/utils";

interface TimeSectionProps {
  title: string;
  medicines: MedicineItem[];
  onLogTaken: (id: string, dosage: string) => void;
  onSkip: (id: string) => void;
  onOpenDosePicker?: (medicine: MedicineItem) => void;
}

export function TimeSection({
  title,
  medicines,
  onLogTaken,
  onSkip,
  onOpenDosePicker,
}: TimeSectionProps) {
  const taken = medicines.filter((m) => m.status === "taken").length;
  const total = medicines.length;

  if (medicines.length === 0) return null;

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-foreground">{title}</h2>
        <span className="text-sm text-muted-foreground font-medium">
          {taken} of {total}
        </span>
      </div>
      <ul className={cn("space-y-2")}>
        {medicines.map((medicine) => (
          <li key={medicine.id}>
            <MedicineCard
              medicine={medicine}
              onLogTaken={(dosage) => onLogTaken(medicine.id, dosage)}
              onSkip={() => onSkip(medicine.id)}
              onOpenDosePicker={
                medicine.dosages.length > 1
                  ? () => onOpenDosePicker?.(medicine)
                  : undefined
              }
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
