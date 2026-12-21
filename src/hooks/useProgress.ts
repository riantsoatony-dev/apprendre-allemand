/**
 * useProgress — persistance locale (localStorage) de la progression du joueur.
 * XP, niveau, streak (jours consécutifs), stats par jeu.
 *
 * Modifiez librement les formules ou ajoutez de nouvelles métriques.
 */
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "deutschplay.progress.v1";

export interface GameStats {
  played: number;
  correct: number;
  best: number;
}

export interface Progress {
  xp: number;
  streakDays: number;
  lastPlayedISO: string | null;
  games: Record<string, GameStats>;
}

const defaultProgress: Progress = {
  xp: 0,
  streakDays: 0,
  lastPlayedISO: null,
  games: {},
};

function loadProgress(): Progress {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    return { ...defaultProgress, ...JSON.parse(raw) };
  } catch {
    return defaultProgress;
  }
}

function saveProgress(p: Progress) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}

/** XP requis pour atteindre un niveau (croissance douce). */
export function xpForLevel(level: number): number {
  return Math.round(50 * Math.pow(level, 1.45));
}

export function levelFromXp(xp: number): { level: number; intoLevel: number; nextLevelXp: number } {
  let level = 1;
  while (xp >= xpForLevel(level + 1)) level++;
  const base = xpForLevel(level);
  const next = xpForLevel(level + 1);
  return { level, intoLevel: xp - base, nextLevelXp: next - base };
}

function sameDay(a: string, b: string) {
  return a.slice(0, 10) === b.slice(0, 10);
}

function isYesterday(prevISO: string, nowISO: string) {
  const prev = new Date(prevISO.slice(0, 10));
  const now = new Date(nowISO.slice(0, 10));
  const diff = (now.getTime() - prev.getTime()) / 86400000;
  return diff === 1;
}

export function useProgress() {
  const [progress, setProgress] = useState<Progress>(defaultProgress);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const persist = useCallback((next: Progress) => {
    setProgress(next);
    saveProgress(next);
  }, []);

  /** Ajoute du XP, met à jour streak et stats d'un jeu donné. */
  const recordGame = useCallback(
    (gameId: string, opts: { correct: number; total: number; xp: number }) => {
      const now = new Date().toISOString();
      const prev = loadProgress();
      const last = prev.lastPlayedISO;

      let streak = prev.streakDays;
      if (!last) streak = 1;
      else if (sameDay(last, now)) streak = Math.max(streak, 1);
      else if (isYesterday(last, now)) streak = streak + 1;
      else streak = 1;

      const prevStats = prev.games[gameId] ?? { played: 0, correct: 0, best: 0 };
      const next: Progress = {
        ...prev,
        xp: prev.xp + opts.xp,
        streakDays: streak,
        lastPlayedISO: now,
        games: {
          ...prev.games,
          [gameId]: {
            played: prevStats.played + opts.total,
            correct: prevStats.correct + opts.correct,
            best: Math.max(prevStats.best, opts.correct),
          },
        },
      };
      persist(next);
    },
    [persist],
  );

  const reset = useCallback(() => persist(defaultProgress), [persist]);

  return { progress, recordGame, reset };
}
