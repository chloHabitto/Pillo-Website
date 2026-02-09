import { Sun, Moon, Monitor } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import { useTheme } from "@/contexts/ThemeContext";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { Theme } from "@/contexts/ThemeContext";

export default function Account() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur border-b px-4 py-4 safe-area-inset-top">
        <h1 className="text-xl font-extrabold text-foreground">Account</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Settings and profile</p>
      </header>

      <main className="px-4 py-4 pb-40 space-y-8">
        <section>
          <h2 className="text-base font-bold text-foreground mb-3">Profile</h2>
          <div className="p-4 rounded-2xl bg-card border shadow-soft text-sm text-muted-foreground">
            Coming soon
          </div>
        </section>

        <section>
          <h2 className="text-base font-bold text-foreground mb-3">Appearance</h2>
          <div className="p-4 rounded-2xl bg-card border shadow-soft">
            <Label className="text-sm font-medium">Theme</Label>
            <div className="flex gap-2 mt-3">
              {(
                [
                  { value: "light" as Theme, icon: Sun, label: "Light" },
                  { value: "dark" as Theme, icon: Moon, label: "Dark" },
                  { value: "auto" as Theme, icon: Monitor, label: "Auto" },
                ] as const
              ).map(({ value, icon: Icon, label }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setTheme(value)}
                  className={cn(
                    "flex-1 flex flex-col items-center gap-2 py-3 px-4 rounded-xl border-2 transition-all duration-200",
                    theme === value
                      ? "border-primary bg-primary-light text-primary"
                      : "border-border bg-muted/50 text-muted-foreground hover:bg-muted"
                  )}
                >
                  <Icon className="h-6 w-6" />
                  <span className="text-sm font-medium">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-base font-bold text-foreground mb-3">Notifications</h2>
          <div className="p-4 rounded-2xl bg-card border shadow-soft text-sm text-muted-foreground">
            Coming soon
          </div>
        </section>

        <section>
          <h2 className="text-base font-bold text-foreground mb-3">Data</h2>
          <div className="p-4 rounded-2xl bg-card border shadow-soft text-sm text-muted-foreground">
            Export / backup — coming soon
          </div>
        </section>

        <footer className="pt-8 pb-4 text-center text-xs text-muted-foreground border-t">
          <p>Pillo v1.0.0</p>
          <p className="mt-2 max-w-sm mx-auto">
            This app is for tracking only. It does not provide medical advice. Always
            follow your healthcare provider&apos;s instructions.
          </p>
        </footer>
      </main>

      <BottomNav />
    </div>
  );
}
