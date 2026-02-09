import { useState, useEffect } from "react";

type Theme = "light" | "dark" | "system";

export default function Account() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const stored = localStorage.getItem("pillo-theme") as Theme | null;
    if (stored && ["light", "dark", "system"].includes(stored)) {
      setTheme(stored);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    let effective: "light" | "dark" = theme === "system"
      ? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      : theme;
    root.setAttribute("data-theme", effective);
    localStorage.setItem("pillo-theme", theme);
  }, [theme]);

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-title">Account</h1>
      </header>

      <section className="settings-section">
        <h3>Theme</h3>
        <div className="theme-buttons">
          <button
            type="button"
            className={`btn ${theme === "light" ? "active" : ""}`}
            onClick={() => setTheme("light")}
          >
            Light
          </button>
          <button
            type="button"
            className={`btn ${theme === "dark" ? "active" : ""}`}
            onClick={() => setTheme("dark")}
          >
            Dark
          </button>
          <button
            type="button"
            className={`btn ${theme === "system" ? "active" : ""}`}
            onClick={() => setTheme("system")}
          >
            System
          </button>
        </div>
      </section>

      <section className="settings-section">
        <h3>Notifications</h3>
        <div className="coming-soon">Coming soon</div>
      </section>

      <section className="settings-section">
        <h3>Data export</h3>
        <div className="coming-soon">Coming soon</div>
      </section>

      <footer className="account-footer">
        <p>Pillo v1.0.0</p>
        <p>This app is for tracking purposes only. Always follow your healthcare provider’s instructions.</p>
      </footer>
    </div>
  );
}
