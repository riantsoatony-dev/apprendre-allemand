/**
 * Quiz de vocabulaire — FR↔DE.
 * 10 questions par session. +10 XP par bonne réponse.
 */
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, Check, X } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { byLevel, levels, shuffled, vocabulary, type Level, type VocabEntry } from "@/data/vocabulary";
import { useProgress } from "@/hooks/useProgress";

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: "Quiz · DeutschPlay" },
      { name: "description", content: "Quiz de vocabulaire allemand FR↔DE." },
    ],
  }),
  component: QuizPage,
});

type Direction = "fr-de" | "de-fr";

interface Question {
  word: VocabEntry;
  options: string[]; // 4 propositions
  answer: string;
  prompt: string;
  direction: Direction;
}

const QUESTIONS_PER_GAME = 10;

function buildQuestions(level: Level, direction: Direction): Question[] {
  const pool = byLevel(level);
  const fallback = pool.length >= 4 ? pool : vocabulary;
  const picks = shuffled(fallback).slice(0, QUESTIONS_PER_GAME);
  return picks.map((word) => {
    const answer = direction === "fr-de" ? word.de : word.fr;
    const prompt = direction === "fr-de" ? word.fr : word.de;
    const distractorsPool = shuffled(fallback.filter((w) => w.id !== word.id)).slice(0, 3);
    const distractors = distractorsPool.map((w) => (direction === "fr-de" ? w.de : w.fr));
    const options = shuffled([answer, ...distractors]);
    return { word, options, answer, prompt, direction };
  });
}

function QuizPage() {
  const { recordGame } = useProgress();
  const [level, setLevel] = useState<Level>("A1");
  const [direction, setDirection] = useState<Direction>("fr-de");
  const [questions, setQuestions] = useState<Question[]>(() => buildQuestions("A1", "fr-de"));
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[index];

  // Recréer les questions quand niveau/direction changent.
  useEffect(() => {
    setQuestions(buildQuestions(level, direction));
    setIndex(0);
    setPicked(null);
    setCorrectCount(0);
    setFinished(false);
  }, [level, direction]);

  const submit = (opt: string) => {
    if (picked) return;
    setPicked(opt);
    if (opt === q.answer) setCorrectCount((c) => c + 1);
  };

  const next = () => {
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1);
      setPicked(null);
    } else {
      const xp = correctCount * 10 + (picked === q.answer ? 10 : 0);
      // recordGame est appelé une seule fois en fin de partie
      recordGame("quiz", {
        correct: correctCount + (picked === q.answer ? 1 : 0),
        total: questions.length,
        xp,
      });
      setFinished(true);
    }
  };

  const restart = () => {
    setQuestions(buildQuestions(level, direction));
    setIndex(0);
    setPicked(null);
    setCorrectCount(0);
    setFinished(false);
  };

  const progressPct = useMemo(
    () => Math.round(((index + (picked ? 1 : 0)) / questions.length) * 100),
    [index, picked, questions.length],
  );

  return (
    <AppShell>
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground mb-4 hover:text-foreground">
        <ArrowLeft className="w-4 h-4" /> Retour
      </Link>

      <div className="flex flex-wrap items-center gap-2 mb-6">
        <h1 className="text-3xl font-bold mr-auto">Quiz de vocabulaire</h1>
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
        <div className="flex gap-1 p-1 rounded-lg bg-secondary">
          <button
            onClick={() => setDirection("fr-de")}
            className={
              "px-3 py-1 rounded-md text-sm font-medium " +
              (direction === "fr-de" ? "bg-card shadow-sm" : "text-muted-foreground")
            }
          >
            FR → DE
          </button>
          <button
            onClick={() => setDirection("de-fr")}
            className={
              "px-3 py-1 rounded-md text-sm font-medium " +
              (direction === "de-fr" ? "bg-card shadow-sm" : "text-muted-foreground")
            }
          >
            DE → FR
          </button>
        </div>
      </div>

      {finished ? (
        <div className="card-elevated p-8 text-center">
          <div className="text-5xl mb-3">🎉</div>
          <h2 className="text-2xl font-bold mb-2">Bravo !</h2>
          <p className="text-muted-foreground mb-4">
            {correctCount} / {questions.length} bonnes réponses · +{correctCount * 10} XP
          </p>
          <div className="flex justify-center gap-2">
            <button className="btn-primary" onClick={restart}>Rejouer</button>
            <Link to="/" className="btn-ghost">Accueil</Link>
          </div>
        </div>
      ) : (
        <>
          <div className="h-1.5 rounded-full bg-muted overflow-hidden mb-6">
            <div className="h-full bg-primary transition-all" style={{ width: `${progressPct}%` }} />
          </div>

          <div className="card-elevated p-6 md:p-10 text-center">
            <p className="text-sm text-muted-foreground mb-2">
              {direction === "fr-de" ? "Traduisez en allemand" : "Traduisez en français"}
            </p>
            {q.word.emoji && <div className="text-5xl mb-2">{q.word.emoji}</div>}
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
              {direction === "fr-de" && q.word.article ? `${q.word.article} ` : ""}
              {q.prompt}
            </h2>

            <div className="grid sm:grid-cols-2 gap-3 max-w-xl mx-auto">
              {q.options.map((opt) => {
                const isAnswer = opt === q.answer;
                const isPicked = picked === opt;
                const state = !picked
                  ? "bg-card hover:bg-secondary border-border"
                  : isAnswer
                  ? "bg-[color-mix(in_oklab,var(--success)_22%,transparent)] border-[color:var(--success)]"
                  : isPicked
                  ? "bg-[color-mix(in_oklab,var(--destructive)_18%,transparent)] border-[color:var(--destructive)]"
                  : "bg-card opacity-60 border-border";
                return (
                  <button
                    key={opt}
                    onClick={() => submit(opt)}
                    className={`text-left px-4 py-3 rounded-xl border-2 font-medium transition-all flex items-center justify-between ${state}`}
                  >
                    <span>{opt}</span>
                    {picked && isAnswer && <Check className="w-5 h-5 text-[color:var(--success)]" />}
                    {picked && isPicked && !isAnswer && <X className="w-5 h-5 text-destructive" />}
                  </button>
                );
              })}
            </div>

            {picked && (
              <div className="mt-6">
                <button className="btn-primary" onClick={next}>
                  {index + 1 < questions.length ? "Suivant" : "Voir le résultat"}
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </AppShell>
  );
}
