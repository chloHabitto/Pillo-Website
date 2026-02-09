import { NavLink } from "react-router-dom";
import { CalendarDays, Pill, Clock, User } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { to: "/", icon: CalendarDays, label: "Today" },
  { to: "/pillbox", icon: Pill, label: "Pill Box" },
  { to: "/history", icon: Clock, label: "History" },
  { to: "/account", icon: User, label: "Account" },
] as const;

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t bg-card shadow-elevated pb-safe">
      <div className="flex items-center justify-around h-16 px-2">
        {tabs.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center justify-center gap-1 flex-1 h-full rounded-xl transition-all duration-200 min-w-0",
                isActive
                  ? "bg-primary-light text-primary font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              )
            }
          >
            <Icon className="h-6 w-6 shrink-0" strokeWidth={2} />
            <span className="text-xs truncate max-w-full">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
