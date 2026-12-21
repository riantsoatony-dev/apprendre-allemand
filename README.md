# DeutschPlay 🇩🇪

> Apprenez l'allemand de A1 à B2 grâce à des mini-jeux interactifs. PWA installable sur tous les appareils (Windows, macOS, Linux, Android, iOS).

🔗 **[Essayer DeutschPlay](https://apprendre-allemand.onrender.com/)**

Sur Android : ouvrez le lien dans Chrome, puis menu ⋮ → « Ajouter à l'écran d'accueil ».

## ✨ Fonctionnalités

- **Quiz de vocabulaire** — Traduction FR ↔ DE, 4 niveaux (A1 à B2)
- **Jeu de mémoire** — Associez mot allemand & traduction
- **Articles der/die/das** — Maîtrisez les articles définis
- **Système de progression** — XP, niveaux, série quotidienne
- **Mode clair / sombre**
- **Hors ligne** (via PWA — voir section déploiement)
- **100% local** — aucune donnée envoyée, progression en localStorage

## 🚀 Démarrage rapide

```bash
# Installer les dépendances
bun install     # ou: npm install / pnpm install

# Lancer le serveur de développement
bun dev         # http://localhost:5173

# Build de production
bun run build
```

## 🗂️ Structure du projet

```
src/
├── components/        # Composants UI réutilisables (AppShell, XPBar, …)
├── data/              # Contenu pédagogique (vocabulary.ts)
├── hooks/             # Hooks React (useProgress, useTheme)
├── routes/            # Pages (file-based routing TanStack Router)
│   ├── __root.tsx     # Layout racine
│   ├── index.tsx      # Tableau de bord
│   ├── quiz.tsx       # Jeu de quiz
│   ├── memory.tsx     # Jeu de mémoire
│   └── articles.tsx   # Jeu der/die/das
├── styles.css         # Design system (Tailwind v4 + tokens oklch)
└── router.tsx         # Bootstrap routeur
public/
└── manifest.webmanifest   # Manifest PWA
```

## 🎨 Personnalisation

### Ajouter du vocabulaire

Éditez `src/data/vocabulary.ts` :

```ts
{ id: "v100", de: "Fenster", fr: "fenêtre", article: "das", level: "A1", category: "Maison", emoji: "🪟" }
```

Tous les jeux utiliseront automatiquement la nouvelle entrée.

### Changer le design

Tous les tokens (couleurs, ombres, polices, rayons) vivent dans `src/styles.css`
sous `@theme inline` et `:root` / `.dark`. Modifiez les valeurs `oklch(...)` pour
obtenir un nouveau thème en quelques secondes.

### Ajouter un nouveau jeu

1. Créer `src/routes/mon-jeu.tsx` (voir `quiz.tsx` comme modèle).
2. Ajouter l'entrée dans `nav` (`src/components/AppShell.tsx`).
3. Optionnel : appeler `recordGame("mon-jeu", { correct, total, xp })` pour
   intégrer la progression.

## 📱 Installer comme application

Sur Chrome / Edge / Safari mobile : menu « Ajouter à l'écran d'accueil ».
La PWA déclare `display: standalone` et démarre comme une vraie app.

> **Mode hors ligne complet** : activez `vite-plugin-pwa` (générateur de
> service worker) une fois l'app déployée. Le SW est volontairement absent
> en environnement de preview Lovable pour éviter les caches périmés.

## ☁️ Déploiement gratuit

- **Vercel** : importez le repo, build command `bun run build`, output `dist/`.
- **Netlify** : drag-and-drop de `dist/` ou connexion Git.
- **GitHub Pages** : voir [la doc TanStack Start](https://tanstack.com/router).

## 🧾 Licence

[MIT](./LICENSE) — utilisez, modifiez et partagez librement.
