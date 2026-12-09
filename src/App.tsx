import { useEffect, useRef, useState } from "react";
import "./styles.css";
import Legal from "./pages/Legal";
import { CONTACT_EMAIL, asset, routeFromHash, type Route } from "./site";

const LOGO_DEFAULT = asset("pillo-logo-default.png");
const LOGO_DARK = asset("pillo-logo-dark.png");

function Logo({ small = false, theme }: { small?: boolean; theme: "light" | "dark" }) {
  const size = small ? 30 : 34;
  const src = theme === "dark" ? LOGO_DARK : LOGO_DEFAULT;
  return (
    <div className={small ? "footer-logo-icon" : "navbar-logo-icon"} aria-hidden>
      <img src={src} alt="" className="logo-img" width={size} height={size} />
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

function CheckLineIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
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
  { id: "features", label: "Features", href: "#features" },
  { id: "privacy", label: "Privacy", href: "#privacy" },
  { id: "support", label: "Support", href: "#support" },
];

const PROMISES = [
  {
    icon: <CheckLineIcon />,
    title: "No streaks, no guilt",
    body: "Skipped is skipped, not failed. Tomorrow counts too.",
  },
  {
    icon: <ShieldIcon />,
    title: "Private by default",
    body: "No ads, ever. Your data stays yours.",
  },
  {
    icon: <ClockIcon />,
    title: "Set up in a minute",
    body: "Only the name is needed. Add the rest when you like.",
  },
];

type Screen = { src: string; alt: string; down?: boolean };

const FEATURES: {
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  reverse?: boolean;
  screens: Screen[];
}[] = [
  {
    eyebrow: "TODAY",
    title: "Know what’s next, at a glance",
    body: "Your next dose sits at the top with Take and Skip. Everything else for the day is listed underneath, with as-needed medicines ready to log.",
    points: ["One tap to take or skip", "Undo if you tap by mistake", "A quiet week strip to look back or ahead"],
    screens: [{ src: "screens/today.png", alt: "Today screen" }],
  },
  {
    eyebrow: "ADD TO PILL BOX",
    title: "Add a medicine in about a minute",
    body: "One question at a time: name, strength, form, when you take it, how it looks. Skip anything you don’t know yet.",
    points: [
      "Several strengths, and combinations like 2 × 200 mg",
      "A different amount at different times",
      "Pick a shape and colours so it looks like yours",
    ],
    reverse: true,
    screens: [
      { src: "screens/add-name.png", alt: "Add a medicine: What’s it called?", down: true },
      { src: "screens/add-schedule.png", alt: "Add a medicine: When do you take it?" },
    ],
  },
  {
    eyebrow: "PILL BOX",
    title: "Never run out by surprise",
    body: "Pillo counts down as you log doses and lets you know when it’s time to refill. Group everything with your own labels.",
    points: ["Days left for each medicine", "A refill reminder at the number you choose", "Labels like Prescriptions and Supplements"],
    screens: [{ src: "screens/pillbox.png", alt: "Pill Box screen with stock bars" }],
  },
  {
    eyebrow: "HISTORY AND CHECK-INS",
    title: "See your week, kindly",
    body: "A calendar of what you took, with taken, skipped and missed shown by shape, not just colour. Add a 10-second check-in on mood, focus and sleep to see how you’re doing alongside it.",
    points: ["Calendar and list views", "Check-ins only you can see", "Export everything as a CSV"],
    reverse: true,
    screens: [
      { src: "screens/history.png", alt: "History screen with a week summary and calendar" },
      { src: "screens/checkin.png", alt: "Check-in sheet with mood, focus and sleep", down: true },
    ],
  },
];

const PRIVACY_POINTS = [
  { title: "Face ID lock", body: "Asks each time you open it." },
  { title: "Quiet reminders", body: "No medicine names on your lock screen." },
  { title: "Backup and sync", body: "Restore on a new iPhone." },
  { title: "Yours to delete", body: "Export or erase it all, any time." },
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
    ["home", "features", "privacy", "cta", "support"].forEach((id) => {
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

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="navbar">
        <div className="container">
          <a href="#home" className="navbar-logo" aria-label="Pillo home">
            <Logo theme={theme} />
            Pillo
          </a>
          <nav className="navbar-links" aria-label="Main">
            {NAV_LINKS.map(({ id, label, href }) => (
              <a key={id} href={href} className={!route && activeSection === id ? "active" : undefined}>
                {label}
              </a>
            ))}
          </nav>
          <div className="navbar-actions">
            <ThemeToggle theme={theme} onToggle={toggleTheme} className="navbar-theme-desktop" />
            <a href="#get" className="navbar-download" onClick={closeMenu}>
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

      <div className={`mobile-menu-backdrop${menuOpen ? " open" : ""}`} aria-hidden onClick={closeMenu} />
      <div id="mobile-menu" ref={menuRef} className={`mobile-menu${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
        <div className="container">
          <nav className="mobile-menu-links" aria-label="Main">
            {NAV_LINKS.map(({ id, label, href }) => (
              <a
                key={id}
                href={href}
                className={!route && activeSection === id ? "active" : undefined}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="mobile-menu-row">
            <span>{theme === "light" ? "Light mode" : "Dark mode"}</span>
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>
          <a href="#get" className="mobile-menu-download" onClick={closeMenu}>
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
                <div className="hero-card">
                  <div className="txt hero-copy">
                    <p className="eyebrow hero-eyebrow">FOR MEDICINES AND VITAMINS</p>
                    <h1 className="hero-title">
                      Your daily doses,
                      <br />
                      made simple.
                    </h1>
                    <p className="hero-subtitle">
                      See what to take today, log a dose in one tap, and keep everything you take in one calm place. With a few friendly faces along the way.
                    </p>
                    <div className="hero-actions">
                      <a href="#get" className="btn btn-primary">
                        Download on the App Store
                      </a>
                      <a href="#features" className="btn btn-secondary">
                        See how it works
                      </a>
                    </div>
                    <p className="hero-caption">Free to download · iPhone</p>
                  </div>
                  <div className="pic hero-pic">
                    <img
                      className="phone phone-hero"
                      src={asset("screens/today.png")}
                      alt="Pillo Today screen: Up next card with Take and Skip, then the rest of today"
                    />
                    <img className="hero-cast" src={asset("characters/cast.png")} alt="" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </section>

            <section className="promises" aria-label="Promises">
              <div className="container">
                <div className="promise-grid">
                  {PROMISES.map((item) => (
                    <article key={item.title} className="promise">
                      {item.icon}
                      <div>
                        <p className="promise-title">{item.title}</p>
                        <p>{item.body}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section id="features" className="features">
              <div className="container features-stack">
                <div className="features-intro">
                  <h2>Everything in one calm place</h2>
                  <p>Pillo does a few things, and does them gently.</p>
                </div>
                {FEATURES.map((feature) => (
                  <div key={feature.eyebrow} className={feature.reverse ? "feature-row reverse" : "feature-row"}>
                    <div className="txt">
                      <p className="eyebrow">{feature.eyebrow}</p>
                      <h3>{feature.title}</h3>
                      <p className="lede">{feature.body}</p>
                      <ul className="points">
                        {feature.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                    <div className={feature.screens.length > 1 ? "pic phones" : "pic"}>
                      {feature.screens.map((screen) => (
                        <img
                          key={screen.src}
                          className={screen.down ? "phone phone-down" : "phone"}
                          src={asset(screen.src)}
                          alt={screen.alt}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="privacy" className="privacy">
              <div className="container">
                <div className="privacy-card">
                  <div className="privacy-copy">
                    <h2>Your health is personal. Pillo keeps it that way.</h2>
                    <p>
                      No ads and no selling your data. Lock Pillo with Face ID, keep medicine names out of reminders, and delete everything whenever you want.
                    </p>
                  </div>
                  <div className="privacy-grid">
                    {PRIVACY_POINTS.map((item) => (
                      <article key={item.title} className="privacy-item">
                        <p className="privacy-item-title">{item.title}</p>
                        <p>{item.body}</p>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section id="cta" className="cta">
              <div className="container">
                <div className="cta-card" id="get">
                  <img src={asset("characters/wave.png")} alt="" aria-hidden="true" />
                  <h2>Start your routine today</h2>
                  <p>Medicines, vitamins and supplements, all in one simple app. Free to download.</p>
                  <a href="#" className="btn btn-dark">
                    Download on the App Store
                  </a>
                </div>
              </div>
            </section>
          </>
        )}

        <footer id="support" className="footer">
          <div className="container footer-main">
            <div className="footer-brand">
              <a href="#home" className="footer-logo" aria-label="Pillo home">
                <Logo small theme={theme} />
                Pillo
              </a>
              <p>
                Pillo helps you keep a routine. It isn’t medical advice — talk to your doctor or pharmacist about your medicines.
              </p>
            </div>
            <div className="footer-cols">
              <nav className="footer-col" aria-label="App">
                <p className="footer-label">APP</p>
                <a href="#features">Features</a>
                <a href="#privacy">Privacy</a>
                <a href="#get">Download</a>
              </nav>
              <nav className="footer-col" aria-label="Help">
                <p className="footer-label">HELP</p>
                <a href="#/support">Support</a>
                <a href="#/privacy">Privacy Policy</a>
                <a href="#/terms">Terms of Use</a>
              </nav>
              <div className="footer-col">
                <p className="footer-label">CONTACT</p>
                <a className="footer-mail" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>
          <div className="container footer-copy">© 2026 Pillo</div>
        </footer>
      </main>
    </>
  );
}
