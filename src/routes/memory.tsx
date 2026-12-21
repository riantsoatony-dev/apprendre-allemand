/**
 * Jeu de mémoire — associez le mot allemand à sa traduction française.
 * 8 paires => 16 cartes. +5 XP par paire trouvée, bonus -coups.
 */
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { byLevel, levels, shuffled, vocabulary, type Level } from "@/data/vocabulary";
import { useProgress } from "@/hooks/useProgress";

export const Route = createFileRoute("/memory")({
  head: () => ({
    meta: [
      { title: "Memory · DeutschPlay" },
      { name: "description", content: "Jeu de mémoire allemand-français." },
    ],
  }),
  component: MemoryPage,
});

interface Card {
  id: string;
  pairId: string;
  text: string;
  lang: "de" | "fr";
  emoji?: string;
}

function buildDeck(level: Level): Card[] {
  const pool = byLevel(level);
  const source = pool.length >= 8 ? pool : vocabulary;
  const picks = shuffled(source).slice(0, 8);
  const cards: Card[] = [];
  for (const w of picks) {
    cards.push({ id: `${w.id}-de`, pairId: w.id, text: w.de, lang: "de", emoji: w.emoji });
    cards.push({ id: `${w.id}-fr`, pairId: w.id, text: w.fr, lang: "fr", emoji: w.emoji });
  }
  return shuffled(cards);
}

function MemoryPage() {
  const { recordGame } = useProgress();
  const [level, setLevel] = useState<Level>("A1");
  const [deck, setDeck] = useState<Card[]>(() => buildDeck("A1"));
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [recorded, setRecorded] = useState(false);

  useEffect(() => {
    restart();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level]);

  const restart = () => {
    setDeck(buildDeck(level));
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setRecorded(false);
  };

  const onClick = (card: Card) => {
    if (flipped.length === 2) return;
    if (flipped.includes(card.id) || matched.includes(card.pairId)) return;
    const next = [...flipped, card.id];
    setFlipped(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next.map((id) => deck.find((c) => c.id === id)!);
      if (a.pairId === b.pairId) {
        setTimeout(() => {
          setMatched((m) => [...m, a.pairId]);
          setFlipped([]);
        }, 450);
      } else {
        setTimeout(() => setFlipped([]), 900);
      }
    }
  };

  const finished = matched.length === 8;

  useEffect(() => {
    if (finished && !recorded) {
      const bonus = Math.max(0, 16 - moves);
      recordGame("memory", { correct: 8, total: 8, xp: 8 * 5 + bonus * 2 });
      setRecorded(true);
    }
  }, [finished, recorded, moves, recordGame]);

  const grid = useMemo(() => deck, [deck]);

  return (
    <AppShell>
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground mb-4 hover:text-foreground">
        <ArrowLeft className="w-4 h-4" /> Retour
      </Link>

      <div className="flex flex-wrap items-center gap-2 mb-6">
        <h1 className="text-3xl font-bold mr-auto">Jeu de mémoire</h1>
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
        <button onClick={restart} className="btn-ghost"><RotateCcw className="w-4 h-4" /> Recommencer</button>
      </div>

      <p className="text-sm text-muted-foreground mb-4">
        Coups : <span className="font-semibold text-foreground">{moves}</span> · Paires : {matched.length}/8
      </p>

      <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-2 sm:gap-3">
        {grid.map((c) => {
          const isFlipped = flipped.includes(c.id) || matched.includes(c.pairId);
          const isMatched = matched.includes(c.pairId);
          return (
            <button
              key={c.id}
              onClick={() => onClick(c)}
              className="aspect-[3/4] [perspective:800px]"
              aria-label="carte"
            >
              <div
                className={
                  "relative w-full h-full transition-transform duration-500 [transform-style:preserve-3d] " +
                  (isFlipped ? "[transform:rotateY(180deg)]" : "")
                }
              >
                {/* Dos */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary to-primary-glow [backface-visibility:hidden] shadow-[var(--shadow-glow)] flex items-center justify-center text-primary-foreground font-display text-2xl">
                  ?
                </div>
                {/* Face */}
                <div
                  className={
                    "absolute inset-0 rounded-xl [transform:rotateY(180deg)] [backface-visibility:hidden] border-2 flex flex-col items-center justify-center p-1 text-center text-sm font-semibold " +
                    (isMatched
                      ? "bg-[color-mix(in_oklab,var(--success)_18%,transparent)] border-[color:var(--success)]"
                      : "bg-card border-border")
                  }
                >
                  {c.emoji && <span className="text-2xl">{c.emoji}</span>}
                  <span className="break-words leading-tight">
                    {c.lang === "de" ? <em className="not-italic text-primary">{c.text}</em> : c.text}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {finished && (
        <div className="card-elevated mt-8 p-6 text-center">
          <h2 className="text-2xl font-bold mb-1">Gagné en {moves} coups !</h2>
          <p className="text-muted-foreground mb-4">XP gagnés ajoutés à votre progression.</p>
          <button className="btn-primary" onClick={restart}>Nouvelle partie</button>
        </div>
      )}
    </AppShell>
  );
}
