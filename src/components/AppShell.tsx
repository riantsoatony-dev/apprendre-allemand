/** Coquille d'application: en-tête, navigation, conteneur principal. */
import { Link, useRouterState } from "@tanstack/react-router";
import { Moon, Sun, Flame, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { useTheme } from "@/hooks/useTheme";
import { useProgress, levelFromXp } from "@/hooks/useProgress";

const nav = [
  { to: "/", label: "Accueil" },
  { to: "/quiz", label: "Quiz" },
  { to: "/memory", label: "Memory" },
  { to: "/articles", label: "Articles" },
];

export function AppShell({ children }: { children: ReactNode }) {
  const { theme, toggle } = useTheme();
  const { progress } = useProgress();
  const { level } = levelFromXp(progress.xp);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 backdrop-blur-md bg-background/70 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-primary-glow text-primary-foreground shadow-[var(--shadow-glow)]">
              <Sparkles className="w-5 h-5" />
            </span>
            <span className="font-display text-lg tracking-tight">DeutschPlay</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 ml-4">
            {nav.map((n) => {
              const active = pathname === n.to;
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className={
                    "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors " +
                    (active
                      ? "bg-secondary text-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/60")
                  }
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <span className="chip" title="Niveau">
              <Sparkles className="w-3.5 h-3.5" /> Lv {level}
            </span>
            <span className="chip" title="Série de jours">
              <Flame className="w-3.5 h-3.5" /> {progress.streakDays}j
            </span>
            <button onClick={toggle} className="btn-ghost !p-2" aria-label="Basculer le thème">
              {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        <nav className="md:hidden flex items-center gap-1 px-3 pb-2 overflow-x-auto">
          {nav.map((n) => {
            const active = pathname === n.to;
            return (
              <Link
                key={n.to}
                to={n.to}
                className={
                  "px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap " +
                  (active ? "bg-secondary" : "text-muted-foreground")
                }
              >
                {n.label}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">{children}</main>

      <footer className="border-t py-6 text-center text-xs text-muted-foreground">
        DeutschPlay · Open source · Apprenez l'allemand en jouant
      </footer>
    </div>
  );
}
