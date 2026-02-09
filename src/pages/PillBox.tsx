import { medications } from "@/data/mockData";

export default function PillBox() {
  const hasMeds = medications.length > 0;

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">PillBox</h1>
        <button type="button" className="btn btn-icon" aria-label="Add medication">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </header>

      {hasMeds ? (
        <div className="med-list">
          {medications.map((med) => (
            <div key={med.id} className="med-card">
              <span
                className="pill-dot"
                style={{ background: med.color }}
                aria-hidden
              />
              <div>
                <p className="med-card-name">{med.name}</p>
                <p className="med-card-meta">
                  {med.form} · {med.strength}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M10.5 10.5L13.5 13.5" />
            <path d="M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z" />
            <path d="M8 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" />
          </svg>
          <p>No medications yet</p>
          <p style={{ fontSize: "0.8125rem", marginTop: "0.5rem" }}>Tap + to add your first medication</p>
        </div>
      )}
    </div>
  );
}
