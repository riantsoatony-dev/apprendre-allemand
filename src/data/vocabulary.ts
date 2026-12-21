/**
 * Vocabulaire allemand — base de données locale.
 * Ajoutez/modifiez librement: chaque entrée est typée et utilisée par tous les jeux.
 *
 * level: A1 | A2 | B1 | B2
 * article: der (masc), die (fem), das (neut) — uniquement pour les noms
 */

export type Level = "A1" | "A2" | "B1" | "B2";
export type Article = "der" | "die" | "das";

export interface VocabEntry {
  id: string;
  de: string;          // mot allemand (sans article)
  fr: string;          // traduction française
  article?: Article;   // si nom commun
  level: Level;
  category: string;    // ex: "Maison", "Voyage", "Travail"
  emoji?: string;
}

export const vocabulary: VocabEntry[] = [
  // ----- A1 : Vie quotidienne -----
  { id: "v1",  de: "Haus",     fr: "maison",   article: "das", level: "A1", category: "Maison",   emoji: "🏠" },
  { id: "v2",  de: "Hund",     fr: "chien",    article: "der", level: "A1", category: "Animaux",  emoji: "🐶" },
  { id: "v3",  de: "Katze",    fr: "chat",     article: "die", level: "A1", category: "Animaux",  emoji: "🐱" },
  { id: "v4",  de: "Buch",     fr: "livre",    article: "das", level: "A1", category: "École",    emoji: "📕" },
  { id: "v5",  de: "Auto",     fr: "voiture",  article: "das", level: "A1", category: "Transport",emoji: "🚗" },
  { id: "v6",  de: "Wasser",   fr: "eau",      article: "das", level: "A1", category: "Boissons", emoji: "💧" },
  { id: "v7",  de: "Brot",     fr: "pain",     article: "das", level: "A1", category: "Nourriture", emoji: "🍞" },
  { id: "v8",  de: "Apfel",    fr: "pomme",    article: "der", level: "A1", category: "Nourriture", emoji: "🍎" },
  { id: "v9",  de: "Frau",     fr: "femme",    article: "die", level: "A1", category: "Personnes", emoji: "👩" },
  { id: "v10", de: "Mann",     fr: "homme",    article: "der", level: "A1", category: "Personnes", emoji: "👨" },
  { id: "v11", de: "Kind",     fr: "enfant",   article: "das", level: "A1", category: "Personnes", emoji: "🧒" },
  { id: "v12", de: "Schule",   fr: "école",    article: "die", level: "A1", category: "École",    emoji: "🏫" },
  { id: "v13", de: "Sonne",    fr: "soleil",   article: "die", level: "A1", category: "Nature",   emoji: "☀️" },
  { id: "v14", de: "Mond",     fr: "lune",     article: "der", level: "A1", category: "Nature",   emoji: "🌙" },
  { id: "v15", de: "Tisch",    fr: "table",    article: "der", level: "A1", category: "Maison",   emoji: "🪑" },
  { id: "v16", de: "Stadt",    fr: "ville",    article: "die", level: "A1", category: "Voyage",   emoji: "🏙️" },

  // ----- A2 -----
  { id: "v20", de: "Reise",    fr: "voyage",   article: "die", level: "A2", category: "Voyage",   emoji: "✈️" },
  { id: "v21", de: "Arbeit",   fr: "travail",  article: "die", level: "A2", category: "Travail",  emoji: "💼" },
  { id: "v22", de: "Freund",   fr: "ami",      article: "der", level: "A2", category: "Personnes", emoji: "🤝" },
  { id: "v23", de: "Wetter",   fr: "temps (météo)", article: "das", level: "A2", category: "Nature", emoji: "⛅" },
  { id: "v24", de: "Geschenk", fr: "cadeau",   article: "das", level: "A2", category: "Vie",      emoji: "🎁" },
  { id: "v25", de: "Krankenhaus", fr: "hôpital", article: "das", level: "A2", category: "Santé", emoji: "🏥" },

  // ----- B1 -----
  { id: "v30", de: "Erfahrung", fr: "expérience", article: "die", level: "B1", category: "Travail" },
  { id: "v31", de: "Entscheidung", fr: "décision", article: "die", level: "B1", category: "Vie" },
  { id: "v32", de: "Umwelt",   fr: "environnement", article: "die", level: "B1", category: "Nature" },
  { id: "v33", de: "Vorschlag", fr: "proposition", article: "der", level: "B1", category: "Travail" },

  // ----- B2 -----
  { id: "v40", de: "Auseinandersetzung", fr: "confrontation", article: "die", level: "B2", category: "Société" },
  { id: "v41", de: "Bewusstsein", fr: "conscience", article: "das", level: "B2", category: "Société" },
];

export const levels: Level[] = ["A1", "A2", "B1", "B2"];

export function byLevel(level: Level) {
  return vocabulary.filter((v) => v.level === level);
}

export function shuffled<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
