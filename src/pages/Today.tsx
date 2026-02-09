import { useState, useMemo } from "react";
import { medications } from "@/data/mockData";
import type { TimeOfDay } from "@/types";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const TIME_LABELS: Record<TimeOfDay, string> = {
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
};

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning";
  if (h < 17) return "Good Afternoon";
  return "Good Evening";
}

function getWeekDays(): { date: Date; label: string; dayName: string; key: string }[] {
  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() - 3);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return {
      date: d,
      label: String(d.getDate()),
      dayName: DAY_NAMES[d.getDay()],
      key: d.toISOString().slice(0, 10),
    };
  });
}

function ProgressRing({ percent }: { percent: number }) {
  const size = 48;
  const stroke = 4;
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <div className="progress-ring-wrap">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle className="progress-ring-bg" cx={size / 2} cy={size / 2} r={r} />
        <circle
          className="progress-ring-fill"
          cx={size / 2}
          cy={size / 2}
          r={r}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
    </div>
  );
}

function SparkleIcon() {
  return (
    <svg className="sparkle" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" />
      <path d="M5 16l1.5 2L9 19.5 7.5 21 5 19l-2.5 1L2 19l1.5-2.5L2 14l2.5-1L5 16z" />
      <path d="M19 5l1 2 2 1-1 2-2 1-1-2-2-1 1-2 2-1z" />
    </svg>
  );
}

export default function Today() {
  const [selectedDateKey, setSelectedDateKey] = useState(() => new Date().toISOString().slice(0, 10));
  const [takenIds, setTakenIds] = useState<Set<string>>(new Set());

  const weekDays = useMemo(getWeekDays, []);

  const medsByTime = useMemo(() => {
    const map: Record<TimeOfDay, typeof medications> = { morning: [], afternoon: [], evening: [] };
    for (const m of medications) {
      for (const t of m.schedule) {
        map[t].push(m);
      }
    }
    return map;
  }, []);

  const totalToday = medications.filter((m) => m.schedule.length).length;
  const takenToday = takenIds.size;
  const percent = totalToday > 0 ? Math.round((takenToday / totalToday) * 100) : 0;
  const allDone = totalToday > 0 && takenToday >= totalToday;

  const toggleTaken = (id: string) => {
    setTakenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="greeting">{getGreeting()}</p>
          <h1 className="page-title">Today</h1>
        </div>
        <ProgressRing percent={percent} />
      </header>

      <div className="week-calendar" role="tablist">
        {weekDays.map((day) => (
          <button
            key={day.key}
            type="button"
            className={`day-pill ${selectedDateKey === day.key ? "selected" : ""}`}
            onClick={() => setSelectedDateKey(day.key)}
          >
            <span className="day-name">{day.dayName}</span>
            {day.label}
          </button>
        ))}
      </div>

      {(["morning", "afternoon", "evening"] as const).map((time) => {
        const list = medsByTime[time];
        if (list.length === 0) return null;
        const takenInSection = list.filter((m) => takenIds.has(m.id)).length;
        return (
          <section key={time} className="time-section">
            <div className="time-section-header">
              <h2 className="time-section-title">{TIME_LABELS[time]}</h2>
              <span className="time-section-count">
                {takenInSection} of {list.length}
              </span>
            </div>
            {list.map((med) => {
              const isTaken = takenIds.has(med.id);
              return (
                <div
                  key={med.id}
                  className={`medicine-card ${isTaken ? "taken" : ""}`}
                >
                  <span
                    className="pill-dot"
                    style={{ background: med.color }}
                    aria-hidden
                  />
                  <div className="medicine-info">
                    <p className="medicine-name">{med.name}</p>
                    <div className="medicine-meta">
                      {(med.dosageOptions ?? [med.strength]).map((d) => (
                        <span key={d} className="dosage-chip">
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                  {isTaken && <span className="taken-label">Taken</span>}
                  <button
                    type="button"
                    className={`btn-check ${isTaken ? "taken" : ""}`}
                    onClick={() => toggleTaken(med.id)}
                    aria-label={isTaken ? "Mark as not taken" : "Mark as taken"}
                  >
                    {isTaken ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                      </svg>
                    )}
                  </button>
                </div>
              );
            })}
          </section>
        );
      })}

      {allDone && (
        <div className="congrats-banner">
          <SparkleIcon />
          <p>You’ve taken all your medications for today. Great job!</p>
        </div>
      )}
    </div>
  );
}
