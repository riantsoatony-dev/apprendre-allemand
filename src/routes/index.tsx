import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Brain, Languages, Trophy, Flame, Target } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { XPBar } from "@/components/XPBar";
import { useProgress } from "@/hooks/useProgress";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "DeutschPlay — Apprendre l'allemand en jouant" },
      {
        name: "description",
        content:
          "Apprenez l'allemand de A1 à B2 grâce à des mini-jeux interactifs: quiz, memory, articles der/die/das.",
      },
      { property: "og:title", content: "DeutschPlay" },
      { property: "og:description", content: "L'allemand en jouant, du A1 au B2." },
    ],
  }),
  component: Home,
});

const games = [
  {
    to: "/quiz",
    title: "Quiz de vocabulaire",
    desc: "Traduction FR ↔ DE, difficulté progressive.",
    icon: Languages,
    accent: "from-primary to-primary-glow",
  },
  {
    to: "/memory",
    title: "Jeu de mémoire",
    desc: "Associez chaque mot allemand à sa traduction.",
    icon: Brain,
    accent: "from-accent to-primary-glow",
  },
  {
    to: "/articles",
    title: "Der · Die · Das",
    desc: "Maîtrisez les articles définis allemands.",
    icon: BookOpen,
    accent: "from-primary to-accent",
  },
];

function Home() {
  const { progress } = useProgress();
  const totalAnswered = Object.values(progress.games).reduce((s, g) => s + g.played, 0);
  const totalCorrect = Object.values(progress.games).reduce((s, g) => s + g.correct, 0);
  const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  return (
    <AppShell>
      {/* Hero */}
      <section className="mb-10">
        <span className="chip mb-4">Nouveau · PWA installable</span>
        <h1 className="text-4xl md:text-6xl font-bold leading-[1.05] mb-4">
          Apprenez l'allemand <br />
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            en jouant.
          </span>
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Du niveau A1 au B2 — vocabulaire, articles, mémoire, et plus encore. Hors ligne,
          rapide, sur tous vos appareils.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/quiz" className="btn-primary">Commencer un quiz</Link>
          <Link to="/memory" className="btn-ghost">Jouer au memory</Link>
        </div>
      </section>

      {/* Stats */}
      <section className="grid sm:grid-cols-3 gap-4 mb-10">
        <div className="card-elevated p-5">
          <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
            <Trophy className="w-4 h-4" /> Expérience
          </div>
          <div className="text-3xl font-bold mb-3">{progress.xp} XP</div>
          <XPBar xp={progress.xp} />
        </div>
        <div className="card-elevated p-5">
          <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
            <Flame className="w-4 h-4" /> Série
          </div>
          <div className="text-3xl font-bold">{progress.streakDays} jour{progress.streakDays > 1 ? "s" : ""}</div>
          <p className="text-sm text-muted-foreground mt-2">Revenez chaque jour pour la maintenir.</p>
        </div>
        <div className="card-elevated p-5">
          <div className="flex items-center gap-2 text-muted-foreground text-sm mb-1">
            <Target className="w-4 h-4" /> Précision
          </div>
          <div className="text-3xl font-bold">{accuracy}%</div>
          <p className="text-sm text-muted-foreground mt-2">{totalCorrect} / {totalAnswered} réponses correctes</p>
        </div>
      </section>

      {/* Games */}
      <section>
        <h2 className="text-2xl font-bold mb-4">Choisissez un jeu</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {games.map((g) => {
            const Icon = g.icon;
            return (
              <Link
                key={g.to}
                to={g.to}
                className="card-elevated p-5 group hover:-translate-y-1 transition-transform"
              >
                <div className={`inline-flex w-12 h-12 rounded-xl items-center justify-center bg-gradient-to-br ${g.accent} text-primary-foreground mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold mb-1">{g.title}</h3>
                <p className="text-sm text-muted-foreground">{g.desc}</p>
              </Link>
            );
          })}
        </div>
      </section>
    </AppShell>
  );
}
