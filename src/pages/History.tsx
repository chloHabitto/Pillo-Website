import { useState, useMemo } from "react";
import { format, startOfDay, subDays } from "date-fns";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BottomNav } from "@/components/BottomNav";
import { AdherenceStats } from "@/components/History/AdherenceStats";
import { AdherenceCalendar } from "@/components/History/AdherenceCalendar";
import { IntakeLogCard, type IntakeLogEntry } from "@/components/History/IntakeLogCard";
import { HistoryFilters } from "@/components/History/HistoryFilters";

const SAMPLE_LOGS: IntakeLogEntry[] = [
  {
    id: "1",
    medicationName: "Concerta",
    dosage: "18mg",
    color: "blue",
    timeOfDay: "Morning",
    timestamp: new Date().toISOString(),
    status: "taken",
    stockDeducted: 1,
  },
  {
    id: "2",
    medicationName: "Vitamin D",
    dosage: "1000IU",
    color: "green",
    timeOfDay: "Afternoon",
    timestamp: subDays(new Date(), 1).toISOString(),
    status: "taken",
  },
  {
    id: "3",
    medicationName: "Melatonin",
    dosage: "3mg",
    color: "purple",
    timeOfDay: "Evening",
    timestamp: subDays(new Date(), 2).toISOString(),
    status: "skipped",
  },
];

export default function History() {
  const [filterDate, setFilterDate] = useState<string>("");
  const [filterMed, setFilterMed] = useState<string>("all");
  const [filterTime, setFilterTime] = useState<string>("all");

  const medicationOptions = useMemo(
    () => Array.from(new Set(SAMPLE_LOGS.map((l) => l.medicationName))),
    []
  );

  const filteredLogs = useMemo(() => {
    let list = [...SAMPLE_LOGS];
    if (filterDate) {
      const d = filterDate;
      list = list.filter((l) => l.timestamp.startsWith(d));
    }
    if (filterMed !== "all") {
      list = list.filter((l) => l.medicationName === filterMed);
    }
    if (filterTime !== "all") {
      list = list.filter((l) => l.timeOfDay === filterTime);
    }
    return list.sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  }, [filterDate, filterMed, filterTime]);

  const byDate = useMemo(() => {
    const map = new Map<string, IntakeLogEntry[]>();
    for (const log of filteredLogs) {
      const key = format(startOfDay(new Date(log.timestamp)), "yyyy-MM-dd");
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(log);
    }
    return Array.from(map.entries()).sort(
      ([a], [b]) => new Date(b).getTime() - new Date(a).getTime()
    );
  }, [filteredLogs]);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b px-4 py-4 safe-area-inset-top">
        <h1 className="text-xl font-extrabold text-foreground">History</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Intake logs and adherence
        </p>
      </header>

      <main className="px-4 py-4 pb-40">
        <AdherenceStats
          adherencePercent={85}
          currentStreak={7}
          longestStreak={14}
          className="mb-6"
        />

        <Tabs defaultValue="calendar" className="w-full">
          <TabsList className="grid w-full grid-cols-2 rounded-xl mb-4">
            <TabsTrigger value="calendar" className="rounded-lg">
              Calendar
            </TabsTrigger>
            <TabsTrigger value="timeline" className="rounded-lg">
              Timeline
            </TabsTrigger>
          </TabsList>

          <TabsContent value="calendar" className="mt-0">
            <AdherenceCalendar className="mb-6" />
            <HistoryFilters
              date={filterDate}
              onDateChange={setFilterDate}
              medication={filterMed}
              onMedicationChange={setFilterMed}
              timeOfDay={filterTime}
              onTimeOfDayChange={setFilterTime}
              medicationOptions={medicationOptions}
            />
          </TabsContent>

          <TabsContent value="timeline" className="mt-0">
            <HistoryFilters
              date={filterDate}
              onDateChange={setFilterDate}
              medication={filterMed}
              onMedicationChange={setFilterMed}
              timeOfDay={filterTime}
              onTimeOfDayChange={setFilterTime}
              medicationOptions={medicationOptions}
            />
            <div className="mt-6 space-y-6">
              {byDate.map(([dateStr, logs]) => (
                <section key={dateStr}>
                  <h2 className="text-sm font-bold text-muted-foreground mb-2">
                    {format(new Date(dateStr), "EEEE, MMM d")}
                  </h2>
                  <ul className="space-y-2">
                    {logs.map((log) => (
                      <li key={log.id}>
                        <IntakeLogCard log={log} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <BottomNav />
    </div>
  );
}
