import { cn } from "@/lib/utils";

interface AdherenceStatsProps {
  adherencePercent: number;
  currentStreak: number;
  longestStreak: number;
  className?: string;
}

export function AdherenceStats({
  adherencePercent,
  currentStreak,
  longestStreak,
  className,
}: AdherenceStatsProps) {
  return (
    <div className={cn("grid grid-cols-3 gap-3", className)}>
      <div className="p-4 rounded-2xl bg-card border shadow-soft text-center">
        <p className="text-2xl font-extrabold text-primary">{adherencePercent}%</p>
        <p className="text-xs text-muted-foreground mt-1">Adherence</p>
      </div>
      <div className="p-4 rounded-2xl bg-card border shadow-soft text-center">
        <p className="text-2xl font-extrabold text-foreground">{currentStreak}</p>
        <p className="text-xs text-muted-foreground mt-1">Current streak</p>
      </div>
      <div className="p-4 rounded-2xl bg-card border shadow-soft text-center">
        <p className="text-2xl font-extrabold text-foreground">{longestStreak}</p>
        <p className="text-xs text-muted-foreground mt-1">Longest streak</p>
      </div>
    </div>
  );
}
