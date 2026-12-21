/**
 * Articles allemands — der / die / das.
 * Une session = 12 mots. +5 XP par bonne réponse.
 */
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Check, X } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { byLevel, levels, shuffled, vocabulary, type Article, type Level, type VocabEntry } from "@/data/vocabulary";
import { useProgress } from "@/hooks/useProgress";

export const Route = createFileRoute("/articles")({
  head: () => ({
    meta: [
      { title: "Der · Die · Das · DeutschPlay" },
      { name: "description", content: "Apprenez les articles allemands der/die/das." },
    ],
  }),
  component: ArticlesPage,
});

const ARTICLES: Article[] = ["der", "die", "das"];
const SESSION = 12;

function buildList(level: Level): VocabEntry[] {
  const pool = byLevel(level).filter((v) => v.article);
  const source = pool.length >= SESSION ? pool : vocabulary.filter((v) => v.article);
  return shuffled(source).slice(0, SESSION);
}

function ArticlesPage() {
  const { recordGame } = useProgress();
  const [level, setLevel] = useState<Level>("A1");
  const [list, setList] = useState<VocabEntry[]>(() => buildList("A1"));
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<Article | null>(null);
  const [correct, setCorrect] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    restart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level]);

  const restart = () => {
    setList(buildList(level));
    setIdx(0);
    setPicked(null);
    setCorrect(0);
    setFinished(false);
  };

  const w = list[idx];

  const submit = (a: Article) => {
    if (picked) return;
    setPicked(a);
    if (a === w.article) setCorrect((c) => c + 1);
  };

  const next = () => {
    if (idx + 1 < list.length) {
      setIdx((i) => i + 1);
      setPicked(null);
    } else {
      const finalCorrect = correct + (picked === w.article ? 1 : 0);
      recordGame("articles", { correct: finalCorrect, total: list.length, xp: finalCorrect * 5 });
      setFinished(true);
    }
  };

  return (
    <AppShell>
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground mb-4 hover:text-foreground">
        <ArrowLeft className="w-4 h-4" /> Retour
      </Link>

      <div className="flex flex-wrap items-center gap-2 mb-6">
        <h1 className="text-3xl font-bold mr-auto">Der · Die · Das</h1>
        <div className="flex gap-1 p-1 rounded-lg bg-secondary">
          {levels.map((l) => (
            <button
              key={l}
              onClick={() => setLevel(l)}
              className={
                "px-3 py-1 rounded-md text-sm font-medium " +
                (level === l ? "bg-card shadow-sm" : "text-muted-foreground")
              }
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {finished ? (
        <div className="card-elevated p-8 text-center">
          <div className="text-5xl mb-3">🏅</div>
          <h2 className="text-2xl font-bold mb-2">Session terminée</h2>
          <p className="text-muted-foreground mb-4">
            {correct} / {list.length} bons articles · +{correct * 5} XP
          </p>
          <div className="flex justify-center gap-2">
            <button className="btn-primary" onClick={restart}>Rejouer</button>
            <Link to="/" className="btn-ghost">Accueil</Link>
          </div>
        </div>
      ) : (
        <div className="card-elevated p-6 md:p-10 text-center">
          <p className="text-sm text-muted-foreground mb-2">
            Quel est l'article correct ? · {idx + 1}/{list.length}
          </p>
          {w.emoji && <div className="text-5xl mb-2">{w.emoji}</div>}
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-2">{w.de}</h2>
          <p className="text-muted-foreground mb-8 italic">{w.fr}</p>

          <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto">
            {ARTICLES.map((a) => {
              const isAnswer = a === w.article;
              const isPicked = picked === a;
              const state = !picked
                ? "bg-card hover:bg-secondary border-border"
                : isAnswer
                ? "bg-[color-mix(in_oklab,var(--success)_22%,transparent)] border-[color:var(--success)]"
                : isPicked
                ? "bg-[color-mix(in_oklab,var(--destructive)_18%,transparent)] border-[color:var(--destructive)]"
                : "bg-card opacity-60 border-border";
              return (
                <button
                  key={a}
                  onClick={() => submit(a)}
                  className={`py-4 rounded-xl border-2 font-display font-bold text-lg flex items-center justify-center gap-2 transition-all ${state}`}
                >
                  {a}
                  {picked && isAnswer && <Check className="w-5 h-5 text-[color:var(--success)]" />}
                  {picked && isPicked && !isAnswer && <X className="w-5 h-5 text-destructive" />}
                </button>
              );
            })}
          </div>

          {picked && (
            <div className="mt-6">
              <button className="btn-primary" onClick={next}>
                {idx + 1 < list.length ? "Suivant" : "Voir le résultat"}
              </button>
            </div>
          )}
        </div>
      )}
    </AppShell>
  );
}
