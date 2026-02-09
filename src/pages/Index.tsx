import { useState, useMemo } from "react";
import { format, isSameDay, startOfDay } from "date-fns";
import { Sparkles } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import { WeekCalendar } from "@/components/WeekCalendar";
import { ProgressRing } from "@/components/ProgressRing";
import { TimeSection } from "@/components/TimeSection";
import { DosePickerSheet } from "@/components/DosePickerSheet";
import type { MedicineItem } from "@/components/MedicineCard";

const SAMPLE_MEDICINES: MedicineItem[] = [
  { id: "1", name: "Concerta", dosages: ["18mg", "32mg"], color: "blue", timeOfDay: "Morning" },
  { id: "2", name: "Bufrion", dosages: ["100mg"], color: "pink", timeOfDay: "Morning" },
  { id: "3", name: "Folic Acid", dosages: ["18mg"], color: "yellow", timeOfDay: "Morning" },
  { id: "4", name: "Vitamin D", dosages: ["1000IU"], color: "green", timeOfDay: "Afternoon" },
  { id: "5", name: "Melatonin", dosages: ["3mg", "5mg"], color: "purple", timeOfDay: "Evening" },
];

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

export default function Index() {
  const [selectedDate, setSelectedDate] = useState(() => startOfDay(new Date()));
  const [medicines, setMedicines] = useState<MedicineItem[]>(() =>
    SAMPLE_MEDICINES.map((m) => ({ ...m }))
  );
  const [dosePickerMedicine, setDosePickerMedicine] = useState<MedicineItem | null>(null);
  const [dosePickerOpen, setDosePickerOpen] = useState(false);

  const viewingToday = isSameDay(selectedDate, startOfDay(new Date()));

  const byTime = useMemo(() => {
    const morning = medicines.filter((m) => m.timeOfDay === "Morning");
    const afternoon = medicines.filter((m) => m.timeOfDay === "Afternoon");
    const evening = medicines.filter((m) => m.timeOfDay === "Evening");
    return { morning, afternoon, evening };
  }, [medicines]);

  const completed = medicines.filter((m) => m.status === "taken").length;
  const total = medicines.length;
  const progress = total > 0 ? (completed / total) * 100 : 0;
  const allDone = total > 0 && completed === total;

  const handleLogTaken = (id: string, dosage: string) => {
    setMedicines((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, status: "taken" as const, loggedDosage: dosage } : m
      )
    );
  };

  const handleSkip = (id: string) => {
    setMedicines((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: "skipped" as const } : m))
    );
  };

  const handleOpenDosePicker = (medicine: MedicineItem) => {
    setDosePickerMedicine(medicine);
    setDosePickerOpen(true);
  };

  const handleSelectDosage = (dosage: string) => {
    if (dosePickerMedicine) {
      handleLogTaken(dosePickerMedicine.id, dosage);
      setDosePickerMedicine(null);
    }
  };

  const title = viewingToday ? "Today" : format(selectedDate, "EEEE");

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b px-4 py-4 safe-area-inset-top">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{getGreeting()}</p>
            <h1 className="text-xl font-extrabold text-foreground">{title}</h1>
          </div>
          <ProgressRing value={progress} className="shrink-0" />
        </div>
      </header>

      <main className="px-4 py-4 pb-40">
        <WeekCalendar
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          showJumpToToday={!viewingToday}
        />

        {viewingToday && allDone && (
          <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-success/20 to-accent-light border border-success/30 animate-fade-in flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-success shrink-0" />
            <p className="text-sm font-medium text-foreground">
              Amazing job! You&apos;ve taken all your medicines today.
            </p>
          </div>
        )}

        <div className="mt-6 space-y-8">
          <TimeSection
            title="Morning"
            medicines={byTime.morning}
            onLogTaken={handleLogTaken}
            onSkip={handleSkip}
            onOpenDosePicker={handleOpenDosePicker}
          />
          <TimeSection
            title="Afternoon"
            medicines={byTime.afternoon}
            onLogTaken={handleLogTaken}
            onSkip={handleSkip}
            onOpenDosePicker={handleOpenDosePicker}
          />
          <TimeSection
            title="Evening"
            medicines={byTime.evening}
            onLogTaken={handleLogTaken}
            onSkip={handleSkip}
            onOpenDosePicker={handleOpenDosePicker}
          />
        </div>
      </main>

      <DosePickerSheet
        open={dosePickerOpen}
        onOpenChange={setDosePickerOpen}
        medicine={dosePickerMedicine}
        onSelectDosage={handleSelectDosage}
      />

      <BottomNav />
    </div>
  );
}
