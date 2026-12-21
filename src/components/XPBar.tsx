/** Barre de progression XP vers le prochain niveau. */
import { levelFromXp } from "@/hooks/useProgress";

export function XPBar({ xp }: { xp: number }) {
  const { level, intoLevel, nextLevelXp } = levelFromXp(xp);
  const pct = Math.min(100, Math.round((intoLevel / nextLevelXp) * 100));
  return (
    <div>
      <div className="flex justify-between text-xs text-muted-foreground mb-1">
        <span>Niveau {level}</span>
        <span>{intoLevel} / {nextLevelXp} XP</span>
      </div>
      <div className="h-2.5 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-primary-glow transition-[width] duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
