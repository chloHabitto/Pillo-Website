import { useEffect, useRef, useState } from "react";
import "./styles.css";
import Legal from "./pages/Legal";
import { CONTACT_EMAIL, asset, routeFromHash, type Route } from "./site";

const PILL_SVG = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 4a4 4 0 0 1 4 4v8a4 4 0 0 1-8 0V8a4 4 0 0 1 4-4Z" />
    <path d="M12 4a4 4 0 0 0-4 4v8a4 4 0 0 0 8 0V8a4 4 0 0 0-4-4Z" />
  </svg>
);

const LOGO_DEFAULT = asset("pillo-logo-default.png");
const LOGO_DARK = asset("pillo-logo-dark.png");

function Logo({ small = false, theme }: { small?: boolean; theme: "light" | "dark" }) {
  const src = theme === "dark" ? LOGO_DARK : LOGO_DEFAULT;
  return (
    <div className={small ? "footer-logo-icon" : "navbar-logo-icon"} aria-hidden>
      <img src={src} alt="" className="logo-img" width={small ? 32 : 36} height={small ? 32 : 36} />
    </div>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function BarChartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="20" x2="12" y2="10" />
      <line x1="18" y1="20" x2="18" y2="4" />
      <line x1="6" y1="20" x2="6" y2="16" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={16} height={16}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={16} height={16}>
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={16} height={16}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function ThemeToggle({ theme, onToggle, className = "" }: { theme: "light" | "dark"; onToggle: () => void; className?: string }) {
  return (
    <button
      type="button"
      className={`navbar-theme-btn ${className}`.trim()}
      onClick={onToggle}
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    >
      {theme === "light" ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}

const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "features", label: "Features", href: "#features" },
  { id: "cta", label: "Get Started", href: "#cta" },
];

const FEATURES = [
  {
    icon: PILL_SVG,
    title: "Your Daily Doses, Simplified",
    desc: "See all your medications at a glance, organized by morning, afternoon, and evening schedules.",
  },
  {
    icon: <BarChartIcon />,
    title: "Combine Any Pill Strengths",
    desc: "Easily manage different dosages and combine pill strengths to match your prescription exactly.",
  },
  {
    icon: <ClockIcon />,
    title: "Track What You Have",
    desc: "Keep a running inventory of your medications so you never run out unexpectedly.",
  },
  {
    icon: <BellIcon />,
    title: "Never Miss a Dose",
    desc: "Smart reminders that adapt to your schedule and keep you on track with your health routine.",
  },
];

function getTheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  const stored = localStorage.getItem("pillo-theme") as "light" | "dark" | null;
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function setTheme(value: "light" | "dark") {
  localStorage.setItem("pillo-theme", value);
  document.documentElement.setAttribute("data-theme", value);
}

export default function App() {
  const [theme, setThemeState] = useState<"light" | "dark">("light");
  const [activeSection, setActiveSection] = useState<string>("home");
  const [emailCopied, setEmailCopied] = useState(false);
  const [route, setRoute] = useState<Route | null>(() => routeFromHash(window.location.hash));

  useEffect(() => {
    const onHash = () => {
      const next = routeFromHash(window.location.hash);
      setRoute(next);
      if (next) window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Coming back from a page to #features etc.: the section exists only after the home page renders.
  useEffect(() => {
    if (route) return;
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, [route]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = CONTACT_EMAIL;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setEmailCopied(true);
        setTimeout(() => setEmailCopied(false), 2000);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  useEffect(() => {
    const t = getTheme();
    setThemeState(t);
    document.documentElement.setAttribute("data-theme", t);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = e.target.id;
          if (id) setActiveSection(id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );
    ["home", "features", "cta"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [route]);

  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Mobile menu: Escape closes and returns focus, the page under it does not scroll,
  // and widening past the breakpoint closes it.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 768px)");
    const onWide = () => wide.matches && setMenuOpen(false);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    menuRef.current?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true });
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [route]);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setThemeState(next);
    setTheme(next);
  };

  return (
    <>
      <header className="navbar">
        <div className="container">
          <a href="#home" className="navbar-logo" aria-label="Pillo home">
            <Logo theme={theme} />
            Pillo
          </a>
          <nav className="navbar-links">
            {NAV_LINKS.map(({ id, label, href }) => (
              <a key={id} href={href} className={!route && activeSection === id ? "active" : undefined}>
                {label}
              </a>
            ))}
          </nav>
          <div className="navbar-actions">
            <ThemeToggle theme={theme} onToggle={toggleTheme} className="navbar-theme-desktop" />
            <a href="#cta" className="navbar-download" onClick={() => setMenuOpen(false)}>
              Download
            </a>
            <button
              ref={menuButtonRef}
              type="button"
              className={`navbar-menu-btn${menuOpen ? " open" : ""}`}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu-backdrop${menuOpen ? " open" : ""}`} aria-hidden onClick={() => setMenuOpen(false)} />
      <div id="mobile-menu" ref={menuRef} className={`mobile-menu${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
        <div className="container">
          <nav className="mobile-menu-links" aria-label="Main">
            {NAV_LINKS.map(({ id, label, href }) => (
              <a
                key={id}
                href={href}
                className={!route && activeSection === id ? "active" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="mobile-menu-row">
            <span>{theme === "light" ? "Light mode" : "Dark mode"}</span>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>
          <a href="#cta" className="mobile-menu-download" onClick={() => setMenuOpen(false)}>
            Download
          </a>
        </div>
      </div>

      <main>
        {route ? (
          <Legal route={route} />
        ) : (
        <>
        <section id="home" className="hero">
          <div className="container">
            <div>
              <div className="hero-badge">
                <span className="hero-badge-dot" aria-hidden />
                Your daily health companion
              </div>
              <h1 className="hero-title">
                Your Daily Doses, <strong>Simplified</strong>
              </h1>
              <p className="hero-subtitle">
                Never miss a dose again. Pillo helps you track medications, combine pill strengths, and stay on top of your health — effortlessly.
              </p>
              <div className="hero-buttons">
                <a href="#cta" className="hero-btn-primary">
                  Download Free
                </a>
                <a href="#features" className="hero-btn-secondary">
                  Learn More
                </a>
              </div>
            </div>
            <div className="hero-mockup-wrap">
              <div className="hero-mockup">
                <img src={asset("Home-screen.png")} alt="Pillo app home screen" className="hero-mockup-img" />
              </div>
              <div className="hero-mascot" aria-hidden>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width={40} height={40}>
                  <path d="M12 4a4 4 0 0 1 4 4v8a4 4 0 0 1-8 0V8a4 4 0 0 1 4-4Z" />
                  <path d="M12 4a4 4 0 0 0-4 4v8a4 4 0 0 0 8 0V8a4 4 0 0 0-4-4Z" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="features">
          <div className="container">
            <div className="features-header">
              <h2 className="features-title">
                Everything you need to <strong>stay healthy</strong>
              </h2>
              <p className="features-subtitle">
                Simple, powerful tools designed to make medication management stress-free.
              </p>
            </div>
            <div className="features-grid">
              {FEATURES.map((f) => (
                <article key={f.title} className="feature-card">
                  <div className="feature-icon">{f.icon}</div>
                  <h3 className="feature-title">{f.title}</h3>
                  <p className="feature-desc">{f.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="cta" className="cta">
          <div className="container">
            <div className="cta-card">
              <div className="cta-deco cta-deco-1" aria-hidden />
              <div className="cta-deco cta-deco-2" aria-hidden />
              <div className="cta-content">
                <div className="cta-icon cta-icon-logo">
                  <img src={theme === "dark" ? LOGO_DARK : LOGO_DEFAULT} alt="" width={40} height={40} />
                </div>
                <h2 className="cta-title">Start tracking today</h2>
                <p className="cta-subtitle">
                  Everything you need to stay on your medication routine, in one simple app. Free to download, easy to use.
                </p>
                <a href="#" className="cta-btn">
                  Get Pillo Free
                </a>
              </div>
            </div>
          </div>
        </section>

        </>
        )}

        <footer className="footer">
          <div className="container">
            <a href="#home" className="footer-logo" aria-label="Pillo home">
              <Logo small theme={theme} />
              Pillo
            </a>
            <div className="footer-links">
              <nav className="footer-nav" aria-label="Legal and support">
                <a href="#/terms">Terms of Use</a>
                <a href="#/privacy">Privacy Policy</a>
                <a href="#/support">Support</a>
              </nav>
              <div className="footer-email">
                <span className="footer-email-icon" aria-hidden>
                  <MailIcon />
                </span>
                <span className="footer-email-label">Email:</span>
                <a className="footer-email-text" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                <button
                  type="button"
                  className={`footer-email-copy ${emailCopied ? "copied" : ""}`}
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  title={emailCopied ? "Copied!" : "Copy email"}
                >
                  {emailCopied ? <CheckIcon /> : <CopyIcon />}
                </button>
              </div>
            </div>
            <p className="footer-copy">© 2026 Pillo. Your health, simplified.</p>
          </div>
        </footer>
      </main>
    </>
  );
}
