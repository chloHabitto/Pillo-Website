import { useState, useMemo } from "react";
import { intakeLogs } from "@/data/mockData";

type ViewMode = "timeline" | "calendar";

function formatDate(s: string): string {
  const d = new Date(s + "T12:00:00");
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  if (d.toDateString() === today.toDateString()) return "Today";
  if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

export default function History() {
  const [viewMode, setViewMode] = useState<ViewMode>("timeline");

  const byDate = useMemo(() => {
    const map = new Map<string, typeof intakeLogs>();
    for (const log of [...intakeLogs].sort((a, b) => (b.date + b.time).localeCompare(a.date + a.time))) {
      const list = map.get(log.date) ?? [];
      list.push(log);
      map.set(log.date, list);
    }
    return Array.from(map.entries()).map(([date, logs]) => ({ date, logs }));
  }, []);

  const totalLogged = intakeLogs.length;
  const takenCount = intakeLogs.filter((l) => l.status === "taken").length;
  const weeklyAdherence = totalLogged > 0 ? Math.round((takenCount / totalLogged) * 100) : 0;
  const streak = 2; // mock

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">History</h1>
      </header>

      <div className="stats-row">
        <div className="stat-card">
          <p className="stat-value">{weeklyAdherence}%</p>
          <p className="stat-label">Weekly adherence</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{streak}</p>
          <p className="stat-label">Current streak</p>
        </div>
        <div className="stat-card">
          <p className="stat-value">{totalLogged}</p>
          <p className="stat-label">Total logged</p>
        </div>
      </div>

      <div className="view-toggle">
        <button
          type="button"
          className={`btn ${viewMode === "timeline" ? "active" : ""}`}
          onClick={() => setViewMode("timeline")}
        >
          Timeline
        </button>
        <button
          type="button"
          className={`btn ${viewMode === "calendar" ? "active" : ""}`}
          onClick={() => setViewMode("calendar")}
        >
          Calendar
        </button>
      </div>

      {viewMode === "timeline" && (
        <>
          {byDate.map(({ date, logs }) => (
            <div key={date}>
              <p className="timeline-date">{formatDate(date)}</p>
              {logs.map((log) => (
                <div key={log.id} className="log-item">
                  <span className={`log-dot ${log.status}`} aria-hidden />
                  <p className="log-text">
                    {log.medicationName} · {log.time} — {log.status === "taken" ? "Taken" : "Skipped"}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </>
      )}

      {viewMode === "calendar" && (
        <div className="coming-soon">Calendar view — coming soon</div>
      )}
    </div>
  );
}
